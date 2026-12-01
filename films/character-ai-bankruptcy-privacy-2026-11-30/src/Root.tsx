import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';

export const Root: React.FC = () => (
  <Composition
    id="CharacterAiBankruptcy"
    component={Film}
    durationInFrames={24270}
    fps={30}
    width={1920}
    height={1080}
  />
);
