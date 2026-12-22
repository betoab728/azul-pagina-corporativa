import type { SupportedLocale } from '../i18n/utils'

export interface InversionistasContent {
  hero: {
    badge: string
    title: string
    titleHighlight: string
    subtitle: string
    cta: string
    locations: string[]
  }
  strip: { icon: string; title: string }[]
  projects: {
    location?: string
    label?: string
    title: string
    titleHighlight: string
    description: string
    highlights: { icon: string; text: string; bold: string }[]
    image: string
    stats: { icon: string; value?: string; label: string }[]
    cta: string
    ctaHref: string
  }[]
  cta: {
    titleBefore: string
    titleHighlight: string
    titleAfter: string
    description: string
    button: string
  }
}

const contentByLocale: Record<SupportedLocale, InversionistasContent | null> = {
  es: {
    hero: {
      badge: 'Ventana para Inversionistas',
      title: 'Invierta en Infraestructura Ambiental',
      titleHighlight: 'Sostenible',
      subtitle: 'Participe en el desarrollo y consolidación de nuestra infraestructura ambiental en Piura, Bagua y Lima, y contribuya a una gestión de residuos más segura, circular y sostenible en el Perú.',
      cta: 'Conocer oportunidades de inversión',
      locations: ['Piura', 'Bagua', 'Lima'],
    },
    strip: [
      { icon: 'eco', title: 'Proyectos con visión sostenible' },
      { icon: 'layers', title: 'Infraestructura con respaldo regulatorio' },
      { icon: 'trending_up', title: 'Oportunidades de inversión con alto potencial' },
    ],
    projects: [
      {
        label: 'Planta de Gestión de Residuos',
        title: 'Infraestructura ambiental',
        titleHighlight: 'Piura',
        description: 'Planta especializada en la gestión integral de residuos, con operaciones autorizadas y una solución completa para la disposición final y el tratamiento de residuos en la región.',
        highlights: [
          { icon: 'dangerous', text: 'Disposición final de residuos sólidos ', bold: 'peligrosos y no peligrosos.' },
          { icon: 'coronavirus', text: 'Tratamiento y disposición final de ', bold: 'residuos biocontaminados.' },
        ],
        image: '/web/proyecto-piura.jpg',
        stats: [
          { icon: 'aspect_ratio', value: '5 ha', label: 'de área autorizada de operación' },
          { icon: 'description', label: 'Instrumentos habilitantes aprobados' },
          { icon: 'trending_up', label: 'Proyecto con alta proyección de rentabilidad' },
          { icon: 'eco', label: 'Aporte real a la economía circular en la región' },
        ],
        cta: 'Quiero invertir',
        ctaHref: 'https://wa.me/51936602578',
      },
      {
        location: 'Bagua Grande – Amazonas',
        title: 'Escombrera y Planta de',
        titleHighlight: 'Valorización Progresiva',
        description: 'Disposición de residuos de construcción y demolición (RCD), con implementación progresiva de procesos de valorización.',
        highlights: [
          { icon: 'landscape', text: 'Disposición final de ', bold: 'RCD (escombros).' },
          { icon: 'recycling', text: 'Valorización progresiva ', bold: 'de materiales.' },
        ],
        image: '/web/proyecto-bagua.jpg',
        stats: [
          { icon: 'aspect_ratio', value: '100 ha', label: 'de área de intervención' },
          { icon: 'description', label: 'Instrumentos habilitantes aprobados' },
          { icon: 'layers', label: 'Desarrollo por etapas' },
        ],
        cta: 'Ver proyecto',
        ctaHref: '/proyectos',
      },
      {
        location: 'Chilca – Lima',
        title: 'Planta de Tratamiento',
        titleHighlight: 'de Residuos Hospitalarios',
        description: 'Infraestructura especializada en el tratamiento de residuos de establecimientos de salud, con operación autorizada y altos estándares de bioseguridad.',
        highlights: [
          { icon: 'coronavirus', text: '', bold: 'Tratamiento de residuos biocontaminados hospitalarios.' },
        ],
        image: '/web/proyecto-chilca.jpg',
        stats: [
          { icon: 'factory', value: 'Planta de Tratamiento', label: 'en Chilca – Lima' },
          { icon: 'description', label: 'Instrumentos habilitantes aprobados' },
          { icon: 'trending_up', label: 'Alta demanda del sector salud' },
          { icon: 'eco', label: 'Aporte a la salud pública y al ambiente' },
        ],
        cta: 'Quiero invertir',
        ctaHref: 'https://wa.me/51936602578',
      },
    ],
    cta: {
      titleBefore: 'Sea parte del desarrollo de nuestra ',
      titleHighlight: 'infraestructura ambiental',
      titleAfter: ' en el Perú',
      description: 'Conozca nuestros proyectos: Piura, Amazonas y Chilca, sus condiciones de inversión y las alternativas de participación.',
      button: 'Solicitar información para inversionistas',
    },
  },
  en: {
    hero: {
      badge: 'Investor Window',
      title: 'Invest in Sustainable Environmental',
      titleHighlight: 'Infrastructure',
      subtitle: 'Participate in the development and consolidation of our environmental infrastructure in Piura, Bagua and Lima, and contribute to safer, more circular and sustainable waste management in Peru.',
      cta: 'Discover investment opportunities',
      locations: ['Piura', 'Bagua', 'Lima'],
    },
    strip: [
      { icon: 'eco', title: 'Projects with a sustainable vision' },
      { icon: 'layers', title: 'Infrastructure with regulatory backing' },
      { icon: 'trending_up', title: 'Investment opportunities with high potential' },
    ],
    projects: [
      {
        label: 'Waste Management Plant',
        title: 'Piura environmental',
        titleHighlight: 'infrastructure',
        description: 'Specialized plant for comprehensive waste management, with authorized operations and a complete solution for final disposal and waste treatment in the region.',
        highlights: [
          { icon: 'dangerous', text: 'Final disposal of solid waste ', bold: 'hazardous and non-hazardous.' },
          { icon: 'coronavirus', text: 'Treatment and final disposal of ', bold: 'biohazardous waste.' },
        ],
        image: '/web/proyecto-piura.jpg',
        stats: [
          { icon: 'aspect_ratio', value: '5 ha', label: 'authorized operating area' },
          { icon: 'description', label: 'Approved enabling instruments' },
          { icon: 'trending_up', label: 'Project with high profitability projection' },
          { icon: 'eco', label: 'Real contribution to the circular economy in the region' },
        ],
        cta: 'I want to invest',
        ctaHref: 'https://wa.me/51936602578',
      },
      {
        location: 'Bagua Grande – Amazonas',
        title: 'Debris Dump and Progressive',
        titleHighlight: 'Valorization Plant',
        description: 'Disposal of construction and demolition waste (C&D), with progressive implementation of valorization processes.',
        highlights: [
          { icon: 'landscape', text: 'Final disposal of ', bold: 'C&D (debris).' },
          { icon: 'recycling', text: 'Progressive valorization ', bold: 'of materials.' },
        ],
        image: '/web/proyecto-bagua.jpg',
        stats: [
          { icon: 'aspect_ratio', value: '100 ha', label: 'intervention area' },
          { icon: 'description', label: 'Approved enabling instruments' },
          { icon: 'layers', label: 'Development in stages' },
        ],
        cta: 'View project',
        ctaHref: '/en/proyectos',
      },
      {
        location: 'Chilca – Lima',
        title: 'Hospital Waste',
        titleHighlight: 'Treatment Plant',
        description: 'Infrastructure specialized in the treatment of waste from healthcare facilities, with authorized operation and high biosafety standards.',
        highlights: [
          { icon: 'coronavirus', text: '', bold: 'Treatment of hospital biohazardous waste.' },
        ],
        image: '/web/proyecto-chilca.jpg',
        stats: [
          { icon: 'factory', value: 'Treatment Plant', label: 'in Chilca – Lima' },
          { icon: 'description', label: 'Approved enabling instruments' },
          { icon: 'trending_up', label: 'High demand from the healthcare sector' },
          { icon: 'eco', label: 'Contribution to public health and the environment' },
        ],
        cta: 'I want to invest',
        ctaHref: 'https://wa.me/51936602578',
      },
    ],
    cta: {
      titleBefore: 'Be part of the development of our ',
      titleHighlight: 'environmental infrastructure',
      titleAfter: ' in Peru',
      description: 'Discover our projects: Piura, Amazonas and Chilca, their investment conditions and participation alternatives.',
      button: 'Request information for investors',
    },
  },
  pt: {
    hero: {
      badge: 'Janela para Investidores',
      title: 'Invista em Infraestrutura Ambiental',
      titleHighlight: 'Sustentável',
      subtitle: 'Participe do desenvolvimento e consolidação da nossa infraestrutura ambiental em Piura, Bagua e Lima, e contribua para uma gestão de resíduos mais segura, circular e sustentável no Peru.',
      cta: 'Conhecer oportunidades de investimento',
      locations: ['Piura', 'Bagua', 'Lima'],
    },
    strip: [
      { icon: 'eco', title: 'Projetos com visão sustentável' },
      { icon: 'layers', title: 'Infraestrutura com respaldo regulatório' },
      { icon: 'trending_up', title: 'Oportunidades de investimento com alto potencial' },
    ],
    projects: [
      {
        label: 'Planta de Gestão de Resíduos',
        title: 'Infraestrutura ambiental',
        titleHighlight: 'Piura',
        description: 'Planta especializada na gestão integral de resíduos, com operações autorizadas e uma solução completa para a destinação final e o tratamento de resíduos na região.',
        highlights: [
          { icon: 'dangerous', text: 'Destinação final de resíduos sólidos ', bold: 'perigosos e não perigosos.' },
          { icon: 'coronavirus', text: 'Tratamento e destinação final de ', bold: 'resíduos biocontaminados.' },
        ],
        image: '/web/proyecto-piura.jpg',
        stats: [
          { icon: 'aspect_ratio', value: '5 ha', label: 'de área autorizada de operação' },
          { icon: 'description', label: 'Instrumentos habilitantes aprovados' },
          { icon: 'trending_up', label: 'Projeto com alta projeção de rentabilidade' },
          { icon: 'eco', label: 'Contribuição real para a economia circular na região' },
        ],
        cta: 'Quero investir',
        ctaHref: 'https://wa.me/51936602578',
      },
      {
        location: 'Bagua Grande – Amazonas',
        title: 'Aterro de Entulho e Planta de',
        titleHighlight: 'Valorização Progressiva',
        description: 'Disposição de resíduos de construção e demolição (RCD), com implementação progressiva de processos de valorização.',
        highlights: [
          { icon: 'landscape', text: 'Destinação final de ', bold: 'RCD (entulho).' },
          { icon: 'recycling', text: 'Valorização progressiva ', bold: 'de materiais.' },
        ],
        image: '/web/proyecto-bagua.jpg',
        stats: [
          { icon: 'aspect_ratio', value: '100 ha', label: 'de área de intervenção' },
          { icon: 'description', label: 'Instrumentos habilitantes aprovados' },
          { icon: 'layers', label: 'Desenvolvimento por etapas' },
        ],
        cta: 'Ver projeto',
        ctaHref: '/pt/proyectos',
      },
      {
        location: 'Chilca – Lima',
        title: 'Planta de Tratamento',
        titleHighlight: 'de Resíduos Hospitalares',
        description: 'Infraestrutura especializada no tratamento de resíduos de estabelecimentos de saúde, com operação autorizada e altos padrões de biossegurança.',
        highlights: [
          { icon: 'coronavirus', text: '', bold: 'Tratamento de resíduos biocontaminados hospitalares.' },
        ],
        image: '/web/proyecto-chilca.jpg',
        stats: [
          { icon: 'factory', value: 'Planta de Tratamento', label: 'em Chilca – Lima' },
          { icon: 'description', label: 'Instrumentos habilitantes aprovados' },
          { icon: 'trending_up', label: 'Alta demanda do setor saúde' },
          { icon: 'eco', label: 'Contribuição para a saúde pública e o meio ambiente' },
        ],
        cta: 'Quero investir',
        ctaHref: 'https://wa.me/51936602578',
      },
    ],
    cta: {
      titleBefore: 'Faça parte do desenvolvimento da nossa ',
      titleHighlight: 'infraestrutura ambiental',
      titleAfter: ' no Peru',
      description: 'Conheça nossos projetos: Piura, Amazonas e Chilca, suas condições de investimento e as alternativas de participação.',
      button: 'Solicitar informações para investidores',
    },
  },
}

export const getInversionistas = (locale: SupportedLocale): InversionistasContent =>
  contentByLocale[locale] ?? contentByLocale.es!
