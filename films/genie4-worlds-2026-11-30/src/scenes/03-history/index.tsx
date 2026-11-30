import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Base,BigType,C,Clip,Label,Rule,enter} from '../../shared';
import {at,F} from '../../timeline';
const S=96.10;const q=(p:string)=>F(at(p,S)-S);
const nodes=[['GENIE 1','2024',q('original Genie')],['GENIE 2','3D',q('Genie 2')],['GENIE 3','24 FPS',q('Genie 3')],['GENIE 4','AUDIO',q('Genie 4')]] as const;
export const Scene03:React.FC=()=>{const f=useCurrentFrame();return <Base n="03" chapter="Two years of acceleration">
  <Clip src="g2-zoom-01.mp4" style={{left:0,top:0,width:1920,height:1080}} dim={.65}/>
  <BigType top={120} size={88} atFrame={0}>THE FAMILY TREE<br/><span style={{color:C.lime}}>MOVED TOO FAST.</span></BigType>
  <div style={{position:'absolute',left:120,right:120,top:520,height:240,display:'flex',gap:24}}>{nodes.map(([name,sub,start],i)=>{const p=enter(f,start,20);return <div key={name} style={{flex:1,backgroundColor:i===3?C.lime:C.panel,color:i===3?C.ink:C.paper,border:`1px solid ${i===3?C.lime:'#536057'}`,padding:28,opacity:p,transform:`translateY(${(1-p)*(i%2?50:-50)}px)`}}><div style={{fontFamily:'IBM Plex Mono',fontSize:20}}>{sub}</div><div style={{fontSize:52,fontWeight:700,marginTop:80}}>{name}</div></div>})}</div>
  <Rule x={120} y={800} width={1680} start={q('about fourteen months later')}/><Label x={120} y={835} accent start={q('Think about that')}>LESS THAN TWO YEARS</Label>
</Base>};

