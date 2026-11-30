import React from 'react';
import {Composition} from 'remotion';
import {Genie4WorldsFilm} from './film';

export const Root: React.FC = () => (
  <Composition
    id="Genie4Worlds"
    component={Genie4WorldsFilm}
    durationInFrames={20789}
    fps={30}
    width={1920}
    height={1080}
  />
);
