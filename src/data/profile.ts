export interface ProfileLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  role: string;
  status: string;
  location: string;
  education: string;
  school: string;
  cv: { en: string; es: string };
  links: ProfileLink[];
}

export const PROFILE: Profile = {
  name: "Felipe Mischis",
  role: "Software Engineer | .NET Developer | Node.js | React & TypeScript",
  status: "Open to new roles",
  location: "Argentina",
  education: "Analista de Sistemas",
  school: "Colegio Universitario IES21",
    cv: {
    en: "cv/CV-EN.pdf",
    es: "cv/CV-ES.pdf",
  },
  links: [
    { label: "GitHub", href: "https://github.com/FelipeMischis" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/felipe-mischis-a1b83a222/" },
  ],
};