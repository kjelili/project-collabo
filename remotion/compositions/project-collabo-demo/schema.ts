import { z } from "zod";

export const ProjectCollaboDemoSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  durationInFrames: z.number().min(1),
});

export type ProjectCollaboDemoProps = z.infer<typeof ProjectCollaboDemoSchema>;

export const defaultProjectCollaboDemoProps: ProjectCollaboDemoProps = {
  title: "Project Collabo",
  subtitle: "Collaborative intelligence for dev teams",
  durationInFrames: 300,
};

export function calculateMetadata(
  props: unknown
): { durationInFrames: number; fps: number; width: number; height: number } {
  const parsed = ProjectCollaboDemoSchema.parse(props);
  return {
    durationInFrames: parsed.durationInFrames,
    fps: 30,
    width: 1920,
    height: 1080,
  };
}
