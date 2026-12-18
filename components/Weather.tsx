'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'

// Snow lives in a perspective frustum. Keep the flake buffers on the GPU.
const vertexShader = `
  uniform float time;
  uniform float aspect;
  uniform float density;
  uniform vec2 hand;
  attribute float seed;
  varying float alpha;
  void main() {
    float z = -position.z;
    float s = seed * 93.12;
    float wind = sin(time*.31+z)*.035 + sin(time*.98+s)*.012;
    vec2 pos = position.xy + vec2(time * (.016 + .011*seed) + wind, -time * (.045 + .069*seed));
    pos = mod(pos+1.1,2.2)-1.1;
    vec2 offset = (pos - hand)*vec2(aspect,1.);
    float d = length(offset);
    pos += (offset/(d+.001)) * smoothstep(0.,.235,.235-d) * .084 / vec2(aspect,1.);
    float halfH=z/projectionMatrix[1][1];
    gl_Position = projectionMatrix*modelViewMatrix*vec4(pos*vec2(halfH*aspect,halfH),-z,1.);
    gl_PointSize=clamp((1.+seed*1.35)*6.0/z,1.4,8.)*density;
    alpha = (.28+seed*.53)*(.84+.16*sin(time*1.7+s));
  }`
const fragmentShader = `
  varying float alpha;
  void main() {
    float r = length(gl_PointCoord-.5);
    gl_FragColor = vec4(.975,.981,1.,alpha*(1.-smoothstep(.14,.5,r)));
  }`

function Snow() {
  const { size, gl } = useThree()
  const [data, seeds] = useMemo(() => {
    const n = Math.min(750, Math.max(165, Math.round((innerWidth * innerHeight) / 2400)))
    const data = new Float32Array(n * 3),
      seeds = new Float32Array(n)
    for (let i = 0; i < n; i++) {
      data.set([Math.random() * 2.2 - 1.1, Math.random() * 2.2 - 1.1, -1.7 - Math.random() * 8], 3 * i)
      seeds[i] = Math.random()
    }
    return [data, seeds]
  }, [])
  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      aspect: { value: 1 },
      density: { value: 1 },
      hand: { value: new THREE.Vector2(3, 3) },
    }),
    [],
  )
  const target = useMemo(() => new THREE.Vector2(3, 3), [])
  useEffect(() => {
    function move(e: PointerEvent) {
      target.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2)
    }
    const leave = () => target.set(3, 3)
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [target])
  useFrame((_, dt) => {
    uniforms.time.value += Math.min(0.05, dt)
    uniforms.density.value = gl.getPixelRatio()
    uniforms.aspect.value = size.width / size.height
    uniforms.hand.value.lerp(target, 0.17)
  })
  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data, 3]} />
        <bufferAttribute attach="attributes-seed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </points>
  )
}

function Leaves() {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const tmp = useMemo(() => new THREE.Object3D(), [])
  const leaves = useMemo(
    () =>
      Array.from({ length: 13 }, () => ({
        x: Math.random(),
        y: Math.random(),
        v: Math.random(),
        z: 2 + Math.random() * 5,
      })),
    [],
  )
  const shape = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 1)
    s.lineTo(0.14, 0.3)
    s.lineTo(0.64, 0.57)
    s.lineTo(0.37, 0.03)
    s.lineTo(0.83, 0.08)
    s.lineTo(0.21, -0.35)
    s.lineTo(0.41, -0.48)
    s.lineTo(0, -0.47)
    s.lineTo(-0.07, -0.9)
    s.lineTo(-0.1, -0.48)
    s.lineTo(-0.49, -0.49)
    s.lineTo(-0.24, -0.27)
    s.lineTo(-0.76, 0.06)
    s.lineTo(-0.34, 0.02)
    s.lineTo(-0.56, 0.56)
    s.lineTo(-0.13, 0.29)
    s.closePath()
    return s
  }, [])
  const clock = useRef(0)
  useFrame(({ viewport, camera }, dt) => {
    const t = (clock.current += Math.min(0.05, dt))
    leaves.forEach(({ x, y, v, z }, i) => {
      const { width, height } = viewport.getCurrentViewport(camera, [0, 0, -z])
      const u = (x + t * (0.021 + 0.017 * v)) % 1,
        w = (y + t * (0.031 + 0.022 * v)) % 1
      tmp.position.set(
        ((u - 0.5) * 1.25 + Math.sin(t + i) * 0.052) * width,
        ((0.5 - w) * 1.23 + Math.cos(2 * u + i + t) * 0.024) * height,
        -z,
      )
      tmp.rotation.set(t * v + i, 1.4 * Math.sin(t * 0.92 + i), t * 1.15 + i)
      tmp.scale.setScalar(0.011 + v * 0.016)
      tmp.updateMatrix()
      mesh.current.setMatrixAt(i, tmp.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, leaves.length]} frustumCulled={false}>
      <shapeGeometry args={[shape]} />
      <meshBasicMaterial color="#df3535" side={THREE.DoubleSide} transparent opacity={0.86} />
    </instancedMesh>
  )
}
export default function Weather({ fallback }: { fallback: () => void }) {
  const [visible, set] = useState(true)
  useEffect(() => {
    const update = () => set(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  return (
    <div aria-hidden className="weather">
      <Canvas
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 0, 0], fov: 50 }}
        dpr={[1, 1.35]}
        onCreated={({ gl }) =>
          gl.domElement.addEventListener('webglcontextlost', fallback, { once: true })
        }
      >
        <PerformanceMonitor bounds={() => [24, 46]} iterations={12} onDecline={fallback} />
        <Snow />
        <Leaves />
      </Canvas>
    </div>
  )
}
