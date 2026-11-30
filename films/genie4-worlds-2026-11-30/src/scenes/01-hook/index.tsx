import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Base,BigType,C,ClipRun,Cue,Grid,Label,Rule,enter} from '../../shared';
import {at,F} from '../../timeline';
const S=0; const q=(p:string)=>F(at(p,S)-S);
export const Scene01:React.FC=()=>{const f=useCurrentFrame();const fold=enter(f,q('Then last month'),30);return <Base n="01" chapter="A picture becomes a place">
  <Grid/><ClipRun clips={['g2-long-1-01.mp4','g2-structure-01.mp4','g3-location-1-01.mp4','g3-natural-1-01.mp4','g4-stained-glass-01.mp4','g4-train-station-01.mp4','g4-dragon-01.mp4','g4-motorcycle-01.mp4','g4-crane-01.mp4','g4-island-piano-01.mp4','g4-magician-01.mp4','g4-balloon-01.mp4','g4-stained-glass-02.mp4','g4-train-station-02.mp4']} inset={72}/>
  <div style={{position:'absolute',inset:72,border:`${Math.max(2,(1-fold)*34)}px solid ${C.ink}`,transform:`perspective(1200px) rotateY(${(1-fold)*-8}deg) scale(${.9+.1*fold})`}}/>
  <BigType top={120} size={96} atFrame={q('one picture')}>ONE PICTURE.</BigType>
  <BigType top={230} size={96} color={C.lime} atFrame={q('turn it into')}>A WOBBLY VIDEO.</BigType>
  <Cue from={q('Then last month')} to={q('It is not a video')} y={760} size={72}>THEN THE FRAME OPENED.</Cue>
  <Cue from={q('It is not a video')} to={q('Stay until the end')} y={730} size={102} color={C.lime}>THAT IS NOT A VIDEO.</Cue>
  <Cue from={q("Google's own fine print")} to={q('This one is weirder')} y={820} size={58}>THE WORLD FORGETS YOU AFTER ONE MINUTE.</Cue>
  <Label x={1450} y={120} accent start={q('same family of AI')}>GENIE 4</Label><Rule x={110} y={930} width={600} start={q('Stay until the end')}/>
</Base>};

