import { Scroll, useScroll } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { missionStages } from '../data/missionStages';
import { getActiveStage } from '../lib/missionMath';

export function UIOverlay({ preferences, handlers }) {
  const scroll = useScroll();
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const lastCommitted = useRef(0);

  useFrame((state) => {
    progressRef.current = THREE.MathUtils.damp(progressRef.current, scroll.offset, 6, state.clock.getDelta());
    if (Math.abs(progressRef.current - lastCommitted.current) > 0.0025) {
      lastCommitted.current = progressRef.current;
      setProgress(progressRef.current);
    }
  });

  const activeStage = useMemo(() => getActiveStage(missionStages, progress), [progress]);

  return (
    <Scroll html>
      <div className="overlay">
        <motion.div
          className="headline-block"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <p className="eyebrow">Artemis II Mission Experience</p>
          <h1>{activeStage.title}</h1>
          <p className="description">{activeStage.description}</p>
        </motion.div>

        <div className="hud">
          <div className="progress-track">
            <div className="progress-bar" style={{ transform: `scaleX(${progress})` }} />
          </div>
          <div className="stage-row">
            {missionStages.map((stage) => (
              <span key={stage.id} className={stage.id === activeStage.id ? 'stage-pill is-active' : 'stage-pill'}>
                {stage.label}
              </span>
            ))}
          </div>
        </div>

        <div className="control-panel">
          <button type="button" onClick={handlers.toggleRealisticMode}>
            {preferences.realisticMode ? 'Realistic' : 'Simplified'}
          </button>
          <button type="button" onClick={handlers.toggleFreeLook}>
            {preferences.freeLook ? 'Lock Camera' : 'Free Look'}
          </button>
          <button type="button" onClick={handlers.togglePovMode}>
            {preferences.povMode ? 'Exterior Cam' : 'Astronaut POV'}
          </button>
          <button type="button" onClick={handlers.toggleAudio}>
            {preferences.audioEnabled ? 'Mute Audio' : 'Enable Audio'}
          </button>
          <label>
            <span>Time Scale</span>
            <input
              type="range"
              min="0.75"
              max="1.4"
              step="0.05"
              value={preferences.timeScale}
              onChange={(event) => handlers.setTimeScale(event.target.value)}
            />
          </label>
        </div>

        <div className="hint-block">
          <p>Scroll to advance mission time. Free look is most useful during deep space cruise.</p>
        </div>
      </div>
    </Scroll>
  );
}
