import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const denialforkWaypoints = [222, 444, 666, 888, 169, 391, 613, 835, 116];
const denialforkCadence = denialforkWaypoints.map((value, position) => (value + position * 17) % 997);
const shape006 = {
  metaphor: "denial-split-screen",
  label: "Huang whose identity was uncovered through a standard process called unmasking The Times",
  geometry: denialforkCadence,
  lane: 1,
  tension: 8,
};

export const S006: React.FC<SceneShellProps> = (props) => {
  const denialforkDepth = shape006.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape006} depth={denialforkDepth} sceneOrdinal={6} />;
};
