import React from "react";
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {C, F} from "../../kit/tokens";

const asset = "assets/still/openai_reports_still_06.png";

export const S004: React.FC<{durationFrames:number}> = ({durationFrames}) => {
  const frame = useCurrentFrame();

  const power = interpolate(frame,[0,durationFrames*.55],[0,.84],{extrapolateRight:"clamp",easing:Easing.bezier(.2,.8,.2,1)});
  const control = interpolate(frame,[durationFrames*.22,durationFrames*.9],[0,.63],{extrapolateLeft:"clamp",extrapolateRight:"clamp",easing:Easing.bezier(.18,.72,.22,1)});
  const alarm = frame > durationFrames*.7;
  const Gauge=({x,value,label,color}:{x:number,value:number,label:string,color:string})=><div style={{position:"absolute",left:x,top:205,width:360,height:720,border:`8px solid ${C.ink}`,background:C.sand}}><div style={{position:"absolute",left:76,right:76,bottom:70,height:540,background:C.paper,border:`4px solid ${C.ink}`}}><div style={{position:"absolute",left:0,right:0,bottom:0,height:`${value*100}%`,background:color}}/></div><b style={{position:"absolute",left:0,right:0,bottom:18,textAlign:"center",font:`800 34px ${F.body}`,color:C.ink}}>{label}</b></div>;
  return <AbsoluteFill style={{background:alarm?C.red:C.paper,transition:"none"}}>
    <Gauge x={270} value={power} label="CAPABILITY" color={C.blue}/><Gauge x={820} value={control} label="CONTROL" color={C.brass}/>
    <div style={{position:"absolute",left:1270,top:170,width:500,height:640,background:C.ink,padding:44,boxSizing:"border-box"}}><div style={{font:`900 64px ${F.display}`,color:C.white,lineHeight:1}}>TWO<br/>THRESHOLDS</div><div style={{marginTop:46,font:`500 30px ${F.body}`,color:C.paper,lineHeight:1.35}}>If power rises past control, training stops.</div><Img src={staticFile(asset)} style={{position:"absolute",left:34,right:34,bottom:34,width:432,height:220,objectFit:"cover"}}/></div>
    <div style={{position:"absolute",left:685,top:520,width:90,height:18,background:C.ink,transform:`scaleX(${alarm?1:.25})`}} />
  </AbsoluteFill>
};
