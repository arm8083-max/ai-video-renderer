import React from "react";
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {C, F} from "../../kit/tokens";

const asset = "assets/still/openai_reports_still_05.png";

export const S008: React.FC<{durationFrames:number}> = ({durationFrames}) => {
  const frame = useCurrentFrame();

  const active=Math.min(3,Math.floor(frame/Math.max(1,durationFrames/4)));
  const fears=[{n:"1",t:"SELF-IMPROVEMENT",c:C.red},{n:"2",t:"PUBLIC TRUST",c:C.blue},{n:"3",t:"SECURITY",c:C.brass},{n:"4",t:"LABOR",c:C.green}];
  return <AbsoluteFill style={{background:C.paper,padding:70,boxSizing:"border-box"}}>
    <div style={{font:`900 80px ${F.display}`,color:C.ink,marginBottom:42}}>FOUR DIFFERENT FEARS</div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gridTemplateRows:"1fr 1fr",gap:22,height:810}}>{fears.map((item,i)=>{const on=i===active;return <article key={item.n} style={{background:on?item.c:C.sand,border:`5px solid ${C.ink}`,padding:38,transform:`scale(${on?1.025:.985})`,opacity:i<=active?1:.36,display:"flex",alignItems:"center",gap:34}}><strong style={{font:`900 126px ${F.display}`,color:on?C.white:C.ink}}>{item.n}</strong><span style={{font:`800 41px ${F.body}`,color:on?C.white:C.ink}}>{item.t}</span>{i===active&&<div style={{marginLeft:"auto",width:85,height:85,borderRadius:43,background:C.ink}}/>}</article>})}</div>
    <Img src={staticFile(asset)} style={{position:"absolute",right:92,top:58,width:380,height:190,objectFit:"cover",border:`4px solid ${C.ink}`}} />
  </AbsoluteFill>
};
