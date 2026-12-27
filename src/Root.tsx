import React from 'react';
import {Composition} from 'remotion';
import {BakiLineup} from './BakiLineup';

export const Root: React.FC = () => (
  <Composition
    id="BakiLineup"
    component={BakiLineup}
    durationInFrames={450}
    fps={30}
    width={1080}
    height={1920}
  />
);