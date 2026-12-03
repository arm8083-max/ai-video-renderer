import React from "react";
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {FONT, P, clamp} from "./design";
import type {Scene, Shot, WordTiming} from "./types";

export type ExplainerDirection = {
  metaphor: string;
  label: string;
  geometry: number[];
  lane: number;
  tension: number;
};

export type ExplainerWorldProps = {
  shot: Shot;
  scene: Scene;
  words: WordTiming[];
  startFrame: number;
  direction: ExplainerDirection;
  depth: number;
  sceneOrdinal: number;
};

export type SceneShellProps = Omit<ExplainerWorldProps, "direction" | "depth" | "sceneOrdinal">;

const keywordLabel = (text: string) => {
  const lower = text.toLowerCase();
  if (lower.includes("four billion") || lower.includes("billion")) return "$4B QUESTION";
  if (lower.includes("spy") || lower.includes("intelligence")) return "ALLEGATION";
  if (lower.includes("denied") || lower.includes("denies")) return "DENIAL";
  if (lower.includes("congress") || lower.includes("committee")) return "CONGRESS";
  if (lower.includes("chip") || lower.includes("megaspeed")) return "CHIP HANDOFF";
  if (lower.includes("board") || lower.includes("reinstated")) return "BOARD ACTION";
  if (lower.includes("resign")) return "RESIGNATION";
  return "ACCOUNTABILITY";
};

const tray = (x: number, y: number, scale: number, rotation: number, label: string) => (
  <div style={{
    position: "absolute", left: x, top: y, width: 330, height: 184,
    transform: `translate(-50%, -50%) scale(${scale}) rotate(${rotation}deg)`,
    background: P.inkLift, border: `2px solid ${P.saffron}`, borderRadius: 22,
    display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, padding: 28,
  }}>
    {Array.from({length: 10}).map((_, index) => <div key={index} style={{background: index < 3 ? P.saffron : P.line, borderRadius: 3}} />)}
    <div style={{position: "absolute", left: 24, bottom: 12, fontFamily: FONT.mono, fontSize: 18, color: P.paper}}>{label}</div>
  </div>
);

