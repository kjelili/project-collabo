import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Z_CONTENT } from "../constants";

type IntroProps = {
  title: string;
  subtitle: string;
};

export function Intro({ title, subtitle }: IntroProps): React.ReactElement {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [20, 50], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [40, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f172a",
        zIndex: Z_CONTENT,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ opacity, textAlign: "center", padding: 48 }}>
        <h1
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#fff",
            margin: 0,
            transform: `translateY(${titleY}px)`,
          }}
        >
          {title}
        </h1>
        <p
          style={{
            fontSize: 28,
            color: "#94a3b8",
            marginTop: 16,
            opacity: subtitleOpacity,
          }}
        >
          {subtitle}
        </p>
      </div>
    </AbsoluteFill>
  );
}
