import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const springbackWaypoints = [74, 148, 222, 296, 370, 444, 518, 592, 666];
const springbackCadence = springbackWaypoints.map((value, position) => (value + position * 13) % 997);
const shape002 = {
  metaphor: "eleven-day-spring",
  label: "with me because I will give you that number before this video ends",
  geometry: springbackCadence,
  lane: 2,
  tension: 4,
};

export const S002: React.FC<SceneShellProps> = (props) => {
  const springbackDepth = shape002.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape002} depth={springbackDepth} sceneOrdinal={2} />;
};
