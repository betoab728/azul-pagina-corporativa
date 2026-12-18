import type { SupportedLocale } from '../i18n/utils'

export interface SaneamientoContent {
  hero: {
    eyebrow: string
    title: string
    titleHighlight: string
    subtitle: string
    ctaPrimary: string
    ctaSecondary: string
  }
  queEs: {
    title: string
    titleHighlight: string
    description: string
    bullets: { icon: string; text: string }[]
  }
  servicios: {
    title: string
    titleHighlight: string
    description: string
    items: { icon: string; title: string; description: string }[]
  }
  gana: {
    title: string
    titleHighlight: string
    description: string
    items: { icon: string; title: string }[]
  }
  ingenieria: {
    title: string
    titleHighlight: string
    description: string
    features: { icon: string; title: string; description: string }[]
    control: {
      title: string
      subtitle: string
      steps: string[]
    }
  }
}

const contentByLocale: Record<SupportedLocale, SaneamientoContent | null> = {
  es: {
    hero: {
      eyebrow: 'Soluciones de Ingeniería Ambiental',
      title: 'Saneamiento',
      titleHighlight: 'ambiental',
      subtitle: 'Protegemos la salud de las personas y el entorno mediante la limpieza, desinfección y manejo adecuado de áreas, instalaciones y residuos, garantizando el cumplimiento de la normativa ambiental vigente.',
      ctaPrimary: 'Solicita tu servicio',
      ctaSecondary: 'Ver detalles del servicio',
    },
    queEs: {
      title: '¿Qué es el',
      titleHighlight: 'Saneamiento Ambiental?',
      description: 'Es un conjunto de procesos técnicos orientados a la limpieza, desinfección y manejo adecuado de áreas, instalaciones y residuos, con el fin de prevenir riesgos sanitarios, proteger la salud de las personas y garantizar el cumplimiento de la normativa ambiental vigente.',
      bullets: [
        { icon: 'verified_user', text: 'Reducción de riesgos sanitarios y ambientales en tus instalaciones.' },
        { icon: 'trending_up', text: 'Ambientes limpios y seguros para tus trabajadores y entorno.' },
        { icon: 'fact_check', text: 'Cumplimiento de la normativa ambiental y prevención de sanciones.' },
      ],
    },
    servicios: {
      title: '¿Qué servicios realizamos?',
      titleHighlight: '',
      description: 'Brindamos soluciones integrales en saneamiento ambiental, limpieza industrial y gestión de residuos, con operaciones seguras, eficientes y conforme a la normativa vigente.',
      items: [
        { icon: 'water', title: 'Limpieza y mantenimiento de pozas, biodigestores y silos', description: 'Realizamos la limpieza y mantenimiento integral de pozas, biodigestores y silos, asegurando su óptimo funcionamiento, prolongando su vida útil y cumpliendo con las normativas ambientales vigentes.' },
        { icon: 'local_shipping', title: 'Succión de aguas residuales peligrosas y no peligrosas', description: 'Contamos con equipos especializados para la succión, transporte y disposición final de aguas residuales, tanto peligrosas como no peligrosas, garantizando un manejo seguro y responsable.' },
        { icon: 'pest_control', title: 'Desratización', description: 'Control y eliminación de roedores mediante métodos seguros y efectivos, protegiendo la salud de las personas, las instalaciones y el entorno.' },
        { icon: 'sanitizer', title: 'Fumigación e higienización', description: 'Eliminación de insectos, microorganismos y agentes patógenos, garantizando ambientes limpios, seguros y saludables en todo tipo de instalaciones.' },
        { icon: 'water_drop', title: 'Succión de lodos residuales', description: 'Extracción y transporte de lodos residuales de procesos industriales, pozas y otras instalaciones, con disposición final autorizada y conforme a la normativa ambiental.' },
        { icon: 'factory', title: 'Limpieza industrial', description: 'Servicio especializado de limpieza en plantas, áreas de producción, tanques, estructuras y espacios industriales, asegurando condiciones óptimas de operación, seguridad y cumplimiento normativo.' },
      ],
    },
    gana: {
      title: '¿Qué gana tu empresa?',
      titleHighlight: '',
      description: 'Protegemos tus instalaciones, reducimos riesgos sanitarios y contribuimos a la continuidad de tus operaciones.',
      items: [
        { icon: 'verified_user', title: 'Seguridad sanitaria' },
        { icon: 'factory', title: 'Continuidad operativa' },
        { icon: 'savings', title: 'Protección de costos' },
        { icon: 'fact_check', title: 'Cumplimiento normativo' },
        { icon: 'eco', title: 'Protección ambiental' },
      ],
    },
    ingenieria: {
      title: 'Ingeniería Aplicada al',
      titleHighlight: 'Saneamiento Ambiental',
      description: 'Aplicamos soluciones técnicas especializadas para el mantenimiento, limpieza y saneamiento de instalaciones industriales, mediante personal capacitado, equipos especializados y procedimientos de seguridad.',
      features: [
        { icon: 'engineering', title: 'PERSONAL ESPECIALIZADO', description: 'Equipo capacitado y con experiencia en saneamiento y mantenimiento industrial.' },
        { icon: 'local_shipping', title: 'EQUIPAMIENTO TÉCNICO', description: 'Unidades de succión, equipos de limpieza y herramientas especializadas para cada tipo de intervención.' },
        { icon: 'verified_user', title: 'SEGURIDAD OPERATIVA', description: 'Evaluación de riesgos y procedimientos de trabajo seguro en todas nuestras intervenciones.' },
        { icon: 'description', title: 'CONTROL Y TRAZABILIDAD', description: 'Registros de intervención y documentación técnica del servicio ejecutado.' },
      ],
      control: {
        title: 'CONTROL DE CADA INTERVENCIÓN',
        subtitle: 'Garantizamos un servicio estructurado, seguro y con documentación de respaldo.',
        steps: [
          'Planificación y evaluación de riesgos',
          'Ejecución técnica supervisada',
          'Registro y reporte del servicio',
          'Seguimiento y acompañamiento',
        ],
      },
    },
  },
  en: {
    hero: {
      eyebrow: 'Environmental Engineering Solutions',
      title: 'Environmental',
      titleHighlight: 'sanitation',
      subtitle: "We protect people's health and the environment through the cleaning, disinfection and proper handling of areas, facilities and waste, ensuring compliance with current environmental regulations.",
      ctaPrimary: 'Request your service',
      ctaSecondary: 'See service details',
    },
    queEs: {
      title: 'What is',
      titleHighlight: 'Environmental Sanitation?',
      description: "It is a set of technical processes aimed at cleaning, disinfecting and properly handling areas, facilities and waste, in order to prevent health risks, protect people's health and guarantee compliance with current environmental regulations.",
      bullets: [
        { icon: 'verified_user', text: 'Reduction of health and environmental risks in your facilities.' },
        { icon: 'trending_up', text: 'Clean and safe environments for your workers and surroundings.' },
        { icon: 'fact_check', text: 'Compliance with environmental regulations and prevention of sanctions.' },
      ],
    },
    servicios: {
      title: 'What services do we provide?',
      titleHighlight: '',
      description: 'We provide comprehensive solutions in environmental sanitation, industrial cleaning and waste management, with safe, efficient operations in compliance with current regulations.',
      items: [
        { icon: 'water', title: 'Cleaning and maintenance of ponds, biodigesters and silos', description: 'We carry out the comprehensive cleaning and maintenance of ponds, biodigesters and silos, ensuring optimal operation, extending their useful life and complying with current environmental regulations.' },
        { icon: 'local_shipping', title: 'Suction of hazardous and non-hazardous wastewater', description: 'We have specialized equipment for the suction, transport and final disposal of wastewater, both hazardous and non-hazardous, guaranteeing safe and responsible handling.' },
        { icon: 'pest_control', title: 'Rodent control', description: "Control and elimination of rodents through safe and effective methods, protecting people's health, facilities and the environment." },
        { icon: 'sanitizer', title: 'Fumigation and sanitization', description: 'Elimination of insects, microorganisms and pathogens, guaranteeing clean, safe and healthy environments in all types of facilities.' },
        { icon: 'water_drop', title: 'Suction of residual sludge', description: 'Extraction and transport of residual sludge from industrial processes, ponds and other facilities, with authorized final disposal and in accordance with environmental regulations.' },
        { icon: 'factory', title: 'Industrial cleaning', description: 'Specialized cleaning service in plants, production areas, tanks, structures and industrial spaces, ensuring optimal operating, safety and regulatory compliance conditions.' },
      ],
    },
    gana: {
      title: 'What does your company gain?',
      titleHighlight: '',
      description: 'We protect your facilities, reduce health risks and contribute to the continuity of your operations.',
      items: [
        { icon: 'verified_user', title: 'Health safety' },
        { icon: 'factory', title: 'Operational continuity' },
        { icon: 'savings', title: 'Cost protection' },
        { icon: 'fact_check', title: 'Regulatory compliance' },
        { icon: 'eco', title: 'Environmental protection' },
      ],
    },
    ingenieria: {
      title: 'Engineering Applied to',
      titleHighlight: 'Environmental Sanitation',
      description: 'We apply specialized technical solutions for the maintenance, cleaning and sanitation of industrial facilities, through trained personnel, specialized equipment and safety procedures.',
      features: [
        { icon: 'engineering', title: 'SPECIALIZED PERSONNEL', description: 'Trained team with experience in industrial sanitation and maintenance.' },
        { icon: 'local_shipping', title: 'TECHNICAL EQUIPMENT', description: 'Suction units, cleaning equipment and specialized tools for each type of intervention.' },
        { icon: 'verified_user', title: 'OPERATIONAL SAFETY', description: 'Risk assessment and safe work procedures in all our interventions.' },
        { icon: 'description', title: 'CONTROL AND TRACEABILITY', description: 'Intervention records and technical documentation of the executed service.' },
      ],
      control: {
        title: 'CONTROL OF EVERY INTERVENTION',
        subtitle: 'We guarantee a structured, safe service with supporting documentation.',
        steps: [
          'Risk planning and assessment',
          'Supervised technical execution',
          'Service recording and reporting',
          'Follow-up and support',
        ],
      },
    },
  },
  pt: {
    hero: {
      eyebrow: 'Soluções de Engenharia Ambiental',
      title: 'Saneamento',
      titleHighlight: 'ambiental',
      subtitle: 'Protegemos a saúde das pessoas e o meio ambiente mediante a limpeza, desinfecção e manejo adequado de áreas, instalações e resíduos, garantindo o cumprimento da legislação ambiental vigente.',
      ctaPrimary: 'Solicite seu serviço',
      ctaSecondary: 'Ver detalhes do serviço',
    },
    queEs: {
      title: 'O que é o',
      titleHighlight: 'Saneamento Ambiental?',
      description: 'É um conjunto de processos técnicos orientados à limpeza, desinfecção e manejo adequado de áreas, instalações e resíduos, com o objetivo de prevenir riscos sanitários, proteger a saúde das pessoas e garantir o cumprimento da legislação ambiental vigente.',
      bullets: [
        { icon: 'verified_user', text: 'Redução de riscos sanitários e ambientais nas suas instalações.' },
        { icon: 'trending_up', text: 'Ambientes limpos e seguros para seus trabalhadores e entorno.' },
        { icon: 'fact_check', text: 'Cumprimento da legislação ambiental e prevenção de sanções.' },
      ],
    },
    servicios: {
      title: 'Quais serviços realizamos?',
      titleHighlight: '',
      description: 'Oferecemos soluções integrais em saneamento ambiental, limpeza industrial e gestão de resíduos, com operações seguras, eficientes e em conformidade com a legislação vigente.',
      items: [
        { icon: 'water', title: 'Limpeza e manutenção de lagoas, biodigestores e silos', description: 'Realizamos a limpeza e manutenção integral de lagoas, biodigestores e silos, assegurando seu ótimo funcionamento, prolongando sua vida útil e cumprindo as normas ambientais vigentes.' },
        { icon: 'local_shipping', title: 'Sucção de águas residuais perigosas e não perigosas', description: 'Contamos com equipamentos especializados para a sucção, transporte e destinação final de águas residuais, tanto perigosas como não perigosas, garantindo um manejo seguro e responsável.' },
        { icon: 'pest_control', title: 'Desratização', description: 'Controle e eliminação de roedores mediante métodos seguros e eficazes, protegendo a saúde das pessoas, as instalações e o entorno.' },
        { icon: 'sanitizer', title: 'Fumigação e higienização', description: 'Eliminação de insetos, microrganismos e agentes patógenos, garantindo ambientes limpos, seguros e saudáveis em todo tipo de instalações.' },
        { icon: 'water_drop', title: 'Sucção de lodos residuais', description: 'Extração e transporte de lodos residuais de processos industriais, lagoas e outras instalações, com destinação final autorizada e conforme a legislação ambiental.' },
        { icon: 'factory', title: 'Limpeza industrial', description: 'Serviço especializado de limpeza em plantas, áreas de produção, tanques, estruturas e espaços industriais, assegurando condições ótimas de operação, segurança e cumprimento normativo.' },
      ],
    },
    gana: {
      title: 'O que sua empresa ganha?',
      titleHighlight: '',
      description: 'Protegemos suas instalações, reduzimos riscos sanitários e contribuímos para a continuidade das suas operações.',
      items: [
        { icon: 'verified_user', title: 'Segurança sanitária' },
        { icon: 'factory', title: 'Continuidade operativa' },
        { icon: 'savings', title: 'Proteção de custos' },
        { icon: 'fact_check', title: 'Cumprimento normativo' },
        { icon: 'eco', title: 'Proteção ambiental' },
      ],
    },
    ingenieria: {
      title: 'Engenharia Aplicada ao',
      titleHighlight: 'Saneamento Ambiental',
      description: 'Aplicamos soluções técnicas especializadas para a manutenção, limpeza e saneamento de instalações industriais, mediante pessoal capacitado, equipamentos especializados e procedimentos de segurança.',
      features: [
        { icon: 'engineering', title: 'PESSOAL ESPECIALIZADO', description: 'Equipe capacitada e com experiência em saneamento e manutenção industrial.' },
        { icon: 'local_shipping', title: 'EQUIPAMENTO TÉCNICO', description: 'Unidades de sucção, equipamentos de limpeza e ferramentas especializadas para cada tipo de intervenção.' },
        { icon: 'verified_user', title: 'SEGURANÇA OPERACIONAL', description: 'Avaliação de riscos e procedimentos de trabalho seguro em todas as nossas intervenções.' },
        { icon: 'description', title: 'CONTROLE E RASTREABILIDADE', description: 'Registros de intervenção e documentação técnica do serviço executado.' },
      ],
      control: {
        title: 'CONTROLE DE CADA INTERVENÇÃO',
        subtitle: 'Garantimos um serviço estruturado, seguro e com documentação de respaldo.',
        steps: [
          'Planejamento e avaliação de riscos',
          'Execução técnica supervisionada',
          'Registro e relatório do serviço',
          'Acompanhamento e suporte',
        ],
      },
    },
  },
}

export const getSaneamientoAmbiental = (locale: SupportedLocale): SaneamientoContent =>
  contentByLocale[locale] ?? contentByLocale.es!
