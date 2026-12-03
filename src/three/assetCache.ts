import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js'

// One loader instance + one promise per URL means each GLB is downloaded
// exactly once, parsed once, and shared by the preloader and the Canvas.
const loader = new GLTFLoader()
const cache = new Map<string, Promise<GLTF>>()

export function loadDentalAsset(url: string): Promise<GLTF> {
  let pending = cache.get(url)

  if (!pending) {
    pending = loader.loadAsync(url)
    cache.set(url, pending)
  }

  return pending
}
