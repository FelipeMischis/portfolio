import type { Education, Experience } from "../types";

export const ABOUT = {
  summary:
    "Analista en Sistemas recientemente graduado, con experiencia en el desarrollo end-to-end de sistemas de gestión con C#, ASP.NET y SQL Server. Cubro todo el ciclo de vida del software: relevamiento, análisis funcional, modelado de datos, backend, frontend, documentación y despliegue. Busco sumarme a un equipo donde aportar soluciones concretas y seguir creciendo.",
  education: [
    {
      title: "Analista en Sistemas",
      place: "Colegio Universitario IES Siglo 21 · Córdoba",
      period: "2022 – 2025",
    },
    {
      title: "Bachiller en Ciencias Sociales y Humanidades",
      place: "Instituto Parroquial Pío XII · Despeñaderos",
      period: "2013 – 2018",
    },
  ] as Education[],
  experience: [
    {
      role: "Producción de Televisión",
      place: "Ideas HD · Córdoba",
      period: "2021 – 2023",
      points: [
        "Coordinación con áreas técnicas y creativas para la entrega de contenido audiovisual.",
        "Planificación semanal de contenidos con gestión de tiempos y prioridades.",
        "Resolución de imprevistos en tiempo real durante grabaciones y emisiones en vivo.",
      ],
    },
  ] as Experience[],
  languages: ["Español: nativo", "Inglés: intermedio"],
};