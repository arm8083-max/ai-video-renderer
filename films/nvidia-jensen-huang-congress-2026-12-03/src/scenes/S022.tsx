import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const powerstackWaypoints = [814, 687, 560, 433, 306, 179, 52, 866, 739];
const powerstackCadence = powerstackWaypoints.map((value, position) => (value + position * 33) % 997);
const shape022 = {
  metaphor: "hardware-power-pyramid",
  label: "briefing from the American government And the number According to a readout from",
  geometry: powerstackCadence,
  lane: 2,
  tension: 3,
};

export const S022: React.FC<SceneShellProps> = (props) => {
  const powerstackDepth = shape022.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape022} depth={powerstackDepth} sceneOrdinal={22} />;
};
