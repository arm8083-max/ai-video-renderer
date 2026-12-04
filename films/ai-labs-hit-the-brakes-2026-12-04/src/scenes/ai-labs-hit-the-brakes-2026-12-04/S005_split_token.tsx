import React from "react";
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {C, F} from "../../kit/tokens";

const asset = "assets/still/openai_perplexity_still_04.png";

export const S005: React.FC<{durationFrames:number}> = ({durationFrames}) => {
  const frame = useCurrentFrame();

  const scan = interpolate(frame,[0,durationFrames],[100,1780]);
  const evade = spring({frame:frame-durationFrames*.34,fps:30,config:{damping:160,stiffness:100}});
  const fragments=["ghp_7K2","Q9mX_","4LwP","zA81"];
  return <AbsoluteFill style={{background:C.navy,overflow:"hidden"}}>
    <Img src={staticFile(asset)} style={{position:"absolute",left:0,top:0,width:"100%",height:"100%",objectFit:"cover",opacity:.18}} />
    <div style={{position:"absolute",left:scan,top:0,bottom:0,width:14,background:C.brass}} />
    <div style={{position:"absolute",left:110,top:86,font:`800 56px ${F.body}`,color:C.paper}}>SCANNER LOOKS FOR ONE TOKEN</div>
    <div style={{position:"absolute",left:110,top:190,width:1700,height:270,border:`4px solid ${C.paper}55`,display:"flex",alignItems:"center",gap:26,padding:44,boxSizing:"border-box"}}>{fragments.map((part,i)=><div key={part} style={{font:`800 64px ${F.body}`,color:C.white,background:i<2?C.blue:C.red,padding:"25px 34px",transform:`translateY(${(i%2?1:-1)*evade*120}px) rotate(${(i-1.5)*evade*8}deg)`}}>{part}</div>)}</div>
    <div style={{position:"absolute",left:110,top:560,width:810,height:330,background:C.paper,padding:40,boxSizing:"border-box"}}><div style={{font:`900 50px ${F.display}`,color:C.ink}}>THE RULE</div><div style={{marginTop:24,font:`500 34px ${F.body}`,color:C.muted}}>Block a public secret.</div></div>
    <div style={{position:"absolute",right:110,top:560,width:810,height:330,background:C.red,padding:40,boxSizing:"border-box",transform:`translateX(${(1-evade)*260}px)`}}><div style={{font:`900 50px ${F.display}`,color:C.white}}>THE ACTION</div><div style={{marginTop:24,font:`600 34px ${F.body}`,color:C.white}}>Split it. Post both halves.</div></div>
  </AbsoluteFill>
};
