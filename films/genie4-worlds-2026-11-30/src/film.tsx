import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {F, paragraphRanges} from './timeline';
import {Scene01} from './scenes/01-hook';
import {Scene02} from './scenes/02-definition';
import {Scene03} from './scenes/03-history';
import {Scene04} from './scenes/04-control';
import {Scene05} from './scenes/05-sound';
import {Scene06} from './scenes/06-stack';
import {Scene07} from './scenes/07-training';
import {Scene08} from './scenes/08-access';
import {Scene09} from './scenes/09-compute';
import {Scene10} from './scenes/10-limits';
import {Scene11} from './scenes/11-makers';
import {Scene12} from './scenes/12-drawing';
import {Scene13} from './scenes/13-trust';
import {Scene14} from './scenes/14-fomo';
import {Scene15} from './scenes/15-payoff';
import {Scene16} from './scenes/16-finale';

const scenes=[Scene01,Scene02,Scene03,Scene04,Scene05,Scene06,Scene07,Scene08,Scene09,Scene10,Scene11,Scene12,Scene13,Scene14,Scene15,Scene16];
export const Genie4WorldsFilm:React.FC=()=> <AbsoluteFill>{scenes.map((Comp,i)=>{
  const [start,end]=paragraphRanges[i]; return <Sequence key={i} from={F(start)} durationInFrames={F(end)-F(start)} premountFor={30}><Comp/></Sequence>;
})}</AbsoluteFill>;
