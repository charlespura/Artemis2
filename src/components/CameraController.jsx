import { OrbitControls, PerspectiveCamera, useScroll } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { clamp } from '../lib/missionMath';

export function CameraController({ preferences }) {
  const scroll = useScroll();
  const controlsRef = useRef(null);
  const target = useRef(new THREE.Vector3());
  const { camera } = useThree();

  const cameraPath = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-16, 4, 22),
        new THREE.Vector3(-6, 3, 18),
        new THREE.Vector3(0, 10, 12),
        new THREE.Vector3(10, 8, 18),
        new THREE.Vector3(24, 8, 26),
        new THREE.Vector3(10, 3, 28),
        new THREE.Vector3(-4, 2, 20),
        new THREE.Vector3(-22, 6, 12),
        new THREE.Vector3(-10, 2, 6),
        new THREE.Vector3(0, 6, 14),
        new THREE.Vector3(0, 3, 12),
      ]),
    [],
  );

  const lookPath = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 5, 0),
        new THREE.Vector3(0, 12, 0),
        new THREE.Vector3(0, 18, 0),
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(20, 0, 0),
        new THREE.Vector3(6, 0, 0),
        new THREE.Vector3(-12, 0, -8),
        new THREE.Vector3(-36, -2, 0),
        new THREE.Vector3(-8, 0, 0),
        new THREE.Vector3(0, 4, 0),
        new THREE.Vector3(0, 0, 0),
      ]),
    [],
  );

  useFrame((state, delta) => {
    const progress = clamp(scroll.offset * preferences.timeScale, 0, 1);
    const point = cameraPath.getPointAt(progress);
    const lookAtPoint = lookPath.getPointAt(progress);
    const drift = Math.sin(state.clock.elapsedTime * 0.17) * 0.55;
    const cameraShake = progress > 0.1 && progress < 0.23 ? 0.18 : progress > 0.9 && progress < 0.97 ? 0.08 : 0;

    target.current.lerp(lookAtPoint, 1 - Math.exp(-delta * 3.6));
    camera.position.lerp(
      point.clone().add(new THREE.Vector3(drift * 0.4, cameraShake * Math.sin(state.clock.elapsedTime * 36), drift)),
      1 - Math.exp(-delta * 3.2),
    );
    camera.lookAt(target.current);
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 2, 12]} fov={42} />
      <OrbitControls
        ref={controlsRef}
        enabled={preferences.freeLook}
        enablePan={false}
        enableZoom={false}
        rotateSpeed={0.55}
        minPolarAngle={Math.PI * 0.2}
        maxPolarAngle={Math.PI * 0.8}
      />
    </>
  );
}
