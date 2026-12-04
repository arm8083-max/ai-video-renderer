import React from "react";
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {C, F} from "../../kit/tokens";

const asset = "assets/still/openai_reports_still_01.png";

export const S012: React.FC<{durationFrames:number}> = ({durationFrames}) => {
  const frame = useCurrentFrame();

  const pull=interpolate(frame,[0,durationFrames],[0,1],{easing:Easing.bezier(.2,.78,.18,1)});
  const levers=[{x:180,t:"SPEED",c:C.blue},{x:520,t:"COST",c:C.red},{x:860,t:"SCALE",c:C.brass},{x:1200,t:"JOBS",c:C.green}];
  return <AbsoluteFill style={{background:C.sand}}>
    <div style={{position:"absolute",left:85,top:70,font:`900 78px ${F.display}`,color:C.ink}}>FOUR LEVERS · ONE ECONOMY</div>
    {levers.map((l,i)=>{const angle=-28+Math.min(1,Math.max(0,pull-i*.18))*63;return <div key={l.t} style={{position:"absolute",left:l.x,top:320,width:240,height:600,background:C.paper,border:`5px solid ${C.ink}`}}><div style={{position:"absolute",left:108,top:80,width:24,height:340,background:C.ink,transform:`rotate(${angle}deg)`,transformOrigin:"50% 100%"}}><div style={{position:"absolute",left:-43,top:-42,width:110,height:110,borderRadius:55,background:l.c,border:`5px solid ${C.ink}`}}/></div><b style={{position:"absolute",left:0,right:0,bottom:42,textAlign:"center",font:`800 36px ${F.body}`,color:C.ink}}>{l.t}</b></div>})}
    <Img src={staticFile(asset)} style={{position:"absolute",right:95,top:150,width:470,height:250,objectFit:"cover",border:`5px solid ${C.ink}`}}/>
  </AbsoluteFill>
};
