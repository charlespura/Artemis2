import { Float, Html, Scroll, useScroll } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { missionStages } from '../data/missionStages';
import { getActiveStage, stageProgress } from '../lib/missionMath';
import { CameraController } from './CameraController';
import { MissionAudio } from './audio/MissionAudio';
import { PostEffects } from './effects/PostEffects';
import { SpaceBackdrop } from './effects/SpaceBackdrop';
import { GpuParticles } from './effects/GpuParticles';
import { EarthSystem } from './objects/EarthSystem';
import { LaunchPad } from './objects/LaunchPad';
import { MoonSystem } from './objects/MoonSystem';
import { OceanSurface } from './objects/OceanSurface';
import { OrionCraft } from './objects/OrionCraft';
import { RocketStack } from './objects/RocketStack';
import { TrajectoryLine } from './objects/TrajectoryLine';

function SceneLighting({ progress }) {
  return (
    <>
      <ambientLight intensity={progress < 0.2 ? 0.22 : 0.08} />
      <directionalLight
        castShadow
        position={[40, 24, 12]}
        intensity={progress > 0.65 ? 2.2 : 1.6}
        color={progress > 0.9 ? '#ffb77a' : '#ffffff'}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[0, 4, 2]} intensity={progress > 0.1 && progress < 0.22 ? 26 : 0} color="#ff7f2a" distance={28} />
      <pointLight position={[0, 1, 0]} intensity={progress > 0.9 && progress < 0.97 ? 12 : 0} color="#ff6a2d" distance={20} />
    </>
  );
}

function MissionScene({ preferences, progress }) {
  const stage = getActiveStage(missionStages, progress);
  const preLaunchAmount = stageProgress(progress, [0, 0.15]);
  const deepSpaceVisible = progress > 0.48 && progress < 0.92;
  const splashdownVisible = progress > 0.965;
  const launchFire = progress > 0.1 && progress < 0.24;
  const reentryFire = progress > 0.9 && progress < 0.97;

  return (
    <>
      <SceneLighting progress={progress} />
      <SpaceBackdrop reducedEffects={!preferences.realisticMode} />
      <EarthSystem progress={progress} />
      <MoonSystem progress={progress} />

      {progress < 0.24 && <LaunchPad />}
      <RocketStack progress={progress} />

      <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.8} enabled={deepSpaceVisible}>
        <OrionCraft progress={progress} povMode={preferences.povMode} />
      </Float>

      {(progress > 0.4 && progress < 0.9) && <TrajectoryLine />}

      {launchFire && (
        <group position={[0, 0.2 + progress * 20, 0]}>
          <GpuParticles count={preferences.realisticMode ? 240 : 120} spread={[3, 12, 3]} active color="#ff872b" />
        </group>
      )}

      {reentryFire && (
        <group position={[0, 2.5, 0]}>
          <GpuParticles count={preferences.realisticMode ? 180 : 90} spread={[2, 6, 2]} active color="#ff5c26" />
        </group>
      )}

      {splashdownVisible && (
        <>
          <OceanSurface />
          <group position={[0, 0, 0]}>
            <mesh position={[0, 0.2, 0]} castShadow>
              <cylinderGeometry args={[0.8, 1.1, 1.4, 6]} />
              <meshStandardMaterial color="#d8c4a1" roughness={0.56} metalness={0.12} />
            </mesh>
            <mesh position={[-2.2, 4.2, 0]}>
              <capsuleGeometry args={[0.04, 4.6, 4, 8]} />
              <meshStandardMaterial color="#f3f1ed" />
            </mesh>
            <mesh position={[2.2, 4.2, 0]}>
              <capsuleGeometry args={[0.04, 4.6, 4, 8]} />
              <meshStandardMaterial color="#f3f1ed" />
            </mesh>
            <mesh position={[0, 5.3, 0]}>
              <sphereGeometry args={[1.8, 24, 24]} />
              <meshStandardMaterial color="#f7f5ef" />
            </mesh>
          </group>
        </>
      )}

      {progress < 0.1 && (
        <Html position={[-5, 8, 0]} center distanceFactor={12}>
          <div className="world-tag">Launch Complex 39B</div>
        </Html>
      )}

      {progress > 0.32 && progress < 0.41 && (
        <Html position={[0, 10, 0]} center distanceFactor={12}>
          <div className="telemetry-card">
            <span>Crew: 4</span>
            <span>Orbit: Stable</span>
            <span>Systems: Nominal</span>
          </div>
        </Html>
      )}

      {progress > 0.73 && progress < 0.85 && (
        <Html position={[-24, 6, 0]} center distanceFactor={10}>
          <div className="world-tag">Earthrise</div>
        </Html>
      )}

      <mesh position={[0, -0.8 + preLaunchAmount * -10, -14]} receiveShadow>
        <planeGeometry args={[180, 180]} />
        <meshStandardMaterial
          color={stage.id === 'pre-launch' || stage.id === 'launch' ? '#05070d' : deepSpaceVisible ? '#05070a' : '#0a1420'}
          transparent
          opacity={stage.id === 'splashdown' ? 0 : 1}
        />
      </mesh>
    </>
  );
}

export function SceneManager({ preferences }) {
  const scroll = useScroll();
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const lastCommitted = useRef(0);

  useFrame((state) => {
    const targetProgress = THREE.MathUtils.clamp(scroll.offset, 0, 1);
    progressRef.current = THREE.MathUtils.damp(progressRef.current, targetProgress, 6, state.clock.getDelta());
    if (Math.abs(progressRef.current - lastCommitted.current) > 0.0025) {
      lastCommitted.current = progressRef.current;
      setProgress(progressRef.current);
    }
  });

  return (
    <>
      <MissionAudio enabled={preferences.audioEnabled} progress={progress} />
      <CameraController preferences={preferences} />
      <Scroll>
        <MissionScene preferences={preferences} progress={progress} />
      </Scroll>
      <PostEffects realisticMode={preferences.realisticMode} />
    </>
  );
}
