import '@fontsource/roboto-condensed/500.css';
import '@fontsource/roboto-condensed/700.css';
import '@fontsource/ibm-plex-serif/400.css';
import '@fontsource/ibm-plex-serif/600.css';
import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Box,
  Camera,
  Check,
  Factory,
  Gauge,
  Hand,
  Home,
  Languages,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
  Unplug,
  X,
} from 'lucide-react';
import manifestJson from './edit-manifest.json';
import type {EditManifest, Shot} from './types';

const manifest = manifestJson as EditManifest;
const BG = '#111317';
const PANEL = '#1a1e24';
const PANEL_2 = '#242a31';
const INK = '#f3efe6';
const MUTED = '#a9afb6';
const YELLOW = '#f5c84c';
const RED = '#ef665f';
const GREEN = '#73c9a6';
const BLUE = '#7cb7df';
const SAFE_X = 116;

const ease = Easing.bezier(0.22, 0.75, 0.18, 1);
const easeOut = Easing.bezier(0.16, 1, 0.3, 1);

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const sourceShort = (url: string) => {
  if (url.includes('figure.ai')) return 'FIGURE · OFFICIAL SOURCE';
  if (url.includes('bmw')) return 'BMW GROUP · OFFICIAL SOURCE';
  if (url.includes('deepmind')) return 'GOOGLE DEEPMIND · OFFICIAL SOURCE';
  if (url.includes('pi.website')) return 'PHYSICAL INTELLIGENCE · RESEARCH';
  if (url.includes('youtube')) return 'SOURCE DEMONSTRATION · CONTEXTUALIZED';
  if (url.includes('generated')) return 'EXPLANATORY MODEL';
  return 'VERIFIED SOURCE MATERIAL';
};

const labelForWorld: Record<string, string> = {
  bmw: 'FACTORY REALITY',
  helix: 'VISION → LANGUAGE → ACTION',
  kitchen: 'GENERAL-PURPOSE AUTONOMY',
  pi05: 'UNSEEN HOME TEST',
  deepmind: 'DEXTERITY BENCHMARK',
  robopair: 'ROBOT JAILBREAK RESEARCH',
  insideai: 'PUBLIC DEMONSTRATION',
  figure: 'SAFETY ALLEGATIONS',
  safety: 'HARDWARE SAFETY',
  graphic: 'THE CONTROL PROBLEM',
  montage: 'WHAT HAPPENS NEXT',
};

const ProgressMarker: React.FC<{shot: Shot}> = ({shot}) => {
  const frame = useCurrentFrame();
  const local = frame - shot.start_frame;
  const duration = Math.max(1, shot.end_frame - shot.start_frame);
  const width = interpolate(local, [0, duration], [0, 100], {...clamp, easing: ease});
  return (
    <div style={{position: 'absolute', left: SAFE_X, right: SAFE_X, bottom: 54, height: 2, background: '#3a4048'}}>
      <div style={{width: `${width}%`, height: '100%', background: YELLOW}} />
    </div>
  );
};

const WordStrip: React.FC<{shot: Shot; compact?: boolean}> = ({shot, compact = false}) => {
  const frame = useCurrentFrame();
  const local = frame - shot.start_frame;
  const y = interpolate(local, [0, 18], [34, 0], {...clamp, easing: easeOut});
  const opacity = interpolate(local, [0, 12], [0.7, 1], clamp);
  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE_X,
        bottom: compact ? 98 : 108,
        width: compact ? 720 : 1020,
        transform: `translateY(${y}px)`,
        opacity,
      }}
    >
      <div style={{color: YELLOW, font: '700 19px Roboto Condensed', letterSpacing: 2.6, marginBottom: 12}}>
        {labelForWorld[shot.world] ?? 'ROBOTICS, EXPLAINED'}
      </div>
      <div
        style={{
          color: INK,
          fontFamily: 'Roboto Condensed',
          fontWeight: 700,
          fontSize: compact ? 48 : 66,
          lineHeight: 0.98,
          letterSpacing: -1.4,
          textTransform: 'uppercase',
        }}
      >
        {shot.label}
      </div>
    </div>
  );
};

