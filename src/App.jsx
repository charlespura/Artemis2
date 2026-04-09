import { useMemo, useState } from 'react';
import { ArtemisExperience } from './components/ArtemisExperience';

export default function App() {
  const [preferences, setPreferences] = useState({
    realisticMode: true,
    freeLook: false,
    povMode: false,
    audioEnabled: false,
    timeScale: 1,
  });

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
    }),
    [],
  );

  return <ArtemisExperience preferences={preferences} handlers={handlers} />;
}
