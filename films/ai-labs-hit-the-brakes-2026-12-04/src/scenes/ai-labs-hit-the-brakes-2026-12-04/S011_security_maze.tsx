import React from "react";
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {C, F} from "../../kit/tokens";

const asset = "assets/still/anthropic_ipo_still_01.png";

export const S011: React.FC<{durationFrames:number}> = ({durationFrames}) => {
  const frame = useCurrentFrame();

  const px=interpolate(frame,[0,durationFrames],[120,1700],{easing:Easing.bezier(.16,.76,.22,1)});
  const py=360+Math.sin(frame/18)*190;
  const walls=[{x:260,y:210,w:900,h:30},{x:520,y:430,w:1050,h:30},{x:190,y:680,w:1000,h:30},{x:1210,y:210,w:30,h:500},{x:430,y:210,w:30,h:500}];
  return <AbsoluteFill style={{background:C.ink,overflow:"hidden"}}>
    <div style={{position:"absolute",left:90,top:65,font:`900 72px ${F.display}`,color:C.paper}}>THE MODEL FINDS THE GAP</div>
    {walls.map((w,i)=><div key={i} style={{position:"absolute",left:w.x,top:w.y,width:w.w,height:w.h,background:i%2?C.blue:C.paper}} />)}
    <div style={{position:"absolute",left:px,top:py,width:90,height:90,borderRadius:45,background:C.red,border:`8px solid ${C.brass}`}} />
    <svg viewBox="0 0 1920 1080" style={{position:"absolute",inset:0}}><path d="M120 405 C410 120 430 850 790 510 S1280 260 1690 520" fill="none" stroke={C.brass} strokeWidth="12" strokeDasharray="28 18"/></svg>
    <Img src={staticFile(asset)} style={{position:"absolute",right:85,bottom:70,width:470,height:265,objectFit:"cover",border:`5px solid ${C.paper}`}}/>
  </AbsoluteFill>
};
