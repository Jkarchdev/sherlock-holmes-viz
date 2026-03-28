import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Text, Line, useTexture } from '@react-three/drei'
import { useRef, useState } from 'react'
import * as THREE from 'three'
import { stories } from '../data/stories'

// Maps a data value (0–10) to world space (−4 → 4)
const mw = (v) => (v / 10) * 8 - 4

// ─── Cube wireframe ───────────────────────────────────────────────────────────
function CubeFrame() {
  const lo = mw(0)  // -4
  const hi = mw(10) // +4
  const color = '#5C4420'   // warm bronze
  const lw = 1.5

  const edges = [
    // bottom face
    [[lo, lo, lo], [hi, lo, lo]],
    [[hi, lo, lo], [hi, lo, hi]],
    [[hi, lo, hi], [lo, lo, hi]],
    [[lo, lo, hi], [lo, lo, lo]],
    // top face
    [[lo, hi, lo], [hi, hi, lo]],
    [[hi, hi, lo], [hi, hi, hi]],
    [[hi, hi, hi], [lo, hi, hi]],
    [[lo, hi, hi], [lo, hi, lo]],
    // verticals
    [[lo, lo, lo], [lo, hi, lo]],
    [[hi, lo, lo], [hi, hi, lo]],
    [[hi, lo, hi], [hi, hi, hi]],
    [[lo, lo, hi], [lo, hi, hi]],
  ]

  return (
    <>
      {edges.map((pts, i) => (
        <Line key={i} points={pts} color={color} lineWidth={lw} />
      ))}
    </>
  )
}

// ─── Subtle grid on 3 "back" faces ───────────────────────────────────────────
function GridFaces() {
  const lo = mw(0)
  const hi = mw(10)
  const color = '#251A0C'   // very dark warm brown
  const lw = 0.6
  const ticks = [2, 4, 6, 8]

  const lines = []
  ticks.forEach((t, i) => {
    const p = mw(t)
    // bottom face (y = lo)
    lines.push(<Line key={`bx${i}`} points={[[lo, lo, p], [hi, lo, p]]} color={color} lineWidth={lw} />)
    lines.push(<Line key={`bz${i}`} points={[[p, lo, lo], [p, lo, hi]]} color={color} lineWidth={lw} />)
    // back face (z = lo)
    lines.push(<Line key={`bky${i}`} points={[[lo, p, lo], [hi, p, lo]]} color={color} lineWidth={lw} />)
    lines.push(<Line key={`bkx${i}`} points={[[p, lo, lo], [p, hi, lo]]} color={color} lineWidth={lw} />)
    // left face (x = lo)
    lines.push(<Line key={`lz${i}`} points={[[lo, p, lo], [lo, p, hi]]} color={color} lineWidth={lw} />)
    lines.push(<Line key={`ly${i}`} points={[[lo, lo, p], [lo, hi, p]]} color={color} lineWidth={lw} />)
  })

  return <>{lines}</>
}

// ─── Axis labels & tick numbers ───────────────────────────────────────────────
function AxisLabels() {
  const lo = mw(0)   // -4
  const hi = mw(10)  //  4
  const mid = 0

  return (
    <>
      {/* Axis name labels — billboard text always faces camera */}
      <Text
        position={[mid, lo - 0.85, lo - 0.6]}
        fontSize={0.36}
        color="#8C6D3A"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.03}
        outlineColor="#0B0906"
      >
        Reliability →
      </Text>
      <Text
        position={[lo - 1.3, mid, lo - 0.4]}
        fontSize={0.36}
        color="#8C6D3A"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.03}
        outlineColor="#0B0906"
      >
        Ethics →
      </Text>
      <Text
        position={[lo - 0.8, lo - 0.85, mid]}
        fontSize={0.36}
        color="#8C6D3A"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.03}
        outlineColor="#0B0906"
      >
        Trustworthiness →
      </Text>

      {/* Tick numbers along each axis */}
      {[2, 4, 6, 8, 10].map((t) => {
        const p = mw(t)
        return (
          <group key={t}>
            <Text position={[p, lo - 0.4, lo - 0.1]} fontSize={0.2} color="#5C4020" anchorX="center">
              {t}
            </Text>
            <Text position={[lo - 0.5, p, lo - 0.1]} fontSize={0.2} color="#5C4020" anchorX="center">
              {t}
            </Text>
            <Text position={[lo - 0.1, lo - 0.4, p]} fontSize={0.2} color="#5C4020" anchorX="center">
              {t}
            </Text>
          </group>
        )
      })}
    </>
  )
}

