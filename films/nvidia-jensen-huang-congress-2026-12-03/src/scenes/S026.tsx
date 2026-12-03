import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const confidenceWaypoints = [21, 42, 63, 84, 105, 126, 147, 168, 189];
const confidenceCadence = confidenceWaypoints.map((value, position) => (value + position * 37) % 997);
const shape026 = {
  metaphor: "evidence-confidence-lens",
  label: "Those chips are the engine room of the AI race Who gets them",
  geometry: confidenceCadence,
  lane: 1,
  tension: 7,
};

export const S026: React.FC<SceneShellProps> = (props) => {
  const confidenceDepth = shape026.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape026} depth={confidenceDepth} sceneOrdinal={26} />;
};
