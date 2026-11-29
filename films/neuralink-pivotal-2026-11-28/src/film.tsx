import '@fontsource/archivo/400.css';
import '@fontsource/archivo/600.css';
import '@fontsource/archivo/800.css';
import '@fontsource/literata/500.css';
import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  Video,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {Activity, Brain, Check, ChevronRight, FlaskConical, Gamepad2, MessageCircle, MousePointer2, Palette, School, Search, ShieldAlert, X} from 'lucide-react';
import {W} from './timing';

const C = {paper: '#f2eee4', ink: '#1b2024', graphite: '#596066', coral: '#e26750', blue: '#3c6f86', paleBlue: '#dbe7ea', paleCoral: '#edd7cf', white: '#fffdf7'};
const ease = Easing.bezier(0.22, 0.72, 0.18, 1);
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const fade = (frame: number, duration: number, edge = 18) => Math.min(interpolate(frame, [0, edge], [0, 1], clamp), interpolate(frame, [duration - edge, duration], [1, 0], clamp));
const enter = (frame: number, at: number, duration = 18) => interpolate(frame, [at, at + duration], [0, 1], {...clamp, easing: ease});

const Cursor: React.FC<{x: number; y: number; scale?: number; click?: number}> = ({x, y, scale = 1, click = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `scale(${scale * (1 - click * 0.12)})`, transformOrigin: 'top left', color: C.ink, zIndex: 30}}>
    <MousePointer2 size={64} fill={C.white} strokeWidth={2.4}/>
    <div style={{position: 'absolute', left: 33, top: 29, width: 20 + click * 34, height: 20 + click * 34, borderRadius: 999, border: `3px solid ${C.coral}`, opacity: click, transform: `translate(-50%, -50%)`}}/>
  </div>
);

const Label: React.FC<{children: React.ReactNode; accent?: boolean; style?: React.CSSProperties}> = ({children, accent, style}) => (
  <div style={{fontFamily: 'Archivo', fontWeight: 600, letterSpacing: 1.6, textTransform: 'uppercase', fontSize: 23, color: accent ? C.coral : C.graphite, ...style}}>{children}</div>
);

const Photo: React.FC<{src: string; frame: number; duration: number; drift?: 'left'|'right'|'in'; children?: React.ReactNode}> = ({src, frame, duration, drift='in', children}) => {
  const p = interpolate(frame, [0, duration], [0, 1], clamp);
  const scale = drift === 'in' ? 1.03 + p * 0.08 : 1.08 - p * 0.04;
  const x = drift === 'left' ? 40 - p * 90 : drift === 'right' ? -40 + p * 90 : -p * 20;
  return <AbsoluteFill style={{overflow: 'hidden', backgroundColor: C.paper}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `translateX(${x}px) scale(${scale})`}}/>
    {children}
  </AbsoluteFill>;
};

const Hook: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame();
  const p = enter(f, 0, 24);
  const click = interpolate(f, [70, 78, 88], [0, 1, 0], clamp);
  return <AbsoluteFill style={{opacity: fade(f, duration)}}>
    <Photo src="assets/generated/hook-mouse-surgery.jpg" frame={f} duration={duration} drift="right">
      <div style={{position:'absolute', inset:0, backgroundColor:'rgba(27,32,36,0.18)'}}/>
      <div style={{position:'absolute', left:112, top:94, width:780, color:C.white, transform:`translateY(${(1-p)*42}px)`, opacity:p}}>
        <Label style={{color:C.white, opacity:.82}}>THE NEXT INPUT DEVICE</Label>
        <div style={{fontFamily:'Archivo', fontSize:84, lineHeight:.94, fontWeight:800, marginTop:20}}>MAY REQUIRE<br/><span style={{color:'#ffc8b9'}}>A SURGEON.</span></div>
      </div>
      <Cursor x={730 + f * 0.58} y={785 - f * 0.38} scale={1.18} click={click}/>
    </Photo>
  </AbsoluteFill>;
};

