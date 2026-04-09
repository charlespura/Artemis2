import { Line } from '@react-three/drei';
import { useMemo } from 'react';
import * as THREE from 'three';

export function TrajectoryLine() {
  const points = useMemo(
    () => [
      new THREE.Vector3(8, 0, -4),
      new THREE.Vector3(1, 1, -10),
      new THREE.Vector3(-10, 2, -12),
      new THREE.Vector3(-20, 0, -8),
      new THREE.Vector3(-10, 1, 3),
      new THREE.Vector3(5, 1, 8),
    ],
    [],
  );

  return <Line points={points} color="#77b6ff" lineWidth={1} transparent opacity={0.6} dashed dashScale={22} />;
}
