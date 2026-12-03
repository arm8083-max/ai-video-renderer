import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const exportgateWaypoints = [518, 95, 613, 190, 708, 285, 803, 380, 898];
const exportgateCadence = exportgateWaypoints.map((value, position) => (value + position * 25) % 997);
const shape014 = {
  metaphor: "export-gate",
  label: "image the head of the company building the brains of the future standing",
  geometry: exportgateCadence,
  lane: 4,
  tension: 2,
};

export const S014: React.FC<SceneShellProps> = (props) => {
  const exportgateDepth = shape014.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape014} depth={exportgateDepth} sceneOrdinal={14} />;
};