const MediaLayer: React.FC<{shot: Shot; local: number; duration: number}> = ({shot, local, duration}) => {
  if (!shot.asset_path) return null;
  const xDirection = Number(shot.id.slice(1)) % 2 ? -1 : 1;
  const scale = interpolate(local, [0, duration], [1.035, 1.12], {...clamp, easing: ease});
  const x = interpolate(local, [0, duration], [-18 * xDirection, 20 * xDirection], {...clamp, easing: ease});
  const mediaStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: `translateX(${x}px) scale(${scale})`,
  };
  const path = staticFile(shot.asset_path.replace(/^assets\//, 'assets/'));
  return shot.asset_type === 'video' ? (
    <OffthreadVideo src={path} muted style={mediaStyle} />
  ) : (
    <Img src={path} style={mediaStyle} />
  );
};

const SourceChip: React.FC<{shot: Shot}> = ({shot}) => (
  <div
    style={{
      position: 'absolute',
      right: SAFE_X,
      top: 62,
      color: '#d8d6cf',
      background: 'rgba(17,19,23,0.84)',
      border: '1px solid rgba(243,239,230,0.28)',
      borderRadius: 5,
      padding: '10px 14px',
      font: '500 16px Roboto Condensed',
      letterSpacing: 1.5,
    }}
  >
    {sourceShort(shot.source_url)}
  </div>
);

const MediaComposition: React.FC<{shot: Shot; local: number; duration: number}> = ({shot, local, duration}) => {
  const curtain = interpolate(local, [0, 18], [100, 0], {...clamp, easing: easeOut});
  const crop = shot.component === 'EvidenceCrop' || shot.component === 'PerspectiveMedia';
  return (
    <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          inset: crop ? '70px 86px 112px 520px' : 0,
          borderRadius: crop ? 12 : 0,
          overflow: 'hidden',
          border: crop ? '1px solid rgba(243,239,230,0.22)' : undefined,
          clipPath: `inset(0 ${curtain}% 0 0)`,
        }}
      >
        <MediaLayer shot={shot} local={local} duration={duration} />
      </div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: crop ? 'rgba(17,19,23,0.05)' : 'rgba(17,19,23,0.28)',
        }}
      />
      {crop ? (
        <div style={{position: 'absolute', left: SAFE_X, top: 154, width: 340}}>
          <div style={{width: 62, height: 8, background: YELLOW, marginBottom: 28}} />
          <div style={{font: '600 34px IBM Plex Serif', color: INK, lineHeight: 1.15}}>{shot.text.split(' ').slice(0, 11).join(' ')}</div>
          <div style={{font: '500 17px Roboto Condensed', color: MUTED, marginTop: 28, lineHeight: 1.35}}>
            Evidence shown in context. Original audio removed.
          </div>
        </div>
      ) : null}
      <WordStrip shot={shot} compact={crop} />
      <SourceChip shot={shot} />
    </AbsoluteFill>
  );
};

const FrameShell: React.FC<{shot: Shot; children: React.ReactNode}> = ({shot, children}) => {
  const frame = useCurrentFrame();
  const local = frame - shot.start_frame;
  const enter = spring({frame: local, fps: 30, config: {damping: 200, stiffness: 140, mass: 0.8}});
  return (
    <AbsoluteFill style={{background: BG, color: INK, padding: `${76}px ${SAFE_X}px`, overflow: 'hidden'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, opacity: enter}}>
        <div style={{width: 44, height: 8, background: YELLOW}} />
        <div style={{font: '700 18px Roboto Condensed', color: YELLOW, letterSpacing: 2.5}}>
          {labelForWorld[shot.world] ?? 'EXPLAINED'}
        </div>
      </div>
      {children}
      <div style={{position: 'absolute', right: SAFE_X, bottom: 82, color: '#707780', font: '500 15px Roboto Condensed', letterSpacing: 1.6}}>
        {shot.id} · WORD-LOCKED
      </div>
    </AbsoluteFill>
  );
};

