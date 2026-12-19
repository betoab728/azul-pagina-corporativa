import type { SupportedLocale } from '../i18n/utils'

export interface ServicePanel {
  image: string
  number: string
  title: string
  description: string
  href: string
}

const servicesByLocale: Record<SupportedLocale, ServicePanel[]> = {
  es: [
    {
      image: '/servicios-carousel/1.jpg',
      number: '01',
      title: 'LOGÍSTICA VERDE DE RESIDUOS',
      description: 'Recolección, transporte y trazabilidad de residuos peligrosos y no peligrosos con cumplimiento normativo.',
      href: '/servicios/logistica-verde',
    },
    {
      image: '/servicios-carousel/2.jpg',
      number: '02',
      title: 'INFRAESTRUCTURA DE TRATAMIENTO Y DISPOSICIÓN FINAL PARA HOSPITALARIOS',
      description: 'Soluciones especializadas para residuos hospitalarios mediante tecnologías seguras y autorizadas.',
      href: '/servicios/tratamiento-biocontaminados',
    },
    {
      image: '/servicios-carousel/3.jpg',
      number: '03',
      title: 'INFRAESTRUCTURA DE DISPOSICIÓN FINAL DE RESIDUOS PELIGROSOS Y NO PELIGROSOS',
      description: 'Celdas de seguridad con estándares internacionales para el control, monitoreo y contención ambiental.',
      href: '/servicios/disposicion-final',
    },
    {
      image: '/servicios-carousel/4.jpg',
      number: '04',
      title: 'SANEAMIENTO AMBIENTAL',
      description: 'Limpieza industrial, manejo de aguas residuales, desinfección, control ambiental y gestión de lodos.',
      href: '/servicios/saneamiento-ambiental',
    },
    {
      image: '/servicios-carousel/5.jpg',
      number: '05',
      title: 'CARACTERIZACIÓN DE RESIDUOS SÓLIDOS',
      description: 'Muestreo y análisis en laboratorio acreditado para definir su clasificación y manejo adecuado.',
      href: '/servicios/caracterizacion-de-residuos',
    },
    {
      image: '/servicios-carousel/6.jpg',
      number: '06',
      title: 'RECLASIFICACIÓN DE RESIDUOS PELIGROSOS',
      description: 'Evaluación técnica y análisis para la reclasificación según normativa vigente.',
      href: '/servicios/reclasificacion-de-residuos',
    },
    {
      image: '/servicios-carousel/7.jpg',
      number: '07',
      title: 'CONSULTORÍA EN GESTIÓN AMBIENTAL',
      description: 'Instrumentos ambientales, planes de manejo, auditorías, capacitaciones y asesoría técnica especializada.',
      href: '/servicios/consultoria-ambiental',
    },
  ],
  en: [
    {
      image: '/servicios-carousel/1.jpg',
      number: '01',
      title: 'GREEN WASTE LOGISTICS',
      description: 'Collection, transport and traceability of hazardous and non-hazardous waste with regulatory compliance.',
      href: '/en/servicios/logistica-verde',
    },
    {
      image: '/servicios-carousel/2.jpg',
      number: '02',
      title: 'TREATMENT AND FINAL DISPOSAL INFRASTRUCTURE FOR HOSPITAL WASTE',
      description: 'Specialized solutions for hospital waste using safe and authorized technologies.',
      href: '/en/servicios/tratamiento-biocontaminados',
    },
    {
      image: '/servicios-carousel/3.jpg',
      number: '03',
      title: 'FINAL DISPOSAL INFRASTRUCTURE FOR HAZARDOUS AND NON-HAZARDOUS WASTE',
      description: 'Safety cells with international standards for environmental control, monitoring and containment.',
      href: '/en/servicios/disposicion-final',
    },
    {
      image: '/servicios-carousel/4.jpg',
      number: '04',
      title: 'ENVIRONMENTAL SANITATION',
      description: 'Industrial cleaning, wastewater management, disinfection, environmental control and sludge management.',
      href: '/en/servicios/saneamiento-ambiental',
    },
    {
      image: '/servicios-carousel/5.jpg',
      number: '05',
      title: 'SOLID WASTE CHARACTERIZATION',
      description: 'Sampling and analysis in an accredited laboratory to define its classification and proper handling.',
      href: '/en/servicios/caracterizacion-de-residuos',
    },
    {
      image: '/servicios-carousel/6.jpg',
      number: '06',
      title: 'HAZARDOUS WASTE RECLASSIFICATION',
      description: 'Technical evaluation and analysis for reclassification according to current regulations.',
      href: '/en/servicios/reclasificacion-de-residuos',
    },
    {
      image: '/servicios-carousel/7.jpg',
      number: '07',
      title: 'ENVIRONMENTAL MANAGEMENT CONSULTING',
      description: 'Environmental instruments, management plans, audits, training and specialized technical advisory.',
      href: '/en/servicios/consultoria-ambiental',
    },
  ],
  pt: [
    {
      image: '/servicios-carousel/1.jpg',
      number: '01',
      title: 'LOGÍSTICA VERDE DE RESÍDUOS',
      description: 'Coleta, transporte e rastreabilidade de resíduos perigosos e não perigosos com conformidade regulatória.',
      href: '/pt/servicios/logistica-verde',
    },
    {
      image: '/servicios-carousel/2.jpg',
      number: '02',
      title: 'INFRAESTRUTURA DE TRATAMENTO E DESTINAÇÃO FINAL PARA HOSPITALARES',
      description: 'Soluções especializadas para resíduos hospitalares por meio de tecnologias seguras e autorizadas.',
      href: '/pt/servicios/tratamiento-biocontaminados',
    },
    {
      image: '/servicios-carousel/3.jpg',
      number: '03',
      title: 'INFRAESTRUTURA DE DESTINAÇÃO FINAL DE RESÍDUOS PERIGOSOS E NÃO PERIGOSOS',
      description: 'Células de segurança com padrões internacionais para controle, monitoramento e contenção ambiental.',
      href: '/pt/servicios/disposicion-final',
    },
    {
      image: '/servicios-carousel/4.jpg',
      number: '04',
      title: 'SANEAMENTO AMBIENTAL',
      description: 'Limpeza industrial, manejo de águas residuais, desinfecção, controle ambiental e gestão de lodos.',
      href: '/pt/servicios/saneamiento-ambiental',
    },
    {
      image: '/servicios-carousel/5.jpg',
      number: '05',
      title: 'CARACTERIZAÇÃO DE RESÍDUOS SÓLIDOS',
      description: 'Amostragem e análise em laboratório acreditado para definir sua classificação e manejo adequado.',
      href: '/pt/servicios/caracterizacion-de-residuos',
    },
    {
      image: '/servicios-carousel/6.jpg',
      number: '06',
      title: 'RECLASSIFICAÇÃO DE RESÍDUOS PERIGOSOS',
      description: 'Avaliação técnica e análise para a reclassificação conforme a regulamentação vigente.',
      href: '/pt/servicios/reclasificacion-de-residuos',
    },
    {
      image: '/servicios-carousel/7.jpg',
      number: '07',
      title: 'CONSULTORIA EM GESTÃO AMBIENTAL',
      description: 'Instrumentos ambientais, planos de manejo, auditorias, capacitações e assessoria técnica especializada.',
      href: '/pt/servicios/consultoria-ambiental',
    },
  ],
}

export const getServices = (locale: SupportedLocale): ServicePanel[] =>
  servicesByLocale[locale].length > 0 ? servicesByLocale[locale] : servicesByLocale.es

// Backward-compat
export const services = servicesByLocale.es
