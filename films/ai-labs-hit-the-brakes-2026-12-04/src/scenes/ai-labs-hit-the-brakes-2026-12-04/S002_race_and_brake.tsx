import React from "react";
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {C, F} from "../../kit/tokens";

const asset = "assets/still/dario_pace_still_02.png";

export const S002: React.FC<{durationFrames:number}> = ({durationFrames}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [0, durationFrames * .72], [0, 1], {extrapolateRight:"clamp", easing:Easing.bezier(.16,.78,.28,1)});
  const weight = spring({frame: frame - durationFrames*.42, fps:30, config:{damping:200, stiffness:70}});
  const x = 170 + progress * 1370;
  return <AbsoluteFill style={{background:C.navy,overflow:"hidden"}}>
    <div style={{position:"absolute",inset:70,border:`2px solid ${C.paper}55`,borderRadius:42}} />
    {[0,1,2].map((lane)=><div key={lane} style={{position:"absolute",left:160,right:160,top:310+lane*150,height:3,background:lane===1?C.red:C.paper,opacity:lane===1?1:.25}} />)}
    <div style={{position:"absolute",left:x,top:350,width:210,height:210,borderRadius:105,background:C.brass,border:`14px solid ${C.paper}`,display:"grid",placeItems:"center",transform:`rotate(${progress*420}deg)`}}><span style={{font:`900 42px ${F.body}`,color:C.ink}}>RACE</span></div>
    <div style={{position:"absolute",left:1010,top:120,width:18,height:700,background:C.paper,transform:`rotate(${interpolate(weight,[0,1],[-28,8])}deg)`,transformOrigin:"50% 0"}}><div style={{position:"absolute",left:-92,bottom:-120,width:200,height:200,borderRadius:100,background:C.red,border:`8px solid ${C.paper}`}} /></div>
    <div style={{position:"absolute",left:132,top:105,font:`700 96px ${F.display}`,lineHeight:.92,color:C.paper}}>THE ACCELERATOR<br/><i style={{color:C.brass}}>CREATES</i> THE BRAKE</div>
    <Img src={staticFile(asset)} style={{position:"absolute",right:110,bottom:80,width:470,height:260,objectFit:"cover",border:`6px solid ${C.paper}`}} />
  </AbsoluteFill>
};
