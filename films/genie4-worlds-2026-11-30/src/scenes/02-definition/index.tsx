import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Base,BigType,C,Clip,ClipRun,Cue,Label,Rule,enter} from '../../shared';
import {at,F} from '../../timeline';
const S=52.10;const q=(p:string)=>F(at(p,S)-S);
export const Scene02:React.FC=()=>{const f=useCurrentFrame();const split=enter(f,q('A finished piece of footage'),24);return <Base n="02" chapter="Not playback — generation">
  <div style={{position:'absolute',left:80,top:120,width:760,height:730,transform:`translateX(${(1-split)*-120}px)`,opacity:split}}><Clip src="g3-consistency-01.mp4" style={{inset:0}}/><div style={{position:'absolute',inset:0,border:`2px solid ${C.fog}`}}/><Label x={28} y={28}>FINISHED VIDEO</Label></div>
  <div style={{position:'absolute',right:80,top:120,width:920,height:730,transform:`translateX(${(1-split)*120}px)`,opacity:split}}><ClipRun clips={['g4-motorcycle-02.mp4','g4-dragon-02.mp4','g4-crane-02.mp4','g4-balloon-02.mp4','g4-island-piano-02.mp4','g4-magician-02.mp4','g4-train-station-02.mp4','g4-stained-glass-02.mp4']} inset={0}/><Label x={28} y={28} accent>GENERATED NOW</Label></div>
  <BigType top={800} left={110} size={66} width={1650} atFrame={q("So let's start")}>THE DIFFERENCE IS WHAT HAPPENS AFTER YOU PRESS A KEY.</BigType>
  <Cue from={q('A normal AI video generator')} to={q('You press a key')} y={900} size={36}>A clip plays the next frame. A world model invents it.</Cue>
  <Rule x={860} y={485} width={120} start={q('A world model does something different')}/>
</Base>};