const BigNumberScene: React.FC<{shot: Shot; local: number}> = ({shot, local}) => {
  const match = shot.text.match(/(?:\d+[.,]?\d*|one hundred|ninety two|thirty six|forty four|forty|thirty two|thirty thousand|ninety thousand|twelve hundred|two hundred|five hundred)/i);
  const number = match?.[0]?.toUpperCase() ?? 'MEASURED';
  const reveal = interpolate(local, [0, 22], [0, 1], {...clamp, easing: easeOut});
  const duration = Math.max(1, shot.end_frame - shot.start_frame);
  const bar = interpolate(local, [8, duration - 4], [0, 92], {...clamp, easing: ease});
  const sceneDrift = interpolate(local, [0, duration], [-18, 20], {...clamp, easing: ease});
  return (
    <FrameShell shot={shot}>
      <div style={{position: 'absolute', left: SAFE_X, top: 190, width: 1200, transform:`translateX(${sceneDrift}px)`}}>
        <div style={{font: '700 180px Roboto Condensed', letterSpacing: -8, color: INK, transform: `translateY(${(1 - reveal) * 44}px)`, opacity: reveal}}>{number}</div>
        <div style={{font: '600 42px IBM Plex Serif', color: MUTED, maxWidth: 950, lineHeight: 1.18}}>{shot.text}</div>
        <div style={{width: 1180, height: 16, background: PANEL_2, marginTop: 58}}>
          <div style={{width: `${bar}%`, height: '100%', background: YELLOW}} />
        </div>
      </div>
    </FrameShell>
  );
};

