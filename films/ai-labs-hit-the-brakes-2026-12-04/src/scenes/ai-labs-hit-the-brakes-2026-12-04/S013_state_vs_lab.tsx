import React from "react";
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {C, F} from "../../kit/tokens";

const asset = "assets/still/axios_delay_still_03.png";

export const S013: React.FC<{durationFrames:number}> = ({durationFrames}) => {
  const frame = useCurrentFrame();

  const clocks=[{x:210,label:"LAW",speed:.18,c:C.red},{x:720,label:"LAB",speed:.64,c:C.blue},{x:1230,label:"MODEL",speed:1.7,c:C.brass}];
  return <AbsoluteFill style={{background:C.paper}}>
    <div style={{position:"absolute",left:100,top:75,font:`900 78px ${F.display}`,color:C.ink}}>THREE CLOCKS</div>
    {clocks.map((cl,i)=><div key={cl.label} style={{position:"absolute",left:cl.x,top:280,width:430,height:430,borderRadius:215,border:`14px solid ${cl.c}`,background:C.sand}}><div style={{position:"absolute",left:210,top:210,width:12,height:150,background:C.ink,transformOrigin:"50% 0",transform:`rotate(${frame*cl.speed}deg)`}}/><div style={{position:"absolute",left:210,top:210,width:10,height:120,background:cl.c,transformOrigin:"50% 0",transform:`rotate(${-frame*cl.speed*.37}deg)`}}/><b style={{position:"absolute",left:0,right:0,bottom:-105,textAlign:"center",font:`900 48px ${F.body}`,color:C.ink}}>{cl.label}</b></div>)}
    <div style={{position:"absolute",left:720,top:830,width:480,height:92,background:C.ink,display:"grid",placeItems:"center"}}><span style={{font:`700 34px ${F.body}`,color:C.white}}>THEY NEVER TICK TOGETHER</span></div>
    <Img src={staticFile(asset)} style={{position:"absolute",right:90,top:65,width:420,height:210,objectFit:"cover",border:`4px solid ${C.ink}`}}/>
  </AbsoluteFill>
};