const Announcement: React.FC<{duration: number}> = ({duration}) => {
  const f = useCurrentFrame();
  const card = spring({frame:f, fps:30, config:{damping:24, stiffness:90, mass:.8}});
  const gate = enter(f, 115, 24);
  const cursorX = interpolate(f,[20,duration-20],[260,1480],{...clamp,easing:ease});
  return <AbsoluteFill style={{backgroundColor:C.paper, opacity:fade(f,duration), color:C.ink}}>
    <div style={{position:'absolute', left:96, top:86}}><Label>November 25, 2026</Label></div>
    <div style={{position:'absolute', left:96, right:96, top:150, height:650, display:'flex', gap:58, alignItems:'center'}}>
      <div style={{width:900, height:520, overflow:'hidden', borderRadius:26, border:`2px solid ${C.ink}`, transform:`translateY(${(1-card)*80}px) rotate(${(1-card)*-2}deg)`, background:C.white}}>
        <Img src={staticFile('assets/real/announcement-preview.jpg')} style={{width:'100%', height:'100%', objectFit:'cover'}}/>
      </div>
      <div style={{width:680}}>
        <div style={{fontFamily:'Literata', fontSize:36, lineHeight:1.25}}>FDA permission to launch</div>
        <div style={{fontFamily:'Archivo', fontWeight:800, fontSize:76, lineHeight:.93, marginTop:16}}>THE LINK<br/>PIVOTAL<br/>STUDY</div>
        <div style={{marginTop:34, display:'flex', alignItems:'center', gap:16, opacity:gate}}><div style={{width:54,height:54,borderRadius:99,background:C.blue,color:C.white,display:'grid',placeItems:'center'}}><Check/></div><Label accent>permission to test</Label></div>
      </div>
    </div>
    <div style={{position:'absolute', left:120, right:120, bottom:98, height:8, background:C.paleBlue, borderRadius:10}}><div style={{height:'100%', width:`${interpolate(f,[0,duration],[0,100],clamp)}%`, background:C.blue}}/></div>
    <Cursor x={cursorX} y={880} scale={.82}/>
  </AbsoluteFill>;
};

const Track: React.FC<{duration: number}> = ({duration}) => {
  const f=useCurrentFrame();
  const run=interpolate(f,[25,duration-55],[0,1],{...clamp,easing:ease});
  const gate1=enter(f,80,20), gate2=enter(f,205,20);
  const x=190+run*1410;
  return <AbsoluteFill style={{background:C.white,color:C.ink,opacity:fade(f,duration)}}>
    <div style={{position:'absolute',left:98,top:80,width:1420}}>
      <Label accent>IMPORTANT DISTINCTION</Label>
      <div style={{fontFamily:'Archivo',fontWeight:800,fontSize:82,lineHeight:1,marginTop:18}}>A PIVOTAL STUDY IS<br/><span style={{color:C.coral}}>NOT APPROVAL TO SELL.</span></div>
    </div>
    <div style={{position:'absolute',left:150,right:150,top:490,height:270}}>
      <div style={{position:'absolute',left:40,right:40,top:128,height:24,background:C.paleBlue,borderRadius:18}}/>
      {[{x:360,title:'EVIDENCE',sub:'definitive study',p:gate1,c:C.blue},{x:1120,title:'MARKET',sub:'future application',p:gate2,c:C.coral}].map((g,i)=><div key={i} style={{position:'absolute',left:g.x,top:0,width:280,opacity:g.p,transform:`translateY(${(1-g.p)*35}px)`}}>
        <div style={{width:280,height:150,border:`3px solid ${g.c}`,borderBottom:'none',borderRadius:'28px 28px 0 0',background:i===0?C.paleBlue:C.paleCoral}}/>
        <div style={{fontFamily:'Archivo',fontWeight:800,fontSize:31,marginTop:18}}>{g.title}</div><Label>{g.sub}</Label>
      </div>)}
      <div style={{position:'absolute',left:x,top:101,width:76,height:76,borderRadius:99,background:C.ink,border:`8px solid ${C.white}`,transform:'translate(-50%,0)',display:'grid',placeItems:'center',color:C.white}}><MousePointer2 fill={C.white} size={35}/></div>
      <div style={{position:'absolute',left:1495,top:72,width:18,height:145,background:C.coral,opacity:interpolate(f,[duration-90,duration-50],[0,1],clamp)}}/>
    </div>
    <div style={{position:'absolute',right:115,bottom:78,fontFamily:'Literata',fontSize:34,color:C.graphite}}>Allowed onto the last serious track.</div>
  </AbsoluteFill>;
};

