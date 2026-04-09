import { shaderMaterial } from '@react-three/drei';
import { extend, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const ParticleMaterial = shaderMaterial(
  { uTime: 0, uColor: new THREE.Color('#ff8a2b'), uIntensity: 1 },
  `
    attribute float aScale;
    varying float vScale;
    uniform float uTime;

    void main() {
      vScale = aScale;
      vec3 transformed = position;
      transformed.y += mod(uTime * (0.8 + aScale * 1.2), 12.0);
      vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
      gl_PointSize = aScale * 28.0 * (1.0 / -mvPosition.z);
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  `
    varying float vScale;
    uniform vec3 uColor;
    uniform float uIntensity;

    void main() {
      float d = length(gl_PointCoord - vec2(0.5));
      float alpha = smoothstep(0.5, 0.0, d) * uIntensity;
      gl_FragColor = vec4(uColor, alpha * (0.45 + vScale * 0.35));
    }
  `,
);

extend({ ParticleMaterial });

export function GpuParticles({ count = 160, spread = [2, 8, 2], active = true, color = '#ff8a2b' }) {
  const materialRef = useRef(null);

  const [positions, scales] = useMemo(() => {
    const positionValues = new Float32Array(count * 3);
    const scaleValues = new Float32Array(count);

    for (let index = 0; index < count; index += 1) {
      positionValues[index * 3] = (Math.random() - 0.5) * spread[0];
      positionValues[index * 3 + 1] = Math.random() * spread[1];
      positionValues[index * 3 + 2] = (Math.random() - 0.5) * spread[2];
      scaleValues[index] = Math.random() * 1.1 + 0.3;
    }

    return [positionValues, scaleValues];
  }, [count, spread]);

  useFrame((state) => {
    if (!materialRef.current) return;
    materialRef.current.uTime = state.clock.elapsedTime;
    materialRef.current.uIntensity = active ? 1 : 0;
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
      </bufferGeometry>
      <particleMaterial ref={materialRef} transparent depthWrite={false} uColor={new THREE.Color(color)} />
    </points>
  );
}
