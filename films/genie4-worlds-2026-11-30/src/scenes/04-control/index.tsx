import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Base,BigType,C,ClipRun,Cue,Label,Rule,enter} from '../../shared';
import {at,F} from '../../timeline';
const S=132.78;const q=(p:string)=>F(at(p,S)-S);
export const Scene04:React.FC=()=>{const f=useCurrentFrame();const cursor=enter(f,q('press a key'),18);return <Base n="04" chapter="Prompt → world → action">
  <ClipRun clips={['pg-villa-01.mp4','g4-stained-glass-01.mp4','g4-train-station-01.mp4','g4-motorcycle-01.mp4','g4-crane-01.mp4','g4-balloon-01.mp4','g4-dragon-01.mp4','g4-island-piano-01.mp4','g4-magician-01.mp4','pg-villa-02.mp4','g4-stained-glass-02.mp4','g4-train-station-02.mp4']} inset={0}/>
  <div style={{position:'absolute',left:120,bottom:115,width:1680,height:128,backgroundColor:'rgba(5,7,6,.90)',border:`2px solid ${C.lime}`,display:'flex',alignItems:'center',padding:'0 36px',fontFamily:'IBM Plex Mono',fontSize:31}}><span style={{color:C.lime,marginRight:24}}>PROMPT</span> a living stained-glass world with changing weather <span style={{opacity:cursor,marginLeft:8,color:C.lime}}>▌</span></div>
  <Cue from={q('You move around')} to={q('while it is running')} y={135} size={66}>WALK. DRIVE. CHANGE IT.</Cue>
  <Label x={120} y={275} start={q('change the weather')}>WEATHER</Label><Label x={335} y={275} start={q('move the camera')}>CAMERA</Label><Label x={550} y={275} accent start={q('Add a new character')}>CHARACTER</Label>
  <Rule x={120} y={430} width={520} start={q('The world does not restart')}/><BigType left={120} top={455} size={58} width={740} atFrame={q('It just adapts')}>FROM PREDICTING<br/>TO GENERATING.</BigType>
</Base>};

