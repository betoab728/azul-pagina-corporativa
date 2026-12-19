import type { SupportedLocale } from '../i18n/utils'

export interface ChecklistItem {
  icon: string
  text: string
}

export interface ServiceCard {
  icon: string
  image: string
  title: string
  description: string
}

export interface SectorItem {
  icon: string
  title: string
  description: string
}

export interface ValorItem {
  icon: string
  title: string
  description: string
}

export interface FAQItem {
  question: string
  answer: string
  open?: boolean
}

const checklistItemsByLocale: Record<SupportedLocale, ChecklistItem[]> = {
  es: [
    { icon: 'verified_user', text: 'Seguridad jurídica y cumplimiento normativo' },
    { icon: 'analytics', text: 'Trazabilidad y control de cada operación' },
    { icon: 'groups', text: 'Infraestructura y soluciones técnicas especializadas' },
    { icon: 'settings', text: 'Optimización de costos y eficiencia operativa' },
  ],
  en: [
    { icon: 'verified_user', text: 'Legal security and regulatory compliance' },
    { icon: 'analytics', text: 'Traceability and control of every operation' },
    { icon: 'groups', text: 'Infrastructure and specialized technical solutions' },
    { icon: 'settings', text: 'Cost optimization and operational efficiency' },
  ],
  pt: [
    { icon: 'verified_user', text: 'Segurança jurídica e cumprimento normativo' },
    { icon: 'analytics', text: 'Rastreabilidade e controle de cada operação' },
    { icon: 'groups', text: 'Infraestrutura e soluções técnicas especializadas' },
    { icon: 'settings', text: 'Otimização de custos e eficiência operativa' },
  ],
}

const serviceCardsByLocale: Record<SupportedLocale, ServiceCard[]> = {
  es: [
    {
      icon: 'local_shipping',
      image: '/web/camion-sin-difuminado.jpg',
      title: 'Logística verde de residuos',
      description: 'Recolección, transporte autorizado y trazabilidad de residuos peligrosos y no peligrosos.',
    },
    {
      icon: 'recycling',
      image: '/web/residuos-tambores-ppe.jpg',
      title: 'Tratamiento de residuos',
      description: 'Soluciones especializadas para el tratamiento de residuos industriales, hospitalarios y de servicios.',
    },
    {
      icon: 'delete_sweep',
      image: '/web/panel-sin-difuminar.jpg',
      title: 'Disposición final de residuos',
      description: 'Infraestructura autorizada para la disposición final segura y ambientalmente responsable.',
    },
    {
      icon: 'category',
      image: '/web/planta-supervisor.jpg',
      title: 'Reclasificación de residuos',
      description: 'Evaluación y reclasificación según normativa vigente para una gestión eficiente y segura.',
    },
    {
      icon: 'biotech',
      image: '/web/campo-clasificacion.jpg',
      title: 'Caracterización de residuos sólidos',
      description: 'Muestreo y análisis en laboratorios acreditados para definir su clasificación y manejo adecuado.',
    },
    {
      icon: 'cleaning_services',
      image: '/web/saneamiento-manguera.jpg',
      title: 'Saneamiento ambiental',
      description: 'Limpieza industrial, manejo de aguas residuales, desinfección, control ambiental y gestión de lodos.',
    },
    {
      icon: 'eco',
      image: '/web/campo-supervision.jpg',
      title: 'Consultoría en gestión ambiental',
      description: 'Instrumentos ambientales, planes de manejo, auditorías, capacitaciones y asesoría técnica especializada.',
    },
  ],
  en: [
    {
      icon: 'local_shipping',
      image: '/web/camion-sin-difuminado.jpg',
      title: 'Green waste logistics',
      description: 'Collection, authorized transport and traceability of hazardous and non-hazardous waste.',
    },
    {
      icon: 'recycling',
      image: '/web/residuos-tambores-ppe.jpg',
      title: 'Waste treatment',
      description: 'Specialized solutions for the treatment of industrial, hospital and service waste.',
    },
    {
      icon: 'delete_sweep',
      image: '/web/panel-sin-difuminar.jpg',
      title: 'Final waste disposal',
      description: 'Authorized infrastructure for safe and environmentally responsible final disposal.',
    },
    {
      icon: 'category',
      image: '/web/planta-supervisor.jpg',
      title: 'Waste reclassification',
      description: 'Evaluation and reclassification according to current regulations for efficient and safe management.',
    },
    {
      icon: 'biotech',
      image: '/web/campo-clasificacion.jpg',
      title: 'Solid waste characterization',
      description: 'Sampling and analysis in accredited laboratories to define its classification and proper handling.',
    },
    {
      icon: 'cleaning_services',
      image: '/web/saneamiento-manguera.jpg',
      title: 'Environmental sanitation',
      description: 'Industrial cleaning, wastewater management, disinfection, environmental control and sludge management.',
    },
    {
      icon: 'eco',
      image: '/web/campo-supervision.jpg',
      title: 'Environmental management consulting',
      description: 'Environmental instruments, management plans, audits, training and specialized technical advisory.',
    },
  ],
  pt: [
    {
      icon: 'local_shipping',
      image: '/web/camion-sin-difuminado.jpg',
      title: 'Logística verde de resíduos',
      description: 'Coleta, transporte autorizado e rastreabilidade de resíduos perigosos e não perigosos.',
    },
    {
      icon: 'recycling',
      image: '/web/residuos-tambores-ppe.jpg',
      title: 'Tratamento de resíduos',
      description: 'Soluções especializadas para o tratamento de resíduos industriais, hospitalares e de serviços.',
    },
    {
      icon: 'delete_sweep',
      image: '/web/panel-sin-difuminar.jpg',
      title: 'Destinação final de resíduos',
      description: 'Infraestrutura autorizada para a destinação final segura e ambientalmente responsável.',
    },
    {
      icon: 'category',
      image: '/web/planta-supervisor.jpg',
      title: 'Reclassificação de resíduos',
      description: 'Avaliação e reclassificação conforme a regulamentação vigente para uma gestão eficiente e segura.',
    },
    {
      icon: 'biotech',
      image: '/web/campo-clasificacion.jpg',
      title: 'Caracterização de resíduos sólidos',
      description: 'Amostragem e análise em laboratórios acreditados para definir sua classificação e manejo adequado.',
    },
    {
      icon: 'cleaning_services',
      image: '/web/saneamiento-manguera.jpg',
      title: 'Saneamento ambiental',
      description: 'Limpeza industrial, manejo de águas residuais, desinfecção, controle ambiental e gestão de lodos.',
    },
    {
      icon: 'eco',
      image: '/web/campo-supervision.jpg',
      title: 'Consultoria em gestão ambiental',
      description: 'Instrumentos ambientais, planos de manejo, auditorias, capacitações e assessoria técnica especializada.',
    },
  ],
}

