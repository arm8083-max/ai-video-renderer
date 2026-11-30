import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Base,BigType,C,Clip,ClipRun,Cue,Label,Meter,enter} from '../../shared';
import {at,F} from '../../timeline';
const S=274.78;const q=(p:string)=>F(at(p,S)-S);
export const Scene07:React.FC=()=>{const f=useCurrentFrame();const loop=enter(f,q('fail as many times'),28);return <Base n="07" chapter="A machine rehearsal room">
  <ClipRun clips={['g3-agent-1-01.mp4','g3-agent-1-02.mp4','g3-agent-2-01.mp4','g2-sima-blue-01.mp4','g2-sima-red-01.mp4','g4-robotics-01.mp4','g4-robotics-02.mp4','g3-physics-1-01.mp4','g3-physics-1-02.mp4']} inset={70}/>
  <div style={{position:'absolute',inset:70,backgroundColor:'rgba(5,7,6,.25)'}}/>
  <BigType top={120} left={110} size={92} atFrame={q('for machines to')}>MACHINES PRACTICE<br/><span style={{color:C.lime}}>BEFORE REALITY.</span></BigType>
  <div style={{position:'absolute',right:120,top:440,width:570,height:300,backgroundColor:'rgba(5,7,6,.86)',padding:32,border:`1px solid ${C.lime}`}}><div style={{fontFamily:'IBM Plex Mono',fontSize:20,color:C.fog}}>SIMULATION RUNS</div><div style={{fontSize:112,fontWeight:700,color:C.lime}}>{Math.floor(loop*1000000).toLocaleString('en-US')}</div><Meter x={32} y={205} value={92} label="POLICY CONFIDENCE" start={q('Nobody gets hurt')}/></div>
  <Cue from={q('That is my interpretation')} y={835} size={48}>SIMULATION ISN'T REALITY — BUT IT IS CHEAPER THAN BREAKING REALITY.</Cue>
</Base>};