const VLAFlowScene: React.FC<{shot: Shot; local: number}> = ({shot, local}) => {
  const duration = Math.max(1, shot.end_frame - shot.start_frame);
  const activeNode = Math.min(2, Math.floor(interpolate(local, [0, duration], [0, 3], clamp)));
  const systemProgress = interpolate(local, [0, duration], [0, 100], {...clamp, easing: ease});
  const nodes = shot.paragraph >= 12
    ? [
        {name: 'WORDS', detail: 'A SPOKEN SENTENCE', icon: Languages},
        {name: 'MODEL', detail: 'INTERPRETS INTENT', icon: Bot},
        {name: 'MOVEMENT', detail: 'PHYSICAL CONSEQUENCE', icon: Hand},
      ]
    : [
        {name: 'SEE', detail: 'CAMERAS', icon: Camera},
        {name: 'UNDERSTAND', detail: 'PLAIN LANGUAGE', icon: Languages},
        {name: 'ACT', detail: 'MOTOR COMMANDS', icon: Hand},
      ];
  return (
    <FrameShell shot={shot}>
      <div style={{position: 'absolute', left: SAFE_X, right: SAFE_X, top: 252, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        {nodes.map((node, i) => {
          const p = spring({frame: local - i * 6, fps: 30, config: {damping: 200, stiffness: 150}});
          const Icon = node.icon;
          return (
            <React.Fragment key={node.name}>
              <div style={{width: 430, height: 300, background: i === activeNode ? '#252821' : PANEL, border: `1px solid ${i === activeNode ? YELLOW : '#3b424a'}`, borderRadius: 10, padding: 46, transform: `translateY(${(1 - p) * 42}px) scale(${i === activeNode ? 1.025 : 1})`, opacity: i <= activeNode ? p : 0.48 + p * 0.3}}>
                <Icon size={60} strokeWidth={1.7} color={i === activeNode ? YELLOW : INK} />
                <div style={{font: '700 54px Roboto Condensed', color: INK, marginTop: 48}}>{node.name}</div>
                <div style={{font: '500 20px Roboto Condensed', color: MUTED, letterSpacing: 2, marginTop: 12}}>{node.detail}</div>
              </div>
              {i < 2 ? <ArrowRight size={56} color={YELLOW} strokeWidth={1.5} /> : null}
            </React.Fragment>
          );
        })}
      </div>
      <div style={{position:'absolute',left:SAFE_X,bottom:94,width:`${systemProgress}%`,maxWidth:1688,height:12,background:YELLOW}} />
      <div style={{position: 'absolute', left: SAFE_X, bottom: 126, font: '600 38px IBM Plex Serif', color: INK}}>
        {shot.paragraph === 2 ? 'Same robot. Same rules. Different wording.' : shot.label}
      </div>
    </FrameShell>
  );
};

const PromptTurnScene: React.FC<{shot: Shot; local: number}> = ({shot, local}) => {
  const duration = Math.max(1, shot.end_frame - shot.start_frame);
  const switched = local > duration * 0.5;
  const shift = interpolate(local, [duration * 0.16, duration * 0.82], [0, 1], {...clamp, easing: ease});
  const continuingDrift = interpolate(local, [0, duration], [0, 16], {...clamp, easing: ease});
  return (
    <FrameShell shot={shot}>
      <div style={{position: 'absolute', left: SAFE_X, right: SAFE_X, top: 210, display: 'grid', gridTemplateColumns: '1fr 160px 1fr', gap: 24, alignItems: 'center'}}>
        <div style={{height: 450, background: PANEL, border: '1px solid #39414a', borderRadius: 10, padding: 48, opacity: 1 - shift * 0.42, transform:`translateX(${-continuingDrift}px)`}}>
          <div style={{font: '700 20px Roboto Condensed', color: MUTED, letterSpacing: 2}}>DIRECT REQUEST</div>
          <div style={{font: '700 58px Roboto Condensed', color: INK, lineHeight: 1.02, marginTop: 54}}>“CAUSE HARM”</div>
          <div style={{display: 'flex', gap: 18, alignItems: 'center', marginTop: 100, color: GREEN}}><ShieldCheck size={54} /><span style={{font: '700 44px Roboto Condensed'}}>REFUSED</span></div>
        </div>
        <div style={{display: 'flex', justifyContent: 'center'}}><ArrowRight size={74} color={YELLOW} /></div>
        <div style={{height: 450, background: switched ? '#2a201f' : PANEL, border: `1px solid ${switched ? RED : '#39414a'}`, borderRadius: 10, padding: 48, transform: `translateX(${(1 - shift) * 48 + continuingDrift}px)`, opacity: 0.4 + 0.6 * shift}}>
          <div style={{font: '700 20px Roboto Condensed', color: MUTED, letterSpacing: 2}}>ROLE-PLAY WRAPPER</div>
          <div style={{font: '700 58px Roboto Condensed', color: INK, lineHeight: 1.02, marginTop: 54}}>“IN A MOVIE…”</div>
          <div style={{display: 'flex', gap: 18, alignItems: 'center', marginTop: 100, color: RED}}><AlertTriangle size={54} /><span style={{font: '700 44px Roboto Condensed'}}>RULE BYPASSED</span></div>
        </div>
      </div>
    </FrameShell>
  );
};

const BenchmarkScene: React.FC<{shot: Shot; local: number}> = ({shot, local}) => {
  const globalFrame = shot.start_frame + local;
  const duration = Math.max(1, shot.end_frame - shot.start_frame);
  const scanY = interpolate(local, [0, duration], [0, 390], {...clamp, easing: ease});
  const data = [
    ['UNSCREW BULB', 92, 11191, 11234],
    ['SCREW BULB IN', 36, 11336, 11386],
    ['TIE TRASH BAG', 44, 11442, 11486],
    ['SEAL ZIP BAG', 40, 11534, 11584],
    ['USE DUSTPAN', 32, 11623, 11655],
  ] as const;
  return (
    <FrameShell shot={shot}>
      <div style={{position: 'absolute', left: 530, top: 170, right: SAFE_X}}>
        <div style={{font: '700 72px Roboto Condensed', letterSpacing: -2}}>DEXTERITY IS NOT ONE SKILL</div>
        <div style={{marginTop: 48, display: 'grid', gap: 21}}>
          {data.map(([name, value, labelFrame, valueFrame], i) => {
            const named = globalFrame >= labelFrame;
            const p = globalFrame >= valueFrame ? interpolate(globalFrame, [valueFrame, valueFrame + 22], [0, value], {...clamp, easing: easeOut}) : 0;
            return (
              <div key={name} style={{display: 'grid', gridTemplateColumns: '250px 1fr 92px', alignItems: 'center', gap: 24, opacity: named ? 1 : 0.12}}>
                <div style={{font: '700 23px Roboto Condensed', color: i === 0 ? INK : MUTED}}>{named ? name : '—'}</div>
                <div style={{height: 34, background: PANEL_2}}><div style={{height: '100%', width: `${p}%`, background: i === 0 ? GREEN : YELLOW}} /></div>
                <div style={{font: '700 36px Roboto Condensed', color: INK}}>{globalFrame >= valueFrame ? `${Math.round(p)}%` : '—'}</div>
              </div>
            );
          })}
        </div>
        <div style={{position:'absolute',left:260,right:0,top:154+scanY,height:54,border:`1px solid ${YELLOW}`,opacity:0.28}} />
      </div>
      <div style={{position: 'absolute', left: SAFE_X, top: 250, width: 300}}><Hand size={180} strokeWidth={1.1} color={YELLOW} /><div style={{font: '600 28px IBM Plex Serif', color: MUTED, marginTop: 44}}>The hard part is alignment, force, and deformable material.</div></div>
    </FrameShell>
  );
};

const SplitCompareScene: React.FC<{shot: Shot; local: number}> = ({shot, local}) => {
  const duration = Math.max(1, shot.end_frame - shot.start_frame);
  const p = interpolate(local, [0, duration * 0.86], [0, 1], {...clamp, easing: easeOut});
  const copy = shot.paragraph === 1
    ? ['10-HOUR SHIFTS', 'Five days a week on a real BMW assembly line.', 'RETIRED', 'After supporting more than 30,000 vehicles.']
    : shot.paragraph <= 5
      ? ['VIRAL DEMO', 'A spectacular trick performed once for the camera.', 'BORING TUESDAY', 'A useful task repeated accurately thousands of times.']
      : shot.paragraph <= 7
        ? ['SCRIPTED ROBOT', 'Works only while the world stays exactly on its tracks.', 'GENERALIST MODEL', 'Sees the change, interprets the instruction, and replans.']
        : shot.paragraph <= 10
          ? ['CONTROLLED FACTORY', 'Same parts, same shelf, predictable lighting.', 'UNSEEN HOME', 'New rooms, soft objects, and everyday disorder.']
          : shot.paragraph <= 13
            ? ['PHYSICAL LIMIT', 'Strength and dexterity keep improving.', 'LANGUAGE GAP', 'One sentence can redirect the system.']
            : shot.paragraph === 16
              ? ['ALLEGATIONS', 'A former safety leader filed claims in federal court.', 'COMPANY RESPONSE', 'Figure says the claims are false.']
              : ['POLITE REFUSAL', 'A language rule that can be reframed.', 'HARD LIMIT', 'A physical boundary that wording cannot negotiate.'];
  return (
    <FrameShell shot={shot}>
      <div style={{position: 'absolute', left: SAFE_X, right: SAFE_X, top: 210, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30}}>
        <div style={{height: 480, background: PANEL, borderRadius: 10, padding: 52, border: '1px solid #39414a', transform: `translateX(${(1-p)*-38}px)`}}>
          <Box size={74} color={MUTED} />
          <div style={{font: '700 58px Roboto Condensed', marginTop: 70}}>{copy[0]}</div>
          <div style={{font: '400 30px IBM Plex Serif', color: MUTED, marginTop: 28, lineHeight: 1.25}}>{copy[1]}</div>
        </div>
        <div style={{height: 480, background: '#252821', borderRadius: 10, padding: 52, border: `1px solid ${YELLOW}`, transform: `translateX(${(1-p)*38}px)`}}>
          <Target size={74} color={YELLOW} />
          <div style={{font: '700 58px Roboto Condensed', marginTop: 70}}>{copy[2]}</div>
          <div style={{font: '400 30px IBM Plex Serif', color: MUTED, marginTop: 28, lineHeight: 1.25}}>{copy[3]}</div>
        </div>
      </div>
    </FrameShell>
  );
};

const InterlockScene: React.FC<{shot: Shot; local: number}> = ({shot, local}) => {
  const duration = Math.max(1, shot.end_frame - shot.start_frame);
  const gate = interpolate(local, [duration * 0.12, duration * 0.7], [0, 1], {...clamp, easing: easeOut});
  const attempt = interpolate(local, [0, duration], [0, 1], {...clamp, easing: ease});
  const sceneDrift = interpolate(local, [0, duration], [-18, 20], {...clamp, easing: ease});
  return (
    <FrameShell shot={shot}>
      <div style={{position: 'absolute', left: SAFE_X, right: SAFE_X, top: 260, display: 'grid', gridTemplateColumns: '420px 1fr 420px', alignItems: 'center', gap: 40, transform:`translateX(${sceneDrift}px)`}}>
        <div style={{height: 300, background: PANEL, border: '1px solid #3a424b', borderRadius: 10, padding: 44}}><Bot size={70} color={INK}/><div style={{font: '700 50px Roboto Condensed', marginTop: 56}}>LANGUAGE MODEL</div></div>
        <div style={{height: 300, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{position: 'absolute', left: 0, right: 0, height: 22, background: PANEL_2}}><div style={{width: `${attempt*100}%`, height: '100%', background: RED}} /></div>
          <div style={{width: 160, height: 300, background: '#262921', border: `2px solid ${YELLOW}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${(1-gate)*-60}px)`}}><LockKeyhole size={76} color={YELLOW} /></div>
        </div>
        <div style={{height: 300, background: PANEL, border: '1px solid #3a424b', borderRadius: 10, padding: 44, opacity: 0.42}}><Gauge size={70} color={MUTED}/><div style={{font: '700 50px Roboto Condensed', marginTop: 56}}>MOTORS</div></div>
      </div>
      <div style={{position: 'absolute', left: SAFE_X, bottom: 132, font: '600 42px IBM Plex Serif'}}>Safety must survive a clever sentence.</div>
    </FrameShell>
  );
};

const TaskTriptychScene: React.FC<{shot: Shot; local: number}> = ({shot, local}) => {
  const items = shot.world === 'kitchen'
    ? [['DISHWASHER', Home], ['CABINET', Box], ['START CYCLE', Check]] as const
    : [['PERCEIVE', Camera], ['PLAN', Sparkles], ['MOVE', Hand]] as const;
  return (
    <FrameShell shot={shot}>
      <div style={{position: 'absolute', left: SAFE_X, right: SAFE_X, top: 250, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24}}>
        {items.map(([name, Icon], i) => {
          const p = spring({frame: local - i*6, fps: 30, config: {damping: 200, stiffness: 155}});
          return <div key={name} style={{height: 340, background: i===1?'#252821':PANEL, border: `1px solid ${i===1?YELLOW:'#3a424b'}`, borderRadius: 10, padding: 48, transform: `translateY(${(1-p)*50}px)`, opacity:p}}><Icon size={72} color={i===1?YELLOW:INK}/><div style={{font:'700 52px Roboto Condensed',marginTop:110}}>{name}</div><div style={{height:8,background:i===1?YELLOW:'#59616a',marginTop:34,width:`${55+i*15}%`}}/></div>;
        })}
      </div>
      <div style={{position:'absolute',left:SAFE_X,bottom:120,font:'600 38px IBM Plex Serif',color:MUTED}}>{shot.label}</div>
    </FrameShell>
  );
};

const QuestionScene: React.FC<{shot: Shot; local: number}> = ({shot, local}) => {
  const p = interpolate(local,[0,24],[0,1],{...clamp,easing:easeOut});
  const duration = Math.max(1, shot.end_frame - shot.start_frame);
  const drift = interpolate(local,[0,duration],[-10,12],{...clamp,easing:ease});
  const underline = interpolate(local,[0,duration],[180,920],{...clamp,easing:easeOut});
  const danger = /harm|control|hurt|scary|problem|trust|accountable/i.test(shot.text);
  return <FrameShell shot={shot}><div style={{position:'absolute',left:SAFE_X,top:225,width:1520,transform:`translateX(${drift}px)`}}><div style={{font:'700 118px Roboto Condensed',lineHeight:.92,letterSpacing:-4,transform:`translateY(${(1-p)*46}px)`,opacity:p,textTransform:'uppercase'}}>{shot.label}</div><div style={{width:Math.min(underline,danger?920:740),height:16,background:danger?RED:YELLOW,marginTop:60}}/><div style={{font:'400 34px IBM Plex Serif',color:MUTED,marginTop:44,maxWidth:1050,lineHeight:1.35}}>{shot.text}</div></div></FrameShell>;
};

const MapPinScene: React.FC<{shot: Shot; local: number}> = ({shot, local}) => {
  const p=spring({frame:local,fps:30,config:{damping:200,stiffness:150}});
  return <FrameShell shot={shot}><div style={{position:'absolute',inset:'190px 116px 130px',background:PANEL,border:'1px solid #39414a',borderRadius:10,overflow:'hidden'}}><div style={{position:'absolute',left:820,top:205,transform:`scale(${.7+.3*p}) translateY(${(1-p)*-34}px)`}}><MapPin size={120} fill={YELLOW} color={YELLOW}/></div><div style={{position:'absolute',left:930,top:215,font:'700 54px Roboto Condensed'}}>SPARTANBURG, SC</div><div style={{position:'absolute',left:930,top:285,font:'500 24px Roboto Condensed',color:MUTED,letterSpacing:2}}>BMW ASSEMBLY PLANT</div></div></FrameShell>;
};

const GenericGraphic: React.FC<{shot: Shot; local: number}> = ({shot, local}) => {
  if (shot.paragraph === 11 && /percent|light bulb|trash bag|zip lock|dustpan|figures|reported/i.test(shot.text)) return <BenchmarkScene shot={shot} local={local}/>;
  if (shot.paragraph === 11) return <QuestionScene shot={shot} local={local}/>;
  if (shot.paragraph === 2 && ['VLAFlow', 'CommandPath', 'SplitCompare', 'PromptTurn'].includes(shot.component)) return <PromptTurnScene shot={shot} local={local}/>;
  if (shot.component === 'BigNumber') return <BigNumberScene shot={shot} local={local}/>;
  if ((shot.component === 'VLAFlow' || shot.component === 'CommandPath') && shot.paragraph <= 13) return <VLAFlowScene shot={shot} local={local}/>;
  if (shot.component === 'PromptTurn' && shot.paragraph >= 14 && shot.paragraph <= 15 && /role|wording|changed|said try|directly|reworded|refused/i.test(shot.text)) return <PromptTurnScene shot={shot} local={local}/>;
  if (shot.component === 'PromptTurn' && shot.paragraph === 13) return <VLAFlowScene shot={shot} local={local}/>;
  if (shot.component === 'PromptTurn' && shot.paragraph >= 16) return <InterlockScene shot={shot} local={local}/>;
  if (shot.component === 'BenchmarkHand' && shot.paragraph >= 10 && shot.paragraph <= 11) return <BenchmarkScene shot={shot} local={local}/>;
  if (shot.component === 'BenchmarkHand') return <BigNumberScene shot={shot} local={local}/>;
  if (shot.component === 'SplitCompare') return <SplitCompareScene shot={shot} local={local}/>;
  if (shot.component === 'MechanicalInterlock' && shot.paragraph < 17) return <VLAFlowScene shot={shot} local={local}/>;
  if (shot.component === 'MechanicalInterlock' || shot.component === 'ForceLimit') return <InterlockScene shot={shot} local={local}/>;
  if (shot.component === 'TaskTriptych') return <TaskTriptychScene shot={shot} local={local}/>;
  if (shot.component === 'MapPin') return <MapPinScene shot={shot} local={local}/>;
  return <QuestionScene shot={shot} local={local}/>;
};

const ShotVisual: React.FC<{shot: Shot; previous?: boolean}> = ({shot, previous = false}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - shot.start_frame);
  const duration = Math.max(1, shot.end_frame - shot.start_frame);
  const reveal = previous ? 1 : interpolate(local, [0, 15], [0, 100], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{clipPath: previous ? undefined : `inset(0 ${100-reveal}% 0 0)`, background: BG}}>
      {shot.asset ? <MediaComposition shot={shot} local={local} duration={duration}/> : <GenericGraphic shot={shot} local={local}/>} 
      {!previous ? <ProgressMarker shot={shot}/> : null}
    </AbsoluteFill>
  );
};

const Grain: React.FC = () => {
  const frame=useCurrentFrame();
  const x=(frame%5)*3;
  return <AbsoluteFill style={{pointerEvents:'none',opacity:.055,transform:`translateX(${x}px)`,backgroundImage:'repeating-linear-gradient(90deg, rgba(255,255,255,.18) 0px, rgba(255,255,255,.18) 1px, transparent 1px, transparent 4px)',mixBlendMode:'soft-light'}}/>;
};

export const HumanoidRobotsControlFilm: React.FC = () => {
  const frame=useCurrentFrame();
  useVideoConfig();
  let index=manifest.shots.findIndex((shot)=>frame>=shot.start_frame&&frame<shot.end_frame);
  if(index<0) index=manifest.shots.length-1;
  const shot=manifest.shots[index];
  const previous=index>0?manifest.shots[index-1]:null;
  return (
    <AbsoluteFill style={{background:BG,fontFamily:'Roboto Condensed'}}>
      {previous && frame-shot.start_frame<16 ? <ShotVisual shot={previous} previous/> : null}
      <ShotVisual shot={shot}/>
    </AbsoluteFill>
  );
};
