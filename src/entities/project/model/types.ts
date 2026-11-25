export type ProjectKind = "film" | "short-form";

export type ProjectTone =
  | "sepia"
  | "amber"
  | "burgundy"
  | "sun"
  | "ocean"
  | "aqua"
  | "graphite";

export interface Project {
  id: string;
  title: string;
  kind: ProjectKind;
  status: string;
  format: string;
  logline: string;
  tone: ProjectTone;
  credits: readonly string[];
  imagePath?: string;
  note?: string;
}
