import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const questionfunnelWaypoints = [740, 539, 338, 137, 877, 676, 475, 274, 73];
const questionfunnelCadence = questionfunnelWaypoints.map((value, position) => (value + position * 31) % 997);
const shape020 = {
  metaphor: "committee-question-funnel",
  label: "into the company's disclosures in what the Times described as an early stage",
  geometry: questionfunnelCadence,
  lane: 0,
  tension: 8,
};

export const S020: React.FC<SceneShellProps> = (props) => {
  const questionfunnelDepth = shape020.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape020} depth={questionfunnelDepth} sceneOrdinal={20} />;
};
