import { motion } from 'framer-motion';
import { useMemo } from 'react';
import * as THREE from 'three';
import { missionStages } from '../data/missionStages';
import { getActiveStage } from '../lib/missionMath';

function getStageStatus(index, activeIndex) {
  if (index < activeIndex) return 'complete';
  if (index === activeIndex) return 'active';
  return 'upcoming';
}

export function UIOverlay({ progress, preferences, handlers, isPlaying }) {
  const activeStage = useMemo(() => getActiveStage(missionStages, progress), [progress]);
  const activeStageIndex = useMemo(
    () => missionStages.findIndex((stage) => stage.id === activeStage.id),
    [activeStage],
  );
  const missionPercent = Math.round(progress * 100);
  const stagePercent = Math.round(
    THREE.MathUtils.clamp(
      ((progress - activeStage.range[0]) / (activeStage.range[1] - activeStage.range[0])) * 100,
      0,
      100,
    ),
  );

  return (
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
        <div className="headline-metrics">
          <span>Mission Progress {missionPercent}%</span>
          <span>Stage {activeStageIndex + 1} / {missionStages.length}</span>
          <span>{stagePercent}% through this phase</span>
        </div>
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
        <button type="button" onClick={handlers.togglePlayback}>
          {isPlaying ? 'Pause Mission' : 'Play Mission'}
        </button>
        <button type="button" onClick={handlers.restartMission}>
          Restart Mission
        </button>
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

      <div className="mission-log">
        <div className="mission-log-header">
          <p className="mission-log-title">Mission Timeline</p>
          <p className="mission-log-subtitle">Click a phase to jump there.</p>
        </div>
        <div className="mission-log-list">
          {missionStages.map((stage, index) => {
            const stageStatus = getStageStatus(index, activeStageIndex);

            return (
              <button
                type="button"
                key={stage.id}
                className={`mission-log-item is-${stageStatus}`}
                onClick={() => handlers.jumpToStage(index)}
              >
                <span className="mission-log-index">{String(index + 1).padStart(2, '0')}</span>
                <div className="mission-log-copy">
                  <strong>{stage.label}</strong>
                  <span>{stage.title}</span>
                </div>
                <span className="mission-log-status">
                  {stageStatus === 'complete' ? 'Done' : stageStatus === 'active' ? 'Now' : 'Next'}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mission-log-footer">
          <p>
            The mission runs automatically from launch to splashdown. Click any timeline phase to jump there instantly.
          </p>
        </div>
      </div>

      {progress > 0.97 && (
        <div className="ending-banner">
          <p className="eyebrow">Mission Complete</p>
          <h2>Astronauts Back On Earth</h2>
          <p>Orion has returned safely to Earth after splashdown in the Pacific.</p>
        </div>
      )}
    </div>
  );
}
