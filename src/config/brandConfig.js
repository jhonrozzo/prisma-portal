/**
 * Configuración estática de marca e información de contacto oficial
 * Prisma Consulting B2B - LATAM
 */
export const brandConfig = {
  name: "Prisma Consulting",
  tagline: "Transformemos oportunidades en éxito",
  subTagline: "Arquitectura y ejecución para escalar tu negocio",
  
  social: {
    linkedin: "https://www.linkedin.com/in/prisma-consulting-106685404/",
    instagram: "https://www.instagram.com/prismaconsultoriard/",
    tiktok: "https://www.tiktok.com/@prismaconsultingrd",
    youtube: "https://www.youtube.com/@PrismaConsultingRD",
    email: "gerencia@prismalatam.com.co"
  },
  
  whatsapp: {
    defaultNumber: "18296398682", // Santo Domingo HQ
    defaultText: "Hola, me gustaría agendar un diagnóstico corporativo con Prisma Consulting.",
    colombiaNumber: "573100000000", // Reemplazar con el oficial de CO
    colombiaText: "Hola, me gustaría agendar un diagnóstico corporativo con Prisma Consulting en Colombia."
  },
  
  countries: {
    DO: {
      name: "República Dominicana",
      label: "Headquarters Santo Domingo",
      address: "Calle caña Dulce #58 sector el Millón, Santo Domingo, Código postal 10149",
      phone: "+1 (829) 639-8682",
      phoneLink: "tel:+18296398682",
      email: "estrategia@prismaconsulting.com",
      whatsapp: "https://wa.me/18296398682?text=Hola,%20me%20gustar%C3%ADa%20agendar%20un%20diagn%C3%B3stico%20corporativo%20con%20Prisma%20Consulting."
    },
    CO: {
      name: "Colombia",
      label: "Oficina Bogotá",
      address: "Bogotá, D.C., Colombia",
      phone: "estrategiaco@prismaconsulting.com", // Se prefiere email o teléfono si lo tienen
      phoneLink: "mailto:estrategiaco@prismaconsulting.com",
      email: "estrategiaco@prismaconsulting.com",
      whatsapp: "https://wa.me/18296398682?text=Hola,%20me%20gustar%C3%ADa%20agendar%20un%20diagn%C3%B3stico%20corporativo%20con%20Prisma%20Consulting."
    }
  }
};