const sectoresNosotrosByLocale: Record<SupportedLocale, SectorItem[]> = {
  es: [
    { icon: 'factory', title: 'Sector Industrial', description: 'Optimizamos la eficiencia operativa al delegar la disposición final de desechos químicos y sólidos complejos, blindando a las empresas contra multas administrativas y mejorando su perfil de responsabilidad corporativa.' },
    { icon: '', title: 'Sector Minero', description: 'Gestionamos residuos peligrosos y metálicos, evitando sanciones de la OEFA y asegurando la continuidad de la licencia social para operar.' },
    { icon: 'medical_services', title: 'Sector Salud', description: 'Aseguramos el manejo riguroso de residuos biocontaminados y especiales bajo estrictas normas de bioseguridad, permitiendo que clínicas y hospitales superen con éxito las auditorías de SUSALUD y DIGESA.' },
    { icon: 'agriculture', title: 'Sector Agroindustrial', description: 'Optimizamos la eficiencia operativa al delegar la disposición final de desechos químicos y sólidos complejos, blindando a las empresas contra multas administrativas y mejorando su perfil de responsabilidad corporativa.' },
  ],
  en: [
    { icon: 'factory', title: 'Industrial Sector', description: 'We optimize operational efficiency by delegating the final disposal of complex chemical and solid waste, shielding companies against administrative fines and improving their corporate responsibility profile.' },
    { icon: '', title: 'Mining Sector', description: 'We manage hazardous and metallic waste, avoiding OEFA sanctions and ensuring the continuity of the social license to operate.' },
    { icon: 'medical_services', title: 'Healthcare Sector', description: 'We ensure rigorous management of bio-contaminated and special waste under strict biosafety standards, allowing clinics and hospitals to successfully pass SUSALUD and DIGESA audits.' },
    { icon: 'agriculture', title: 'Agro-industrial Sector', description: 'We optimize operational efficiency by delegating the final disposal of complex chemical and solid waste, shielding companies against administrative fines and improving their corporate responsibility profile.' },
  ],
  pt: [
    { icon: 'factory', title: 'Setor Industrial', description: 'Otimizamos a eficiência operacional ao delegar a disposição final de resíduos químicos e sólidos complexos, blindando as empresas contra multas administrativas e melhorando seu perfil de responsabilidade corporativa.' },
    { icon: '', title: 'Setor Mineração', description: 'Gerenciamos resíduos perigosos e metálicos, evitando sanções da OEFA e assegurando a continuidade da licença social para operar.' },
    { icon: 'medical_services', title: 'Setor Saúde', description: 'Asseguramos o manejo rigoroso de resíduos biocontaminados e especiais sob rigorosas normas de biossegurança, permitindo que clínicas e hospitais superem com sucesso as auditorias da SUSALUD e DIGESA.' },
    { icon: 'agriculture', title: 'Setor Agroindustrial', description: 'Otimizamos a eficiência operacional ao delegar a disposição final de resíduos químicos e sólidos complexos, blindando as empresas contra multas administrativas e melhorando seu perfil de responsabilidade corporativa.' },
  ],
}

