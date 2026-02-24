import React from "react";
import { Composition } from "remotion";
import {
  ProjectCollaboDemoMain,
  defaultProjectCollaboDemoProps,
  calculateMetadata,
} from "./compositions/project-collabo-demo";

const FPS = 30;
const WIDTH = 1920;
const HEIGHT = 1080;

const RemotionRoot: React.FC = () => {
  const meta = calculateMetadata(defaultProjectCollaboDemoProps);

  return (
    <>
      <Composition
        id="ProjectCollaboDemo"
        component={ProjectCollaboDemoMain}
        durationInFrames={meta.durationInFrames}
        fps={meta.fps}
        width={meta.width}
        height={meta.height}
        defaultProps={defaultProjectCollaboDemoProps}
      />
    </>
  );
};

export default RemotionRoot;
