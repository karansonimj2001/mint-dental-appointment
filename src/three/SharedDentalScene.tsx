import { Canvas, useFrame } from '@react-three/fiber'
import { Component, Suspense, use, useEffect, useMemo, useRef, type ReactNode } from 'react'
import { Box3, Group, MathUtils, Sphere, Vector3 } from 'three'
import { assetUrl } from '../data/site'
import { loadDentalAsset } from './assetCache'

const { clamp, lerp } = MathUtils

function smoothstep(min: number, max: number, value: number) {
  const x = clamp((value - min) / (max - min), 0, 1)
  return x * x * (3 - 2 * x)
}

/** Normalizes any GLB into a predictable sphere so every model can share one camera. */
function FittedModel({ url, targetSize }: { url: string; targetSize: number }) {
  // Same promise the boot loader awaited — no duplicate network request.
  const { scene } = use(loadDentalAsset(url))

  const fitted = useMemo(() => {
    const clone = scene.clone(true)
    clone.updateMatrixWorld(true)

    const bounds = new Box3().setFromObject(clone)
    const center = bounds.getCenter(new Vector3())
    const sphere = bounds.getBoundingSphere(new Sphere())
    const scale = sphere.radius > 0 ? targetSize / sphere.radius : 1

    return {
      scene: clone,
      scale,
      position: [
        -center.x * scale,
        -center.y * scale,
        -center.z * scale,
      ] as [number, number, number],
    }
  }, [scene, targetSize])

  return (
    <group position={fitted.position} scale={fitted.scale}>
      <primitive object={fitted.scene} />
    </group>
  )
}

type Phase = {
  start: number
  end: number
  xFrom: number
  xTo: number
  yFrom: number
  yTo: number
  rotX: [number, number]
  rotY: [number, number]
  rotZ: [number, number]
  zoom: number
  size: number
}

// One coordinated scroll timeline. Fractions are relative to viewport width,
// so every model stays inside the visible composition on any screen.
const PHASES: Phase[] = [
  {
    // Stethoscope — starts as the hero showpiece on the right, then sweeps
    // across the full screen with a strong multi-axis spin.
    start: 0,
    end: 0.34,
    xFrom: 0.75,
    xTo: -0.08,
    yFrom: 0.24,
    yTo: -1.15,
    rotX: [0.12, -0.55],
    rotY: [0.28, 3.2],
    rotZ: [-0.1, 0.5],
    zoom: 1.18,
    size: 1.5,
  },
  {
    // Tooth — enters from the left, rotates on three axes and pushes close
    // to the camera mid-phase before shrinking away.
    start: 0.3,
    end: 0.68,
    xFrom: -0.28,
    xTo: 0.32,
    yFrom: -0.06,
    yTo: 0.12,
    rotX: [-0.55, 0.5],
    rotY: [-0.6, 2.9],
    rotZ: [0.42, -0.55],
    zoom: 1.4,
    size: 1.2,
  },
  {
    // Dental handpiece — long instrument sweeping right to left with a big
    // reveal rotation and a controlled push-in.
    start: 0.62,
    end: 1,
    xFrom: 0.92,
    xTo: 0.55,
    yFrom: -0.42,
    yTo: 0.18,
    rotX: [0.22, -0.38],
    rotY: [-0.4, 2.9],
    rotZ: [-0.55, 0.85],
    zoom: 1.3,
    size: 1.45,
  },
]

