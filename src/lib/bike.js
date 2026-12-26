import * as THREE from 'three'

const UP = new THREE.Vector3(0, 1, 0)
const RIGHT = new THREE.Vector3(1, 0, 0)

function tube(a, b, radius, material, segments = 18) {
  const start = new THREE.Vector3(...a)
  const end = new THREE.Vector3(...b)
  const dir = new THREE.Vector3().subVectors(end, start)
  const length = dir.length()
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, length, segments, 1),
    material,
  )
  mesh.position.copy(start).add(end).multiplyScalar(0.5)
  mesh.quaternion.setFromUnitVectors(UP, dir.clone().normalize())
  return mesh
}

function boxBetween(a, b, depth, height, material) {
  const start = new THREE.Vector3(...a)
  const end = new THREE.Vector3(...b)
  const dir = new THREE.Vector3().subVectors(end, start)
  const length = dir.length()
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(length, height, depth), material)
  mesh.position.copy(start).add(end).multiplyScalar(0.5)
  mesh.quaternion.setFromUnitVectors(RIGHT, dir.clone().normalize())
  return mesh
}

function wheel(x, rubber, disc, metal) {
  const group = new THREE.Group()

  const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.05, 14, 64), rubber)
  group.add(tyre)

  const rimRing = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.016, 10, 64), metal)
  group.add(rimRing)

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.14, 20), metal)
  hub.rotation.x = Math.PI / 2
  group.add(hub)

  const backing = new THREE.Mesh(new THREE.CircleGeometry(0.278, 48), disc)
  backing.position.z = -0.035
  backing.material.side = THREE.DoubleSide
  group.add(backing)

  for (let index = 0; index < 14; index += 1) {
    const angle = (index / 14) * Math.PI * 2
    const outer = [Math.cos(angle) * 0.275, Math.sin(angle) * 0.275, 0]
    const inner = [
      Math.cos(angle + 0.28) * 0.06,
      Math.sin(angle + 0.28) * 0.06,
      index % 2 === 0 ? 0.015 : -0.015,
    ]
    group.add(tube(inner, outer, 0.0045, metal, 8))
  }

  group.position.set(x, 0, 0)
  return group
}

export function buildBike({ frameColor = '#ffd400' } = {}) {
  const group = new THREE.Group()

  const frame = new THREE.MeshStandardMaterial({
    color: frameColor,
    roughness: 0.3,
    metalness: 0.4,
  })
  const dark = new THREE.MeshStandardMaterial({
    color: '#191918',
    roughness: 0.6,
    metalness: 0.3,
  })
  const rubber = new THREE.MeshStandardMaterial({
    color: '#0e0e0d',
    roughness: 0.92,
    metalness: 0.05,
  })
  const metal = new THREE.MeshStandardMaterial({
    color: '#8a877f',
    roughness: 0.32,
    metalness: 0.92,
  })
  const discMat = new THREE.MeshStandardMaterial({
    color: '#121211',
    roughness: 0.75,
    metalness: 0.25,
  })

  const rearHub = [-0.74, 0]
  const frontHub = [0.74, 0]
  const bottomBracket = [-0.04, -0.16]
  const seatTop = [-0.22, 0.4]
  const headTop = [0.44, 0.46]
  const headBottom = [0.49, 0.24]

  group.add(wheel(-0.74, rubber, discMat, metal))
  group.add(wheel(0.74, rubber, discMat, metal))

  // main frame
  group.add(tube(rearHub, seatTop, 0.019, frame))
  group.add(tube(rearHub, bottomBracket, 0.022, frame))
  group.add(tube(bottomBracket, seatTop, 0.03, frame))
  group.add(tube(seatTop, headTop, 0.03, frame))
  group.add(tube(bottomBracket, headBottom, 0.036, frame))
  group.add(tube(headTop, headBottom, 0.032, frame))

  // fork, with a slight curve
  group.add(tube(frontHub, [0.59, 0.12], 0.019, dark))
  group.add(tube([0.59, 0.12], headBottom, 0.021, dark))

  // battery inside the down tube
  group.add(boxBetween(bottomBracket, headBottom, 0.068, 0.056, dark))

  // seat post and saddle
  group.add(tube(seatTop, [-0.25, 0.51], 0.017, dark))
  const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.038, 0.1), dark)
  saddle.position.set(-0.26, 0.53, 0)
  saddle.rotation.z = 0.07
  group.add(saddle)

  // cockpit
  group.add(tube(headTop, [0.45, 0.53], 0.019, dark))
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.38, 16), dark)
  bar.rotation.x = Math.PI / 2
  bar.position.set(0.45, 0.53, 0)
  group.add(bar)
  group.add(tube([0.45, 0.53, -0.19], [0.53, 0.42, -0.19], 0.014, dark, 10))
  group.add(tube([0.45, 0.53, 0.19], [0.53, 0.42, 0.19], 0.014, dark, 10))

  // motor, chainring and cranks
  const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.11, 28), dark)
  motor.rotation.x = Math.PI / 2
  motor.position.set(-0.04, -0.16, 0)
  group.add(motor)

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.01, 10, 40), metal)
  ring.position.set(-0.04, -0.16, 0.07)
  group.add(ring)

  const crankA = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.02, 0.015), metal)
  crankA.position.set(-0.11, -0.13, 0.085)
  crankA.rotation.z = 0.45
  const crankB = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.02, 0.015), metal)
  crankB.position.set(0.03, -0.19, -0.085)
  crankB.rotation.z = 0.45
  group.add(crankA, crankB)

  // rear light
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.028, 0.06), frame)
  tail.position.set(-0.74, 0.1, 0)
  group.add(tail)

  group.userData.frameMaterial = frame

  return group
}

export function addStudioLights(scene) {
  scene.add(new THREE.AmbientLight('#ffffff', 1.05))

  const key = new THREE.DirectionalLight('#fff3e4', 3.1)
  key.position.set(2.6, 3.4, 4)
  scene.add(key)

  const fill = new THREE.DirectionalLight('#b9c7d9', 1.2)
  fill.position.set(-3.4, 0.6, 2.2)
  scene.add(fill)

  const rim = new THREE.DirectionalLight('#ffe9a3', 2.6)
  rim.position.set(-1.5, 1.6, -3.5)
  scene.add(rim)

  const under = new THREE.PointLight('#ffd400', 5, 6)
  under.position.set(0, -1.2, 1.2)
  scene.add(under)
}

export function disposeGroup(group) {
  group.traverse((child) => {
    if (child.isMesh) {
      child.geometry.dispose()
      if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose())
      else child.material.dispose()
    }
  })
}
