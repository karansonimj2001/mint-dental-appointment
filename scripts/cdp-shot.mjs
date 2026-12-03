// Minimal CDP screenshot helper using Node's built-in WebSocket.
// Usage: node scripts/cdp-shot.mjs <url> <width> <height> <outfile> [scrollSelector] [waitMs]
import { spawn } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const [url, width = '390', height = '844', out = 'shot.png', selector = '', waitMs = '9000'] = process.argv.slice(2)
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const port = 9333
const profile = 'C:\\Users\\prade\\AppData\\Local\\Temp\\opencode\\cdp-profile'

const child = spawn(chrome, [
  '--headless=new', '--disable-gpu', '--enable-unsafe-swiftshader', '--hide-scrollbars',
  '--no-first-run', '--no-default-browser-check',
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  `--window-size=${width},${height}`, 'about:blank',
], { stdio: 'ignore' })

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function getTarget() {
  for (let i = 0; i < 50; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`)
      const list = await res.json()
      const page = list.find((t) => t.type === 'page')
      if (page) return page.webSocketDebuggerUrl
    } catch {}
    await sleep(200)
  }
  throw new Error('Chrome debug target not available')
}

const wsUrl = await getTarget()
const ws = new WebSocket(wsUrl)
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve)
  ws.addEventListener('error', reject)
})

let nextId = 1
const pending = new Map()
const consoleErrors = []
ws.addEventListener('message', (event) => {
  const msg = JSON.parse(event.data)
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg)
    pending.delete(msg.id)
  }
  if (msg.method === 'Runtime.exceptionThrown') {
    consoleErrors.push(msg.params.exceptionDetails?.text || 'exception')
  }
  if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
    consoleErrors.push(msg.params.args?.map((a) => a.value || a.description).join(' '))
  }
})

function send(method, params = {}) {
  return new Promise((resolve) => {
    const id = nextId++
    pending.set(id, resolve)
    ws.send(JSON.stringify({ id, method, params }))
  })
}

await send('Page.enable')
await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride', {
  width: Number(width), height: Number(height), deviceScaleFactor: 1, mobile: Number(width) < 768,
})
if (process.env.REDUCED === '1') {
  await send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  })
}
await send('Page.navigate', { url })
await sleep(Number(waitMs))

if (selector) {
  await send('Runtime.evaluate', {
    expression: `document.querySelector(${JSON.stringify(selector)})?.scrollIntoView({block:'start'})`,
  })
  await sleep(2500)
}

const metrics = await send('Runtime.evaluate', {
  expression: `JSON.stringify({ scrollY: Math.round(scrollY), height: document.documentElement.scrollHeight, title: document.title })`,
  returnByValue: true,
})
console.log('PAGE:', metrics.result?.result?.value)

const shot = await send('Page.captureScreenshot', { format: 'png' })
writeFileSync(out, Buffer.from(shot.result.data, 'base64'))
console.log('SAVED:', out, 'CONSOLE_ERRORS:', consoleErrors.length ? consoleErrors : 'none')

ws.close()
child.kill()
process.exit(0)