function ScrollModels() {
  const stethoscope = useRef<Group>(null)
  const tooth = useRef<Group>(null)
  const handpiece = useRef<Group>(null)
  const groups = useMemo(() => [stethoscope, tooth, handpiece], [])

  const scrollTarget = useRef(0)
  const scrollSmooth = useRef(0)
  const reducedMotion = useRef(false)
  const narrow = useRef(false)
  const unit = useRef(1)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => {
      reducedMotion.current = motionQuery.matches
    }
    updateMotion()
    motionQuery.addEventListener?.('change', updateMotion)

    const updateNarrow = () => {
      narrow.current = window.innerWidth < 1024
    }
    updateNarrow()

    const updateScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollTarget.current = clamp(window.scrollY / maxScroll, 0, 1)
    }
    updateScroll()

    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateNarrow)
    window.addEventListener('resize', updateScroll)

    return () => {
      motionQuery.removeEventListener?.('change', updateMotion)
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateNarrow)
      window.removeEventListener('resize', updateScroll)
    }
  }, [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    scrollSmooth.current = MathUtils.damp(scrollSmooth.current, scrollTarget.current, 9, dt)
    const p = scrollSmooth.current
    const t = state.clock.elapsedTime
    const width = state.viewport.width
    unit.current = clamp(Math.min(width, state.viewport.height) / 5.4, 0.6, 1.05)

    if (reducedMotion.current) {
      const [stethoscopeGroup, toothGroup, handpieceGroup] = groups.map((ref) => ref.current)
      if (stethoscopeGroup) {
        stethoscopeGroup.visible = true
        stethoscopeGroup.position.set(
          (narrow.current ? 0.78 : 0.72) * width - width * 0.5,
          narrow.current ? 1.05 : 0.2,
          0,
        )
        stethoscopeGroup.rotation.set(0.1, 0.35, -0.05)
        stethoscopeGroup.scale.setScalar((narrow.current ? 1.22 : 1.5) * unit.current)
      }
      if (toothGroup) toothGroup.visible = false
      if (handpieceGroup) handpieceGroup.visible = false
      return
    }

    groups.forEach((ref, index) => {
      const group = ref.current
      if (!group) return

      const phase = PHASES[index]
      const local = clamp((p - phase.start) / (phase.end - phase.start), 0, 1)
      const eased = local * local * (3 - 2 * local)

      // The stethoscope is already on stage at scroll 0, so it only fades
      // out; the later models fade in and out within their own windows.
      const fadeIn = index === 0
        ? lerp(0.72, 1, smoothstep(0, 0.06, local))
        : smoothstep(0, 0.08, local)
      const fadeOut = 1 - smoothstep(0.92, 1, local)
      const presence = Math.min(fadeIn, fadeOut)

      if (presence <= 0.002) {
        group.visible = false
        return
      }

      group.visible = true

      const isNarrow = width < 4.6
      const xFrom = index === 0 && isNarrow ? 0.78 : phase.xFrom
      const yFrom = index === 0 && isNarrow ? 1.05 : phase.yFrom

      const x = (lerp(xFrom, phase.xTo, eased) - 0.5) * width
      const y = lerp(yFrom, phase.yTo, eased) + Math.sin(t * 0.9 + index * 1.7) * 0.05 * presence
      const z = Math.sin(local * Math.PI) * 0.55
      const zoom = 1 + Math.sin(local * Math.PI) * (phase.zoom - 1)
      const mobileStartScale = index === 0 && isNarrow ? lerp(0.82, 1, eased) : 1
      const scale = phase.size * mobileStartScale * unit.current * zoom * (0.55 + 0.45 * presence)

      group.position.set(x, y, z)
      group.rotation.set(
        lerp(phase.rotX[0], phase.rotX[1], eased) + Math.sin(t * 0.6 + index) * 0.05 * presence,
        lerp(phase.rotY[0], phase.rotY[1], eased) + Math.sin(t * 0.45 + index * 2) * 0.06 * presence,
        lerp(phase.rotZ[0], phase.rotZ[1], eased),
      )
      group.scale.setScalar(scale)
    })
  })

  return (
    <>
      {/* Separate Suspense boundaries keep the tiny stethoscope from waiting
          on the much larger handpiece. */}
      <Suspense fallback={null}>
        <group ref={stethoscope} visible={false}>
          <FittedModel url={assetUrl('models/stethoscope.glb')} targetSize={1.5} />
        </group>
      </Suspense>

      <Suspense fallback={null}>
        <group ref={tooth} visible={false}>
          <FittedModel url={assetUrl('models/tooth.glb')} targetSize={1.2} />
        </group>
      </Suspense>

      <Suspense fallback={null}>
        <group ref={handpiece} visible={false}>
          <FittedModel url={assetUrl('models/dental-handpiece.glb')} targetSize={1.3} />
        </group>
      </Suspense>
    </>
  )
}

class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.warn('3D scene disabled after an error:', error)
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function SharedDentalScene() {
  const compact = typeof window !== 'undefined' && window.innerWidth < 1024

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <SceneErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 7], fov: 42 }}
          dpr={[1, compact ? 1.25 : 1.6]}
          gl={{
            alpha: true,
            antialias: !compact,
            powerPreference: 'high-performance',
          }}
        >
          <ambientLight intensity={1.7} />
          <hemisphereLight args={['#ffffff', '#d8f4e2', 1.1]} />
          <directionalLight position={[4, 6, 5]} intensity={2.3} />
          <directionalLight position={[-4, -2, 4]} intensity={1.1} color="#d8f4e2" />
          <directionalLight position={[0, 2, -6]} intensity={1.4} />

          <Suspense fallback={null}>
            <ScrollModels />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  )
}
