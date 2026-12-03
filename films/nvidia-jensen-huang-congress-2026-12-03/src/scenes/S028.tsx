import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const verdictWaypoints = [95, 190, 285, 380, 475, 570, 665, 760, 855];
const verdictCadence = verdictWaypoints.map((value, position) => (value + position * 39) % 997);
const shape028 = {
  metaphor: "viewer-verdict-scale",
  label: "also expected to face questions in the coming days The truth is we",
  geometry: verdictCadence,
  lane: 3,
  tension: 2,
};

export const S028: React.FC<SceneShellProps> = (props) => {
  const verdictDepth = shape028.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape028} depth={verdictDepth} sceneOrdinal={28} />;
};