const valoresByLocale: Record<SupportedLocale, ValorItem[]> = {
  es: [
    { icon: 'verified_user', title: 'Ética y Honestidad', description: 'Integridad en cada decisión' },
    { icon: 'handshake', title: 'Responsabilidad', description: 'Cumplimos lo que prometemos' },
    { icon: 'memory', title: 'Tecnología e innovación', description: 'Mejora constante' },
    { icon: 'eco', title: 'Sostenibilidad', description: 'Crecimiento responsable' },
    { icon: 'visibility', title: 'Transparencia', description: 'Comunicación directa' },
    { icon: 'volunteer_activism', title: 'Compromiso con el Cliente', description: 'Soluciones oportunas y atención personalizada.' },
  ],
  en: [
    { icon: 'verified_user', title: 'Ethics and Honesty', description: 'Integrity in every decision' },
    { icon: 'handshake', title: 'Responsibility', description: 'We deliver what we promise' },
    { icon: 'memory', title: 'Technology and Innovation', description: 'Constant improvement' },
    { icon: 'eco', title: 'Sustainability', description: 'Responsible growth' },
    { icon: 'visibility', title: 'Transparency', description: 'Direct communication' },
    { icon: 'volunteer_activism', title: 'Client Commitment', description: 'Timely solutions and personalized attention.' },
  ],
  pt: [
    { icon: 'verified_user', title: 'Ética e Honestidade', description: 'Integridade em cada decisão' },
    { icon: 'handshake', title: 'Responsabilidade', description: 'Cumprimos o que prometemos' },
    { icon: 'memory', title: 'Tecnologia e Inovação', description: 'Melhoria constante' },
    { icon: 'eco', title: 'Sustentabilidade', description: 'Crescimento responsável' },
    { icon: 'visibility', title: 'Transparência', description: 'Comunicação direta' },
    { icon: 'volunteer_activism', title: 'Compromisso com o Cliente', description: 'Soluções oportunas e atendimento personalizado.' },
  ],
}

