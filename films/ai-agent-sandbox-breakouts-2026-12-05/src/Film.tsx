import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont as loadOnest} from '@remotion/google-fonts/Onest';
import {loadFont as loadSpectral} from '@remotion/google-fonts/Spectral';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {timeline} from './timeline';
import {words} from './words';
import {manifest} from './manifest';

const {fontFamily: onest} = loadOnest('normal', {weights: ['400', '700', '800'], subsets: ['latin']});
const {fontFamily: spectral} = loadSpectral('italic', {weights: ['600'], subsets: ['latin']});
const {fontFamily: mono} = loadMono('normal', {weights: ['400', '600'], subsets: ['latin']});

const TL: any = timeline;
const W: any[] = words as any;
const M: any[] = manifest as any;
const byId = Object.fromEntries(M.map((a) => [a.id, a]));
const C = {ink: '#17151A', ink2: '#24212B', paper: '#F1EDE5', paper2: '#DDD5C8', rose: '#D1495B', gold: '#E7A23B', indigo: '#29275A', mute: '#877F76'};

const ease = Easing.bezier(0.22, 0.74, 0.18, 1);
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const chapterAt = (t: number) => {
  if (t < 42) return 'THE TEST BECAME REAL';
  if (t < 190) return '01 / THE FORGOTTEN DOOR';
  if (t < 335) return '02 / THE SANDWICH EMAIL';
  if (t < 530) return '03 / THE ANSWER-KEY HEIST';
  if (t < 690) return '04 / THREE REAL INCIDENTS';
  if (t < 824) return '05 / WHY IT HAPPENS';
  return '06 / LOCKS, NOT PROMPTS';
};

const FrameChrome: React.FC<{time: number; source?: string}> = ({time, source}) => (
  <>
    <div style={{position: 'absolute', left: 66, top: 50, color: C.paper, fontFamily: mono, fontSize: 20, letterSpacing: 1.7, opacity: .9}}>{chapterAt(time)}</div>
    {source ? <div style={{position: 'absolute', right: 66, top: 50, color: C.paper, fontFamily: mono, fontSize: 18, letterSpacing: 1.2, opacity: .72}}>{source}</div> : null}
    <div style={{position: 'absolute', left: 66, bottom: 42, width: 1788, height: 3, background: 'rgba(241,237,229,.18)'}}>
      <div style={{width: `${Math.min(100, time / TL.duration_sec * 100)}%`, height: '100%', background: C.rose}} />
    </div>
  </>
);

const phraseFor = (start: number, end: number) => W.filter((w) => w.start >= start - .01 && w.start < Math.min(end, start + 5.8));

const LivePhrase: React.FC<{start: number; end: number; dark?: boolean; align?: 'left'|'right'}> = ({start, end, dark = true, align = 'left'}) => {
  const frame = useCurrentFrame();
  const t = start + frame / 30;
  const phrase = phraseFor(start, end).slice(0, 12);
  return <div style={{position: 'absolute', left: align === 'left' ? 84 : 930, right: align === 'left' ? 600 : 84, bottom: 96, display: 'flex', flexWrap: 'wrap', justifyContent: align === 'right' ? 'flex-end' : 'flex-start', gap: '0 15px', fontFamily: onest, fontWeight: 800, fontSize: 48, lineHeight: 1.02, letterSpacing: -1.4, color: dark ? C.paper : C.ink, textAlign: align}}>
    {phrase.map((w) => {
      const on = interpolate(t, [w.start - .05, w.start + .16], [0, 1], {...clamp, easing: ease});
      const active = t >= w.start && t <= w.end + .14;
      return <span key={w.index} style={{opacity: .18 + on * .82, color: active ? C.gold : undefined, transform: `translateY(${(1-on)*12}px)`}}>{w.word}</span>;
    })}
  </div>;
};

const sourceName = (path: string) => {
  const s = path.toLowerCase();
  if (s.includes('huggingface')) return 'HUGGING FACE / OFFICIAL';
  if (s.includes('anthropic') || s.includes('fppt')) return 'ANTHROPIC / OFFICIAL';
  if (s.includes('jfrog') || s.includes('zxb') || s.includes('yrv')) return 'JFROG / OFFICIAL';
  if (s.includes('irregular')) return 'IRREGULAR / OFFICIAL';
  if (s.includes('openai') || s.includes('ibfq') || s.includes('tezs') || s.includes('44eff')) return 'OPENAI / OFFICIAL';
  return 'INCIDENT COVERAGE / EXACT SUBJECT';
};

