import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const routemapWaypoints = [555, 169, 724, 338, 893, 507, 121, 676, 290];
const routemapCadence = routemapWaypoints.map((value, position) => (value + position * 26) % 997);
const shape015 = {
  metaphor: "customer-route-map",
  label: "subject of any investigation Critics point to reporting that Trump had been briefed",
  geometry: routemapCadence,
  lane: 0,
  tension: 3,
};

export const S015: React.FC<SceneShellProps> = (props) => {
  const routemapDepth = shape015.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape015} depth={routemapDepth} sceneOrdinal={15} />;
};
