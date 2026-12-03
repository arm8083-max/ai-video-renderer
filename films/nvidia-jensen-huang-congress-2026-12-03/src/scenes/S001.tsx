import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const handoffWaypoints = [37, 74, 111, 148, 185, 222, 259, 296, 333];
const handoffCadence = handoffWaypoints.map((value, position) => (value + position * 12) % 997);
const shape001 = {
  metaphor: "executive-badge-handoff",
  label: "back his company's stock jumped more than thirty percent adding nearly a trillion",
  geometry: handoffCadence,
  lane: 1,
  tension: 3,
};

export const S001: React.FC<SceneShellProps> = (props) => {
  const handoffDepth = shape001.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape001} depth={handoffDepth} sceneOrdinal={1} />;
};
