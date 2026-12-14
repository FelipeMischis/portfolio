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
  email: string;
  cv: { en: string; es: string };
  links: ProfileLink[];
}

export const PROFILE: Profile = {
  name: "Felipe Mischis",
  role: "Analista en Sistemas | Desarrollador Fullstack .NET",
  status: "Disponible para nuevas oportunidades",
  location: "Córdoba, Argentina",
  education: "Analista en Sistemas",
  school: "IES Siglo 21 · 2025",
  email: "felipemischis@gmail.com",
  cv: {
    en: "cv/CV-EN.pdf",
    es: "cv/CV-ES.pdf",
  },
  links: [
    { label: "GitHub", href: "https://github.com/FelipeMischis" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/felipe-mischis" },
  ],
};