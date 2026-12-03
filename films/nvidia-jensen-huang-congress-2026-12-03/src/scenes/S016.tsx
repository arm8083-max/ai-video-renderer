import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const compliancesieveWaypoints = [592, 243, 835, 486, 137, 729, 380, 31, 623];
const compliancesieveCadence = compliancesieveWaypoints.map((value, position) => (value + position * 27) % 997);
const shape016 = {
  metaphor: "compliance-sieve",
  label: "reckless Meanwhile supporters including a long list of tech executives and investors argued",
  geometry: compliancesieveCadence,
  lane: 1,
  tension: 4,
};

export const S016: React.FC<SceneShellProps> = (props) => {
  const compliancesieveDepth = shape016.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape016} depth={compliancesieveDepth} sceneOrdinal={16} />;
};
