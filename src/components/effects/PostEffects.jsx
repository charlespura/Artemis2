import { Bloom, ChromaticAberration, DepthOfField, EffectComposer, Noise, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';

export function PostEffects({ realisticMode }) {
  return (
    <EffectComposer multisampling={0}>
      <Bloom mipmapBlur intensity={realisticMode ? 1.2 : 0.7} luminanceThreshold={0.25} />
      <DepthOfField focusDistance={0.02} focalLength={0.025} bokehScale={1.8} height={360} />
      <Noise opacity={realisticMode ? 0.05 : 0.02} />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={[realisticMode ? 0.0004 : 0.00015, realisticMode ? 0.0007 : 0.0003]}
      />
      <Vignette eskil={false} offset={0.15} darkness={0.9} />
    </EffectComposer>
  );
}
