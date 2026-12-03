import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const clocklinkWaypoints = [148, 296, 444, 592, 740, 888, 95, 243, 391];
const clocklinkCadence = clocklinkWaypoints.map((value, position) => (value + position * 15) % 997);
const shape004 = {
  metaphor: "relationship-clock",
  label: "called Megaspeed over whether it was helping Chinese firms get around American chip",
  geometry: clocklinkCadence,
  lane: 4,
  tension: 6,
};

export const S004: React.FC<SceneShellProps> = (props) => {
  const clocklinkDepth = shape004.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape004} depth={clocklinkDepth} sceneOrdinal={4} />;
};
