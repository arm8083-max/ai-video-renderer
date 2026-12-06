import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";
export default function Overlay7(){
 const frame=useCurrentFrame(); const mark_6=interpolate(frame,[4,26],[0,1],{easing:Easing.bezier(.25,.8,.2,1),extrapolateLeft:"clamp",extrapolateRight:"clamp"});
 const slide_6=(1-mark_6)*-86; const bits_6=Array.from({length:9},(_,q)=>q);
 return <AbsoluteFill style={{pointerEvents:"none",fontFamily:"Onest, sans-serif",fontWeight:700,fontSize:25}}><svg width="1920" height="1080"><circle cx="1540" cy="270" r={44+mark_6*34} fill="none" stroke="#D1495B" strokeWidth="7"/><polyline points="1510,270 1540,300 1595,225" fill="none" stroke="#E7A23B" strokeWidth="9"/></svg></AbsoluteFill>;
}
