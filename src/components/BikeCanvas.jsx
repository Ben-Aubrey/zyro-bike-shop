import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { addStudioLights, buildBike, disposeGroup } from '../lib/bike'

export default function BikeCanvas({ progressRef, color, paused, className = '' }) {
  const canvasRef = useRef(null)
  const sceneRef = useRef(null)
  const colorRef = useRef(color)
  const pausedRef = useRef(paused)

  useEffect(() => {
    colorRef.current = color
    const frameMaterial = sceneRef.current?.bike.userData.frameMaterial
    if (frameMaterial) frameMaterial.color.set(color)
  }, [color])

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    const canvas = canvasRef.current
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    const scene = new THREE.Scene()
    addStudioLights(scene)

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60)
    const bike = buildBike({ frameColor: colorRef.current })
    scene.add(bike)
    sceneRef.current = { renderer, scene, camera, bike }

    const resize = () => {
      const width = canvas.clientWidth || 1
      const height = canvas.clientHeight || 1
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      // Keep the bike about 60% of the width on wide screens and a bit smaller on tall ones.
      const halfWidth = camera.aspect > 1.2 ? 2 : 1.55
      const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2)
      const zWidth = halfWidth / (tan * camera.aspect)
      // On wide screens sit the bike a little right of the wordmark, as in the reference.
      const shift = camera.aspect > 1.2 ? -0.22 : 0
      camera.position.set(shift, 0.12, zWidth)
      camera.lookAt(shift, 0, 0)
      camera.updateProjectionMatrix()
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)

    const clock = new THREE.Clock()
    let frameId = 0
    let spin = 0.12

    const render = () => {
      const time = clock.getElapsedTime()
      const progress = progressRef.current || 0
      const turned = 0.12 + progress * Math.PI * 0.75

      const drift = pausedRef.current ? 0 : Math.sin(time * 0.22) * 0.14
      const target = turned + drift
      spin += (target - spin) * 0.075
      bike.rotation.y = spin
      bike.position.y = Math.sin(time * 0.9) * 0.014
      renderer.render(scene, camera)
      frameId = requestAnimationFrame(render)
    }

    frameId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frameId)
      observer.disconnect()
      disposeGroup(bike)
      renderer.dispose()
      sceneRef.current = null
    }
  }, [progressRef])

  return <canvas ref={canvasRef} className={className} />
}
