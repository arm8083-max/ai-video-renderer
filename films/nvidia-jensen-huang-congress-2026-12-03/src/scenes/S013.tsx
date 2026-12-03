import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const custodyrailWaypoints = [481, 21, 502, 42, 523, 63, 544, 84, 565];
const custodyrailCadence = custodyrailWaypoints.map((value, position) => (value + position * 24) % 997);
const shape013 = {
  metaphor: "chip-custody-chain",
  label: "convinced them and Semafor reported he even joined a board meeting by phone",
  geometry: custodyrailCadence,
  lane: 3,
  tension: 8,
};

export const S013: React.FC<SceneShellProps> = (props) => {
  const custodyrailDepth = shape013.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape013} depth={custodyrailDepth} sceneOrdinal={13} />;
};
