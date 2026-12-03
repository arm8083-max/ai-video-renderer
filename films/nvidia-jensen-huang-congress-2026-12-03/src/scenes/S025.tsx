import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const humanforkWaypoints = [925, 909, 893, 877, 861, 845, 829, 813, 797];
const humanforkCadence = humanforkWaypoints.map((value, position) => (value + position * 36) % 997);
const shape025 = {
  metaphor: "personal-cost-fork",
  label: "that America should sell more chips abroad saying restrictions only help Chinese rivals",
  geometry: humanforkCadence,
  lane: 0,
  tension: 6,
};

export const S025: React.FC<SceneShellProps> = (props) => {
  const humanforkDepth = shape025.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape025} depth={humanforkDepth} sceneOrdinal={25} />;
};
