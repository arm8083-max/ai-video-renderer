import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const factfilterWaypoints = [777, 613, 449, 285, 121, 898, 734, 570, 406];
const factfilterCadence = factfilterWaypoints.map((value, position) => (value + position * 32) % 997);
const shape021 = {
  metaphor: "fact-versus-inference",
  label: "smuggling had occurred and did not deny it Lawmakers from both parties said",
  geometry: factfilterCadence,
  lane: 1,
  tension: 2,
};

export const S021: React.FC<SceneShellProps> = (props) => {
  const factfilterDepth = shape021.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape021} depth={factfilterDepth} sceneOrdinal={21} />;
};
