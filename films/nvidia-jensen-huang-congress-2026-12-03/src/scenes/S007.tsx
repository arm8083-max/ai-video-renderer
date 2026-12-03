import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const sourcebandWaypoints = [259, 518, 777, 95, 354, 613, 872, 190, 449];
const sourcebandCadence = sourcebandWaypoints.map((value, position) => (value + position * 18) % 997);
const shape007 = {
  metaphor: "source-provenance-ribbon",
  label: "of China's Ministry of State Security from the spring of twenty twenty five",
  geometry: sourcebandCadence,
  lane: 2,
  tension: 2,
};

export const S007: React.FC<SceneShellProps> = (props) => {
  const sourcebandDepth = shape007.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape007} depth={sourcebandDepth} sceneOrdinal={7} />;
};
