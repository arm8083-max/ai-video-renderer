import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const balanceclaimWaypoints = [185, 370, 555, 740, 925, 169, 354, 539, 724];
const balanceclaimCadence = balanceclaimWaypoints.map((value, position) => (value + position * 16) % 997);
const shape005 = {
  metaphor: "allegation-balance",
  label: "October twenty ninth twenty twenty six The Times reported citing people briefed on",
  geometry: balanceclaimCadence,
  lane: 0,
  tension: 7,
};

export const S005: React.FC<SceneShellProps> = (props) => {
  const balanceclaimDepth = shape005.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape005} depth={balanceclaimDepth} sceneOrdinal={5} />;
};