// ─── Individual story sphere ──────────────────────────────────────────────────
function StoryOrb({ story, isSelected, onClick }) {
  const mainRef = useRef()
  const haloRef = useRef()
  const pos = [mw(story.coords.x), mw(story.coords.y), mw(story.coords.z)]

  useFrame(({ clock }) => {
    if (!mainRef.current || !haloRef.current) return
    if (isSelected) {
      const s = 1 + Math.sin(clock.elapsedTime * 3.5) * 0.12
      mainRef.current.scale.setScalar(s)
      haloRef.current.scale.setScalar(s * 2.2)
      mainRef.current.material.emissiveIntensity =
        0.6 + Math.sin(clock.elapsedTime * 3.5) * 0.3
    } else {
      mainRef.current.scale.setScalar(1)
      haloRef.current.scale.setScalar(1.8)
      mainRef.current.material.emissiveIntensity = 0.4
    }
  })

  return (
    <group position={pos}>
      {/* Outer glow halo */}
      <mesh ref={haloRef} scale={1.8}>
        <sphereGeometry args={[0.26, 16, 16]} />
        <meshBasicMaterial
          color={story.color}
          transparent
          opacity={isSelected ? 0.18 : 0.1}
          depthWrite={false}
        />
      </mesh>

      {/* Main sphere */}
      <mesh
        ref={mainRef}
        onClick={(e) => {
          e.stopPropagation()
          onClick(story)
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'default'
        }}
      >
        <sphereGeometry args={[0.26, 32, 32]} />
        <meshStandardMaterial
          color={story.color}
          emissive={story.color}
          emissiveIntensity={0.4}
          roughness={0.25}
          metalness={0.45}
        />
      </mesh>

      {/* Per-orb point light for local scene glow */}
      <pointLight
        color={story.color}
        intensity={isSelected ? 3 : 1}
        distance={3.5}
      />

      {/* Floating story title */}
      <Text
        position={[0, 0.55, 0]}
        fontSize={0.19}
        color={story.color}
        anchorX="center"
        anchorY="bottom"
        maxWidth={2.4}
        textAlign="center"
        outlineWidth={0.03}
        outlineColor="#030712"
        lineHeight={1.3}
      >
        {story.shortTitle}
      </Text>
    </group>
  )
}

// ─── Sherlock image plane against the left face of the cube ──────────────────
function SherlockPlane() {
  const texture = useTexture('/sherlock.png')
  const lo = mw(0)  // -4

  // Positioned just inside the back face (z = lo), facing into the cube
  // This is the wall with Reliability along the bottom and Ethics along the left
  return (
    <mesh
      position={[0, 0, lo + 0.02]}
      rotation={[0, 0, 0]}
    >
      <planeGeometry args={[8, 8]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={0.65}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  )
}

// ─── Inner scene (lives inside Canvas) ───────────────────────────────────────
function Scene({ selectedStory, onSelectStory, autoRotate }) {
  return (
    <>
      <color attach="background" args={['#0B0906']} />
      <fog attach="fog" args={['#0B0906', 18, 38]} />
      <ambientLight intensity={0.5} color="#F5DEB3" />
      <directionalLight position={[10, 14, 8]} intensity={0.8} color="#FFF8E7" />

      <OrbitControls
        autoRotate={autoRotate}
        autoRotateSpeed={0.7}
        enableDamping
        dampingFactor={0.07}
        minDistance={7}
        maxDistance={24}
        makeDefault
      />

      <CubeFrame />
      <GridFaces />
      <AxisLabels />
      <SherlockPlane />

      {stories.map((story) => (
        <StoryOrb
          key={story.id}
          story={story}
          isSelected={selectedStory?.id === story.id}
          onClick={onSelectStory}
        />
      ))}
    </>
  )
}

// ─── Public component ─────────────────────────────────────────────────────────
export default function ScatterPlot3D({ selectedStory, onSelectStory }) {
  const [autoRotate, setAutoRotate] = useState(true)

  return (
    <div
      className="w-full h-full"
      onPointerEnter={() => setAutoRotate(false)}
      onPointerLeave={() => setAutoRotate(true)}
    >
      <Canvas
        camera={{ position: [11, 8, 11], fov: 45 }}
        gl={{ antialias: true }}
        dpr={[1, 2]}
      >
        <Scene
          selectedStory={selectedStory}
          onSelectStory={onSelectStory}
          autoRotate={autoRotate}
        />
      </Canvas>
    </div>
  )
}
