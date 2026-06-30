import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function EmberCanvas() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const width = mount.clientWidth
    const height = mount.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100)
    camera.position.z = 12

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    const COUNT = 260
    const geo = new THREE.BufferGeometry()
    const positions = new Float32Array(COUNT * 3)
    const speeds = new Float32Array(COUNT)
    const offsets = new Float32Array(COUNT)
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10
      speeds[i] = 0.004 + Math.random() * 0.012
      offsets[i] = Math.random() * Math.PI * 2
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const colorChoices = [0xc89a3c, 0xe8c97a, 0x7c2230, 0x1a4f38]
    const colors = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      const c = new THREE.Color(colorChoices[Math.floor(Math.random() * colorChoices.length)])
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const mat = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    })
    const points = new THREE.Points(geo, mat)
    scene.add(points)

    const ringGeo = new THREE.TorusGeometry(4.6, 0.04, 16, 100)
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xc89a3c, transparent: true, opacity: 0.35 })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = Math.PI / 2.4
    scene.add(ring)

    let frame
    const clock = new THREE.Clock()
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function animate() {
      const t = clock.getElapsedTime()
      if (!prefersReduced) {
        const pos = geo.attributes.position.array
        for (let i = 0; i < COUNT; i++) {
          pos[i * 3 + 1] += speeds[i]
          pos[i * 3] += Math.sin(t * 0.6 + offsets[i]) * 0.002
          if (pos[i * 3 + 1] > 8) pos[i * 3 + 1] = -8
        }
        geo.attributes.position.needsUpdate = true
        ring.rotation.z = t * 0.05
        points.rotation.y = t * 0.02
      }
      renderer.render(scene, camera)
      frame = requestAnimationFrame(animate)
    }
    animate()

    function onResize() {
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', onResize)
      mount.removeChild(renderer.domElement)
      geo.dispose()
      mat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0 -z-0" />
}
