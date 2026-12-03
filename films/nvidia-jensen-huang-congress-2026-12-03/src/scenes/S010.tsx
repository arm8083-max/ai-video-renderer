import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const valueweightWaypoints = [370, 740, 169, 539, 909, 338, 708, 137, 507];
const valueweightCadence = valueweightWaypoints.map((value, position) => (value + position * 21) % 997);
const shape010 = {
  metaphor: "stock-value-counterweight",
  label: "board chair himself said Huang was out because of his personal conduct and",
  geometry: valueweightCadence,
  lane: 0,
  tension: 5,
};

export const S010: React.FC<SceneShellProps> = (props) => {
  const valueweightDepth = shape010.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape010} depth={valueweightDepth} sceneOrdinal={10} />;
};
