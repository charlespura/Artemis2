import { useEffect, useRef } from 'react';

function createNoiseBuffer(context) {
  const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
  const channel = buffer.getChannelData(0);

  for (let index = 0; index < channel.length; index += 1) {
    channel[index] = Math.random() * 2 - 1;
  }

  return buffer;
}

export function MissionAudio({ enabled, progress }) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (!enabled) {
      audioRef.current?.master?.gain.cancelScheduledValues(0);
      audioRef.current?.master?.gain.setTargetAtTime(0, audioRef.current.context.currentTime, 0.15);
      return undefined;
    }

    if (!audioRef.current) {
      const context = new (window.AudioContext || window.webkitAudioContext)();
      const master = context.createGain();
      const rumble = context.createOscillator();
      const reentry = context.createOscillator();
      const noise = context.createBufferSource();
      const noiseFilter = context.createBiquadFilter();
      const rumbleGain = context.createGain();
      const reentryGain = context.createGain();
      const noiseGain = context.createGain();

      master.gain.value = 0;
      rumble.type = 'sawtooth';
      rumble.frequency.value = 32;
      reentry.type = 'triangle';
      reentry.frequency.value = 84;
      noise.buffer = createNoiseBuffer(context);
      noise.loop = true;
      noiseFilter.type = 'lowpass';
      noiseFilter.frequency.value = 520;
      rumbleGain.gain.value = 0;
      reentryGain.gain.value = 0;
      noiseGain.gain.value = 0;

      rumble.connect(rumbleGain);
      reentry.connect(reentryGain);
      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      rumbleGain.connect(master);
      reentryGain.connect(master);
      noiseGain.connect(master);
      master.connect(context.destination);

      rumble.start();
      reentry.start();
      noise.start();

      audioRef.current = { context, master, rumbleGain, reentryGain, noiseGain };
    }

    audioRef.current.context.resume();
    audioRef.current.master.gain.setTargetAtTime(0.28, audioRef.current.context.currentTime, 0.2);

    return () => {
      if (!enabled && audioRef.current) {
        audioRef.current.master.gain.setTargetAtTime(0, audioRef.current.context.currentTime, 0.1);
      }
    };
  }, [enabled]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const { context, rumbleGain, reentryGain, noiseGain } = audio;
    const launchLevel = progress > 0.05 && progress < 0.23 ? 0.18 : 0.02;
    const cruiseLevel = progress > 0.48 && progress < 0.88 ? 0.008 : 0;
    const reentryLevel = progress > 0.9 && progress < 0.97 ? 0.22 : 0;

    rumbleGain.gain.setTargetAtTime(launchLevel, context.currentTime, 0.2);
    noiseGain.gain.setTargetAtTime(cruiseLevel + reentryLevel * 0.45, context.currentTime, 0.2);
    reentryGain.gain.setTargetAtTime(reentryLevel, context.currentTime, 0.15);
  }, [progress]);

  return null;
}
