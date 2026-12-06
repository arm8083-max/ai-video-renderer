import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Styleframe} from './Styleframes';
import {Film} from './Film';
import {timeline} from './timeline';

const Root: React.FC = () => (
  <>
    <Composition
      id="AI-Agent-Sandbox-Breakouts"
      component={Film}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.round(timeline.duration_sec * 30)}
    />
    {[0, 1, 2, 3, 4, 5].map((frame) => (
      <Composition
        key={frame}
        id={`Styleframe${frame + 1}`}
        component={Styleframe}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={1}
        defaultProps={{variant: frame}}
      />
    ))}
  </>
);

registerRoot(Root);
