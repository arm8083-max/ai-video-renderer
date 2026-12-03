import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const blankledgerWaypoints = [666, 391, 116, 782, 507, 232, 898, 623, 348];
const blankledgerCadence = blankledgerWaypoints.map((value, position) => (value + position * 29) % 997);
const shape018 = {
  metaphor: "memory-blank-ledger",
  label: "including more than eight hundred million dollars of export controlled technology mostly through",
  geometry: blankledgerCadence,
  lane: 3,
  tension: 6,
};

export const S018: React.FC<SceneShellProps> = (props) => {
  const blankledgerDepth = shape018.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape018} depth={blankledgerDepth} sceneOrdinal={18} />;
};
