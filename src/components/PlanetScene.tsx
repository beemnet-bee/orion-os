import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, useTexture, OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { PlanetData } from '../types';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP);
}

function SaturnRings() {
  const ringTex = useTexture('https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/saturnringcolor.jpg');
  const alphaTex = useTexture('https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/saturnringpattern.gif');

  const geomRef = useRef<THREE.RingGeometry>(null);
  
  useFrame(() => {
    // Modify UVs once to map the ring texture properly radially
    if (geomRef.current && !geomRef.current.userData.uvsModified) {
      const pos = geomRef.current.attributes.position;
      const v3 = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v3.fromBufferAttribute(pos, i);
        geomRef.current.attributes.uv.setXY(i, v3.length() < 3.0 ? 0 : 1, 1);
      }
      geomRef.current.attributes.uv.needsUpdate = true;
      geomRef.current.userData.uvsModified = true;
    }
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[1, 1, 1]}>
      <ringGeometry ref={geomRef} args={[2.5, 4.5, 64]} />
      <meshBasicMaterial 
        map={ringTex}
        alphaMap={alphaTex}
        transparent={true}
        side={THREE.DoubleSide}
        opacity={0.9}
        color="#ffffff"
      />
    </mesh>
  );
}

function PlanetMesh({ planet }: { planet: PlanetData }) {
  const texture = useTexture(planet.textureUrl);
  
  return (
    <mesh>
      <sphereGeometry args={[2, 64, 64]} />
      <meshStandardMaterial 
        map={texture} 
        color="#ffffff"
        roughness={0.6}
        metalness={0.1}
      />
    </mesh>
  );
}

function PlanetFallback({ planet }: { planet: PlanetData }) {
  return (
    <mesh>
      <sphereGeometry args={[2, 64, 64]} />
      <meshStandardMaterial 
        color={planet.color}
        roughness={0.8}
        metalness={0.2}
      />
    </mesh>
  );
}

function Planet({ planet }: { planet: PlanetData }) {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += planet.rotationSpeed;
    }
  });

  // Animating scale/rotation briefly when planet changes using GSAP
  useGSAP(() => {
    if (meshRef.current) {
      gsap.from(meshRef.current.scale, {
        x: 0.8,
        y: 0.8,
        z: 0.8,
        duration: 1.5,
        ease: 'power3.out'
      });
    }
  }, [planet.id]);

  return (
    <group ref={meshRef}>
      {/* Main Planet Mesh with Suspense */}
      <Suspense fallback={<PlanetFallback planet={planet} />}>
        <PlanetMesh planet={planet} />
      </Suspense>

      {/* Atmosphere Glow Mesh */}
      <mesh scale={1.03}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshBasicMaterial 
          color={planet.color}
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Rings for Saturn */}
      {planet.id === 'saturn' && (
        <Suspense fallback={null}>
          <SaturnRings />
        </Suspense>
      )}
    </group>
  );
}

function CameraRig({ planetId, isOrbitalView }: { planetId: string, isOrbitalView: boolean }) {
  const { camera } = useThree();

  useGSAP(() => {
    if (isOrbitalView) {
      // Move camera to center view for orbital viewing
      gsap.to(camera.position, {
        x: 0,
        y: 0,
        z: 4.5,
        duration: 2.5,
        ease: "power3.inOut"
      });
    } else {
      // Return to cinematic side view
      gsap.to(camera.position, { 
        x: 2.5, 
        y: 0, 
        z: 5.5, 
        duration: 2.5, 
        ease: "power2.inOut" 
      });
    }
  }, [planetId, isOrbitalView]);

  return null;
}

// Need useThree for camera access in rig
import { useThree } from '@react-three/fiber';

export default function PlanetScene({ activePlanet, isOrbitalView }: { activePlanet: PlanetData, isOrbitalView?: boolean }) {
  return (
    <Canvas
      camera={{ position: [2.5, 0, 5.5], fov: 45 }}
      gl={{ antialias: true, alpha: false, toneMapping: THREE.ACESFilmicToneMapping }}
    >
      <color attach="background" args={['#020204']} />
      
      <ambientLight intensity={0.1} />
      <directionalLight position={[10, 5, 2]} intensity={2.0} color="#fffcf5" />
      {/* Slight rim light for cinematic feel */}
      <pointLight position={[-8, -5, -8]} intensity={0.3} color={activePlanet.color} />

      <CameraRig planetId={activePlanet.id} isOrbitalView={isOrbitalView || false} />

      <Stars radius={200} depth={100} count={12000} factor={6} saturation={0.5} fade speed={1.5} />
      
      <group position={[0, 0, 0]}>
         <Planet planet={activePlanet} />
      </group>

      <EffectComposer>
        <Bloom 
          luminanceThreshold={0.5} 
          luminanceSmoothing={0.9} 
          intensity={0.25} 
          mipmapBlur 
        />
      </EffectComposer>
      
      {/* Allows users to zoom/pan when in orbital view */}
      <OrbitControls 
        enableZoom={isOrbitalView} 
        enablePan={isOrbitalView} 
        autoRotate={isOrbitalView}
        autoRotateSpeed={0.8}
        minDistance={2.5}
        maxDistance={20}
      />
    </Canvas>
  );
}