export const ExplainerWorld: React.FC<ExplainerWorldProps> = ({shot, scene, words, direction, depth, sceneOrdinal}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const globalTime = shot.start + frame / fps;
  const beatIndex = Math.max(0, scene.beats.findLastIndex((beat) => beat.t <= globalTime));
  const activeBeat = scene.beats[Math.min(beatIndex, scene.beats.length - 1)];
  const beatFrame = Math.round((activeBeat.t - shot.start) * fps);
  const arrive = spring({frame: frame - beatFrame, fps, config: {damping: 22, stiffness: 120, mass: 0.9}});
  const progress = clamp((globalTime - shot.start) / (shot.end - shot.start));
  const camera = interpolate(progress, [0, 0.55, 1], [1, 1.018 + (depth % 3) / 1000, 1], {
    easing: Easing.bezier(0.35, 0.02, 0.18, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const localWords = words.filter((word) => word.start >= shot.start && word.start < shot.end);
  const currentWord = Math.max(0, localWords.findLastIndex((word) => word.start <= globalTime));
  const phraseStart = Math.floor(currentWord / 5) * 5;
  const phrase = localWords.slice(phraseStart, phraseStart + 7).map((word) => word.word).join(" ");
  const label = keywordLabel(phrase || direction.label);
  const mode = direction.lane % 5;
  const nodeCount = Math.min(5, Math.max(4, scene.beats.length));
  const baseX = mode === 3 ? 430 : 260;
  const endX = mode === 3 ? 1490 : 1660;
  const nodePositions = Array.from({length: nodeCount}).map((_, index) => {
    const u = index / Math.max(1, nodeCount - 1);
    if (mode === 0) return {x: baseX + (endX - baseX) * u, y: 540 + Math.sin(u * Math.PI * 2) * 160};
    if (mode === 1) return {x: 960 + Math.cos(u * Math.PI * 1.7 + 0.4) * 560, y: 530 + Math.sin(u * Math.PI * 1.7 + 0.4) * 290};
    if (mode === 2) return {x: 960 + Math.cos(u * Math.PI * 2 - 1.4) * 410, y: 540 + Math.sin(u * Math.PI * 2 - 1.4) * 330};
    if (mode === 3) return {x: baseX + (endX - baseX) * u, y: 260 + u * 560};
    return {x: 390 + u * 1140, y: 250 + Math.abs(0.5 - u) * 530};
  });
  const activePosition = nodePositions[Math.min(beatIndex, nodePositions.length - 1)];
  const previousPosition = nodePositions[Math.max(0, Math.min(beatIndex - 1, nodePositions.length - 1))];
  const objectX = previousPosition.x + (activePosition.x - previousPosition.x) * arrive;
  const objectY = previousPosition.y + (activePosition.y - previousPosition.y) * arrive;
  const titleIn = spring({frame, fps, config: {damping: 24, stiffness: 100}});

  return (
    <div style={{position: "absolute", inset: 0, overflow: "hidden", background: P.ink, color: P.paper}}>
      <div style={{position: "absolute", inset: 0, transform: `scale(${camera}) translateY(${(0.5 - progress) * 10}px)`, transformOrigin: "50% 52%"}}>
        <div style={{position: "absolute", left: 96, top: 56, fontFamily: FONT.mono, fontSize: 18, letterSpacing: 3, color: P.saffron}}>
          {String(sceneOrdinal).padStart(2, "0")} / THE HANDOFF
        </div>
        <div style={{position: "absolute", left: 96, top: 94, width: 1480, maxHeight: 160, overflow: "hidden", fontFamily: FONT.display, fontWeight: 700, fontSize: 48, lineHeight: 1.04, transform: `translateY(${(1 - titleIn) * 24}px)`, opacity: titleIn}}>
          {direction.label}
        </div>

        <svg width="1920" height="1080" style={{position: "absolute", inset: 0}}>
          {nodePositions.slice(1).map((point, index) => {
            const prev = nodePositions[index];
            const shown = clamp((progress * nodeCount - index) * 1.5);
            return <line key={index} x1={prev.x} y1={prev.y} x2={prev.x + (point.x - prev.x) * shown} y2={prev.y + (point.y - prev.y) * shown} stroke={index < beatIndex ? P.saffron : P.line} strokeWidth={index < beatIndex ? 8 : 3} />;
          })}
        </svg>

        {nodePositions.map((point, index) => {
          const active = index === Math.min(beatIndex, nodeCount - 1);
          const beat = scene.beats[Math.min(index, scene.beats.length - 1)];
          const word = words[beat.word_idx]?.word ?? "evidence";
          return <div key={index} style={{
            position: "absolute", left: point.x, top: point.y, width: active ? 170 : 128, height: active ? 170 : 128,
            transform: "translate(-50%, -50%)", borderRadius: mode === 4 ? 18 : 999,
            border: `${active ? 5 : 2}px solid ${active ? P.saffron : P.line}`,
            background: active ? P.viridian : P.inkLift, display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: FONT.mono, fontSize: active ? 22 : 17, textTransform: "uppercase", textAlign: "center", padding: 18,
            opacity: index <= beatIndex + 1 ? 1 : 0.22,
          }}>{word}</div>;
        })}

        {tray(objectX, objectY - 112, 0.78 + arrive * 0.12, (beatIndex % 2 ? 1 : -1) * (1 - arrive) * 5, label)}
      </div>

      <div style={{position: "absolute", left: 96, right: 96, bottom: 70, display: "flex", alignItems: "flex-end", justifyContent: "space-between"}}>
        <div style={{maxWidth: 1180, fontFamily: FONT.body, fontWeight: 650, fontSize: 44, lineHeight: 1.05}}>{phrase}</div>
        <div style={{fontFamily: FONT.mono, fontSize: 19, color: P.quiet, textAlign: "right"}}>{direction.metaphor.replaceAll("-", " ")}<br />WORD {activeBeat.word_idx}</div>
      </div>
      <div style={{position: "absolute", left: 0, bottom: 0, height: 9, width: `${progress * 100}%`, background: P.saffron}} />
    </div>
  );
};
