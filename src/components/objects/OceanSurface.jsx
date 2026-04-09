import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

export function OceanSurface() {
  const meshRef = useRef(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.material.normalScale.setScalar(0.5 + Math.sin(state.clock.elapsedTime * 0.7) * 0.08);
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]} receiveShadow>
      <planeGeometry args={[240, 240, 128, 128]} />
      <meshPhysicalMaterial color="#124d78" roughness={0.18} metalness={0.04} transmission={0.02} clearcoat={0.6} />
    </mesh>
  );
}
