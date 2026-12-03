import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const plaqueloopWaypoints = [333, 666, 58, 391, 724, 116, 449, 782, 174];
const plaqueloopCadence = plaqueloopWaypoints.map((value, position) => (value + position * 20) % 997);
const shape009 = {
  metaphor: "plaque-return-loop",
  label: "spy the word suspected is doing an enormous amount of heavy lifting Remember",
  geometry: plaqueloopCadence,
  lane: 4,
  tension: 4,
};

export const S009: React.FC<SceneShellProps> = (props) => {
  const plaqueloopDepth = shape009.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape009} depth={plaqueloopDepth} sceneOrdinal={9} />;
};
