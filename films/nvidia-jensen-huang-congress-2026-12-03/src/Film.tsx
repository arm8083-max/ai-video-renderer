import React from "react";
import "@fontsource/geologica/600.css";
import "@fontsource/geologica/700.css";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/600.css";
import "@fontsource/ibm-plex-mono/500.css";
import {AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import timelineData from "../timeline.json";
import wordsData from "../words.json";
import manifestData from "../public/assets/manifest.json";
import {FONT, P, clamp} from "./design";
import {sceneComponents} from "./scenes";
import type {Scene, Shot, WordTiming} from "./types";

const timeline = timelineData as unknown as {fps: number; duration_sec: number; scenes: Scene[]; shots: Shot[]};
const words = (wordsData as unknown as {words: WordTiming[]}).words;
const manifest = new Map((manifestData as unknown as Array<{id: string; path: string}>).map((item) => [item.id, item.path.replaceAll("\\", "/")]));
const scenes = new Map(timeline.scenes.map((scene) => [scene.id, scene]));

const transitionTransform = (name: string, value: number) => {
  const distance = 1 - value;
  if (name.includes("wipe") || name.includes("edge")) return `translateX(${-distance * 180}px)`;
  if (name.includes("fold") || name.includes("crease")) return `perspective(1200px) rotateY(${distance * -9}deg)`;
  if (name.includes("push") || name.includes("travel")) return `translateY(${distance * 110}px)`;
  if (name.includes("collapse") || name.includes("window")) return `scale(${0.93 + value * 0.07})`;
  return `translateX(${distance * 70}px)`;
};

const currentPhrase = (shot: Shot, localTime: number) => {
  const local = words.filter((word) => word.start >= shot.start && word.start < shot.end);
  const index = Math.max(0, local.findLastIndex((word) => word.start <= shot.start + localTime));
  const start = Math.floor(index / 5) * 5;
  return local.slice(start, start + 7).map((word) => word.word).join(" ");
};

const sourceFlag = (paragraph: number) => {
  if (paragraph >= 4 && paragraph <= 6) return "REPORTED ALLEGATION — NOT PROVEN";
  if (paragraph >= 14 && paragraph <= 16) return "CONGRESSIONAL READOUT / ATTRIBUTED CLAIMS";
  if (paragraph === 18) return "OUTCOME NOT YET KNOWN";
  return "AUTHENTIC SOURCE MATERIAL";
};

const SemanticOverlay: React.FC<{shot: Shot}> = ({shot}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const localTime = frame / fps;
  const phrase = currentPhrase(shot, localTime);
  const pulse = spring({frame: frame % Math.round(fps * 2.2), fps, config: {damping: 24, stiffness: 90}});
  return <>
    <div style={{position: "absolute", left: 72, top: 60, fontFamily: FONT.mono, fontSize: 18, letterSpacing: 2.5, color: P.saffron}}>{sourceFlag(shot.paragraph)}</div>
    <div style={{position: "absolute", left: 72, bottom: 62, maxWidth: 1320, borderLeft: `8px solid ${P.saffron}`, paddingLeft: 26}}>
      <div style={{fontFamily: FONT.body, fontWeight: 600, fontSize: 48, lineHeight: 1.04, color: P.paper, transform: `translateY(${(1 - pulse) * 9}px)`}}>{phrase}</div>
    </div>
    <div style={{position: "absolute", right: 72, bottom: 66, fontFamily: FONT.mono, fontSize: 18, color: P.quiet}}>{shot.id} · P{shot.paragraph}</div>
  </>;
};

const MediaShot: React.FC<{shot: Shot}> = ({shot}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const durationFrames = Math.max(1, Math.round((shot.end - shot.start) * fps));
  const progress = clamp(frame / Math.max(1, durationFrames - 1));
  const path = manifest.get(shot.assets[0]);
  if (!path) return <AbsoluteFill style={{background: P.ink}} />;
  const enter = interpolate(frame, [0, 18], [0, 1], {easing: Easing.bezier(0.3, 0.04, 0.16, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const designed = shot.transition_in !== "cut";
  const zoom = shot.base === "still" ? 1.03 + progress * 0.08 : 1.018 + progress * 0.025;
  const x = shot.base === "still" ? (progress - 0.5) * (shot.paragraph % 2 ? 72 : -72) : (progress - 0.5) * 18;
  const y = shot.base === "still" ? Math.sin(progress * Math.PI) * -24 : 0;
  const commonStyle: React.CSSProperties = {position: "absolute", width: "100%", height: "100%", objectFit: "cover", transform: `translate(${x}px, ${y}px) scale(${zoom})`};
  return <AbsoluteFill style={{background: P.ink, overflow: "hidden", opacity: designed ? enter : 1, transform: designed ? transitionTransform(shot.transition_in, enter) : undefined}}>
    {shot.base === "video" ? <OffthreadVideo src={staticFile(path)} muted style={commonStyle} /> : <Img src={staticFile(path)} style={commonStyle} />}
    <div style={{position: "absolute", inset: 0, background: "rgba(10,16,15,0.28)"}} />
    <SemanticOverlay shot={shot} />
  </AbsoluteFill>;
};

const ExplainerShot: React.FC<{shot: Shot}> = ({shot}) => {
  const scene = scenes.get(shot.scene ?? "");
  const Component = sceneComponents[shot.scene as keyof typeof sceneComponents];
  if (!scene || !Component) return <AbsoluteFill style={{background: P.ink}} />;
  return <Component shot={shot} scene={scene} words={words} startFrame={Math.round(shot.start * timeline.fps)} />;
};

export const Film: React.FC = () => (
  <AbsoluteFill style={{background: P.ink}}>
    {timeline.shots.map((shot) => {
      const from = Math.round(shot.start * timeline.fps);
      const durationInFrames = Math.max(1, Math.round((shot.end - shot.start) * timeline.fps));
      return <Sequence key={shot.id} from={from} durationInFrames={durationInFrames} premountFor={30}>
        {shot.base === "explainer" ? <ExplainerShot shot={shot} /> : <MediaShot shot={shot} />}
      </Sequence>;
    })}
  </AbsoluteFill>
);
