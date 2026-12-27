// Rebuild after fixing the Actions dependency setup.
import React from 'react';
import {AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

// Os arquivos ficam em public/baki/. Novos personagens podem ser adicionados aqui.
const characters = [
  'baki/1000771260.png',
  'baki/1000771261.png',
];

const FRAMES_PER_CHARACTER = 225;

const Character: React.FC<{src: string}> = ({src}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, FRAMES_PER_CHARACTER], [1.04, 1.16], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: '#050505', justifyContent: 'center', alignItems: 'center'}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.22) brightness(.72)', transform: `scale(${scale})`}} />
      <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(0,0,0,.88), transparent 48%, rgba(0,0,0,.35))'}} />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 180px 65px rgba(0,0,0,.85)'}} />
    </AbsoluteFill>
  );
};

export const BakiLineup: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#050505'}}>
    {characters.map((src, i) => (
      <Sequence key={src} from={i * FRAMES_PER_CHARACTER} durationInFrames={FRAMES_PER_CHARACTER}>
        <Character src={src} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
