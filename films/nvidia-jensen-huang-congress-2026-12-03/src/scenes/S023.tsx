import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const accountabilityWaypoints = [851, 761, 671, 581, 491, 401, 311, 221, 131];
const accountabilityCadence = accountabilityWaypoints.map((value, position) => (value + position * 34) % 997);
const shape023 = {
  metaphor: "accountability-handoff",
  label: "figure from the New York Times more than four billion dollars in chips",
  geometry: accountabilityCadence,
  lane: 3,
  tension: 4,
};

export const S023: React.FC<SceneShellProps> = (props) => {
  const accountabilityDepth = shape023.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape023} depth={accountabilityDepth} sceneOrdinal={23} />;
};