const Study: React.FC<{duration:number}> = ({duration}) => {
  const f=useCurrentFrame(); const gf=f+W.study;
  const mapIn=enter(f,65,22); const personIn=enter(gf,W.thirty,24);
  const activities=[{at:W.school,Icon:School,t:'SCHOOL'},{at:W.art,Icon:Palette,t:'ART'},{at:W.gaming,Icon:Gamepad2,t:'GAMING'},{at:W.communication,Icon:MessageCircle,t:'COMMUNICATION'}];
  return <AbsoluteFill style={{opacity:fade(f,duration),background:C.paper}}>
    <Photo src="assets/generated/digital-independence.jpg" frame={f} duration={duration} drift="left">
      <div style={{position:'absolute',inset:0,background:'rgba(242,238,228,.20)'}}/>
      <div style={{position:'absolute',left:90,top:80,width:680,background:'rgba(255,253,247,.92)',border:`2px solid ${C.ink}`,borderRadius:28,padding:'34px 40px',transform:`translateX(${(1-mapIn)*-70}px)`,opacity:mapIn}}>
        <Label accent>LINK PIVOTAL STUDY</Label>
        <div style={{fontFamily:'Archivo',fontWeight:800,fontSize:52,lineHeight:1.02,marginTop:12}}>INTENDED MOVEMENT<br/>→ DIGITAL CONTROL</div>
      </div>
      <div style={{position:'absolute',right:85,top:78,width:340,opacity:personIn}}>
        <div style={{fontFamily:'Archivo',fontWeight:800,fontSize:100,lineHeight:.8,color:C.coral}}>30+</div><Label style={{marginTop:18,color:C.ink}}>implanted participants</Label>
        <div style={{display:'flex',gap:9,marginTop:22}}>{['US','CA','UK'].map(x=><div key={x} style={{padding:'10px 15px',background:C.ink,color:C.white,borderRadius:14,fontFamily:'Archivo',fontWeight:800,fontSize:22}}>{x}</div>)}</div>
      </div>
      <div style={{position:'absolute',left:96,bottom:80,display:'flex',gap:14}}>{activities.map(({at,Icon,t})=>{const p=enter(gf,at,16);return <div key={t} style={{width:250,height:105,borderRadius:24,border:`2px solid ${C.ink}`,background:C.white,display:'flex',alignItems:'center',gap:15,padding:'0 24px',opacity:p,transform:`translateY(${(1-p)*30}px)`}}><Icon color={C.blue}/><Label style={{fontSize:18,color:C.ink}}>{t}</Label></div>})}</div>
    </Photo>
  </AbsoluteFill>;
};

