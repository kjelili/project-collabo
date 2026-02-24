import React from "react";
import { Sequence } from "remotion";
import { Intro } from "./scenes/Intro";
import type { ProjectCollaboDemoProps } from "./schema";

export function ProjectCollaboDemoMain(
  props: ProjectCollaboDemoProps
): React.ReactElement {
  const { title, subtitle, durationInFrames } = props;

  const introEnd = 90;
  const outroStart = durationInFrames - 60;

  return (
    <>
      <Sequence from={0} durationInFrames={introEnd} name="Intro">
        <Intro title={title} subtitle={subtitle} />
      </Sequence>

      <Sequence from={introEnd} durationInFrames={outroStart - introEnd} name="Body">
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#f4f5f7",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 48,
          }}
        >
          <div
            style={{
              maxWidth: 800,
              textAlign: "center",
            }}
          >
            <h2 style={{ fontSize: 42, color: "#172b4d", marginBottom: 16 }}>
              Break down silos. Surface knowledge.
            </h2>
            <p style={{ fontSize: 24, color: "#5e6c84" }}>
              AI-powered search, code reviews, meetings, and workspaces — one hub for your team.
            </p>
            <p style={{ fontSize: 18, color: "#0052cc", marginTop: 24, fontWeight: 600 }}>
              Start free trial · No credit card
            </p>
          </div>
        </div>
      </Sequence>

      <Sequence from={outroStart} durationInFrames={durationInFrames - outroStart} name="Outro">
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#0052cc",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <p style={{ fontSize: 36, color: "#fff", fontWeight: 700 }}>
            Try Project Collabo today
          </p>
        </div>
      </Sequence>
    </>
  );
}
