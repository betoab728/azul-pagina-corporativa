import type { SupportedLocale } from '../i18n/utils'

export interface LogisticaContent {
  hero: {
    title: string
    titleHighlight: string
    subtitle: string
    features: { icon: string; title: string }[]
    ctaPrimary: string
    ctaSecondary: string
  }
  servicio: {
    label: string
    title: string
    titleHighlight: string
    description: string
    cards: { icon: string; title: string; description: string }[]
  }
  tipos: {
    title: string
    titleHighlight: string
    description: string
    items: { icon: string; image: string; title: string; description: string }[]
  }
  why: {
    label: string
    title: string
    titleHighlight: string
    description: string
    reasons: { number: string; icon: string; title: string; description: string }[]
  }
  impacto: {
    label: string
    title: string
    titleHighlight: string
    description: string
    items: { icon: string; title: string }[]
  }
  cta: {
    quoteBefore: string
    quoteHighlight: string
    descBefore: string
    descHighlight: string
    button: string
    note: string
  }
}

const contentByLocale: Record<SupportedLocale, LogisticaContent | null> = {
  es: {
    hero: {
      title: 'Gestión integral de residuos',
      titleHighlight: 'peligrosos y no peligrosos',
      subtitle: 'Brindamos transporte y disposición segura de residuos, con el cumplimiento de la normativa ambiental y trazabilidad en cada etapa.',
      features: [
        { icon: 'local_shipping', title: 'Transporte seguro' },
        { icon: 'verified_user', title: 'Cumplimiento normativo' },
        { icon: 'eco', title: 'Trazabilidad del servicio' },
      ],
      ctaPrimary: 'Solicitar Cotización',
      ctaSecondary: 'Hablar con un Experto',
    },
    servicio: {
      label: 'NUESTRO SERVICIO',
      title: 'Gestionamos de forma segura',
      titleHighlight: 'tu cadena de residuos',
      description: 'Realizamos la recolección, transporte y disposición de residuos peligrosos y no peligrosos, con trazabilidad y en cumplimiento de la normativa ambiental vigente.',
      cards: [
        { icon: 'local_shipping', title: 'Recolección y transporte seguro', description: 'Retiramos y trasladamos residuos peligrosos y no peligrosos con equipos autorizados y personal capacitado.' },
        { icon: 'description', title: 'Cumplimiento normativo', description: 'Gestionamos el servicio bajo la normativa ambiental vigente, asegurando la documentación y trazabilidad.' },
        { icon: 'recycling', title: 'Disposición final responsable', description: 'Entregamos los residuos a infraestructuras autorizadas para su tratamiento o disposición final.' },
        { icon: 'verified_user', title: 'Operación segura', description: 'Aplicamos procedimientos de seguridad para proteger al personal, las instalaciones y el medio ambiente.' },
      ],
    },
    tipos: {
      title: 'Gestión integral de diferentes',
      titleHighlight: 'tipos de residuos',
      description: 'Brindamos servicios de recolección, transporte y disposición final de residuos, cumpliendo con la normativa ambiental vigente.',
      items: [
        { icon: 'dangerous', image: '/web/residuos-tambores-ppe.jpg', title: 'Residuos Peligrosos', description: 'Recolección, transporte y disposición final de residuos peligrosos (químicos, aceites, trapos contaminados, envases, entre otros).' },
        { icon: 'recycling', image: '/web/reciclaje-bins.jpg', title: 'Residuos No Peligrosos', description: 'Recolección, transporte y disposición final de residuos no peligrosos (papel, cartón, plásticos, metales, orgánicos, entre otros).' },
        { icon: 'tire_repair', image: '/web/nfus.jpg', title: 'Neumáticos Fuera de Uso (NFU)', description: 'Recolección, transporte y disposición final de neumáticos fuera de uso.' },
        { icon: 'devices', image: '/web/raee.jpg', title: 'Residuos de Aparatos Eléctricos y Electrónicos (RAEE)', description: 'Recolección, transporte y disposición final de RAEE (equipos de cómputo, electrónicos, eléctricos y similares).' },
        { icon: 'water_drop', image: '/web/planta-lodos.jpg', title: 'Tierra impregnada con hidrocarburos', description: 'Retiro, transporte y disposición final de suelos contaminados con hidrocarburos.' },
        { icon: 'construction', image: '/web/rcd.jpg', title: 'Desmonte limpio', description: 'Recolección y transporte de desmonte limpio proveniente de actividades de construcción.' },
        { icon: 'foundation', image: '/web/rcd.jpg', title: 'Residuos de Construcción y Demolición (RCD)', description: 'Recolección, transporte y disposición final de residuos de construcción y demolición.' },
        { icon: 'category', image: '/web/campo-clasificacion.jpg', title: 'Otros residuos', description: 'Gestión de otros tipos de residuos de acuerdo con las necesidades de cada proyecto.' },
      ],
    },
    why: {
      label: '¿POR QUÉ ELEGIRNOS?',
      title: 'Un aliado confiable para la gestión de',
      titleHighlight: 'sus residuos',
      description: 'Brindamos un servicio integral de logística de residuos, con seguridad, cumplimiento normativo y un enfoque en la eficiencia operativa y la sostenibilidad.',
      reasons: [
        { number: '01', icon: 'verified_user', title: 'Seguridad Operativa', description: 'Contamos con procedimientos estandarizados, equipos autorizados y personal capacitado para un manejo seguro de los residuos.' },
        { number: '02', icon: 'description', title: 'Cumplimiento Normativo', description: 'Operamos bajo la normativa ambiental vigente, con toda la documentación y trazabilidad necesaria.' },
        { number: '03', icon: 'local_shipping', title: 'Logística Eficiente', description: 'Optimizamos rutas y frecuencias de recolección para reducir tiempos y costos, garantizando continuidad en su operación.' },
        { number: '04', icon: 'recycling', title: 'Gestión Responsable', description: 'Aseguramos la valorización, el tratamiento o la disposición final de los residuos en infraestructuras autorizadas.' },
        { number: '05', icon: 'eco', title: 'Aporte a la Sostenibilidad', description: 'Contribuimos a la reducción de impactos ambientales y al cumplimiento de sus objetivos de sostenibilidad.' },
        { number: '06', icon: 'groups', title: 'Experiencia y Confiabilidad', description: 'Contamos con un equipo especializado y una operación confiable que brinda soluciones oportunas y de calidad.' },
      ],
    },
    impacto: {
      label: 'RESULTADOS PARA SU EMPRESA',
      title: 'Impacto Directo en su',
      titleHighlight: 'Rentabilidad',
      description: 'Nuestra logística verde de residuos genera beneficios medibles en su operación, contribuyendo a una gestión eficiente y sostenible.',
      items: [
        { icon: 'savings', title: 'Menos Costos Operativos' },
        { icon: 'warehouse', title: 'Más Espacio y Orden' },
        { icon: 'recycling', title: 'Mayor Valorización' },
        { icon: 'track_changes', title: 'Mayor Control y Trazabilidad' },
        { icon: 'fact_check', title: 'Mayor Cumplimiento' },
        { icon: 'trending_up', title: 'Más Rentabilidad' },
      ],
    },
    cta: {
      quoteBefore: '“Nos encargamos de sus residuos para que usted',
      quoteHighlight: 'se concentre en su negocio.”',
      descBefore: 'Recolección y transporte de residuos peligrosos y no peligrosos, con ',
      descHighlight: 'seguridad, trazabilidad y cumplimiento ambiental.',
      button: 'Solicitar cotización',
      note: 'Atención a empresas industriales, mineras, pesqueras y agroindustriales.',
    },
  },
  en: {
    hero: {
      title: 'Comprehensive management of',
      titleHighlight: 'hazardous and non-hazardous waste',
      subtitle: 'We provide safe transport and disposal of waste, complying with environmental regulations and ensuring traceability at every stage.',
      features: [
        { icon: 'local_shipping', title: 'Safe transport' },
        { icon: 'verified_user', title: 'Regulatory compliance' },
        { icon: 'eco', title: 'Service traceability' },
      ],
      ctaPrimary: 'Request a Quote',
      ctaSecondary: 'Talk to an Expert',
    },
    servicio: {
      label: 'OUR SERVICE',
      title: 'We safely manage',
      titleHighlight: 'your waste chain',
      description: 'We carry out the collection, transport and disposal of hazardous and non-hazardous waste, with traceability and in compliance with current environmental regulations.',
      cards: [
        { icon: 'local_shipping', title: 'Safe collection and transport', description: 'We collect and transport hazardous and non-hazardous waste with authorized equipment and trained personnel.' },
        { icon: 'description', title: 'Regulatory compliance', description: 'We manage the service under current environmental regulations, ensuring documentation and traceability.' },
        { icon: 'recycling', title: 'Responsible final disposal', description: 'We deliver the waste to authorized infrastructures for its treatment or final disposal.' },
        { icon: 'verified_user', title: 'Safe operation', description: 'We apply safety procedures to protect personnel, facilities and the environment.' },
      ],
    },
    tipos: {
      title: 'Comprehensive management of different',
      titleHighlight: 'types of waste',
      description: 'We provide collection, transport and final disposal services for waste, complying with current environmental regulations.',
      items: [
        { icon: 'dangerous', image: '/web/residuos-tambores-ppe.jpg', title: 'Hazardous Waste', description: 'Collection, transport and final disposal of hazardous waste (chemicals, oils, contaminated rags, containers, among others).' },
        { icon: 'recycling', image: '/web/reciclaje-bins.jpg', title: 'Non-Hazardous Waste', description: 'Collection, transport and final disposal of non-hazardous waste (paper, cardboard, plastics, metals, organic, among others).' },
        { icon: 'tire_repair', image: '/web/nfus.jpg', title: 'End-of-Life Tires (ELT)', description: 'Collection, transport and final disposal of end-of-life tires.' },
        { icon: 'devices', image: '/web/raee.jpg', title: 'Electrical and Electronic Equipment Waste (WEEE)', description: 'Collection, transport and final disposal of WEEE (computers, electronics, electrical and similar equipment).' },
        { icon: 'water_drop', image: '/web/planta-lodos.jpg', title: 'Hydrocarbon-Impregnated Soil', description: 'Removal, transport and final disposal of hydrocarbon-contaminated soils.' },
        { icon: 'construction', image: '/web/rcd.jpg', title: 'Clean Debris', description: 'Collection and transport of clean debris from construction activities.' },
        { icon: 'foundation', image: '/web/rcd.jpg', title: 'Construction and Demolition Waste (C&D)', description: 'Collection, transport and final disposal of construction and demolition waste.' },
        { icon: 'category', image: '/web/campo-clasificacion.jpg', title: 'Other waste', description: 'Management of other types of waste according to each project needs.' },
      ],
    },
    why: {
      label: 'WHY CHOOSE US?',
      title: 'A reliable partner for managing',
      titleHighlight: 'your waste',
      description: 'We provide a comprehensive waste logistics service, with safety, regulatory compliance and a focus on operational efficiency and sustainability.',
      reasons: [
        { number: '01', icon: 'verified_user', title: 'Operational Safety', description: 'We have standardized procedures, authorized equipment and trained personnel for safe waste handling.' },
        { number: '02', icon: 'description', title: 'Regulatory Compliance', description: 'We operate under current environmental regulations, with all necessary documentation and traceability.' },
        { number: '03', icon: 'local_shipping', title: 'Efficient Logistics', description: 'We optimize collection routes and frequencies to reduce times and costs, ensuring continuity in your operation.' },
        { number: '04', icon: 'recycling', title: 'Responsible Management', description: 'We ensure the valorization, treatment or final disposal of waste in authorized infrastructures.' },
        { number: '05', icon: 'eco', title: 'Contribution to Sustainability', description: 'We contribute to reducing environmental impacts and meeting your sustainability objectives.' },
        { number: '06', icon: 'groups', title: 'Experience and Reliability', description: 'We have a specialized team and a reliable operation that provides timely, quality solutions.' },
      ],
    },
    impacto: {
      label: 'RESULTS FOR YOUR COMPANY',
      title: 'Direct Impact on your',
      titleHighlight: 'Profitability',
      description: 'Our green waste logistics generates measurable benefits in your operation, contributing to efficient and sustainable management.',
      items: [
        { icon: 'savings', title: 'Lower Operating Costs' },
        { icon: 'warehouse', title: 'More Space and Order' },
        { icon: 'recycling', title: 'Greater Valorization' },
        { icon: 'track_changes', title: 'Greater Control and Traceability' },
        { icon: 'fact_check', title: 'Greater Compliance' },
        { icon: 'trending_up', title: 'More Profitability' },
      ],
    },
    cta: {
      quoteBefore: '“We take care of your waste so you can',
      quoteHighlight: 'focus on your business.”',
      descBefore: 'Collection and transport of hazardous and non-hazardous waste, with ',
      descHighlight: 'safety, traceability and environmental compliance.',
      button: 'Request a quote',
      note: 'Serving industrial, mining, fishing and agro-industrial companies.',
    },
  },
  pt: {
    hero: {
      title: 'Gestão integral de resíduos',
      titleHighlight: 'perigosos e não perigosos',
      subtitle: 'Oferecemos transporte e destinação segura de resíduos, com cumprimento da regulamentação ambiental e rastreabilidade em cada etapa.',
      features: [
        { icon: 'local_shipping', title: 'Transporte seguro' },
        { icon: 'verified_user', title: 'Cumprimento normativo' },
        { icon: 'eco', title: 'Rastreabilidade do serviço' },
      ],
      ctaPrimary: 'Solicitar Cotação',
      ctaSecondary: 'Falar com um Especialista',
    },
    servicio: {
      label: 'NOSSO SERVIÇO',
      title: 'Gerenciamos de forma segura',
      titleHighlight: 'sua cadeia de resíduos',
      description: 'Realizamos a coleta, transporte e destinação de resíduos perigosos e não perigosos, com rastreabilidade e em cumprimento da legislação ambiental vigente.',
      cards: [
        { icon: 'local_shipping', title: 'Coleta e transporte seguro', description: 'Retiramos e transportamos resíduos perigosos e não perigosos com equipamentos autorizados e pessoal capacitado.' },
        { icon: 'description', title: 'Cumprimento normativo', description: 'Gerenciamos o serviço sob a legislação ambiental vigente, assegurando a documentação e a rastreabilidade.' },
        { icon: 'recycling', title: 'Destinação final responsável', description: 'Entregamos os resíduos a infraestruturas autorizadas para seu tratamento ou destinação final.' },
        { icon: 'verified_user', title: 'Operação segura', description: 'Aplicamos procedimentos de segurança para proteger o pessoal, as instalações e o meio ambiente.' },
      ],
    },
    tipos: {
      title: 'Gestão integral de diferentes',
      titleHighlight: 'tipos de resíduos',
      description: 'Oferecemos serviços de coleta, transporte e destinação final de resíduos, cumprindo a legislação ambiental vigente.',
      items: [
        { icon: 'dangerous', image: '/web/residuos-tambores-ppe.jpg', title: 'Resíduos Perigosos', description: 'Coleta, transporte e destinação final de resíduos perigosos (químicos, óleos, panos contaminados, embalagens, entre outros).' },
        { icon: 'recycling', image: '/web/reciclaje-bins.jpg', title: 'Resíduos Não Perigosos', description: 'Coleta, transporte e destinação final de resíduos não perigosos (papel, papelão, plásticos, metais, orgânicos, entre outros).' },
        { icon: 'tire_repair', image: '/web/nfus.jpg', title: 'Pneus Fora de Uso (PFU)', description: 'Coleta, transporte e destinação final de pneus fora de uso.' },
        { icon: 'devices', image: '/web/raee.jpg', title: 'Resíduos de Equipamentos Elétricos e Eletrônicos (REEE)', description: 'Coleta, transporte e destinação final de REEE (computadores, eletrônicos, elétricos e similares).' },
        { icon: 'water_drop', image: '/web/planta-lodos.jpg', title: 'Solo Impregnado com Hidrocarbonetos', description: 'Remoção, transporte e destinação final de solos contaminados com hidrocarbonetos.' },
        { icon: 'construction', image: '/web/rcd.jpg', title: 'Entulho Limpo', description: 'Coleta e transporte de entulho limpo proveniente de atividades de construção.' },
        { icon: 'foundation', image: '/web/rcd.jpg', title: 'Resíduos de Construção e Demolição (RCD)', description: 'Coleta, transporte e destinação final de resíduos de construção e demolição.' },
        { icon: 'category', image: '/web/campo-clasificacion.jpg', title: 'Outros resíduos', description: 'Gestão de outros tipos de resíduos de acordo com as necessidades de cada projeto.' },
      ],
    },
    why: {
      label: 'POR QUE NOS ESCOLHER?',
      title: 'Um parceiro confiável para a gestão de',
      titleHighlight: 'seus resíduos',
      description: 'Oferecemos um serviço integral de logística de resíduos, com segurança, cumprimento normativo e foco na eficiência operacional e na sustentabilidade.',
      reasons: [
        { number: '01', icon: 'verified_user', title: 'Segurança Operacional', description: 'Contamos com procedimentos padronizados, equipamentos autorizados e pessoal capacitado para o manejo seguro dos resíduos.' },
        { number: '02', icon: 'description', title: 'Cumprimento Normativo', description: 'Operamos sob a legislação ambiental vigente, com toda a documentação e rastreabilidade necessária.' },
        { number: '03', icon: 'local_shipping', title: 'Logística Eficiente', description: 'Otimizamos rotas e frequências de coleta para reduzir tempos e custos, garantindo continuidade na sua operação.' },
        { number: '04', icon: 'recycling', title: 'Gestão Responsável', description: 'Asseguramos a valorização, o tratamento ou a destinação final dos resíduos em infraestruturas autorizadas.' },
        { number: '05', icon: 'eco', title: 'Contribuição para a Sustentabilidade', description: 'Contribuímos para a redução de impactos ambientais e para o cumprimento dos seus objetivos de sustentabilidade.' },
        { number: '06', icon: 'groups', title: 'Experiência e Confiabilidade', description: 'Contamos com uma equipe especializada e uma operação confiável que oferece soluções oportunas e de qualidade.' },
      ],
    },
    impacto: {
      label: 'RESULTADOS PARA SUA EMPRESA',
      title: 'Impacto Direto na sua',
      titleHighlight: 'Rentabilidade',
      description: 'Nossa logística verde de resíduos gera benefícios mensuráveis na sua operação, contribuindo para uma gestão eficiente e sustentável.',
      items: [
        { icon: 'savings', title: 'Menos Custos Operacionais' },
        { icon: 'warehouse', title: 'Mais Espaço e Ordem' },
        { icon: 'recycling', title: 'Maior Valorização' },
        { icon: 'track_changes', title: 'Maior Controle e Rastreabilidade' },
        { icon: 'fact_check', title: 'Maior Cumprimento' },
        { icon: 'trending_up', title: 'Mais Rentabilidade' },
      ],
    },
    cta: {
      quoteBefore: '“Cuidamos dos seus resíduos para que você',
      quoteHighlight: 'se concentre no seu negócio.”',
      descBefore: 'Coleta e transporte de resíduos perigosos e não perigosos, com ',
      descHighlight: 'segurança, rastreabilidade e cumprimento ambiental.',
      button: 'Solicitar cotação',
      note: 'Atendimento a empresas industriais, mineradoras, pesqueiras e agroindustriais.',
    },
  },
}

export const getLogisticaVerde = (locale: SupportedLocale): LogisticaContent =>
  contentByLocale[locale] ?? contentByLocale.es!
