import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const pressurearmWaypoints = [407, 814, 280, 687, 153, 560, 26, 433, 840];
const pressurearmCadence = pressurearmWaypoints.map((value, position) => (value + position * 22) % 997);
const shape011 = {
  metaphor: "white-house-pressure-lever",
  label: "billionaire scandal like a pancake chain doing public relations But then the comeback",
  geometry: pressurearmCadence,
  lane: 1,
  tension: 6,
};

export const S011: React.FC<SceneShellProps> = (props) => {
  const pressurearmDepth = shape011.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape011} depth={pressurearmDepth} sceneOrdinal={11} />;
};
