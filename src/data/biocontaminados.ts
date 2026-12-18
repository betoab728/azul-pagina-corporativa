import type { SupportedLocale } from '../i18n/utils'

export interface BiocontaminadosContent {
  hero: {
    title: string
    titleHighlight: string
    subtitleBefore: string
    subtitleHighlight: string
    subtitleAfter: string
    ctaPrimary: string
    ctaSecondary: string
  }
  infraestructura: {
    label: string
    title: string
    titleHighlight: string
    description: string
    descriptionBold: string
    cta: string
  }
  servicio: {
    title: string
    titleHighlight: string
    description: string
    mainCard: { title: string; description: string }
    processCard: {
      title: string
      description: string
      steps: string[]
      cta: string
    }
    bottomCards: { icon: string; title: string; description: string }[]
  }
  incluye: {
    title: string
    titleHighlight: string
    description: string
    items: { icon: string; number: string; title: string; description: string }[]
  }
  beneficios: {
    title: string
    titleHighlight: string
    items: { icon: string; title: string }[]
  }
}

const contentByLocale: Record<SupportedLocale, BiocontaminadosContent | null> = {
  es: {
    hero: {
      title: 'Tratamiento y Disposición Final de',
      titleHighlight: 'Residuos Biocontaminados',
      subtitleBefore: 'Brindamos un servicio integral, ',
      subtitleHighlight: 'seguro y conforme a la normativa vigente',
      subtitleAfter: ', para el tratamiento y disposición final de residuos biocontaminados.',
      ctaPrimary: 'Solicitar cotización',
      ctaSecondary: 'Hablar con un experto',
    },
    infraestructura: {
      label: 'INFRAESTRUCTURA ESPECIALIZADA',
      title: 'Infraestructura para el tratamiento y',
      titleHighlight: 'disposición final de residuos biocontaminados.',
      description: 'Contamos con tecnología especializada y procesos controlados que garantizan un tratamiento seguro, eficiente y conforme a la ',
      descriptionBold: 'normativa ambiental vigente.',
      cta: 'Conocer la infraestructura',
    },
    servicio: {
      title: 'Nuestro Servicio de',
      titleHighlight: 'Tratamiento y Disposición Final',
      description: 'Gestionamos de forma integral los residuos biocontaminados, desde el tratamiento especializado hasta su disposición final en infraestructura autorizada.',
      mainCard: {
        title: 'Infraestructura Especializada',
        description: 'Contamos con tecnología e instalaciones diseñadas para el tratamiento seguro y la disposición final de residuos biocontaminados.',
      },
      processCard: {
        title: 'Un Proceso Seguro y Conforme',
        description: 'Aplicamos procesos controlados que garantizan la inactivación de agentes biológicos y el cumplimiento de la normativa ambiental vigente.',
        steps: ['Tratamiento especializado', 'Control y monitoreo', 'Disposición final autorizada'],
        cta: 'Conocer el proceso',
      },
      bottomCards: [
        { icon: 'verified_user', title: 'Seguridad Sanitaria', description: 'Eliminamos o inactivamos los riesgos biológicos de forma efectiva.' },
        { icon: 'description', title: 'Cumplimiento Normativo', description: 'Operamos bajo estrictos estándares ambientales y de salud pública.' },
        { icon: 'eco', title: 'Gestión Responsable', description: 'Aseguramos una disposición final segura, trazable y ambientalmente sostenible.' },
      ],
    },
    incluye: {
      title: '¿Qué incluye nuestro Servicio de',
      titleHighlight: 'Tratamiento y Disposición Final?',
      description: 'Brindamos una gestión integral, segura y conforme a la normativa vigente para sus residuos biocontaminados.',
      items: [
        { icon: 'local_shipping', number: '01', title: 'Recolección y Transporte', description: 'Traslado seguro de residuos biocontaminados.' },
        { icon: 'settings', number: '02', title: 'Tratamiento Especializado', description: 'Procesos controlados de inactivación de agentes biológicos.' },
        { icon: 'factory', number: '03', title: 'Infraestructura Autorizada', description: 'Operación en instalaciones diseñadas para el tratamiento de residuos.' },
        { icon: 'eco', number: '04', title: 'Disposición Final Segura', description: 'Confinamiento en infraestructuras autorizadas y ambientalmente seguras.' },
        { icon: 'fact_check', number: '05', title: 'Cumplimiento Normativo', description: 'Alineado a la normativa ambiental y sanitaria vigente.' },
        { icon: 'bar_chart', number: '06', title: 'Trazabilidad y Reportes', description: 'Documentación del proceso y certificados de disposición final.' },
      ],
    },
    beneficios: {
      title: 'Beneficios de Nuestro Servicio de',
      titleHighlight: 'Tratamiento y Disposición Final',
      items: [
        { icon: 'verified_user', title: 'Mayor Seguridad Sanitaria' },
        { icon: 'settings', title: 'Tratamiento Especializado' },
        { icon: 'eco', title: 'Disposición Final Autorizada' },
        { icon: 'fact_check', title: 'Cumplimiento Normativo' },
        { icon: 'bar_chart', title: 'Trazabilidad y Reportes' },
        { icon: 'recycling', title: 'Gestión Ambiental Responsable' },
      ],
    },
  },
  en: {
    hero: {
      title: 'Treatment and Final Disposal of',
      titleHighlight: 'Biohazardous Waste',
      subtitleBefore: 'We provide a comprehensive, ',
      subtitleHighlight: 'safe and regulation-compliant',
      subtitleAfter: ' service for the treatment and final disposal of biohazardous waste.',
      ctaPrimary: 'Request a quote',
      ctaSecondary: 'Talk to an expert',
    },
    infraestructura: {
      label: 'SPECIALIZED INFRASTRUCTURE',
      title: 'Infrastructure for the treatment and',
      titleHighlight: 'final disposal of biohazardous waste.',
      description: 'We have specialized technology and controlled processes that guarantee safe, efficient treatment in compliance with ',
      descriptionBold: 'current environmental regulations.',
      cta: 'Learn about the infrastructure',
    },
    servicio: {
      title: 'Our',
      titleHighlight: 'Treatment and Final Disposal Service',
      description: 'We comprehensively manage biohazardous waste, from specialized treatment to its final disposal in authorized infrastructure.',
      mainCard: {
        title: 'Specialized Infrastructure',
        description: 'We have technology and facilities designed for the safe treatment and final disposal of biohazardous waste.',
      },
      processCard: {
        title: 'A Safe and Compliant Process',
        description: 'We apply controlled processes that guarantee the inactivation of biological agents and compliance with current environmental regulations.',
        steps: ['Specialized treatment', 'Control and monitoring', 'Authorized final disposal'],
        cta: 'Learn about the process',
      },
      bottomCards: [
        { icon: 'verified_user', title: 'Health Safety', description: 'We eliminate or inactivate biological risks effectively.' },
        { icon: 'description', title: 'Regulatory Compliance', description: 'We operate under strict environmental and public health standards.' },
        { icon: 'eco', title: 'Responsible Management', description: 'We ensure safe, traceable and environmentally sustainable final disposal.' },
      ],
    },
    incluye: {
      title: 'What does our',
      titleHighlight: 'Treatment and Final Disposal Service include?',
      description: 'We provide comprehensive, safe management in compliance with current regulations for your biohazardous waste.',
      items: [
        { icon: 'local_shipping', number: '01', title: 'Collection and Transport', description: 'Safe transfer of biohazardous waste.' },
        { icon: 'settings', number: '02', title: 'Specialized Treatment', description: 'Controlled processes for the inactivation of biological agents.' },
        { icon: 'factory', number: '03', title: 'Authorized Infrastructure', description: 'Operation in facilities designed for waste treatment.' },
        { icon: 'eco', number: '04', title: 'Safe Final Disposal', description: 'Confinement in authorized and environmentally safe infrastructure.' },
        { icon: 'fact_check', number: '05', title: 'Regulatory Compliance', description: 'Aligned with current environmental and health regulations.' },
        { icon: 'bar_chart', number: '06', title: 'Traceability and Reports', description: 'Process documentation and final disposal certificates.' },
      ],
    },
    beneficios: {
      title: 'Benefits of Our',
      titleHighlight: 'Treatment and Final Disposal Service',
      items: [
        { icon: 'verified_user', title: 'Greater Health Safety' },
        { icon: 'settings', title: 'Specialized Treatment' },
        { icon: 'eco', title: 'Authorized Final Disposal' },
        { icon: 'fact_check', title: 'Regulatory Compliance' },
        { icon: 'bar_chart', title: 'Traceability and Reports' },
        { icon: 'recycling', title: 'Responsible Environmental Management' },
      ],
    },
  },
  pt: {
    hero: {
      title: 'Tratamento e Destinação Final de',
      titleHighlight: 'Resíduos Biocontaminados',
      subtitleBefore: 'Oferecemos um serviço integral, ',
      subtitleHighlight: 'seguro e em conformidade com a legislação vigente',
      subtitleAfter: ' para o tratamento e destinação final de resíduos biocontaminados.',
      ctaPrimary: 'Solicitar cotação',
      ctaSecondary: 'Falar com um especialista',
    },
    infraestructura: {
      label: 'INFRAESTRUTURA ESPECIALIZADA',
      title: 'Infraestrutura para o tratamento e',
      titleHighlight: 'destinação final de resíduos biocontaminados.',
      description: 'Contamos com tecnologia especializada e processos controlados que garantem um tratamento seguro, eficiente e em conformidade com a ',
      descriptionBold: 'legislação ambiental vigente.',
      cta: 'Conhecer a infraestrutura',
    },
    servicio: {
      title: 'Nosso Serviço de',
      titleHighlight: 'Tratamento e Destinação Final',
      description: 'Gerenciamos de forma integral os resíduos biocontaminados, desde o tratamento especializado até sua destinação final em infraestrutura autorizada.',
      mainCard: {
        title: 'Infraestrutura Especializada',
        description: 'Contamos com tecnologia e instalações projetadas para o tratamento seguro e a destinação final de resíduos biocontaminados.',
      },
      processCard: {
        title: 'Um Processo Seguro e Conforme',
        description: 'Aplicamos processos controlados que garantem a inativação de agentes biológicos e o cumprimento da legislação ambiental vigente.',
        steps: ['Tratamento especializado', 'Controle e monitoramento', 'Destinação final autorizada'],
        cta: 'Conhecer o processo',
      },
      bottomCards: [
        { icon: 'verified_user', title: 'Segurança Sanitária', description: 'Eliminamos ou inativamos os riscos biológicos de forma eficaz.' },
        { icon: 'description', title: 'Cumprimento Normativo', description: 'Operamos sob rigorosos padrões ambientais e de saúde pública.' },
        { icon: 'eco', title: 'Gestão Responsável', description: 'Asseguramos uma destinação final segura, rastreável e ambientalmente sustentável.' },
      ],
    },
    incluye: {
      title: 'O que inclui o nosso Serviço de',
      titleHighlight: 'Tratamento e Destinação Final?',
      description: 'Oferecemos uma gestão integral, segura e em conformidade com a legislação vigente para seus resíduos biocontaminados.',
      items: [
        { icon: 'local_shipping', number: '01', title: 'Coleta e Transporte', description: 'Traslado seguro de resíduos biocontaminados.' },
        { icon: 'settings', number: '02', title: 'Tratamento Especializado', description: 'Processos controlados de inativação de agentes biológicos.' },
        { icon: 'factory', number: '03', title: 'Infraestrutura Autorizada', description: 'Operação em instalações projetadas para o tratamento de resíduos.' },
        { icon: 'eco', number: '04', title: 'Destinação Final Segura', description: 'Confinamento em infraestruturas autorizadas e ambientalmente seguras.' },
        { icon: 'fact_check', number: '05', title: 'Cumprimento Normativo', description: 'Alinhado à legislação ambiental e sanitária vigente.' },
        { icon: 'bar_chart', number: '06', title: 'Rastreabilidade e Relatórios', description: 'Documentação do processo e certificados de destinação final.' },
      ],
    },
    beneficios: {
      title: 'Benefícios do Nosso Serviço de',
      titleHighlight: 'Tratamento e Destinação Final',
      items: [
        { icon: 'verified_user', title: 'Maior Segurança Sanitária' },
        { icon: 'settings', title: 'Tratamento Especializado' },
        { icon: 'eco', title: 'Destinação Final Autorizada' },
        { icon: 'fact_check', title: 'Cumprimento Normativo' },
        { icon: 'bar_chart', title: 'Rastreabilidade e Relatórios' },
        { icon: 'recycling', title: 'Gestão Ambiental Responsável' },
      ],
    },
  },
}

export const getBiocontaminados = (locale: SupportedLocale): BiocontaminadosContent =>
  contentByLocale[locale] ?? contentByLocale.es!
