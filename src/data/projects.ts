import type { Project } from "../types";

export const PROJECTS: Project[] = [
  {
    id: "nutriendo-futuro",
    title: "Nutriendo Futuro",
    year: "2026",
    role: "Desarrollador único · Hospital de Despeñaderos",
    award: "Ganador Transformar Salud (Roche · Fundación Garrahan)",
    summary:
      "Sistema web de seguimiento nutricional pediátrico, en implementación como piloto hospitalario.",
    highlights: [
      "Diseño y desarrollo end-to-end: arquitectura, base de datos, backend, frontend y despliegue.",
      "Roles diferenciados (Administrador, Profesional, Paciente) con permisos y paneles propios.",
      "Cálculos nutricionales automatizados (IMC, percentilos, estado nutricional) en la base de datos.",
      "Autenticación con JWT y recuperación de contraseñas.",
      "Migración de ~50.000 registros clínicos desde Excel a una base relacional normalizada.",
    ],
    stack: ["C#", "ASP.NET Web API", "SQL Server", "JavaScript", "Bootstrap", "JWT"],
  },
  {
    id: "gestion-ferreterias",
    title: "Sistema de Gestión para Ferreterías",
    year: "2025",
    role: "Tesis final · desarrollo del software a mi cargo",
    summary:
      "Sistema integral de gestión comercial para la operatoria completa de una ferretería.",
    highlights: [
      "Módulos de stock, ventas, clientes, compras, presupuestos, listas de precios y finanzas.",
      "Análisis funcional, modelado de base de datos relacional y arquitectura en capas.",
      "Reportes, control de inventario y gestión de cuentas corrientes.",
    ],
    stack: ["C#", ".NET Framework", "SQL Server", "JavaScript"],
  },
];