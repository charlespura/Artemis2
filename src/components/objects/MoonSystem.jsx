import { useMemo } from 'react';
import * as THREE from 'three';

function createMoonTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const context = canvas.getContext('2d');
  context.fillStyle = '#7a7d82';
  context.fillRect(0, 0, canvas.width, canvas.height);

  for (let index = 0; index < 4000; index += 1) {
    const radius = Math.random() * 18 + 3;
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fillStyle = `rgba(${140 + Math.random() * 40}, ${140 + Math.random() * 40}, ${140 + Math.random() * 40}, 0.24)`;
    context.fill();
  }

  return new THREE.CanvasTexture(canvas);
}

export function MoonSystem({ progress }) {
  const texture = useMemo(() => createMoonTexture(), []);
  const scale = progress < 0.65 ? 0.001 : THREE.MathUtils.lerp(0.6, 4.8, THREE.MathUtils.smoothstep(progress, 0.65, 0.85));

  return (
    <group position={[-40 + progress * 30, 2 - progress * 2, -16 + progress * 10]}>
      <mesh scale={scale}>
        <sphereGeometry args={[5, 72, 72]} />
        <meshStandardMaterial map={texture} roughness={1} metalness={0.02} />
      </mesh>
    </group>
  );
}
