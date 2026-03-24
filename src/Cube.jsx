import React, { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Grid, Text } from '@react-three/drei'
import * as THREE from 'three'

function ExplodingFaces() {
  const [exploded, setExploded] = useState(false)
  const time = useRef(0)
  const groupRef = useRef() 
  const facesRef = useRef([])
  const textRef = useRef()

  const directions = [
    new THREE.Vector3(1, 0, 0),   
    new THREE.Vector3(-1, 0, 0),  
    new THREE.Vector3(0, 1, 0),  
    new THREE.Vector3(0, -1, 0),  
    new THREE.Vector3(0, 0, 1),   
    new THREE.Vector3(0, 0, -1),  
  ]


  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2
    }

    if (exploded) {
      time.current += delta
      const flyStrength = Math.min(time.current * 5, 15)

      facesRef.current.forEach((face, i) => {
        if (face) {
          const dir = directions[i]
          face.position.x = dir.x * flyStrength
          face.position.y = dir.y * flyStrength
          face.position.z = dir.z * flyStrength
          face.rotation.x += delta * 1.5
          face.rotation.z += delta * 1.2
        }
      })

      if (textRef.current) {
        const scale = Math.min(time.current * 2, 1)
        textRef.current.scale.set(scale, scale, scale)
        textRef.current.position.z = Math.min(time.current * 2, 2)
      }
    }
  })

  return (
    <>
      <group ref={groupRef}>
        {/* THE SOLID BOX (Before Explode) */}
        {!exploded && (
          <mesh onClick={() => { setExploded(true); time.current = 0; }}>
            <boxGeometry args={[2.5, 2.5, 2.5]} />
            <meshStandardMaterial color="orange" />
            
            
            <Text
              position={[0, 0, 1.26]} // 1.25 is half the box size, 0.01 extra to prevent flicker
              fontSize={0.25}
              color="black"
              anchorX="center"
              anchorY="middle"
              font="https://cdn.jsdelivr.net/npm/@fontsource/roboto@4.5.0/files/roboto-latin-400-normal.woff"
            >
              Maha - B23110006061
            </Text>
          </mesh>
        )}

      
        {exploded && directions.map((dir, i) => (
          <mesh 
            key={i} 
            ref={(el) => (facesRef.current[i] = el)} 
            position={dir.clone().multiplyScalar(1.25)}
           
            rotation={[
              dir.y !== 0 ? (dir.y * Math.PI) / 2 : 0,
              dir.x !== 0 ? (dir.x * Math.PI) / 2 : 0,
              0
            ]}
          >
            <planeGeometry args={[2.5, 2.5]} />
            <meshStandardMaterial 
              color={"orange"}
              side={THREE.DoubleSide} 
              transparent 
              opacity={Math.max(1 - time.current * 0.5, 0)} 
            />

            
            {i === 4 && (
              <Text
                position={[0, 0, 0.05]} 
                fontSize={0.3}
                color="black"
                font="https://cdn.jsdelivr.net/npm/@fontsource/roboto@4.5.0/files/roboto-latin-400-normal.woff"
              >
                Maha-B23110006061
              </Text>
            )}
          </mesh>
        ))}
      </group>

     
      {exploded && (
        <Text
          ref={textRef}
          position={[0, 0, 0]} 
          fontSize={1.2}        
          color="yellow"
          font="https://cdn.jsdelivr.net/npm/@fontsource/roboto@4.5.0/files/roboto-latin-400-normal.woff"
          outlineWidth={0.06}
          outlineColor="#000000"
        >
          SURPRISE!
        </Text>
      )}

      {/* BACKGROUND RESET PLANE */}
      <mesh onClick={() => { setExploded(false); time.current = 0; }} visible={false}>
        <planeGeometry args={[100, 100]} />
      </mesh>
    </>
  )
}

function World() {
  return (
    <>
      <ExplodingFaces />
      <axesHelper args={[6]}
      width={60} />
      <Grid 
        args={[40, 40]} 
        cellColor="#222222" 
        sectionColor="#444444" 
        position={[0, -3, 0]} 
      />
      <ambientLight intensity={0.7} />
      <pointLight position={[10, 15, 10]} intensity={2} />
      <OrbitControls minDistance={5} maxDistance={40} makeDefault />
    </>
  )
}

export default function Cube() {
  return (
    <div style={{ width: '100%', height: '100vh', background: '#ffffff' }}>
      <Canvas camera={{ position: [0, 2, 12], fov: 45 }}>
        <World />
      </Canvas>
    </div>
  )
}