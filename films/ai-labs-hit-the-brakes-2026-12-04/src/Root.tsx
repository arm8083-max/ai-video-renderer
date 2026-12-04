import React from "react";
import {Composition} from "remotion";
import {loadFont as loadPlex} from "@remotion/google-fonts/IBMPlexSans";
import {loadFont as loadNewsreader} from "@remotion/google-fonts/Newsreader";
import {Film} from "./Film";
loadPlex("normal", {weights:["400","500","600","700"],subsets:["latin"]});
loadNewsreader("normal", {weights:["400","600","700","800"],subsets:["latin"]});
export const RemotionRoot:React.FC=()=> <Composition id="Main" component={Film} width={1920} height={1080} fps={30} durationInFrames={27111}/>;
