import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const policydialWaypoints = [888, 835, 782, 729, 676, 623, 570, 517, 464];
const policydialCadence = policydialWaypoints.map((value, position) => (value + position * 35) % 997);
const shape024 = {
  metaphor: "policy-speedometer",
  label: "ambulances To be fair memory is a real thing and lawmakers do not",
  geometry: policydialCadence,
  lane: 4,
  tension: 5,
};

export const S024: React.FC<SceneShellProps> = (props) => {
  const policydialDepth = shape024.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape024} depth={policydialDepth} sceneOrdinal={24} />;
};