const faqItemsByLocale: Record<SupportedLocale, FAQItem[]> = {
  es: [
    { question: '¿Cuentan con autorización del MINAM para gestionar residuos peligrosos y no peligrosos?', answer: 'Sí. Somos una Empresa Operadora de Residuos Sólidos (EO-RS) autorizada por el MINAM para realizar operaciones de gestión de residuos peligrosos y no peligrosos, conforme al alcance de nuestro Registro Autoritativo.', open: true },
    { question: '¿Realizan recolección y transporte de residuos peligrosos en Piura, Paita y Talara?', answer: 'Sí. Brindamos servicios de recolección y transporte de residuos peligrosos y no peligrosos para empresas industriales, pesqueras, mineras, agroindustriales y establecimientos de salud.' },
    { question: '¿Cuentan con infraestructura autorizada para tratamiento y disposición final de residuos?', answer: 'Sí. Contamos con una ampliación de nuestro Registro Autoritativo del MINAM para infraestructura de tratamiento y disposición final de residuos, conforme a las operaciones y tipos de residuos autorizados.' },
    { question: '¿Realizan limpieza de pozas, succión y transporte de aguas residuales en Piura?', answer: 'Sí. Ofrecemos servicios de saneamiento ambiental, limpieza y mantenimiento de pozas, succión, transporte y gestión para disposición final de aguas residuales no peligrosas.' },
    { question: '¿Realizan estudios de caracterización de residuos sólidos industriales y mineros?', answer: 'Sí. Desarrollamos estudios de caracterización mediante evaluación técnica, muestreo y ensayos en laboratorios acreditados, según los parámetros requeridos.' },
    { question: '¿Brindan asesoría para la reclasificación de residuos peligrosos ante el MINAM?', answer: 'Sí. Elaboramos expedientes técnicos de reclasificación mediante evaluaciones, muestreos, ensayos de laboratorio y sustento normativo para su presentación ante la autoridad competente.' },
    { question: '¿Gestionan residuos hospitalarios y biocontaminados?', answer: 'Sí. Brindamos soluciones especializadas para la recolección, transporte y gestión de residuos hospitalarios y biocontaminados, conforme a las autorizaciones correspondientes.' },
    { question: '¿Entregan certificados y documentos de trazabilidad para auditorías ambientales?', answer: 'Sí. Proporcionamos la documentación correspondiente a los servicios ejecutados, incluyendo registros y constancias aplicables que respaldan la trazabilidad y el cumplimiento ambiental.' },
    { question: '¿Atienden empresas fuera de Piura?', answer: 'Sí. Brindamos servicios de gestión ambiental y residuos sólidos en diferentes regiones del Perú, según el alcance autorizado, las características del residuo y la disponibilidad operativa.' },
    { question: '¿Cuáles son las sedes de Azul Sostenible a nivel nacional?', answer: 'Azul Sostenible cuenta con presencia estratégica en tres regiones del Perú: Piura, Lima y Amazonas, donde desarrolla operaciones y proyectos de infraestructura ambiental para la gestión, tratamiento y disposición final de residuos sólidos peligrosos y no peligrosos.' },
  ],
  en: [
    { question: 'Do you have MINAM authorization to manage hazardous and non-hazardous waste?', answer: 'Yes. We are a Solid Waste Operating Company (EO-RS) authorized by MINAM to carry out hazardous and non-hazardous waste management operations, in accordance with the scope of our Authoritative Registry.', open: true },
    { question: 'Do you collect and transport hazardous waste in Piura, Paita and Talara?', answer: 'Yes. We provide collection and transport services for hazardous and non-hazardous waste to industrial, fishing, mining, agro-industrial companies and healthcare facilities.' },
    { question: 'Do you have authorized infrastructure for waste treatment and final disposal?', answer: 'Yes. We have an extension of our MINAM Authoritative Registry for waste treatment and final disposal infrastructure, in accordance with the authorized operations and waste types.' },
    { question: 'Do you clean ponds and suction and transport wastewater in Piura?', answer: 'Yes. We offer environmental sanitation services, pond cleaning and maintenance, suction, transport and management for the final disposal of non-hazardous wastewater.' },
    { question: 'Do you carry out characterization studies of industrial and mining solid waste?', answer: 'Yes. We develop characterization studies through technical evaluation, sampling and testing in accredited laboratories, according to the required parameters.' },
    { question: 'Do you provide advisory for the reclassification of hazardous waste before MINAM?', answer: 'Yes. We prepare technical reclassification files through evaluations, sampling, laboratory tests and regulatory support for submission to the competent authority.' },
    { question: 'Do you manage hospital and biohazardous waste?', answer: 'Yes. We provide specialized solutions for the collection, transport and management of hospital and biohazardous waste, in accordance with the corresponding authorizations.' },
    { question: 'Do you provide certificates and traceability documents for environmental audits?', answer: 'Yes. We provide the documentation corresponding to the services executed, including applicable records and certificates that support traceability and environmental compliance.' },
    { question: 'Do you serve companies outside Piura?', answer: 'Yes. We provide environmental management and solid waste services in different regions of Peru, according to the authorized scope, the characteristics of the waste and operational availability.' },
    { question: 'What are Azul Sostenible offices nationwide?', answer: 'Azul Sostenible has a strategic presence in three regions of Peru: Piura, Lima and Amazonas, where it develops operations and environmental infrastructure projects for the management, treatment and final disposal of hazardous and non-hazardous solid waste.' },
  ],
  pt: [
    { question: 'Vocês contam com autorização do MINAM para gerenciar resíduos perigosos e não perigosos?', answer: 'Sim. Somos uma Empresa Operadora de Resíduos Sólidos (EO-RS) autorizada pelo MINAM para realizar operações de gestão de resíduos perigosos e não perigosos, conforme o escopo do nosso Registro Autoritativo.', open: true },
    { question: 'Vocês realizam coleta e transporte de resíduos perigosos em Piura, Paita e Talara?', answer: 'Sim. Oferecemos serviços de coleta e transporte de resíduos perigosos e não perigosos para empresas industriais, pesqueiras, mineradoras, agroindustriais e estabelecimentos de saúde.' },
    { question: 'Vocês contam com infraestrutura autorizada para tratamento e destinação final de resíduos?', answer: 'Sim. Contamos com uma ampliação do nosso Registro Autoritativo do MINAM para infraestrutura de tratamento e destinação final de resíduos, conforme as operações e tipos de resíduos autorizados.' },
    { question: 'Vocês realizam limpeza de lagoas, sucção e transporte de águas residuais em Piura?', answer: 'Sim. Oferecemos serviços de saneamento ambiental, limpeza e manutenção de lagoas, sucção, transporte e gestão para destinação final de águas residuais não perigosas.' },
    { question: 'Vocês realizam estudos de caracterização de resíduos sólidos industriais e mineradores?', answer: 'Sim. Desenvolvemos estudos de caracterização mediante avaliação técnica, amostragem e ensaios em laboratórios acreditados, segundo os parâmetros exigidos.' },
    { question: 'Vocês oferecem assessoria para a reclassificação de resíduos perigosos perante o MINAM?', answer: 'Sim. Elaboramos dossiês técnicos de reclassificação mediante avaliações, amostragens, ensaios de laboratório e fundamentação normativa para sua apresentação à autoridade competente.' },
    { question: 'Vocês gerenciam resíduos hospitalares e biocontaminados?', answer: 'Sim. Oferecemos soluções especializadas para a coleta, transporte e gestão de resíduos hospitalares e biocontaminados, conforme as autorizações correspondentes.' },
    { question: 'Vocês entregam certificados e documentos de rastreabilidade para auditorias ambientais?', answer: 'Sim. Fornecemos a documentação correspondente aos serviços executados, incluindo registros e constâncias aplicáveis que respaldam a rastreabilidade e o cumprimento ambiental.' },
    { question: 'Vocês atendem empresas fora de Piura?', answer: 'Sim. Oferecemos serviços de gestão ambiental e resíduos sólidos em diferentes regiões do Peru, segundo o escopo autorizado, as características do resíduo e a disponibilidade operacional.' },
    { question: 'Quais são as sedes da Azul Sostenible a nível nacional?', answer: 'A Azul Sostenible conta com presença estratégica em três regiões do Peru: Piura, Lima e Amazonas, onde desenvolve operações e projetos de infraestrutura ambiental para a gestão, tratamento e destinação final de resíduos sólidos perigosos e não perigosos.' },
  ],
}

