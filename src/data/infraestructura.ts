import type { SupportedLocale } from '../i18n/utils'

export interface InfraestructuraContent {
  hero: {
    badge: string
    title: string
    titleHighlight: string
    subtitle: string
    authTitle: string
    authValue: string
    locationTitle: string
    locationValue: string
    cta: string
  }
  detalle: {
    title: string
    planta: {
      icon: string
      title: string
      description: string
      checks: string[]
      authorization: string
    }
    celdas: {
      icon: string
      badge: string
      title: string
      description: string
      note: string
    }
    complementaria: {
      icon: string
      title: string
      description: string
      chips: string[]
    }
    tecnologia: {
      icon: string
      title: string
      description: string
      items: { icon: string; title: string }[]
    }
  }
  respaldo: {
    title: string
    description: string
    items: { icon: string; title: string; description: string }[]
    stats: { icon: string; value: string; label: string }[]
  }
  cta: {
    title: string
    description: string
    ctaPrimary: string
    ctaSecondary: string
  }
}

const contentByLocale: Record<SupportedLocale, InfraestructuraContent | null> = {
  es: {
    hero: {
      badge: 'Infraestructura Ambiental',
      title: 'Nuestra Infraestructura',
      titleHighlight: 'en Piura',
      subtitle: 'Planta autorizada para el tratamiento, disposición final de residuos peligrosos y no peligrosos, y el tratamiento y disposición final de residuos biocontaminados.',
      authTitle: 'Autorización MINAM',
      authValue: 'EO-RS-00200-2021',
      locationTitle: 'Predio Rural San Miguel',
      locationValue: 'La Huaca, Paita – Piura',
      cta: 'Conocer la infraestructura',
    },
    detalle: {
      title: 'Nuestra Infraestructura en Piura',
      planta: {
        icon: 'factory',
        title: 'Planta de Tratamiento',
        description: 'Infraestructura autorizada para el tratamiento y disposición final de residuos peligrosos, no peligrosos y biocontaminados del ámbito no municipal.',
        checks: [
          'Tratamiento de biocontaminados (A1 y A2)',
          'Infraestructura con controles de seguridad',
          'Disposición final de residuos peligrosos y no peligrosos',
          'Cumplimiento normativo ambiental',
        ],
        authorization: 'Autorización MINAM: EO-RS-00200-2021',
      },
      celdas: {
        icon: 'verified_user',
        badge: 'Gestión Segura',
        title: 'Celdas de Seguridad',
        description: 'Disposición final de residuos sólidos peligrosos y no peligrosos, con control y monitoreo ambiental.',
        note: 'Diseñadas para garantizar la contención y protección del entorno.',
      },
      complementaria: {
        icon: 'layers',
        title: 'Infraestructura complementaria',
        description: 'Áreas, equipos y sistemas que aseguran una operación eficiente, segura y conforme a la normativa.',
        chips: ['Control ambiental', 'Monitoreo'],
      },
      tecnologia: {
        icon: 'settings',
        title: 'Tecnología y operaciones',
        description: 'Contamos con infraestructura y equipos especializados para una gestión integral de residuos.',
        items: [
          { icon: 'recycling', title: 'Gestión integral de residuos' },
          { icon: 'eco', title: 'Operación sostenible' },
        ],
      },
    },
    respaldo: {
      title: 'Infraestructura que respalda una gestión ambiental segura',
      description: 'Nuestra infraestructura en Piura está orientada al tratamiento y disposición final de residuos sólidos peligrosos, no peligrosos y biocontaminados, bajo criterios técnicos de seguridad y protección ambiental.',
      items: [
        { icon: 'verified_user', title: 'Seguridad y control ambiental', description: 'Infraestructura diseñada para controlar los riesgos asociados al tratamiento y disposición final de residuos.' },
        { icon: 'fact_check', title: 'Respaldo técnico y normativo', description: 'Gestión sustentada en instrumentos ambientales, autorizaciones y procedimientos de control operacional.' },
      ],
      stats: [
        { icon: 'location_on', value: '10 ha', label: 'Área del proyecto' },
        { icon: 'layers', value: '5 ha', label: 'Área autorizada' },
        { icon: 'view_in_ar', value: '3', label: 'Celdas proyectadas' },
        { icon: 'verified', value: 'MINAM', label: 'Registro EO-RS' },
      ],
    },
    cta: {
      title: '¿Busca una solución segura para el tratamiento y disposición final de sus residuos?',
      description: 'Conozca nuestra infraestructura ambiental en Piura, destinada a la gestión de residuos peligrosos, no peligrosos y biocontaminados, con respaldo técnico y autorización ambiental.',
      ctaPrimary: 'Solicitar cotización',
      ctaSecondary: 'Consultar alcance técnico',
    },
  },
  en: {
    hero: {
      badge: 'Environmental Infrastructure',
      title: 'Our Infrastructure',
      titleHighlight: 'in Piura',
      subtitle: 'Authorized plant for the treatment and final disposal of hazardous and non-hazardous waste, and the treatment and final disposal of biohazardous waste.',
      authTitle: 'MINAM Authorization',
      authValue: 'EO-RS-00200-2021',
      locationTitle: 'Predio Rural San Miguel',
      locationValue: 'La Huaca, Paita – Piura',
      cta: 'Explore the infrastructure',
    },
    detalle: {
      title: 'Our Infrastructure in Piura',
      planta: {
        icon: 'factory',
        title: 'Treatment Plant',
        description: 'Authorized infrastructure for the treatment and final disposal of hazardous, non-hazardous and biohazardous waste of the non-municipal scope.',
        checks: [
          'Biohazardous waste treatment (A1 and A2)',
          'Infrastructure with safety controls',
          'Final disposal of hazardous and non-hazardous waste',
          'Environmental regulatory compliance',
        ],
        authorization: 'MINAM Authorization: EO-RS-00200-2021',
      },
      celdas: {
        icon: 'verified_user',
        badge: 'Safe Management',
        title: 'Safety Cells',
        description: 'Final disposal of hazardous and non-hazardous solid waste, with environmental control and monitoring.',
        note: 'Designed to guarantee containment and protection of the environment.',
      },
      complementaria: {
        icon: 'layers',
        title: 'Complementary infrastructure',
        description: 'Areas, equipment and systems that ensure efficient, safe and compliant operation.',
        chips: ['Environmental control', 'Monitoring'],
      },
      tecnologia: {
        icon: 'settings',
        title: 'Technology and operations',
        description: 'We have specialized infrastructure and equipment for comprehensive waste management.',
        items: [
          { icon: 'recycling', title: 'Comprehensive waste management' },
          { icon: 'eco', title: 'Sustainable operation' },
        ],
      },
    },
    respaldo: {
      title: 'Infrastructure that supports safe environmental management',
      description: 'Our infrastructure in Piura is aimed at the treatment and final disposal of hazardous, non-hazardous and biohazardous solid waste, under technical safety and environmental protection criteria.',
      items: [
        { icon: 'verified_user', title: 'Safety and environmental control', description: 'Infrastructure designed to control the risks associated with waste treatment and final disposal.' },
        { icon: 'fact_check', title: 'Technical and regulatory backing', description: 'Management based on environmental instruments, authorizations and operational control procedures.' },
      ],
      stats: [
        { icon: 'location_on', value: '10 ha', label: 'Project area' },
        { icon: 'layers', value: '5 ha', label: 'Authorized area' },
        { icon: 'view_in_ar', value: '3', label: 'Projected cells' },
        { icon: 'verified', value: 'MINAM', label: 'EO-RS Registry' },
      ],
    },
    cta: {
      title: 'Looking for a safe solution for the treatment and final disposal of your waste?',
      description: 'Discover our environmental infrastructure in Piura, aimed at managing hazardous, non-hazardous and biohazardous waste, with technical backing and environmental authorization.',
      ctaPrimary: 'Request a quote',
      ctaSecondary: 'Consult technical scope',
    },
  },
  pt: {
    hero: {
      badge: 'Infraestrutura Ambiental',
      title: 'Nossa Infraestrutura',
      titleHighlight: 'em Piura',
      subtitle: 'Planta autorizada para o tratamento e destinação final de resíduos perigosos e não perigosos, e o tratamento e destinação final de resíduos biocontaminados.',
      authTitle: 'Autorização MINAM',
      authValue: 'EO-RS-00200-2021',
      locationTitle: 'Predio Rural San Miguel',
      locationValue: 'La Huaca, Paita – Piura',
      cta: 'Conhecer a infraestrutura',
    },
    detalle: {
      title: 'Nossa Infraestrutura em Piura',
      planta: {
        icon: 'factory',
        title: 'Planta de Tratamento',
        description: 'Infraestrutura autorizada para o tratamento e destinação final de resíduos perigosos, não perigosos e biocontaminados do âmbito não municipal.',
        checks: [
          'Tratamento de biocontaminados (A1 e A2)',
          'Infraestrutura com controles de segurança',
          'Destinação final de resíduos perigosos e não perigosos',
          'Cumprimento normativo ambiental',
        ],
        authorization: 'Autorização MINAM: EO-RS-00200-2021',
      },
      celdas: {
        icon: 'verified_user',
        badge: 'Gestão Segura',
        title: 'Células de Segurança',
        description: 'Destinação final de resíduos sólidos perigosos e não perigosos, com controle e monitoramento ambiental.',
        note: 'Projetadas para garantir a contenção e proteção do entorno.',
      },
      complementaria: {
        icon: 'layers',
        title: 'Infraestrutura complementar',
        description: 'Áreas, equipamentos e sistemas que asseguram uma operação eficiente, segura e em conformidade com a legislação.',
        chips: ['Controle ambiental', 'Monitoramento'],
      },
      tecnologia: {
        icon: 'settings',
        title: 'Tecnologia e operações',
        description: 'Contamos com infraestrutura e equipamentos especializados para uma gestão integral de resíduos.',
        items: [
          { icon: 'recycling', title: 'Gestão integral de resíduos' },
          { icon: 'eco', title: 'Operação sustentável' },
        ],
      },
    },
    respaldo: {
      title: 'Infraestrutura que respalda uma gestão ambiental segura',
      description: 'Nossa infraestrutura em Piura está orientada ao tratamento e destinação final de resíduos sólidos perigosos, não perigosos e biocontaminados, sob critérios técnicos de segurança e proteção ambiental.',
      items: [
        { icon: 'verified_user', title: 'Segurança e controle ambiental', description: 'Infraestrutura projetada para controlar os riscos associados ao tratamento e destinação final de resíduos.' },
        { icon: 'fact_check', title: 'Respaldo técnico e normativo', description: 'Gestão sustentada em instrumentos ambientais, autorizações e procedimentos de controle operacional.' },
      ],
      stats: [
        { icon: 'location_on', value: '10 ha', label: 'Área do projeto' },
        { icon: 'layers', value: '5 ha', label: 'Área autorizada' },
        { icon: 'view_in_ar', value: '3', label: 'Células projetadas' },
        { icon: 'verified', value: 'MINAM', label: 'Registro EO-RS' },
      ],
    },
    cta: {
      title: 'Busca uma solução segura para o tratamento e destinação final dos seus resíduos?',
      description: 'Conheça nossa infraestrutura ambiental em Piura, destinada à gestão de resíduos perigosos, não perigosos e biocontaminados, com respaldo técnico e autorização ambiental.',
      ctaPrimary: 'Solicitar cotação',
      ctaSecondary: 'Consultar escopo técnico',
    },
  },
}

export const getInfraestructura = (locale: SupportedLocale): InfraestructuraContent =>
  contentByLocale[locale] ?? contentByLocale.es!
