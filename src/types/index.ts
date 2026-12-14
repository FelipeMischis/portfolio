// Las secciones posibles. Un "union type": solo acepta estos valores exactos.
export type SectionId =
  | "home"
  | "about"
  | "projects"
  | "lab"
  | "stack"
  | "contact";

// Una línea del historial de la terminal
export interface TerminalLine {
  id: number;
  kind: "input" | "output";
  text: string;
}

// Lo que un comando puede "hacer" sobre la app
export interface CommandContext {
  goTo: (section: SectionId) => void;
  print: (text: string) => void;
  clear: () => void;
}

// La forma que debe tener cada comando
export interface Command {
  description: string;
  run: (args: string[], ctx: CommandContext) => void;
}

export interface Project {
  id: string;
  title: string;
  year: string;
  role: string;
  award?: string; // el "?" lo hace opcional
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface StackGroup {
  title: string;
  items: string[];
}

export interface Education {
  title: string;
  place: string;
  period: string;
}

export interface Experience {
  role: string;
  place: string;
  period: string;
  points: string[];
}

export interface LabItem {
  title: string;
  description: string;
  stack: string[];
}