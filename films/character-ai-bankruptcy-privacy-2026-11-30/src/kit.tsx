import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {loadFont as loadSans} from '@remotion/google-fonts/InstrumentSans';
import {loadFont as loadSerif} from '@remotion/google-fonts/Merriweather';

export const sans=loadSans('normal',{weights:['400','600','700'],subsets:['latin']}).fontFamily;
export const serif=loadSerif('normal',{weights:['400','700'],subsets:['latin']}).fontFamily;
export const C={paper:'#F4EFE7',ink:'#18212B',muted:'#68717A',red:'#C64236',indigo:'#20304A',cyan:'#4CC9D8',line:'#AEB5B8',white:'#FFFDF8'};
export const ease=(f:number,a:number,d:number)=>interpolate(f,[a,a+d],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.22,.72,.24,1)});
export const exit=(f:number,a:number,d:number)=>interpolate(f,[a,a+d],[1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.42,0,.24,1)});
export type SceneProps={duration:number; phrase:string; chapter:number};
export const Canvas:React.FC<React.PropsWithChildren<{tone?:'paper'|'ink'}>>=({children,tone='paper'})=><div style={{position:'absolute',inset:0,overflow:'hidden',background:tone==='paper'?C.paper:C.ink,color:tone==='paper'?C.ink:C.paper,fontFamily:sans}}>{children}</div>;
export const Kicker:React.FC<{children:React.ReactNode;dark?:boolean}>=({children,dark})=><div style={{fontSize:24,fontWeight:700,letterSpacing:2.5,textTransform:'uppercase',color:dark?C.cyan:C.red}}>{children}</div>;
export const Spoken:React.FC<{text:string;dark?:boolean}>=({text,dark})=>{const f=useCurrentFrame();const o=ease(f,4,16);return <div style={{position:'absolute',left:92,bottom:72,maxWidth:1450,fontSize:30,fontWeight:600,lineHeight:1.15,color:dark?C.paper:C.ink,opacity:o,transform:`translateY(${(1-o)*18}px)`}}>{text}</div>};
export const Rule:React.FC<{x:number;y:number;w:number;color?:string}>=({x,y,w,color=C.red})=><div style={{position:'absolute',left:x,top:y,width:w,height:8,background:color}}/>;