const Mechanism: React.FC<{duration:number}> = ({duration}) => {
  const f=useCurrentFrame(); const gf=f+W.how; const soft=enter(f,10,22); const decode=enter(gf,W.software,22);
  const pulse=interpolate(f%60,[0,30,60],[0,1,0],clamp);
  return <AbsoluteFill style={{background:C.ink,color:C.white,opacity:fade(f,duration)}}>
    <div style={{position:'absolute',left:80,top:70}}><Label style={{color:'#b9c9cf'}}>HOW IT WORKS</Label></div>
    <Img src={staticFile('assets/real/neuralink-head.webp')} style={{position:'absolute',left:50,top:130,width:820,height:820,objectFit:'contain',transform:`scale(${.92+soft*.08})`,opacity:.95}}/>
    <div style={{position:'absolute',left:795,top:235,width:950,height:560}}>
      <div style={{fontFamily:'Archivo',fontWeight:800,fontSize:62,lineHeight:1}}>NEURAL ACTIVITY</div>
      <div style={{height:180,marginTop:52,display:'flex',alignItems:'center',gap:8}}>{Array.from({length:28}).map((_,i)=>{const h=25+Math.abs(Math.sin(i*.78+f*.16))*120;return <div key={i} style={{width:15,height:h,background:i<16?C.coral:C.blue,borderRadius:9,opacity:.45+pulse*.5}}/>})}</div>
      <div style={{display:'flex',alignItems:'center',gap:28,marginTop:34,opacity:decode,transform:`translateX(${(1-decode)*60}px)`}}><div style={{fontFamily:'Archivo',fontWeight:800,fontSize:45}}>PATTERN</div><ChevronRight size={54}/><div style={{padding:'23px 32px',borderRadius:20,background:C.blue,fontFamily:'Archivo',fontWeight:800,fontSize:45}}>COMMAND</div></div>
    </div>
    <div style={{position:'absolute',right:86,bottom:62,fontFamily:'Literata',fontSize:30,color:'#c8d2d5'}}>record → train → decode</div>
  </AbsoluteFill>;
};

const NotTelepathy: React.FC<{duration:number}> = ({duration}) => {
  const f=useCurrentFrame(); const gf=f+W.telepathy; const clipStart=26; const clipEnd=161;
  const clipOpacity=Math.min(enter(f,clipStart,16),interpolate(f,[clipEnd-16,clipEnd],[1,0],clamp));
  const joke=enter(gf,W.search,18); const query=['childhood memories','secret thoughts','search history'];
  return <AbsoluteFill style={{background:C.paper,color:C.ink,opacity:fade(f,duration)}}>
    <div style={{position:'absolute',left:70,top:70}}><Label accent>NOT TELEPATHY</Label><div style={{fontFamily:'Archivo',fontWeight:800,fontSize:68,marginTop:14}}>INTENDED MOVEMENT,<br/>NOT MIND READING.</div></div>
    <div style={{position:'absolute',left:70,top:330,width:800,height:520,borderRadius:28,overflow:'hidden',border:`2px solid ${C.ink}`,opacity:clipOpacity}}><Video muted src={staticFile('assets/real/cursor-hand-excerpt.mp4')} startFrom={0} style={{width:'100%',height:'100%',objectFit:'cover'}}/><div style={{position:'absolute',left:20,bottom:20,padding:'9px 14px',background:C.ink,color:C.white,borderRadius:12,fontFamily:'Archivo',fontSize:18}}>OFFICIAL NEURALINK VISUAL</div></div>
    <div style={{position:'absolute',right:90,top:300,width:830,opacity:joke,transform:`translateY(${(1-joke)*50}px)`}}>
      <div style={{border:`3px solid ${C.ink}`,borderRadius:28,overflow:'hidden',background:C.white}}>
        <div style={{height:70,background:C.paleBlue,display:'flex',alignItems:'center',gap:14,padding:'0 25px'}}><Search/><Label style={{color:C.ink}}>private search</Label></div>
        {query.map((q,i)=>{const active=i===2;return <div key={q} style={{height:100,display:'flex',alignItems:'center',gap:18,padding:'0 28px',borderTop:`1px solid ${C.graphite}`,background:active?C.paleCoral:C.white,opacity:enter(gf,W.search+i*9,14)}}>{active?<Check color={C.coral}/>:<X color={C.graphite}/>}<div style={{fontFamily:'Archivo',fontWeight:active?800:600,fontSize:31}}>{q}</div></div>})}
      </div>
      <div style={{fontFamily:'Literata',fontSize:28,marginTop:22,color:C.graphite}}>No surgery required for the third one.</div>
    </div>
  </AbsoluteFill>;
};

