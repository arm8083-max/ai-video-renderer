import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const stagelightWaypoints = [132, 264, 396, 528, 660, 792, 924, 115, 247];
const stagelightCadence = stagelightWaypoints.map((value, position) => (value + position * 40) % 997);
const shape029 = {
  metaphor: "light-return-to-stage",
  label: "is nonrefundable If this video made you rethink what you thought you knew",
  geometry: stagelightCadence,
  lane: 4,
  tension: 3,
};

export const S029: React.FC<SceneShellProps> = (props) => {
  const stagelightDepth = shape029.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape029} depth={stagelightDepth} sceneOrdinal={29} />;
};
