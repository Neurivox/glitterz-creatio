import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/** Desktop-only WebGL gold dust with pointer parallax. Lazy-loaded; see GLLayer. */
export default function HeroGL() {
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = host.current!
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    el.appendChild(renderer.domElement)
    const scene = new THREE.Scene()
    const cam = new THREE.PerspectiveCamera(60, 1, 0.1, 100)
    cam.position.z = 14
    const n = 260
    const pos = new Float32Array(n * 3)
    for (let i = 0; i < n * 3; i++) pos[i] = (Math.random() - 0.5) * (i % 3 === 2 ? 14 : 26)
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const mat = new THREE.PointsMaterial({ color: 0xe8d39a, size: 0.09, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false })
    const pts = new THREE.Points(geo, mat)
    scene.add(pts)
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el
      renderer.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize); ro.observe(el)
    const m = { x: 0, y: 0 }
    const move = (e: MouseEvent) => { m.x = e.clientX / window.innerWidth - 0.5; m.y = e.clientY / window.innerHeight - 0.5 }
    window.addEventListener('mousemove', move)
    let raf = 0
    const loop = () => {
      pts.rotation.y += 0.0007
      pts.position.x += (m.x * 2.2 - pts.position.x) * 0.04
      pts.position.y += (-m.y * 1.6 - pts.position.y) * 0.04
      renderer.render(scene, cam)
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener('mousemove', move)
      geo.dispose(); mat.dispose(); renderer.dispose(); renderer.domElement.remove()
    }
  }, [])
  return <div ref={host} aria-hidden className="pointer-events-none absolute inset-0" />
}