const UCSF: React.FC<{duration:number}> = ({duration}) => {
  const f=useCurrentFrame(); const gf=f+W.alone; const s=enter(gf,W.speech,18), g=enter(gf,W.gestures,18), a=enter(gf,W.avatar,18);
  const crop=interpolate(f,[0,duration],[1.02,1.14],{...clamp,easing:ease});
  return <AbsoluteFill style={{background:C.white,color:C.ink,opacity:fade(f,duration)}}>
    <div style={{position:'absolute',left:72,top:60}}><Label>SEPARATE NIH-FUNDED UCSF STUDY · SEPTEMBER 2026</Label></div>
    <div style={{position:'absolute',left:70,top:125,width:1030,height:820,overflow:'hidden',borderRadius:28,border:`2px solid ${C.ink}`}}><Img src={staticFile('assets/real/ucsf-fig1.webp')} style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'10% 20%',transform:`scale(${crop})`}}/><div style={{position:'absolute',inset:0,border:`10px solid ${C.white}`,pointerEvents:'none'}}/></div>
    <div style={{position:'absolute',right:80,top:175,width:700}}>
      <div style={{fontFamily:'Archivo',fontWeight:800,fontSize:76,lineHeight:.96}}>ONE IMPLANT.<br/>TWO CHANNELS.</div>
      {[{p:s,t:'SPEECH',c:C.blue},{p:g,t:'GESTURE',c:C.coral}].map(x=><div key={x.t} style={{height:112,border:`3px solid ${x.c}`,borderRadius:22,marginTop:24,display:'flex',alignItems:'center',padding:'0 28px',fontFamily:'Archivo',fontWeight:800,fontSize:42,opacity:x.p,transform:`translateX(${(1-x.p)*70}px)`}}>{x.t}<Activity style={{marginLeft:'auto'}}/></div>)}
      <div style={{height:150,background:C.ink,color:C.white,borderRadius:24,marginTop:28,padding:'28px 30px',opacity:a,transform:`scale(${.92+.08*a})`}}><Label style={{color:'#c8d2d5'}}>REAL-TIME OUTPUT</Label><div style={{fontFamily:'Archivo',fontWeight:800,fontSize:44,marginTop:7}}>FULL-BODY AVATAR</div></div>
      <div style={{fontFamily:'Literata',fontSize:28,color:C.graphite,marginTop:24}}>Small proof of concept. Powerful implication.</div>
    </div>
  </AbsoluteFill>;
};

const Risk: React.FC<{duration:number}> = ({duration}) => {
  const f=useCurrentFrame(); const gf=f+W.plot; const items=[{at:W.surgery,t:'SURGERY'},{at:W.safety,t:'LONG-TERM SAFETY'},{at:W.guarantee,t:'NO GUARANTEE'}];
  return <AbsoluteFill style={{opacity:fade(f,duration)}}>
    <Photo src="assets/generated/experimental-decision.jpg" frame={f} duration={duration} drift="right">
      <div style={{position:'absolute',inset:0,background:'rgba(27,32,36,.32)'}}/>
      <div style={{position:'absolute',left:80,top:68,color:C.white}}><Label style={{color:'#ffd1c6'}}>THE ACTUAL PLOT TWIST</Label><div style={{fontFamily:'Archivo',fontWeight:800,fontSize:75,lineHeight:.95,marginTop:17}}>NO LONGER<br/>A LAB DEMO.<br/><span style={{color:'#ffd1c6'}}>STILL EXPERIMENTAL.</span></div></div>
      <div style={{position:'absolute',right:85,top:170,width:650}}>{items.map((it,i)=>{const p=enter(gf,it.at,20);return <div key={it.t} style={{height:120,marginBottom:18,borderRadius:24,background:i===2?C.coral:'rgba(255,253,247,.93)',color:i===2?C.white:C.ink,border:`2px solid ${i===2?C.coral:C.ink}`,display:'flex',alignItems:'center',gap:22,padding:'0 28px',opacity:p,transform:`translateX(${(1-p)*80}px)`}}><ShieldAlert/><div style={{fontFamily:'Archivo',fontWeight:800,fontSize:35}}>{it.t}</div></div>})}</div>
      <div style={{position:'absolute',left:92,bottom:67,fontFamily:'Literata',fontSize:29,color:C.white}}>Experimental medical device · outcome not guaranteed</div>
    </Photo>
  </AbsoluteFill>;
};

