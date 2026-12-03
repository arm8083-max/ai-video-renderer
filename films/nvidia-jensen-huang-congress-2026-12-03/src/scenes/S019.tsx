import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const billionscaleWaypoints = [703, 465, 227, 930, 692, 454, 216, 919, 681];
const billionscaleCadence = billionscaleWaypoints.map((value, position) => (value + position * 30) % 997);
const shape019 = {
  metaphor: "four-billion-scale",
  label: "scheme and Nvidia has reportedly been subpoenaed as a witness in the Justice",
  geometry: billionscaleCadence,
  lane: 4,
  tension: 7,
};

export const S019: React.FC<SceneShellProps> = (props) => {
  const billionscaleDepth = shape019.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape019} depth={billionscaleDepth} sceneOrdinal={19} />;
};