export const getChecklistItems = (locale: SupportedLocale): ChecklistItem[] =>
  checklistItemsByLocale[locale].length > 0 ? checklistItemsByLocale[locale] : checklistItemsByLocale.es

export const getServiceCards = (locale: SupportedLocale): ServiceCard[] =>
  serviceCardsByLocale[locale].length > 0 ? serviceCardsByLocale[locale] : serviceCardsByLocale.es

export const getSectoresNosotros = (locale: SupportedLocale): SectorItem[] =>
  sectoresNosotrosByLocale[locale].length > 0 ? sectoresNosotrosByLocale[locale] : sectoresNosotrosByLocale.es

export const getValores = (locale: SupportedLocale): ValorItem[] =>
  valoresByLocale[locale].length > 0 ? valoresByLocale[locale] : valoresByLocale.es

export const getFaqItems = (locale: SupportedLocale): FAQItem[] =>
  faqItemsByLocale[locale].length > 0 ? faqItemsByLocale[locale] : faqItemsByLocale.es

// Backward-compat — remove after Phase 3
export const checklistItems = checklistItemsByLocale.es
export const serviceCards = serviceCardsByLocale.es
export const sectoresNosotros = sectoresNosotrosByLocale.es
export const valores = valoresByLocale.es
export const faqItems = faqItemsByLocale.es
