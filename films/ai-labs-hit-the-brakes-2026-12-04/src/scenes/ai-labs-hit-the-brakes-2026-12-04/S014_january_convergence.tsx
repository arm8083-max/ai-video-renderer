import React from "react";
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {C, F} from "../../kit/tokens";

const asset = "assets/still/openai_incident_still_04.png";

export const S014: React.FC<{durationFrames:number}> = ({durationFrames}) => {
  const frame = useCurrentFrame();

  const merge=interpolate(frame,[0,durationFrames*.78],[0,1],{extrapolateRight:"clamp",easing:Easing.bezier(.2,.76,.2,1)});
  const rows=[{y:300,t:"ANTHROPIC",c:C.blue},{y:520,t:"OPENAI",c:C.red},{y:740,t:"THE LAW",c:C.green}];
  return <AbsoluteFill style={{background:C.navy,overflow:"hidden"}}>
    <div style={{position:"absolute",left:90,top:65,font:`900 78px ${F.display}`,color:C.paper}}>JANUARY: THE CHECKPOINT</div>
    {rows.map((r,i)=><div key={r.t} style={{position:"absolute",left:110,top:r.y,width:1400,height:80}}><b style={{display:"inline-block",width:290,font:`800 38px ${F.body}`,color:C.paper}}>{r.t}</b><div style={{position:"absolute",left:300,top:28,width:900*merge,height:20,background:r.c}}/><div style={{position:"absolute",left:300+900*merge,top:0,width:78,height:78,borderRadius:39,background:r.c}}/></div>)}
    <div style={{position:"absolute",left:1470,top:260,width:310,height:600,background:C.paper,clipPath:`polygon(0 0,100% 12%,100% 88%,0 100%)`,transform:`scale(${.85+merge*.15})`,display:"grid",placeItems:"center"}}><span style={{font:`900 62px ${F.display}`,color:C.ink,textAlign:"center"}}>ONE<br/>DATE</span></div>
    <Img src={staticFile(asset)} style={{position:"absolute",right:95,bottom:60,width:430,height:220,objectFit:"cover",border:`5px solid ${C.paper}`}}/>
  </AbsoluteFill>
};
