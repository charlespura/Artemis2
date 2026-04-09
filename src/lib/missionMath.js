import * as THREE from 'three';

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function inverseLerp(min, max, value) {
  if (min === max) return 0;
  return clamp((value - min) / (max - min), 0, 1);
}

export function smoothRange(value, start, end) {
  return THREE.MathUtils.smoothstep(value, start, end);
}

export function stageProgress(value, range) {
  return inverseLerp(range[0], range[1], value);
}

export function getActiveStage(stages, value) {
  return stages.find((stage) => value >= stage.range[0] && value <= stage.range[1]) ?? stages[0];
}

export function blend(a, b, t) {
  return THREE.MathUtils.lerp(a, b, t);
}