const FinalQuestion: React.FC<{duration:number}> = ({duration}) => {
  const f=useCurrentFrame(); const gf=f+W.question; const first=enter(f,12,22); const lost=enter(gf,W.lost,20); const freedom=enter(gf,W.freedom,18); const click=interpolate(gf,[W.click,W.click+8,W.click+20],[0,1,0],clamp);
  const opening=interpolate(gf,[W.click,W.click+34],[0,1],{...clamp,easing:ease});
  return <AbsoluteFill style={{opacity:fade(f,duration,6)}}>
    <Photo src="assets/generated/one-click-freedom.jpg" frame={f} duration={duration} drift="in">
      <div style={{position:'absolute',inset:0,background:`rgba(27,32,36,${.52-opening*.27})`}}/>
      <div style={{position:'absolute',left:88,top:75,width:1080,color:C.white,opacity:first}}><Label style={{color:'#cfdde1'}}>THE REAL QUESTION</Label><div style={{fontFamily:'Literata',fontSize:47,lineHeight:1.16,marginTop:18}}>Not “Would you put a chip in your brain?”</div></div>
      <div style={{position:'absolute',left:88,top:300,width:1150,color:C.white,opacity:lost,transform:`translateY(${(1-lost)*45}px)`}}><div style={{fontFamily:'Archivo',fontWeight:800,fontSize:86,lineHeight:.95}}>IF YOU LOST THE ABILITY<br/>TO MOVE OR SPEAK…</div></div>
      <div style={{position:'absolute',left:88,bottom:105,color:C.white,opacity:freedom}}><div style={{fontFamily:'Archivo',fontWeight:800,fontSize:60}}>HOW MUCH FREEDOM</div><div style={{fontFamily:'Literata',fontSize:46,color:'#ffd0c4'}}>would one click be worth?</div></div>
      <Cursor x={1510-opening*170} y={690-opening*80} scale={1.28} click={click}/>
      <div style={{position:'absolute',right:88,bottom:72,width:260,height:10,background:C.white,opacity:.28}}><div style={{width:`${opening*100}%`,height:'100%',background:C.coral}}/></div>
    </Photo>
  </AbsoluteFill>;
};

export const NeuralinkPivotalFilm: React.FC = () => {
  const {durationInFrames}=useVideoConfig();
  const scenes=[
    {from:0,to:121,C:Hook},
    {from:101,to:434,C:Announcement},
    {from:414,to:874,C:Track},
    {from:854,to:1503,C:Study},
    {from:1483,to:1729,C:Mechanism},
    {from:1709,to:1971,C:NotTelepathy},
    {from:1951,to:2414,C:UCSF},
    {from:2394,to:2758,C:Risk},
    {from:2738,to:durationInFrames,C:FinalQuestion},
  ];
  return <AbsoluteFill style={{background:C.paper}}>{scenes.map((s,i)=><Sequence key={i} from={s.from} durationInFrames={s.to-s.from}><s.C duration={s.to-s.from}/></Sequence>)}</AbsoluteFill>;
};
