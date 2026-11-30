import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Base,BigType,C,ClipRun,Cue,Label,Meter,Rule,enter} from '../../shared';
import {at,F} from '../../timeline';
const S=307.94;const q=(p:string)=>F(at(p,S)-S);
export const Scene08:React.FC=()=>{const f=useCurrentFrame();const gate=enter(f,q('Google AI Ultra'),18);return <Base n="08" chapter="The velvet rope">
  <ClipRun clips={['pg-create-flow-01.mp4','pg-create-flow-02.mp4','pg-multiworlds-01.mp4','pg-villa-01.mp4','pg-petra-01.mp4','pg-gallery-01.mp4','pg-remix-01.mp4','pg-publish-01.mp4','pg-events-01.mp4','pg-multiworlds-02.mp4','pg-villa-02.mp4','pg-petra-02.mp4']} inset={90}/>
  <div style={{position:'absolute',left:0,top:0,bottom:0,width:650,backgroundColor:'rgba(5,7,6,.93)',transform:`translateX(${(1-gate)*-650}px)`,padding:'160px 72px'}}><div style={{fontFamily:'IBM Plex Mono',fontSize:22,color:C.fog}}>ACCESS GATE</div><div style={{fontSize:76,fontWeight:700,lineHeight:.95,marginTop:28}}>AI<br/>ULTRA</div><div style={{fontSize:122,fontWeight:700,color:C.lime,marginTop:55}}>$100+</div><div style={{fontFamily:'IBM Plex Mono',fontSize:22}}>PER MONTH</div><Rule x={72} y={650} width={470} start={q('roughly a minute')}/><div style={{fontSize:44,fontWeight:700,marginTop:160}}>≈ 60 SECONDS<br/>PER WORLD</div></div>
  <Cue from={q('On November eighteenth')} to={q('inside an experience called Project Genie')} x={760} y={120} size={57}>PROJECT GENIE<br/>REACHES CONSUMERS.</Cue>
  <Label x={1470} y={835} accent start={q('cheaper Pro plan')}>PRO WAITLIST</Label>
</Base>};

