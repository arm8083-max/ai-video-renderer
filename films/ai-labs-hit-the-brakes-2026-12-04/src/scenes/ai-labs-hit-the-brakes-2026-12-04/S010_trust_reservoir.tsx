import React from "react";
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {C, F} from "../../kit/tokens";

const asset = "assets/still/openai_perplexity_still_01.png";

export const S010: React.FC<{durationFrames:number}> = ({durationFrames}) => {
  const frame = useCurrentFrame();

  const fill=interpolate(frame,[0,durationFrames*.4],[.88,.96],{extrapolateRight:"clamp"});
  const drops=Math.min(5,Math.floor(frame/(durationFrames/6)));
  const level=Math.max(.16,fill-drops*.13);
  return <AbsoluteFill style={{background:C.paper}}>
    <div style={{position:"absolute",left:105,top:82,font:`900 82px ${F.display}`,color:C.ink}}>TRUST IS A RESERVOIR</div>
    <div style={{position:"absolute",left:170,top:270,width:980,height:650,border:`12px solid ${C.ink}`,borderTop:"none",overflow:"hidden"}}><div style={{position:"absolute",left:0,right:0,bottom:0,height:`${level*100}%`,background:C.blue}} />{Array.from({length:drops}).map((_,i)=><div key={i} style={{position:"absolute",left:90+i*160,top:120+i*38,width:95,height:95,borderRadius:48,background:C.red,transform:`translateY(${frame*1.6-i*90}px)`}} />)}</div>
    <aside style={{position:"absolute",right:110,top:260,width:560,height:630,background:C.ink,padding:45,boxSizing:"border-box"}}><div style={{font:`900 54px ${F.body}`,color:C.white}}>CONFIDENT<br/>MISTAKES</div><div style={{marginTop:40,font:`500 32px ${F.body}`,color:C.paper,lineHeight:1.35}}>Every polished error opens another drain.</div><Img src={staticFile(asset)} style={{position:"absolute",left:40,bottom:40,width:480,height:270,objectFit:"cover"}} /></aside>
  </AbsoluteFill>
};
