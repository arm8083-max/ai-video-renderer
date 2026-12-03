import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const voteorbitWaypoints = [444, 888, 391, 835, 338, 782, 285, 729, 232];
const voteorbitCadence = voteorbitWaypoints.map((value, position) => (value + position * 23) % 997);
const shape012 = {
  metaphor: "board-vote-orbit",
  label: "bring him back saying it was satisfied with his candor and that it",
  geometry: voteorbitCadence,
  lane: 2,
  tension: 7,
};

export const S012: React.FC<SceneShellProps> = (props) => {
  const voteorbitDepth = shape012.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape012} depth={voteorbitDepth} sceneOrdinal={12} />;
};