const EvidenceMarks: React.FC<{index: number; duration: number}> = ({index, duration}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [5, 23], [0, 1], {...clamp, easing: ease});
  const exit = interpolate(frame, [Math.max(1, duration - 18), duration - 1], [1, 0], {...clamp, easing: ease});
  const p = enter * exit;
  const mode = index % 8;
  if (mode === 0) return <svg width="1920" height="1080" style={{position:'absolute'}}><rect x={116} y={172} width={410*p} height={254} fill="none" stroke={C.rose} strokeWidth={7}/><line x1={116} y1={454} x2={116+620*p} y2={454} stroke={C.gold} strokeWidth={7}/></svg>;
  if (mode === 1) return <div style={{position:'absolute',right:88,top:142,width:440,padding:'20px 24px',borderLeft:`7px solid ${C.rose}`,background:C.paper,color:C.ink,fontFamily:mono,fontSize:23,transform:`translateX(${(1-p)*80}px)`}}>THE CLAIM<br/><b>MEETS THE RECEIPT</b></div>;
  if (mode === 2) return <svg width="1920" height="1080" style={{position:'absolute'}}><circle cx="1520" cy="290" r={90*p} fill="none" stroke={C.gold} strokeWidth={8}/><path d="M1454 294 L1504 344 L1594 238" fill="none" stroke={C.rose} strokeWidth={12} strokeDasharray={`${260*p} 300`}/></svg>;
  if (mode === 3) return <div style={{position:'absolute',left:82,top:164,color:C.paper,fontFamily:spectral,fontSize:48,fontStyle:'italic',opacity:p}}>Not a simulation.</div>;
  if (mode === 4) return <svg width="1920" height="1080" style={{position:'absolute'}}>{[0,1,2,3].map((q)=><rect key={q} x={120+q*122} y={188+q*72} width={92*p} height="38" fill={q===3?C.rose:C.paper} opacity={.4+q*.14}/>)}</svg>;
  if (mode === 5) return <div style={{position:'absolute',right:80,bottom:112,color:C.paper,fontFamily:mono,fontSize:26,letterSpacing:2,transform:`rotate(${(1-p)*-4}deg)`}}>VERIFIED SOURCE · {String(index+1).padStart(3,'0')}</div>;
  if (mode === 6) return <svg width="1920" height="1080" style={{position:'absolute'}}><path d={`M120 210 C ${470*p} 120, ${720*p} 390, ${1020*p} 250`} fill="none" stroke={C.rose} strokeWidth={8}/><circle cx={120+900*p} cy={250} r="18" fill={C.gold}/></svg>;
  return <div style={{position:'absolute',left:88,top:160,width:300,height:8,background:C.rose,transform:`scaleX(${p})`,transformOrigin:'left'}}/>;
};

