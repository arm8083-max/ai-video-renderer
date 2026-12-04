import React from "react";
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {C, F} from "../../kit/tokens";

const asset = "assets/still/codex_repo_still_05.png";

export const S015: React.FC<{durationFrames:number}> = ({durationFrames}) => {
  const frame = useCurrentFrame();

  const wheel=interpolate(frame,[0,durationFrames],[0,1280],{easing:Easing.bezier(.16,.72,.18,1)});
  const stop=spring({frame:frame-durationFrames*.5,fps:30,config:{damping:220,stiffness:120}});
  return <AbsoluteFill style={{background:C.paper,overflow:"hidden"}}>
    <div style={{position:"absolute",left:0,right:0,top:510,height:26,background:C.ink}} />
    <div style={{position:"absolute",left:150+wheel*(1-stop),top:310,width:410,height:410,borderRadius:205,border:`38px solid ${C.blue}`,transform:`rotate(${wheel}deg)`}}><div style={{position:"absolute",left:150,top:-35,width:34,height:410,background:C.ink}}/><div style={{position:"absolute",left:-35,top:150,width:410,height:34,background:C.ink}}/></div>
    <div style={{position:"absolute",left:1220,top:195,width:120,height:650,background:C.red,border:`10px solid ${C.ink}`,transform:`translateX(${(1-stop)*420}px)`}} />
    <div style={{position:"absolute",left:1390,top:120,font:`900 74px ${F.display}`,color:C.ink,lineHeight:.92}}>BORING<br/>BRAKES<br/><i style={{color:C.red}}>WORK</i></div>
    <div style={{position:"absolute",left:105,top:75,font:`600 32px ${F.body}`,color:C.muted}}>Trust engineering, not personality.</div>
    <Img src={staticFile(asset)} style={{position:"absolute",left:95,bottom:55,width:480,height:250,objectFit:"cover",border:`5px solid ${C.ink}`}}/>
    <div style={{position:"absolute",right:100,bottom:80,font:`800 30px ${F.body}`,color:C.ink}}>INDEPENDENT · MECHANICAL · UNPERSUADABLE</div>
  </AbsoluteFill>
};
