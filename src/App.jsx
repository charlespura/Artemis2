import { useEffect, useMemo, useRef, useState } from 'react';
import { missionStages } from './data/missionStages';
import { ArtemisExperience } from './components/ArtemisExperience';

const MISSION_DURATION_SECONDS = 70;

export default function App() {
  const [missionProgress, setMissionProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [preferences, setPreferences] = useState({
    realisticMode: true,
    freeLook: false,
    povMode: false,
    audioEnabled: false,
    timeScale: 1,
  });
  const lastFrameRef = useRef(null);

  useEffect(() => {
    let frameId = null;

    const tick = (timestamp) => {
      if (lastFrameRef.current == null) {
        lastFrameRef.current = timestamp;
      }

      const deltaSeconds = (timestamp - lastFrameRef.current) / 1000;
      lastFrameRef.current = timestamp;

      if (isPlaying) {
        setMissionProgress((current) => {
          const next = Math.min(current + (deltaSeconds / MISSION_DURATION_SECONDS) * preferences.timeScale, 1);

          if (next >= 1) {
            setIsPlaying(false);
          }

          return next;
        });
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      lastFrameRef.current = null;
    };
  }, [isPlaying, preferences.timeScale]);

  const handlers = useMemo(
    () => ({
      toggleRealisticMode: () =>
        setPreferences((state) => ({
          ...state,
          realisticMode: !state.realisticMode,
        })),
      toggleFreeLook: () =>
        setPreferences((state) => ({
          ...state,
          freeLook: !state.freeLook,
        })),
      togglePovMode: () =>
        setPreferences((state) => ({
          ...state,
          povMode: !state.povMode,
        })),
      toggleAudio: () =>
        setPreferences((state) => ({
          ...state,
          audioEnabled: !state.audioEnabled,
        })),
      setTimeScale: (value) =>
        setPreferences((state) => ({
          ...state,
          timeScale: Number(value),
        })),
      togglePlayback: () =>
        setIsPlaying((state) => !state),
      restartMission: () => {
        setMissionProgress(0);
        setIsPlaying(true);
        lastFrameRef.current = null;
      },
      jumpToStage: (index) => {
        const stage = missionStages[index];
        if (!stage) return;
        setMissionProgress(stage.range[0]);
        setIsPlaying(true);
        lastFrameRef.current = null;
      },
    }),
    [],
  );

  return (
    <ArtemisExperience
      preferences={preferences}
      handlers={handlers}
      missionProgress={missionProgress}
      isPlaying={isPlaying}
    />
  );
}
