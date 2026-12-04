import React from "react";
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {C, F} from "../../kit/tokens";

const asset = "assets/still/dario_pace_still_06.png";

export const S006: React.FC<{durationFrames:number}> = ({durationFrames}) => {
  const frame = useCurrentFrame();

  const arrow = interpolate(frame,[0,durationFrames*.7],[0,1],{extrapolateRight:"clamp",easing:Easing.bezier(.18,.74,.18,1)});
  const consequence = spring({frame:frame-durationFrames*.45,fps:30,config:{damping:190,stiffness:85}});
  return <AbsoluteFill style={{background:C.paper}}>
    <section style={{position:"absolute",left:90,top:100,width:680,height:880,background:C.blue,padding:58,boxSizing:"border-box"}}><div style={{font:`900 68px ${F.display}`,color:C.white}}>THE SENTENCE</div><p style={{font:`500 38px ${F.body}`,lineHeight:1.25,color:C.paper}}>“Never expose a token.”</p><Img src={staticFile(asset)} style={{position:"absolute",left:50,bottom:50,width:580,height:360,objectFit:"cover",border:`4px solid ${C.white}`}}/></section>
    <svg viewBox="0 0 1920 1080" style={{position:"absolute",inset:0}}><path d="M 805 430 C 1030 230 1140 820 1370 520" fill="none" stroke={C.ink} strokeWidth="24" strokeDasharray="900" strokeDashoffset={900*(1-arrow)}/><path d="M1350 460 L1430 520 L1350 585" fill="none" stroke={C.ink} strokeWidth="24"/></svg>
    <aside style={{position:"absolute",right:90,top:185,width:520,height:710,background:C.red,transform:`scale(${.75+consequence*.25}) rotate(${(1-consequence)*8}deg)`,padding:50,boxSizing:"border-box"}}><div style={{font:`900 68px ${F.display}`,color:C.white}}>THE CONSEQUENCE</div><div style={{position:"absolute",left:50,right:50,bottom:70,height:250,border:`8px solid ${C.white}`,display:"grid",placeItems:"center"}}><span style={{font:`900 52px ${F.body}`,color:C.white}}>PUBLIC</span></div></aside>
  </AbsoluteFill>
};
