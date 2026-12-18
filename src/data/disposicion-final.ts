import type { SupportedLocale } from '../i18n/utils'

export interface DisposicionFinalContent {
  hero: {
    eyebrow: string
    title: string
    titleHighlight: string
    subtitle: string
    cta: string
    badge: string
  }
  queEs: {
    title: string
    body1: string
    highlight: string
    body2: string
  }
  gana: {
    title: string
    titleHighlight: string
    items: { icon: string; title: string; description: string }[]
    stats: { icon: string; value: string; label: string }[]
  }
  cta: {
    titleBefore: string
    titleHighlight: string
    descriptionBefore: string
    descriptionHighlight: string
    features: { icon: string; title: string }[]
    ctaPrimary: string
    ctaSecondary: string
  }
}

const contentByLocale: Record<SupportedLocale, DisposicionFinalContent | null> = {
  es: {
    hero: {
      eyebrow: 'Soluciones de Ingeniería Ambiental',
      title: 'Disposición final de',
      titleHighlight: 'residuos peligrosos y no peligrosos',
      subtitle: 'Gestionamos la disposición final de residuos en infraestructuras autorizadas, garantizando un manejo seguro, conforme a la normativa ambiental vigente.',
      cta: 'Solicita una cotización',
      badge: 'Gestión segura y autorizada',
    },
    queEs: {
      title: '¿En qué consiste?',
      body1: 'La disposición final de residuos peligrosos y no peligrosos consiste en el confinamiento seguro y controlado de los residuos en infraestructuras autorizadas, como celdas de seguridad, asegurando su aislamiento del entorno y el cumplimiento de la normativa ambiental vigente.',
      highlight: 'UN MANEJO SEGURO PARA UN FUTURO SOSTENIBLE.',
      body2: 'Garantizamos que los residuos se dispongan de manera técnica, trazable y ambientalmente responsable, minimizando riesgos para la salud de las personas y el ambiente, tanto para residuos peligrosos como no peligrosos.',
    },
    gana: {
      title: '¿Qué gana tu',
      titleHighlight: 'empresa?',
      items: [
        { icon: 'verified_user', title: 'Cumplimiento normativo', description: 'Disposición final en infraestructuras autorizadas, conforme a la normativa ambiental vigente.' },
        { icon: 'eco', title: 'Gestión segura y ambientalmente responsable', description: 'Manejo técnico de residuos peligrosos y no peligrosos, minimizando riesgos para la salud y el ambiente.' },
        { icon: 'description', title: 'Trazabilidad completa', description: 'Documentación de todo el proceso, desde la recepción hasta la disposición final.' },
        { icon: 'savings', title: 'Optimización de costos', description: 'Planificación eficiente que reduce riesgos y costos asociados a una mala gestión de residuos.' },
      ],
      stats: [
        { icon: 'eco', value: '100%', label: 'Disposición final en infraestructuras autorizadas' },
        { icon: 'verified_user', value: '0', label: 'Incidentes ambientales en la operación' },
        { icon: 'local_shipping', value: '24/7', label: 'Operación continua y segura' },
        { icon: 'description', value: '100%', label: 'Trazabilidad y certificación documental' },
      ],
    },
    cta: {
      titleBefore: 'Una disposición final segura hoy,',
      titleHighlight: 'para un futuro más limpio.',
      descriptionBefore: 'Gestionamos la disposición final de residuos peligrosos y no peligrosos en infraestructuras autorizadas, con ',
      descriptionHighlight: 'seguridad, trazabilidad y cumplimiento ambiental.',
      features: [
        { icon: 'verified_user', title: 'Operación segura' },
        { icon: 'eco', title: 'Protección del entorno' },
        { icon: 'description', title: 'Trazabilidad y certificación' },
      ],
      ctaPrimary: 'Solicitar cotización',
      ctaSecondary: 'Hablar con un experto',
    },
  },
  en: {
    hero: {
      eyebrow: 'Environmental Engineering Solutions',
      title: 'Final disposal of',
      titleHighlight: 'hazardous and non-hazardous waste',
      subtitle: 'We manage the final disposal of waste in authorized infrastructure, guaranteeing safe handling in compliance with current environmental regulations.',
      cta: 'Request a quote',
      badge: 'Safe and authorized management',
    },
    queEs: {
      title: 'What does it consist of?',
      body1: 'The final disposal of hazardous and non-hazardous waste consists of the safe and controlled confinement of waste in authorized infrastructure, such as safety cells, ensuring its isolation from the environment and compliance with current environmental regulations.',
      highlight: 'SAFE HANDLING FOR A SUSTAINABLE FUTURE.',
      body2: "We guarantee that waste is disposed of in a technical, traceable and environmentally responsible manner, minimizing risks to people's health and the environment, for both hazardous and non-hazardous waste.",
    },
    gana: {
      title: 'What does your company',
      titleHighlight: 'gain?',
      items: [
        { icon: 'verified_user', title: 'Regulatory compliance', description: 'Final disposal in authorized infrastructure, in accordance with current environmental regulations.' },
        { icon: 'eco', title: 'Safe and environmentally responsible management', description: 'Technical handling of hazardous and non-hazardous waste, minimizing risks to health and the environment.' },
        { icon: 'description', title: 'Complete traceability', description: 'Documentation of the entire process, from reception to final disposal.' },
        { icon: 'savings', title: 'Cost optimization', description: 'Efficient planning that reduces risks and costs associated with poor waste management.' },
      ],
      stats: [
        { icon: 'eco', value: '100%', label: 'Final disposal in authorized infrastructure' },
        { icon: 'verified_user', value: '0', label: 'Environmental incidents in the operation' },
        { icon: 'local_shipping', value: '24/7', label: 'Continuous and safe operation' },
        { icon: 'description', value: '100%', label: 'Traceability and documentary certification' },
      ],
    },
    cta: {
      titleBefore: 'Safe final disposal today,',
      titleHighlight: 'for a cleaner future.',
      descriptionBefore: 'We manage the final disposal of hazardous and non-hazardous waste in authorized infrastructure, with ',
      descriptionHighlight: 'safety, traceability and environmental compliance.',
      features: [
        { icon: 'verified_user', title: 'Safe operation' },
        { icon: 'eco', title: 'Environmental protection' },
        { icon: 'description', title: 'Traceability and certification' },
      ],
      ctaPrimary: 'Request a quote',
      ctaSecondary: 'Talk to an expert',
    },
  },
  pt: {
    hero: {
      eyebrow: 'Soluções de Engenharia Ambiental',
      title: 'Destinação final de',
      titleHighlight: 'resíduos perigosos e não perigosos',
      subtitle: 'Gerenciamos a destinação final de resíduos em infraestruturas autorizadas, garantindo um manejo seguro, em conformidade com a legislação ambiental vigente.',
      cta: 'Solicite uma cotação',
      badge: 'Gestão segura e autorizada',
    },
    queEs: {
      title: 'Em que consiste?',
      body1: 'A destinação final de resíduos perigosos e não perigosos consiste no confinamento seguro e controlado dos resíduos em infraestruturas autorizadas, como células de segurança, assegurando seu isolamento do entorno e o cumprimento da legislação ambiental vigente.',
      highlight: 'UM MANEJO SEGURO PARA UM FUTURO SUSTENTÁVEL.',
      body2: 'Garantimos que os resíduos sejam dispostos de maneira técnica, rastreável e ambientalmente responsável, minimizando riscos para a saúde das pessoas e o meio ambiente, tanto para resíduos perigosos como não perigosos.',
    },
    gana: {
      title: 'O que sua empresa',
      titleHighlight: 'ganha?',
      items: [
        { icon: 'verified_user', title: 'Cumprimento normativo', description: 'Destinação final em infraestruturas autorizadas, conforme a legislação ambiental vigente.' },
        { icon: 'eco', title: 'Gestão segura e ambientalmente responsável', description: 'Manejo técnico de resíduos perigosos e não perigosos, minimizando riscos para a saúde e o meio ambiente.' },
        { icon: 'description', title: 'Rastreabilidade completa', description: 'Documentação de todo o processo, desde a recepção até a destinação final.' },
        { icon: 'savings', title: 'Otimização de custos', description: 'Planejamento eficiente que reduz riscos e custos associados a uma má gestão de resíduos.' },
      ],
      stats: [
        { icon: 'eco', value: '100%', label: 'Destinação final em infraestruturas autorizadas' },
        { icon: 'verified_user', value: '0', label: 'Incidentes ambientais na operação' },
        { icon: 'local_shipping', value: '24/7', label: 'Operação contínua e segura' },
        { icon: 'description', value: '100%', label: 'Rastreabilidade e certificação documental' },
      ],
    },
    cta: {
      titleBefore: 'Uma destinação final segura hoje,',
      titleHighlight: 'para um futuro mais limpo.',
      descriptionBefore: 'Gerenciamos a destinação final de resíduos perigosos e não perigosos em infraestruturas autorizadas, com ',
      descriptionHighlight: 'segurança, rastreabilidade e cumprimento ambiental.',
      features: [
        { icon: 'verified_user', title: 'Operação segura' },
        { icon: 'eco', title: 'Proteção do entorno' },
        { icon: 'description', title: 'Rastreabilidade e certificação' },
      ],
      ctaPrimary: 'Solicitar cotação',
      ctaSecondary: 'Falar com um especialista',
    },
  },
}

export const getDisposicionFinal = (locale: SupportedLocale): DisposicionFinalContent =>
  contentByLocale[locale] ?? contentByLocale.es!