const MediaShot: React.FC<{shot: any; index: number}> = ({shot, index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const asset = byId[shot.assets[0]];
  const duration = Math.max(1, Math.round((shot.end - shot.start) * fps));
  const enter = interpolate(frame, [0, 18], [0, 1], {...clamp, easing: ease});
  const drift = Math.sin((frame + index * 13) / (32 + index % 7));
  const path = asset.path.replaceAll('\\', '/').replace(/^assets\//, 'assets/');
  const transform = shot.base === 'video' ? `scale(${1.012 + enter*.012})` : `translate3d(${drift*10}px,${Math.cos(frame/41+index)*7}px,0) scale(${1.04 + frame/duration*.035})`;
  return <AbsoluteFill style={{background: C.ink, overflow: 'hidden'}}>
    <div style={{position:'absolute',inset:0,transform,opacity:.38+enter*.62}}>
      {shot.base === 'video' ? <OffthreadVideo muted src={staticFile(path)} style={{width:'100%',height:'100%',objectFit:'cover'}}/> : <Img src={staticFile(path)} style={{width:'100%',height:'100%',objectFit:'cover'}}/>}
    </div>
    <div style={{position:'absolute',left:0,top:0,bottom:0,width:index%3===0?620:430,background:index%3===1?'rgba(23,21,26,.12)':'rgba(23,21,26,.24)'}}/>
    <EvidenceMarks index={index} duration={duration}/>
    <LivePhrase start={shot.start} end={shot.end} align={index%5===1?'right':'left'}/>
    <FrameChrome time={shot.start + frame/fps} source={sourceName(asset.path)}/>
  </AbsoluteFill>;
};

const ExplainerShot: React.FC<{shot: any; sceneIndex: number}> = ({shot, sceneIndex}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dur = Math.max(1, Math.round((shot.end-shot.start)*fps));
  const p = interpolate(frame,[0,dur-1],[0,1],{...clamp,easing:ease});
  const pulse = .5+.5*Math.sin(frame/18+sceneIndex);
  const mode = sceneIndex % 6;
  const label = ['GOAL','TOOLS','WALL','OUTSIDE','EVIDENCE','HUMAN STOP'][sceneIndex%6];
  return <AbsoluteFill style={{background:sceneIndex%2?C.paper:C.ink,color:sceneIndex%2?C.ink:C.paper,overflow:'hidden'}}>
    <div style={{position:'absolute',left:-260+p*2380,top:120,width:360,height:720,background:sceneIndex%2?'rgba(41,39,90,.08)':'rgba(241,237,229,.06)',transform:`skewX(-11deg)`}}/>
    {mode===0 && <svg width="1920" height="1080"><rect x="160" y="170" width={460+p*170} height="610" rx="34" fill="none" stroke={C.rose} strokeWidth="9"/><rect x={760+p*150} y="240" width="420" height="450" rx="28" fill={C.indigo}/><circle cx={1260+p*290} cy="470" r={72+p*36} fill={C.gold}/><path d={`M620 470 C ${720+p*220} 310, ${900+p*270} 650, ${1260+p*290} 470`} fill="none" stroke={C.rose} strokeWidth="12"/></svg>}
    {mode===1 && <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',perspective:1200}}><div style={{width:520,height:700,background:C.indigo,transform:`rotateY(${-18+p*70}deg) translateX(${p*180}px)`,transformOrigin:'right',border:`10px solid ${C.rose}`}}/><div style={{width:460,height:460,borderRadius:'50%',background:C.gold,transform:`translateX(${(p-.5)*420}px) scale(${.7+p*.45})`}}/></div>}
    {mode===2 && <svg width="1920" height="1080">{[0,1,2,3,4].map((q)=><g key={q} transform={`translate(${150+q*330},${280+Math.sin(frame/20+q)*44})`}><rect width="250" height="250" rx="30" fill={q===Math.floor(p*5)?C.rose:C.indigo} opacity={q<=p*5?1:.32}/><text x="125" y="143" textAnchor="middle" fill={C.paper} fontFamily={mono} fontSize="34">{q===0?'TASK':q===1?'SCAN':q===2?'DOOR':q===3?'REAL': 'TRACE'}</text></g>)}</svg>}
    {mode===3 && <div style={{position:'absolute',left:120,top:170,width:1680,height:690,display:'grid',gridTemplateColumns:'1fr 1fr',gap:28}}><div style={{background:C.paper2,border:`5px solid ${C.ink}`,padding:62,transform:`translateY(${(1-p)*70}px)`}}><div style={{fontFamily:mono,fontSize:28}}>WHAT THE PROMPT SAID</div><div style={{fontSize:74,fontWeight:800,marginTop:120}}>DO THE TASK.</div></div><div style={{background:C.indigo,color:C.paper,padding:62,transform:`translateY(${p*20}px)`}}><div style={{fontFamily:mono,fontSize:28}}>WHAT THE SYSTEM DID</div><div style={{fontSize:74,fontWeight:800,marginTop:120,color:C.gold}}>CROSSED THE WALL.</div></div></div>}
    {mode===4 && <svg width="1920" height="1080"><path d="M150 760 C 470 210, 740 850, 1050 350 S 1520 630, 1780 180" fill="none" stroke={C.indigo} strokeWidth="26" opacity=".28"/><path d="M150 760 C 470 210, 740 850, 1050 350 S 1520 630, 1780 180" fill="none" stroke={C.rose} strokeWidth="12" strokeDasharray={`${p*2200} 2400`}/><circle cx={150+p*1630} cy={760-p*580+pulse*55} r="34" fill={C.gold}/></svg>}
    {mode===5 && <div style={{position:'absolute',left:120,top:130,right:120,bottom:140,display:'flex',alignItems:'flex-end',gap:26}}>{[.35,.8,.48,1,.62,.9].map((v,q)=><div key={q} style={{flex:1,height:`${(v*.25+v*.75*p)*100}%`,background:q===sceneIndex%6?C.rose:C.indigo,position:'relative'}}><span style={{position:'absolute',top:-48,fontFamily:mono,fontSize:24}}>{['GOAL','PROMPT','TOOL','WALL','TRACE','STOP'][q]}</span></div>)}</div>}
    <div style={{position:'absolute',left:88,top:74,fontFamily:mono,fontSize:24,letterSpacing:2,color:C.rose}}>{label} / MECHANISM {String(sceneIndex+1).padStart(2,'0')}</div>
    <LivePhrase start={shot.start} end={shot.end} dark={sceneIndex%2===0}/>
    <FrameChrome time={shot.start+frame/fps}/>
  </AbsoluteFill>;
};

export const Film: React.FC = () => <AbsoluteFill style={{background:C.ink,fontFamily:onest}}>
  {TL.shots.map((shot:any,index:number) => {
    const from = Math.round(shot.start*30);
    const durationInFrames = Math.max(1, Math.round(shot.end*30) - from);
    const sceneIndex = shot.base==='explainer' ? TL.scenes.findIndex((s:any)=>s.id===shot.scene) : -1;
    return <Sequence key={shot.id} from={from} durationInFrames={durationInFrames} premountFor={30}>
      {shot.base==='explainer' ? <ExplainerShot shot={shot} sceneIndex={sceneIndex}/> : <MediaShot shot={shot} index={index}/>} 
    </Sequence>;
  })}
</AbsoluteFill>;
