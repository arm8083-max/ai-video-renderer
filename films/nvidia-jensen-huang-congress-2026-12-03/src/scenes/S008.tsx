import React from "react";
import {ExplainerWorld, SceneShellProps} from "../ExplainerWorld";

const dropbadgeWaypoints = [296, 592, 888, 243, 539, 835, 190, 486, 782];
const dropbadgeCadence = dropbadgeWaypoints.map((value, position) => (value + position * 19) % 997);
const shape008 = {
  metaphor: "resignation-drop",
  label: "over significant intelligence while also saying new information could change that picture China's",
  geometry: dropbadgeCadence,
  lane: 3,
  tension: 3,
};

export const S008: React.FC<SceneShellProps> = (props) => {
  const dropbadgeDepth = shape008.geometry.reduce((sum, point) => sum + point, 0) % 360;
  return <ExplainerWorld {...props} direction={shape008} depth={dropbadgeDepth} sceneOrdinal={8} />;
};
