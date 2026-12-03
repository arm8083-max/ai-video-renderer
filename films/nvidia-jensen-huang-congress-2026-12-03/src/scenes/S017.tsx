import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const clocktwelveWaypoints = [629, 317, 5, 634, 322, 10, 639, 327, 15];
const clocktwelveCadence = clocktwelveWaypoints.map((value, position) => (value + position * 28) % 997);
const shape017 = {
  metaphor: "twelve-hour-clock",
  label: "So let us follow the chips This is the part that should make",
  geometry: clocktwelveCadence,
  lane: 2,
  tension: 5,
};

export const S017: React.FC<SceneShellProps> = (props) => {
  const clocktwelveDepth = shape017.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape017} depth={clocktwelveDepth} sceneOrdinal={17} />;
};
