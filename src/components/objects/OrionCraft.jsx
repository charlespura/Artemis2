import { Clone, useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { assetManifest } from '../../config/assetManifest';

function OrionModel() {
  const gltf = useGLTF(assetManifest.orionModel);
  return <Clone object={gltf.scene} scale={2.2} />;
}

function OrionPrimitive({ progress }) {
  return (
    <>
      <mesh castShadow>
        <cylinderGeometry args={[0.92, 1.35, 2.1, 6]} />
        <meshStandardMaterial color="#d7d1c0" roughness={0.52} metalness={0.28} />
      </mesh>
      <mesh position={[0, 1.36, 0]} castShadow>
        <coneGeometry args={[0.85, 1.4, 6]} />
        <meshStandardMaterial color="#c49765" roughness={0.66} metalness={0.08} />
      </mesh>
      <mesh position={[0, -1.4, 0]} castShadow>
        <cylinderGeometry args={[1.5, 1.1, 0.5, 24]} />
        <meshStandardMaterial color="#5e6577" roughness={0.58} metalness={0.34} />
      </mesh>
      <mesh position={[0, -1.7, 0]}>
        <torusGeometry args={[0.45, 0.12, 12, 24]} />
        <meshStandardMaterial emissive="#ff7d33" emissiveIntensity={progress > 0.4 && progress < 0.5 ? 4.2 : 0.1} color="#1b1d24" />
      </mesh>
    </>
  );
}

export function OrionCraft({ progress, povMode }) {
  const group = useRef(null);
  const separation = THREE.MathUtils.smoothstep(progress, 0.3, 0.45);
  const lunarTravel = THREE.MathUtils.smoothstep(progress, 0.45, 0.9);

  useFrame((state) => {
    if (!group.current) return;
    group.current.position.set(4 - separation * 22, 1.5 + Math.sin(state.clock.elapsedTime * 0.35) * 0.4, -2 - lunarTravel * 10);
    group.current.rotation.y = state.clock.elapsedTime * 0.2;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.18) * 0.08;
  });

  return (
    <group ref={group} scale={povMode ? 2.2 : 1}>
      {assetManifest.orionModel ? <OrionModel /> : <OrionPrimitive progress={progress} />}
    </group>
  );
}
