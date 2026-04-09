import { Stars } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

export function SpaceBackdrop({ reducedEffects }) {
  const group = useRef(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.01;
  });

  return (
    <group ref={group}>
      <Stars radius={500} depth={120} count={reducedEffects ? 3000 : 7000} factor={5} fade speed={0.7} />
    </group>
  );
}
