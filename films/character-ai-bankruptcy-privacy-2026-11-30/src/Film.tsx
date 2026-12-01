import React from 'react';
import {AbsoluteFill,Img,OffthreadVideo,Sequence,staticFile,useCurrentFrame} from 'remotion';
import timeline from './timeline.json';
import wordData from './words.json';
import {C,ease,sans} from './kit';
import {S001} from './scenes/S001'; import {S002} from './scenes/S002'; import {S003} from './scenes/S003'; import {S004} from './scenes/S004'; import {S005} from './scenes/S005'; import {S006} from './scenes/S006'; import {S007} from './scenes/S007';
import {S008} from './scenes/S008'; import {S009} from './scenes/S009'; import {S010} from './scenes/S010'; import {S011} from './scenes/S011'; import {S012} from './scenes/S012'; import {S013} from './scenes/S013'; import {S014} from './scenes/S014';

const sceneMap:Record<string,React.FC<any>>={S001,S002,S003,S004,S005,S006,S007,S008,S009,S010,S011,S012,S013,S014};
const words=(wordData as any).words as Array<{word:string;start:number;end:number}>;
type Shot=typeof timeline.shots[number];

const phraseFor=(s:Shot)=>words.filter((w,i)=>i>=(s.anchor_word_idx??0)&&w.start<s.end).slice(0,14).map(w=>w.word).join(' ');
const sourceFor=(s:Shot)=>s.start<115?'CHARACTER.AI • CHAPTER 11 NOTICE':s.start<275?'CHARACTER.AI • PRIVACY TERMS':s.start<435?'DELAWARE BANKRUPTCY RECORD':s.start<610?'23ANDME • COURT-SUPERVISED SALE':'PRIVACY CHECKLIST • VERIFIED SOURCES';

const EvidenceOverlay:React.FC<{shot:Shot;dark?:boolean}>=({shot,dark})=>{const f=useCurrentFrame();const a=ease(f,4,16),b=ease(f,18,18);return <><div style={{position:'absolute',left:58,top:54,display:'flex',alignItems:'center',gap:16,opacity:a}}><div style={{width:54,height:8,background:C.red}}/><div style={{fontFamily:sans,fontSize:21,fontWeight:700,letterSpacing:1.9,color:dark?C.paper:C.ink}}>{sourceFor(shot)}</div></div><div style={{position:'absolute',left:68,bottom:64,maxWidth:1420,padding:'20px 26px',background:dark?'rgba(24,33,43,.88)':'rgba(244,239,231,.92)',borderLeft:`8px solid ${C.red}`,fontFamily:sans,fontSize:34,fontWeight:700,lineHeight:1.12,color:dark?C.paper:C.ink,opacity:b,transform:`translateY(${(1-b)*18}px)`}}>{phraseFor(shot)}</div></>};

const TransitionMark:React.FC<{name:string}>=({name})=>{const f=useCurrentFrame();if(name==='cut')return null;const p=ease(f,0,15);const vertical=['paper-fold','court-door','split-verdict'].includes(name);return <div style={{position:'absolute',zIndex:20,left:vertical?0:undefined,right:vertical?undefined:0,top:0,width:vertical?`${(1-p)*100}%`:'14px',height:vertical?'100%':`${(1-p)*100}%`,background:name.includes('barcode')?C.red:C.indigo}}/>};

const MediaShot:React.FC<{shot:Shot}>=({shot})=>{const f=useCurrentFrame();const id=(shot.assets??[])[0] as string;const isVideo=shot.base==='video';const p=ease(f,0,18);const motion=(shot as any).motion as string|undefined;let tx=0,ty=0,sc=1;if(!isVideo){const k=ease(f,0,Math.max(30,Math.round((shot.end-shot.start)*30)-1));sc=1.015+.025*k;if(motion?.includes('ne')){tx=18*k;ty=-12*k}else if(motion?.includes('sw')){tx=-18*k;ty=12*k}else if(motion?.includes('left'))tx=-22*k;else if(motion?.includes('right'))tx=22*k;else if(motion?.includes('up'))ty=-18*k;else if(motion?.includes('down'))ty=18*k;else sc=1.02+.04*k}
return <AbsoluteFill style={{background:C.ink,overflow:'hidden'}}><div style={{position:'absolute',inset:0,opacity:p,transform:`translate(${tx}px,${ty}px) scale(${sc})`}}>{isVideo?<OffthreadVideo muted src={staticFile(`assets/video/${id}.mp4`)} style={{width:'100%',height:'100%',objectFit:'cover'}}/>:<Img src={staticFile(`assets/images/${id}.png`)} style={{width:'100%',height:'100%',objectFit:'cover'}}/>}</div><div style={{position:'absolute',left:0,right:0,bottom:0,height:270,background:'rgba(24,33,43,.30)'}}/><EvidenceOverlay shot={shot} dark/><TransitionMark name={(shot as any).transition_in}/></AbsoluteFill>};

const ExplainerShot:React.FC<{shot:Shot}>=({shot})=>{const Comp=sceneMap[(shot as any).scene];return <Comp duration={Math.round((shot.end-shot.start)*30)} phrase={phraseFor(shot)} chapter={Number(String((shot as any).scene).slice(1))}/>};

export const Film:React.FC=()=> <AbsoluteFill style={{background:C.ink}}>{(timeline.shots as Shot[]).map((shot)=>{const from=Math.round(shot.start*30);const dur=Math.max(1,Math.round(shot.end*30)-from);return <Sequence key={shot.id} from={from} durationInFrames={dur} premountFor={30}>{shot.base==='explainer'?<ExplainerShot shot={shot}/>:<MediaShot shot={shot}/>}</Sequence>})}</AbsoluteFill>;
