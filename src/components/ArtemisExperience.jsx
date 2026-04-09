import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { SceneManager } from './SceneManager';
import { UIOverlay } from './UIOverlay';

export function ArtemisExperience({ preferences, handlers, missionProgress, isPlaying }) {
  const isReducedDevice = typeof window !== 'undefined' && window.innerWidth < 900;
  const qualityScale = preferences.realisticMode && !isReducedDevice ? 1 : 0.7;

  return (
    <div className="app-shell">
      <Canvas
        dpr={[1, qualityScale * 1.5]}
        gl={{ antialias: !isReducedDevice, alpha: false }}
        camera={{ position: [0, 2, 12], fov: 42, near: 0.1, far: 3000 }}
        shadows={!isReducedDevice}
      >
        <color attach="background" args={['#02030a']} />
        <fog attach="fog" args={['#02030a', 80, 400]} />
        <Suspense fallback={null}>
          <SceneManager preferences={preferences} progress={missionProgress} />
        </Suspense>
      </Canvas>
      <UIOverlay progress={missionProgress} preferences={preferences} handlers={handlers} isPlaying={isPlaying} />
    </div>
  );
}
