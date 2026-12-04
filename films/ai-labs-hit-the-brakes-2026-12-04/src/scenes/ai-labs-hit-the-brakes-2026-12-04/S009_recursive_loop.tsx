import React from "react";
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {C, F} from "../../kit/tokens";

const asset = "assets/still/openai_reports_still_02.png";

export const S009: React.FC<{durationFrames:number}> = ({durationFrames}) => {
  const frame = useCurrentFrame();

  const turn=interpolate(frame,[0,durationFrames],[0,620],{easing:Easing.bezier(.18,.7,.22,1)});
  const squeeze=interpolate(frame,[durationFrames*.2,durationFrames],[1,.42],{extrapolateLeft:"clamp"});
  const rings=[430,330,240,160];
  return <AbsoluteFill style={{background:C.navy,overflow:"hidden"}}>
    <div style={{position:"absolute",left:100,top:85,font:`900 74px ${F.display}`,color:C.paper}}>THE WINDOW SHRINKS</div>
    <div style={{position:"absolute",left:960,top:560,transform:`rotate(${turn}deg) scale(${squeeze})`}}>{rings.map((r,i)=><div key={r} style={{position:"absolute",left:-r,top:-r,width:r*2,height:r*2,borderRadius:r,border:`${18-i*2}px solid ${[C.blue,C.brass,C.red,C.paper][i]}`,transform:`rotate(${i*17}deg)`,clipPath:i%2?"inset(0 0 45% 0)":"inset(45% 0 0 0)"}} />)}</div>
    <div style={{position:"absolute",left:705,top:435,width:510,height:250,background:C.paper,display:"grid",placeItems:"center",transform:`scale(${1/squeeze*.52})`}}><span style={{font:`900 58px ${F.body}`,color:C.ink,textAlign:"center"}}>MODEL<br/>IMPROVES MODEL</span></div>
    <Img src={staticFile(asset)} style={{position:"absolute",right:80,bottom:55,width:430,height:240,objectFit:"cover",border:`4px solid ${C.paper}`}}/>
  </AbsoluteFill>
};
