import React from "react";
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {C, F} from "../../kit/tokens";

const asset = "assets/still/openai_control_still_03.png";

export const S007: React.FC<{durationFrames:number}> = ({durationFrames}) => {
  const frame = useCurrentFrame();

  const climb=interpolate(frame,[0,durationFrames*.8],[0,1],{extrapolateRight:"clamp",easing:Easing.bezier(.2,.72,.16,1)});
  const bars=[.22,.31,.28,.46,.54,.72,.88];
  return <AbsoluteFill style={{background:C.ink,overflow:"hidden"}}>
    <div style={{position:"absolute",left:85,top:70,font:`900 86px ${F.display}`,color:C.paper}}>WHY THE STOCK JUMPED</div>
    <div style={{position:"absolute",left:100,right:100,bottom:100,height:680,borderLeft:`4px solid ${C.paper}`,borderBottom:`4px solid ${C.paper}`,display:"flex",alignItems:"flex-end",gap:42,padding:"0 65px",boxSizing:"border-box"}}>{bars.map((h,i)=><div key={i} style={{width:130,height:`${h*climb*100}%`,background:i===bars.length-1?C.brass:C.blue,position:"relative"}}>{i===6&&<b style={{position:"absolute",top:-100,left:-15,font:`900 58px ${F.body}`,color:C.brass}}>+35%</b>}</div>)}</div>
    <div style={{position:"absolute",right:125,top:165,width:470,height:215,background:C.paper,transform:`translateY(${(1-climb)*-180}px)`,padding:28,boxSizing:"border-box"}}><div style={{font:`800 32px ${F.body}`,color:C.ink}}>INDEX INCLUSION</div><div style={{marginTop:16,height:26,width:`${climb*100}%`,background:C.red}} /></div>
    <Img src={staticFile(asset)} style={{position:"absolute",left:125,top:190,width:490,height:250,objectFit:"cover",border:`5px solid ${C.paper}`}}/>
  </AbsoluteFill>
};
