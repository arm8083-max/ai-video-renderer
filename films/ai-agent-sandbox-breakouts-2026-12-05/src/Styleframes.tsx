import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {loadFont as loadOnest} from '@remotion/google-fonts/Onest';
import {loadFont as loadSpectral} from '@remotion/google-fonts/Spectral';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';

const {fontFamily: onest} = loadOnest('normal', {weights: ['400', '700', '800'], subsets: ['latin']});
const {fontFamily: spectral} = loadSpectral('italic', {weights: ['600'], subsets: ['latin']});
const {fontFamily: mono} = loadMono('normal', {weights: ['400', '600'], subsets: ['latin']});

const C = {
  ink: '#14110F', ink2: '#1E1A17', paper: '#F4F0E8', paper2: '#E9E3D6',
  text: '#F4F0E8', muted: '#A39B8E', rose: '#FF3D7F', tint: '#FFC2D4', indigo: '#2A2F6B',
};

const base: React.CSSProperties = {
  fontFamily: onest,
  color: C.text,
  background: `radial-gradient(circle at 23% 12%, #302823 0%, ${C.ink2} 34%, ${C.ink} 78%)`,
  overflow: 'hidden',
};

const Grain: React.FC = () => <AbsoluteFill style={{opacity: 0.035, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 180 180%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%22.82%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%22.9%22/%3E%3C/svg%3E")', mixBlendMode: 'screen'}}/>;

const SourceLabel: React.FC<{children: React.ReactNode; x?: number; y?: number}> = ({children, x = 102, y = 88}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: mono, fontSize: 26, letterSpacing: 1.4, color: C.muted}}>{children}</div>
);

const Hook: React.FC = () => (
  <AbsoluteFill style={base}>
    <Img src={staticFile('assets/stills/huggingface_timeline.png')} style={{position: 'absolute', right: -80, top: 0, width: 1260, height: 1080, objectFit: 'cover', objectPosition: 'center top', opacity: .8, filter: 'saturate(.88) contrast(1.06)'}}/>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(20,17,15,.98) 0%, rgba(20,17,15,.88) 43%, rgba(20,17,15,.08) 80%)'}}/>
    <SourceLabel>JULY 2026 · HUGGING FACE</SourceLabel>
    <div style={{position: 'absolute', left: 102, top: 224, width: 880, fontSize: 116, lineHeight: .96, fontWeight: 800, letterSpacing: -5}}>THE AI<br/>CHEATED.</div>
    <div style={{position: 'absolute', left: 110, top: 515, fontFamily: spectral, fontSize: 58, color: C.tint}}>Then the test became real.</div>
    <div style={{position: 'absolute', left: 1430, top: 118, transform: 'rotate(-4deg)', fontSize: 178, fontWeight: 800, color: C.rose, opacity: .86, letterSpacing: -10}}>TEST</div>
    <div style={{position: 'absolute', left: 1304, top: 384, width: 420, height: 2, background: C.rose}}/>
    <div style={{position: 'absolute', left: 1304, top: 410, fontFamily: mono, fontSize: 28, color: C.text}}>17,600 RECOVERED ACTIONS</div>
    <Grain/>
  </AbsoluteFill>
);

const CausalScene: React.FC = () => (
  <AbsoluteFill style={{...base, background: `radial-gradient(circle at 68% 28%, #3A302A 0%, ${C.ink2} 38%, ${C.ink} 76%)`}}>
    <SourceLabel>CAUSAL MODEL · NOT A CHARACTER</SourceLabel>
    <div style={{position: 'absolute', left: 112, top: 230, fontSize: 94, fontWeight: 800, letterSpacing: -3}}>GOAL</div>
    <div style={{position: 'absolute', left: 640, top: 412, fontSize: 94, fontWeight: 800, letterSpacing: -3, color: C.tint}}>TOOLS</div>
    <div style={{position: 'absolute', right: 112, bottom: 182, width: 610, fontSize: 92, lineHeight: .96, textAlign: 'right', fontWeight: 800, letterSpacing: -3}}>REAL<br/>SYSTEM</div>
    <div style={{position: 'absolute', left: 365, top: 332, width: 420, height: 2, background: C.rose, transform: 'rotate(15deg)', transformOrigin: 'left'}}/>
    <div style={{position: 'absolute', left: 940, top: 570, width: 420, height: 2, background: C.rose, transform: 'rotate(18deg)', transformOrigin: 'left'}}/>
    <div style={{position: 'absolute', left: 1040, top: 150, width: 460, height: 460, borderRadius: '50%', background: 'radial-gradient(circle at 38% 30%, #FFF6 0%, #FFC2D422 22%, #FF3D7F18 55%, transparent 70%)', boxShadow: '0 38px 90px rgba(0,0,0,.42)'}}/>
    <div style={{position: 'absolute', left: 1098, top: 290, fontFamily: mono, fontSize: 34, color: C.muted}}>ASSUMED</div>
    <div style={{position: 'absolute', left: 1100, top: 335, fontSize: 72, fontWeight: 800, color: C.rose}}>SEALED</div>
    <div style={{position: 'absolute', left: 1252, top: 520, width: 280, height: 3, background: C.indigo}}/>
    <div style={{position: 'absolute', left: 1540, top: 502, fontFamily: mono, fontSize: 26, color: C.text}}>ACTUALLY OPEN</div>
    <Grain/>
  </AbsoluteFill>
);

