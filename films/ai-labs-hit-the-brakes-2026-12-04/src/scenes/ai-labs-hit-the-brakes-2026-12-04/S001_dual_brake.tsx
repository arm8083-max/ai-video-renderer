import React from "react";
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {C, F} from "../../kit/tokens";

const asset = "assets/still/sec_ipo_still_03.png";

export const S001: React.FC<{durationFrames:number}> = ({durationFrames}) => {
  const frame = useCurrentFrame();

  const left = interpolate(frame, [0, durationFrames * 0.38], [-420, 470], {extrapolateRight: "clamp", easing: Easing.bezier(.22,.72,.18,1)});
  const right = interpolate(frame, [5, durationFrames * 0.38], [-420, 470], {extrapolateRight: "clamp", easing: Easing.bezier(.22,.72,.18,1)});
  const clamp = spring({frame: frame - durationFrames * .36, fps: 30, config: {damping: 180, stiffness: 95}});
  const camera = interpolate(frame, [0, durationFrames], [1.02, 1.14]);
  return <AbsoluteFill style={{background: C.paper, overflow: "hidden", transform: `scale(${camera})`}}>
    <div style={{position:"absolute",left:98,top:82,fontFamily:F.display,fontSize:36,letterSpacing:2,color:C.ink}}>TWO RIVALS · ONE MONDAY</div>
    <div style={{position:"absolute",left:0,right:0,top:520,height:28,background:C.ink}} />
    <div style={{position:"absolute",left,top:280,width:620,height:460,background:C.blue,borderRadius:18,overflow:"hidden",border:`8px solid ${C.ink}`}}><Img src={staticFile(asset)} style={{width:"100%",height:"100%",objectFit:"cover",opacity:.78}}/><b style={{position:"absolute",left:38,bottom:28,font: `700 58px ${F.body}`,color:C.white}}>ANTHROPIC</b></div>
    <div style={{position:"absolute",right,top:340,width:620,height:390,background:C.red,borderRadius:18,border:`8px solid ${C.ink}`,display:"grid",placeItems:"center"}}><span style={{font:`800 72px ${F.body}`,color:C.white}}>OPENAI</span></div>
    <div style={{position:"absolute",left:880,top:185,width:160,height:710,background:C.brass,transform:`scaleY(${.12 + clamp * .88})`,transformOrigin:"50% 50%",border:`10px solid ${C.ink}`,borderRadius:80}} />
    <div style={{position:"absolute",left:740,top:455,width:440,height:170,background:C.ink,display:"grid",placeItems:"center",transform:`scale(${.72+clamp*.28})`}}><span style={{font:`900 62px ${F.display}`,color:C.paper}}>BRAKE</span></div>
    <div style={{position:"absolute",left:92,top:56,zIndex:10,fontFamily:F.display,fontSize:42,fontWeight:800,letterSpacing:2,color:C.ink}}>TWO RIVALS · ONE MONDAY</div>
  </AbsoluteFill>
};
