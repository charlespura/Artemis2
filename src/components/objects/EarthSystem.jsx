import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { AtmosphereShell } from '../effects/AtmosphereShell';

function createNightLightsTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, '#071a3d');
  gradient.addColorStop(0.55, '#102c63');
  gradient.addColorStop(1, '#030915');
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);

  for (let index = 0; index < 2200; index += 1) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const alpha = Math.random() * 0.8;
    context.fillStyle = `rgba(255, ${180 + Math.random() * 55}, 90, ${alpha})`;
    context.fillRect(x, y, Math.random() * 3 + 1, Math.random() * 3 + 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function EarthSystem({ progress }) {
  const earthRef = useRef(null);
  const cloudsRef = useRef(null);
  const map = useMemo(() => createNightLightsTexture(), []);

  useFrame((_, delta) => {
    if (earthRef.current) earthRef.current.rotation.y += delta * 0.05;
    if (cloudsRef.current) cloudsRef.current.rotation.y += delta * 0.06;
  });

  return (
    <group position={[16 - progress * 34, progress > 0.9 ? -6 : 0, -18 + progress * 12]}>
      <mesh ref={earthRef} castShadow receiveShadow>
        <sphereGeometry args={[6, 96, 96]} />
        <meshStandardMaterial map={map} roughness={1} metalness={0} emissive="#2f7cff" emissiveIntensity={0.18} />
      </mesh>
      <mesh ref={cloudsRef} scale={1.02}>
        <sphereGeometry args={[6, 64, 64]} />
        <meshStandardMaterial color="#a9d7ff" transparent opacity={0.12} depthWrite={false} />
      </mesh>
      <AtmosphereShell opacity={progress < 0.3 ? 0.48 : 0.22} />
    </group>
  );
}
