import React from 'react';
import {Composition} from 'remotion';
import {NeuralinkPivotalFilm} from './film';

export const Root: React.FC = () => (
  <Composition
    id="NeuralinkPivotal"
    component={NeuralinkPivotalFilm}
    durationInFrames={3020}
    fps={30}
    width={1920}
    height={1080}
  />
);
