import { Clone, useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { assetManifest } from '../../config/assetManifest';

function RocketModel() {
  const gltf = useGLTF(assetManifest.slsModel);
  return <Clone object={gltf.scene} scale={2.4} />;
}

function RocketPrimitive({ boosterDrop }) {
  return (
    <>
      <mesh castShadow position={[0, 8, 0]}>
        <cylinderGeometry args={[0.65, 0.85, 16, 32]} />
        <meshStandardMaterial color="#eceff6" roughness={0.38} metalness={0.15} />
      </mesh>

      <mesh castShadow position={[0, 16.7, 0]}>
        <coneGeometry args={[0.7, 2.6, 32]} />
        <meshStandardMaterial color="#f5f7fa" roughness={0.28} metalness={0.12} />
      </mesh>

      <mesh castShadow position={[-1.2 - boosterDrop * 2.4, 7.2 - boosterDrop * 10, 0]}>
        <cylinderGeometry args={[0.35, 0.42, 12, 24]} />
        <meshStandardMaterial color="#dfe4ef" roughness={0.46} metalness={0.12} />
      </mesh>

      <mesh castShadow position={[1.2 + boosterDrop * 2.4, 7.2 - boosterDrop * 10, 0]}>
        <cylinderGeometry args={[0.35, 0.42, 12, 24]} />
        <meshStandardMaterial color="#dfe4ef" roughness={0.46} metalness={0.12} />
      </mesh>
    </>
  );
}

export function RocketStack({ progress }) {
  const group = useRef(null);
  const ascent = THREE.MathUtils.smoothstep(progress, 0.12, 0.3);
  const boosterDrop = THREE.MathUtils.smoothstep(progress, 0.23, 0.3);
  const visible = progress < 0.42;

  useFrame((state) => {
    if (!group.current) return;
    group.current.position.y = ascent * 58;
    group.current.position.z = -ascent * 10;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 2.5) * 0.01 * ascent;
  });

  if (!visible) return null;

  return (
    <group ref={group} position={[0, 3.2, 0]}>
      {assetManifest.slsModel ? <RocketModel /> : <RocketPrimitive boosterDrop={boosterDrop} />}

      <mesh receiveShadow position={[0, -0.2, 0]} scale={[3.4, 0.4, 3.4]}>
        <cylinderGeometry args={[1, 1, 1, 6]} />
        <meshStandardMaterial color="#313847" roughness={0.9} />
      </mesh>
    </group>
  );
}
