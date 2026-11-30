import React from 'react';
import {AbsoluteFill, Easing, interpolate, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/ibm-plex-mono/500.css';

export const C = {ink:'#050706', paper:'#eef2e8', lime:'#c8ff37', coral:'#ff5d4a', fog:'#9ca69a', panel:'#121714'};
export const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'} as const;
export const enter = (f:number, start=0, duration=18) => interpolate(f,[start,start+duration],[0,1],{...clamp,easing:ease});

export const Base:React.FC<{children:React.ReactNode; chapter:string; n:string}> = ({children,chapter,n}) => (
  <AbsoluteFill style={{backgroundColor:C.ink,color:C.paper,fontFamily:'Space Grotesk',overflow:'hidden'}}>
    <div style={{position:'absolute',left:54,top:44,fontFamily:'IBM Plex Mono',fontSize:18,letterSpacing:2,color:C.fog}}>{n} / {chapter.toUpperCase()}</div>
    <div style={{position:'absolute',right:54,top:48,width:180,height:2,backgroundColor:C.panel}}><div style={{width:'38%',height:'100%',backgroundColor:C.lime}} /></div>
    {children}
  </AbsoluteFill>
);

export const Clip:React.FC<{src:string; style?:React.CSSProperties; drift?:number; dim?:number}> = ({src,style,drift=1,dim=0}) => {
  const f=useCurrentFrame();
  const x=Math.sin((f+17)*0.006)*10*drift;
  const y=Math.cos((f+9)*0.005)*7*drift;
  const scale=1.035+f*0.00012*drift;
  return <div style={{position:'absolute',overflow:'hidden',backgroundColor:C.panel,...style}}>
    <OffthreadVideo muted src={staticFile(`assets/clips/${src}`)} style={{width:'100%',height:'100%',objectFit:'cover',transform:`translate(${x}px,${y}px) scale(${scale})`}} />
    {dim>0 && <div style={{position:'absolute',inset:0,backgroundColor:`rgba(5,7,6,${dim})`}} />}
  </div>;
};

export const ClipRun:React.FC<{clips:string[]; inset?:number; radius?:number}> = ({clips,inset=0,radius=0}) => {
  const f=useCurrentFrame();
  const slot=108;
  const idx=Math.min(clips.length-1,Math.floor(f/slot));
  const local=f-idx*slot;
  const reveal=interpolate(local,[0,14],[0,1],{...clamp,easing:ease});
  return <div style={{position:'absolute',inset,overflow:'hidden',borderRadius:radius}}>
    <Clip src={clips[idx]} style={{inset:0,clipPath:`inset(${(1-reveal)*7}% 0 0 0)`}} />
    <div style={{position:'absolute',left:0,bottom:0,width:`${Math.min(100,(local/slot)*100)}%`,height:4,backgroundColor:C.lime}} />
  </div>;
};

export const BigType:React.FC<{children:React.ReactNode; top?:number; left?:number; size?:number; color?:string; width?:number; atFrame?:number}> = ({children,top=180,left=110,size=104,color=C.paper,width=1300,atFrame=0}) => {
  const f=useCurrentFrame(); const p=enter(f,atFrame,20);
  return <div style={{position:'absolute',left,top,width,fontWeight:700,fontSize:size,lineHeight:0.92,letterSpacing:-4,color,opacity:p,transform:`translateY(${(1-p)*44}px)`}}>{children}</div>;
};

export const Label:React.FC<{children:React.ReactNode; x:number;y:number; accent?:boolean; start?:number}> = ({children,x,y,accent=false,start=0}) => {
  const f=useCurrentFrame(); const p=enter(f,start,15);
  return <div style={{position:'absolute',left:x,top:y,padding:'12px 18px',border:`1px solid ${accent?C.lime:'#4b554d'}`,backgroundColor:accent?C.lime:C.panel,color:accent?C.ink:C.paper,fontFamily:'IBM Plex Mono',fontSize:22,letterSpacing:1,opacity:p,transform:`translateY(${(1-p)*18}px)`}}>{children}</div>;
};

export const Cue:React.FC<{children:React.ReactNode; from:number; to?:number; x?:number;y?:number;size?:number;color?:string;align?:'left'|'center'|'right'}> = ({children,from,to=99999,x=110,y=790,size=52,color=C.paper,align='left'}) => {
  const f=useCurrentFrame(); const a=enter(f,from,16); const b=interpolate(f,[to-14,to],[1,0],clamp); const p=Math.min(a,b);
  return <div style={{position:'absolute',left:x,top:y,width:1700,fontSize:size,fontWeight:700,lineHeight:1.02,color,textAlign:align,opacity:p,transform:`translateY(${(1-p)*24}px)`}}>{children}</div>;
};

export const Rule:React.FC<{x:number;y:number;width:number;start?:number;color?:string}> = ({x,y,width,start=0,color=C.lime}) => {const f=useCurrentFrame();const p=enter(f,start,22);return <div style={{position:'absolute',left:x,top:y,width:width*p,height:5,backgroundColor:color}}/>};

export const Meter:React.FC<{value:number;label:string;x:number;y:number;start?:number;color?:string}> = ({value,label,x,y,start=0,color=C.lime}) => {const f=useCurrentFrame();const p=enter(f,start,24);return <div style={{position:'absolute',left:x,top:y,width:460}}><div style={{fontFamily:'IBM Plex Mono',fontSize:18,color:C.fog,marginBottom:12}}>{label}</div><div style={{height:18,backgroundColor:C.panel}}><div style={{height:'100%',width:`${value*p}%`,backgroundColor:color}} /></div></div>};

export const Grid:React.FC = () => <AbsoluteFill style={{opacity:.11,backgroundImage:'linear-gradient(#8ea08e 1px,transparent 1px),linear-gradient(90deg,#8ea08e 1px,transparent 1px)',backgroundSize:'72px 72px'}}/>;
