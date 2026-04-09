import { shaderMaterial } from '@react-three/drei';
import { extend, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

const AtmosphereMaterial = shaderMaterial(
  { uColor: new THREE.Color('#55aaff'), uPower: 2.4, uOpacity: 0.5 },
  `
    varying vec3 vNormal;
    varying vec3 vViewDir;

    void main() {
      vec4 worldPosition = modelMatrix * vec4(position, 1.0);
      vNormal = normalize(normalMatrix * normal);
      vViewDir = normalize(cameraPosition - worldPosition.xyz);
      gl_Position = projectionMatrix * viewMatrix * worldPosition;
    }
  `,
  `
    uniform vec3 uColor;
    uniform float uPower;
    uniform float uOpacity;
    varying vec3 vNormal;
    varying vec3 vViewDir;

    void main() {
      float fresnel = pow(1.0 - abs(dot(vNormal, vViewDir)), uPower);
      gl_FragColor = vec4(uColor, fresnel * uOpacity);
    }
  `,
);

extend({ AtmosphereMaterial });

export function AtmosphereShell({ color = '#55aaff', opacity = 0.35, scale = 1.06 }) {
  const materialRef = useRef(null);

  useFrame(() => {
    if (materialRef.current) {
      materialRef.current.uOpacity = opacity;
    }
  });

  return (
    <mesh scale={scale}>
      <sphereGeometry args={[1, 64, 64]} />
      <atmosphereMaterial ref={materialRef} transparent side={THREE.BackSide} uColor={new THREE.Color(color)} />
    </mesh>
  );
}
