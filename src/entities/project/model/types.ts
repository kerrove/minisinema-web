export interface Project {
  id: string;
  title: string;
  format: string;
  description: readonly string[];
  poster: string;
  note?: string;
  watchLinks?: readonly { label: string; href: string }[];
}