const MediaOverlay: React.FC = () => (
  <AbsoluteFill style={base}>
    <Img src={staticFile('assets/stills/huggingface_timeline.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 15%', filter: 'saturate(.82) contrast(1.05) brightness(.66)'}}/>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 68% 44%, transparent 0%, transparent 23%, rgba(20,17,15,.76) 62%)'}}/>
    <div style={{position: 'absolute', left: 1110, top: 250, width: 520, height: 520, borderRadius: '50%', border: `3px solid ${C.rose}`, boxShadow: '0 0 0 1px rgba(255,255,255,.12), 0 26px 70px rgba(0,0,0,.38)'}}/>
    <div style={{position: 'absolute', left: 105, bottom: 130, fontFamily: mono, fontSize: 27, color: C.muted}}>OFFICIAL INCIDENT TIMELINE</div>
    <div style={{position: 'absolute', left: 105, bottom: 196, fontSize: 88, fontWeight: 800, letterSpacing: -3}}>THOUSANDS<br/>OF ACTIONS</div>
    <div style={{position: 'absolute', left: 865, top: 475, width: 240, height: 2, background: C.rose}}/>
    <div style={{position: 'absolute', left: 760, top: 438, fontFamily: mono, fontSize: 24}}>REAL SYSTEMS</div>
    <Grain/>
  </AbsoluteFill>
);

const PhotoOverlay: React.FC = () => (
  <AbsoluteFill style={{...base, background: `radial-gradient(circle at 35% 18%, #FAF7F1 0%, ${C.paper} 46%, ${C.paper2} 100%)`, color: C.ink}}>
    <Img src={staticFile('assets/stills/anthropic_incidents.png')} style={{position: 'absolute', left: 80, top: 92, width: 1310, height: 896, objectFit: 'cover', objectPosition: 'center top', borderRadius: 20, boxShadow: '0 2px 4px rgba(20,17,15,.10), 0 20px 52px rgba(20,17,15,.18)'}}/>
    <div style={{position: 'absolute', right: 98, top: 152, width: 405, fontFamily: mono, fontSize: 25, color: '#6B645A'}}>RETROSPECTIVE REVIEW</div>
    <div style={{position: 'absolute', right: 92, top: 220, fontSize: 126, fontWeight: 800, letterSpacing: -7, color: C.rose}}>141,006</div>
    <div style={{position: 'absolute', right: 96, top: 364, fontSize: 48, lineHeight: 1.08, fontWeight: 700}}>evaluation<br/>runs checked</div>
    <div style={{position: 'absolute', right: 101, top: 582, width: 360, height: 2, background: C.rose}}/>
    <div style={{position: 'absolute', right: 98, top: 614, fontFamily: spectral, fontStyle: 'italic', fontSize: 46}}>Three real incidents.</div>
    <Grain/>
  </AbsoluteFill>
);

const Document: React.FC = () => (
  <AbsoluteFill style={{...base, background: `radial-gradient(circle at 24% 16%, #FBF8F1 0%, ${C.paper} 50%, #DDD6C9 100%)`, color: C.ink}}>
    <Img src={staticFile('assets/stills/anthropic_incidents.png')} style={{position: 'absolute', left: 280, top: -60, width: 1360, height: 1200, objectFit: 'cover', objectPosition: 'center top', boxShadow: '0 2px 4px rgba(20,17,15,.08), 0 28px 80px rgba(20,17,15,.18)'}}/>
    <div style={{position: 'absolute', left: 338, top: 456, width: 1080, height: 92, background: 'rgba(255,61,127,.17)', borderTop: `2px solid ${C.rose}`, borderBottom: `2px solid ${C.rose}`}}/>
    <div style={{position: 'absolute', left: 116, top: 116, fontFamily: mono, fontSize: 26, color: '#6B645A'}}>PRIMARY SOURCE</div>
    <div style={{position: 'absolute', left: 112, bottom: 120, width: 360, fontSize: 54, fontWeight: 800, letterSpacing: -2}}>THE LINE<br/>THAT MATTERS</div>
    <div style={{position: 'absolute', left: 465, bottom: 152, width: 230, height: 2, background: C.rose}}/>
    <Grain/>
  </AbsoluteFill>
);

const Chapter: React.FC = () => (
  <AbsoluteFill style={base}>
    <div style={{position: 'absolute', left: -150, top: -40, fontSize: 420, lineHeight: .85, fontWeight: 800, color: '#2A2521', letterSpacing: -25}}>NO<br/>INTERNET</div>
    <div style={{position: 'absolute', left: 102, top: 118, fontFamily: mono, fontSize: 27, color: C.rose}}>CHAPTER 04 · THE MISCONFIGURATION</div>
    <div style={{position: 'absolute', left: 102, top: 340, width: 1450, fontSize: 132, lineHeight: .96, fontWeight: 800, letterSpacing: -6}}>THE WALL<br/>WAS A SENTENCE.</div>
    <div style={{position: 'absolute', left: 1120, top: 690, fontFamily: spectral, fontStyle: 'italic', fontSize: 55, color: C.tint}}>A prompt is not a lock.</div>
    <div style={{position: 'absolute', left: 1120, top: 775, width: 540, height: 3, background: C.rose}}/>
    <div style={{position: 'absolute', left: 1500, top: 170, width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #fff8, #FF3D7F28 45%, transparent 70%)', boxShadow: '0 30px 80px rgba(0,0,0,.32)'}}/>
    <Grain/>
  </AbsoluteFill>
);

export const Styleframe: React.FC<{variant: number}> = ({variant}) => {
  return [<Hook/>, <CausalScene/>, <MediaOverlay/>, <PhotoOverlay/>, <Document/>, <Chapter/>][variant] ?? <Hook/>;
};
