import * as THREE from 'three'
import { addStudioLights, buildBike, disposeGroup } from './bike'

const WIDTH = 1200
const HEIGHT = 800

let context = null

function getContext() {
  if (context) return context

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  })
  renderer.setSize(WIDTH, HEIGHT, false)
  renderer.setPixelRatio(1)

  const scene = new THREE.Scene()
  addStudioLights(scene)

  const camera = new THREE.PerspectiveCamera(28, WIDTH / HEIGHT, 0.1, 60)
  camera.position.set(0, 0.1, 3.7)
  camera.lookAt(0, 0, 0)

  context = { renderer, scene, camera }
  return context
}

const cache = new Map()

export function renderBikeImage({ frameColor = '#ffd400', angle = 0.4 } = {}) {
  const key = frameColor + ':' + angle
  if (cache.has(key)) return cache.get(key)

  const { renderer, scene, camera } = getContext()
  const bike = buildBike({ frameColor })
  bike.rotation.y = angle
  scene.add(bike)
  renderer.render(scene, camera)
  const url = renderer.domElement.toDataURL('image/png')
  scene.remove(bike)
  disposeGroup(bike)

  cache.set(key, url)
  return url
}
