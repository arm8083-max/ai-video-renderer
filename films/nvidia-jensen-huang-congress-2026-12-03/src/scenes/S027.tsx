import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const outcomesWaypoints = [58, 116, 174, 232, 290, 348, 406, 464, 522];
const outcomesCadence = outcomesWaypoints.map((value, position) => (value + position * 38) % 997);
const shape027 = {
  metaphor: "future-outcome-branches",
  label: "videos to talk to a chatbot at two in the morning this fight",
  geometry: outcomesCadence,
  lane: 2,
  tension: 8,
};

export const S027: React.FC<SceneShellProps> = (props) => {
  const outcomesDepth = shape027.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape027} depth={outcomesDepth} sceneOrdinal={27} />;
};
