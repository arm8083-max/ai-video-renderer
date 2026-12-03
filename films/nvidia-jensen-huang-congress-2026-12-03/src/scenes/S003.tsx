import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const axisvoteWaypoints = [111, 222, 333, 444, 555, 666, 777, 888, 58];
const axisvoteCadence = axisvoteWaypoints.map((value, position) => (value + position * 14) % 997);
const shape003 = {
  metaphor: "boardroom-axis",
  label: "Denny's First who we are talking about Jensen Huang is the co founder",
  geometry: axisvoteCadence,
  lane: 3,
  tension: 5,
};

export const S003: React.FC<SceneShellProps> = (props) => {
  const axisvoteDepth = shape003.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape003} depth={axisvoteDepth} sceneOrdinal={3} />;
};
