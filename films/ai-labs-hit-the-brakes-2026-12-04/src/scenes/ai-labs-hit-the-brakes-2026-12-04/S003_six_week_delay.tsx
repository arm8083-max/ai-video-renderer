import React from "react";
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {C, F} from "../../kit/tokens";

const asset = "assets/still/anthropic_home_still_02.png";

export const S003: React.FC<{durationFrames:number}> = ({durationFrames}) => {
  const frame = useCurrentFrame();

  const leaf = Math.min(5, Math.floor(frame / Math.max(1, durationFrames/7)));
  const hand = interpolate(frame,[0,durationFrames],[140,1570],{easing:Easing.bezier(.18,.7,.2,1)});
  return <AbsoluteFill style={{background:C.paper,overflow:"hidden"}}>
    <div style={{position:"absolute",left:120,top:90,font:`900 112px ${F.display}`,color:C.ink}}>SIX WEEKS</div>
    <div style={{position:"absolute",left:125,top:220,font:`500 34px ${F.body}`,color:C.muted}}>A safety decision made physical</div>
    <div style={{position:"absolute",left:120,right:120,top:540,height:8,background:C.ink}} />
    {Array.from({length:6}).map((_,i)=>{const on=i<=leaf;return <div key={i} style={{position:"absolute",left:145+i*270,top:385,width:210,height:310,background:on?C.blue:C.sand,border:`5px solid ${C.ink}`,transform:`translateY(${on?0:80}px) rotate(${(i-2.5)*1.6}deg)`,opacity:on?1:.35}}><div style={{padding:24,font:`800 30px ${F.body}`,color:on?C.white:C.ink}}>WEEK {i+1}</div><div style={{position:"absolute",left:24,right:24,bottom:26,height:24,background:on?C.brass:C.ink}} /></div>})}
    <div style={{position:"absolute",left:hand,top:500,width:18,height:230,background:C.red}}><div style={{position:"absolute",left:-36,top:-36,width:90,height:90,borderRadius:45,background:C.red}} /></div>
    <Img src={staticFile(asset)} style={{position:"absolute",right:110,top:80,width:440,height:230,objectFit:"cover",border:`4px solid ${C.ink}`}} />
  </AbsoluteFill>
};
