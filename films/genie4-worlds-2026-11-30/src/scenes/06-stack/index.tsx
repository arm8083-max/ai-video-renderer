import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Base,BigType,C,ClipRun,Cue,Grid,Label,enter} from '../../shared';
import {at,F} from '../../timeline';
const S=231.80;const q=(p:string)=>F(at(p,S)-S);
export const Scene06:React.FC=()=>{const f=useCurrentFrame();const layers=[['GEMINI','REASON'],['GENIE','SIMULATE'],['SIMA','ACT']];return <Base n="06" chapter="A stack for the physical world">
  <Grid/><div style={{position:'absolute',right:70,top:90,width:1050,height:900,overflow:'hidden'}}><ClipRun clips={['g4-robotics-01.mp4','g3-agent-1-01.mp4','g2-sima-blue-01.mp4','g4-backstage-compare-01.mp4','g3-agent-2-01.mp4','g4-robotics-02.mp4','g2-sima-red-01.mp4','g3-agent-1-02.mp4','g4-backstage-compare-02.mp4','g3-agent-2-01.mp4']} inset={0}/><div style={{position:'absolute',inset:0,backgroundColor:'rgba(5,7,6,.32)'}}/></div>
  <BigType top={120} left={110} size={72} width={700} atFrame={q('But if you think')}>THIS IS NOT<br/>ONLY ABOUT GAMES.</BigType>
  <div style={{position:'absolute',left:110,top:420,width:650,display:'flex',flexDirection:'column',gap:16}}>{layers.map(([a,b],i)=>{const p=enter(f,q(i===0?'Gemini family of models':i===1?'Simulating the world':"agent called SIMA"),20);return <div key={a} style={{height:125,backgroundColor:i===1?C.lime:C.panel,color:i===1?C.ink:C.paper,padding:'22px 30px',opacity:p,transform:`translateX(${(1-p)*-70}px)`}}><span style={{fontSize:48,fontWeight:700}}>{a}</span><span style={{float:'right',fontFamily:'IBM Plex Mono',fontSize:20,marginTop:16}}>{b}</span></div>})}</div>
  <Cue from={q('safe places to practice')} y={880} size={46}>A WORLD MODEL IS A REHEARSAL SPACE FOR INTELLIGENCE.</Cue>
</Base>};

