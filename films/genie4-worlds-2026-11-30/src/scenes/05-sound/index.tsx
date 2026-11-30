import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Base,BigType,C,ClipRun,Cue,Label,enter} from '../../shared';
import {at,F} from '../../timeline';
const S=179.48;const q=(p:string)=>F(at(p,S)-S);
export const Scene05:React.FC=()=>{const f=useCurrentFrame();const amp=24+Math.sin(f*.18)*20;return <Base n="05" chapter="The world gets a voice">
  <ClipRun clips={['g4-island-piano-01.mp4','g4-train-station-01.mp4','g4-motorcycle-01.mp4','g4-dragon-01.mp4','g4-balloon-01.mp4','g4-magician-01.mp4','g4-crane-01.mp4','g4-island-piano-02.mp4','g4-train-station-02.mp4','g4-motorcycle-02.mp4','g4-dragon-02.mp4','g4-balloon-02.mp4','g4-magician-02.mp4']} inset={76}/>
  <div style={{position:'absolute',left:80,right:80,top:500,height:220,display:'flex',alignItems:'center',justifyContent:'center',gap:9,backgroundColor:'rgba(5,7,6,.72)'}}>{Array.from({length:72},(_,i)=><div key={i} style={{width:8,height:Math.max(8,amp*(.35+Math.abs(Math.sin(i*.41+f*.07)))),backgroundColor:i%9===0?C.lime:C.paper,opacity:.8}}/>)}</div>
  <BigType top={115} left={110} size={105} atFrame={q('Sound')}>SOUND<br/><span style={{color:C.lime}}>CHANGES EVERYTHING.</span></BigType>
  <Cue from={q('Ambient noise music and dialogue')} to={q('And the dialogue is interactive')} y={810} size={50}>AMBIENCE. MUSIC. DIALOGUE. GENERATED TOGETHER.</Cue>
  <Label x={1450} y={130} accent start={q('world model to generate audio')}>NATIVE AUDIO</Label>
</Base>};

