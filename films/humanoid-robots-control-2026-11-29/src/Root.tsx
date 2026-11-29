import React from 'react';
import {Composition} from 'remotion';
import {HumanoidRobotsControlFilm} from './film';

export const Root: React.FC = () => (
  <Composition
    id="HumanoidRobotsControl"
    component={HumanoidRobotsControlFilm}
    durationInFrames={22245}
    fps={30}
    width={1920}
    height={1080}
  />
);
