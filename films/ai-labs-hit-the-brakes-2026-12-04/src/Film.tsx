import React from "react";
import {AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from "remotion";
import {timeline, assets} from "./data";
import {scenes} from "./scenes/ai-labs-hit-the-brakes-2026-12-04";
import {overlays} from "./overlays/ai-labs-hit-the-brakes-2026-12-04";
import {C} from "./kit/tokens";

const FPS=30;
type AnyShot=(typeof timeline.shots)[number];

const SceneCamera:React.FC<{durationFrames:number;sceneIndex:number;children:React.ReactNode}>=({durationFrames,sceneIndex,children})=>{
  const frame=useCurrentFrame();
  const p=interpolate(frame,[0,Math.max(1,durationFrames-1)],[0,1],{easing:Easing.bezier(.22,.74,.28,1),extrapolateRight:"clamp"});
  const angle=(sceneIndex*137.508)*Math.PI/180;
  const travel=52+(sceneIndex%4)*9;
  const x0=Math.cos(angle)*travel*.42;
  const y0=Math.sin(angle)*travel*.28;
  const x1=-Math.cos(angle)*travel*.58;
  const y1=-Math.sin(angle)*travel*.38;
  const trackingPhase=(frame/Math.max(1,durationFrames))*Math.PI*4+sceneIndex*.73;
  const x=x0+(x1-x0)*p+Math.sin(trackingPhase)*11;
  const y=y0+(y1-y0)*p+Math.cos(trackingPhase*.83)*8;
  const zoom=1.035+(sceneIndex%3)*.008+.035*p+Math.sin(trackingPhase*.61)*.0035;
  const turn=((sceneIndex%2===0?1:-1)*.16)*(2*p-1);
  return <AbsoluteFill style={{overflow:"hidden"}}>
    <AbsoluteFill style={{transform:`translate3d(${x}px,${y}px,0) scale(${zoom}) rotate(${turn}deg)`,transformOrigin:"50% 50%"}}>
      {children}
    </AbsoluteFill>
  </AbsoluteFill>;
};

const motion=(name:string|undefined,p:number)=>{
  if(name==="corner_drift") return `translate(${18-36*p}px,${12-24*p}px) scale(${1.06})`;
  if(name==="paper_tilt") return `rotate(${-1.6+3.2*p}deg) scale(1.055)`;
  if(name==="vertical_scan") return `translateY(${20-40*p}px) scale(1.065)`;
  if(name==="parallax_left") return `translateX(${32-64*p}px) scale(1.07)`;
  if(name==="tethered_zoom") return `scale(${1.02+.08*p}) translateX(${10*p}px)`;
  if(name==="rack_crop") return `scale(${1.09-.04*p}) translateY(${-18*p}px)`;
  if(name==="counter_pan") return `translateX(${-28+56*p}px) scale(1.065)`;
  if(name==="reveal_mask") return `scale(${1.08-.05*p})`;
  if(name==="parallax_right") return `translateX(${-34+68*p}px) scale(1.07)`;
  return `scale(${1.025+.045*p})`;
};

const Base:React.FC<{shot:AnyShot;local:number;duration:number}>=({shot,local,duration})=>{
  const aid=shot.assets?.[0] as keyof typeof assets|undefined;
  if(!aid) return null;
  const a=assets[aid]; const p=Math.min(1,Math.max(0,local/Math.max(1,duration-1)));
  const src=staticFile(a.src); const style:React.CSSProperties={width:"100%",height:"100%",objectFit:"cover",transform:motion("motion" in shot?shot.motion:undefined,p)};
  if(a.kind==="video"){
    const seconds=duration/FPS; const sourceSeconds=Math.max(.1,a.duration||seconds); const rate=sourceSeconds/seconds;
    return <OffthreadVideo src={src} muted playbackRate={rate} style={style}/>;
  }
  return <Img src={src} style={style}/>;
};

export const Film:React.FC=()=>{
  const frame=useCurrentFrame(); const time=frame/FPS;
  const shot=timeline.shots.find((s)=>time>=s.start&&time<s.end) ?? timeline.shots[timeline.shots.length-1];
  const start=Math.round(shot.start*FPS); const duration=Math.max(1,Math.round((shot.end-shot.start)*FPS)); const local=frame-start;
  const edge=Math.min(1,local/12,(duration-local)/12); const transition=shot.transition_in;
  const enter=transition==="cut"?1:interpolate(local,[0,14],[0,1],{extrapolateRight:"clamp"});
  const sceneData=timeline.scenes.find((s)=>time>=s.start&&time<s.end);
  const Scene=sceneData?(scenes as Record<string,React.FC<{durationFrames:number}>>)[sceneData.id]:undefined;
  const sceneIndex=sceneData?Math.max(0,timeline.scenes.findIndex((s)=>s.id===sceneData.id)):0;
  const sceneStart=sceneData?Math.round(sceneData.start*FPS):0;
  const sceneDuration=sceneData?Math.max(1,Math.round((sceneData.end-sceneData.start)*FPS)):1;
  const overlayData="overlay" in shot ? shot.overlay : undefined;
  const Overlay=overlayData?(overlays as Record<string,React.FC<{durationFrames:number;text:string}>>)[overlayData.id]:undefined;
  return <AbsoluteFill style={{background:C.navy,overflow:"hidden"}}>
    <AbsoluteFill style={{opacity:Math.max(.15,Math.min(edge*1.3,enter)),transform:transition==="brake-slam"?`scale(${1.12-.12*enter})`:transition==="page-turn"?`translateX(${(1-enter)*120}px)`:undefined}}>
      {Scene?
        <Sequence from={sceneStart} durationInFrames={sceneDuration} layout="none">
          <SceneCamera durationFrames={sceneDuration} sceneIndex={sceneIndex}>
            <Scene durationFrames={sceneDuration}/>
          </SceneCamera>
        </Sequence>:
        <Base shot={shot} local={local} duration={duration}/>} 
    </AbsoluteFill>
    {Overlay&&
      <Sequence from={start} durationInFrames={duration} layout="none">
        <Overlay durationFrames={duration} text={shot.spoken_text}/>
      </Sequence>} 
    <div style={{position:"absolute",left:44,bottom:34,width:90,height:7,background:C.brass,opacity:.8}}/>
  </AbsoluteFill>;
};
