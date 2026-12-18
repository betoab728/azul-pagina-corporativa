import type { SupportedLocale } from '../i18n/utils'

export interface ConsultoriaContent {
  hero: {
    eyebrow: string
    titleLine1: string
    titleLine2: string
    titleHighlight: string
    ctaPrimary: string
    ctaSecondary: string
  }
  queEs: {
    titleBefore: string
    titleHighlight: string
    description: string
    bullets: { icon: string; title: string; description: string }[]
  }
  servicios: {
    title: string
    titleHighlight: string
    description: string
    items: { icon: string; tone: 'green' | 'blue'; title: string; description: string }[]
  }
  gana: {
    title: string
    titleHighlight: string
    description: string
    items: { icon: string; title: string; description: string }[]
  }
  why: {
    title: string
    titleHighlight: string
    items: { icon: string; title: string; description: string }[]
    statValue: string
    statTitle: string
    statDescription: string
  }
}

const contentByLocale: Record<SupportedLocale, ConsultoriaContent | null> = {
  es: {
    hero: {
      eyebrow: 'CONSULTORÍA AMBIENTAL',
      titleLine1: 'Soluciones',
      titleLine2: 'para una gestión',
      titleHighlight: 'ambiental responsable',
      ctaPrimary: 'Solicitar asesoría',
      ctaSecondary: 'Ver servicios',
    },
    queEs: {
      titleBefore: '¿Qué es la consultoría en gestión',
      titleHighlight: 'ambiental?',
      description: 'Brindamos asesoría especializada para ayudar a las empresas a cumplir con la normativa ambiental, prevenir riesgos y fortalecer su desempeño sostenible.',
      bullets: [
        { icon: 'verified_user', title: 'Cumplimiento normativo', description: 'Evita sanciones y asegura tu operación.' },
        { icon: 'bar_chart', title: 'Mejora continua', description: 'Identificamos oportunidades de eficiencia ambiental.' },
        { icon: 'groups', title: 'Acompañamiento especializado', description: 'Soluciones a la medida de tu sector.' },
      ],
    },
    servicios: {
      title: '¿Qué servicios',
      titleHighlight: 'realizamos?',
      description: 'Brindamos soluciones integrales para una gestión ambiental responsable y un cumplimiento normativo eficiente.',
      items: [
        { icon: 'description', tone: 'green', title: 'Elaboración de PMMRS', description: 'Planes de Minimización y Manejo de Residuos Sólidos No Municipales.' },
        { icon: 'fact_check', tone: 'blue', title: 'Diagnóstico de Gestión Ambiental', description: 'Evaluación de cumplimiento, identificación de brechas y oportunidades de mejora.' },
        { icon: 'school', tone: 'blue', title: 'Capacitación en Gestión Ambiental', description: 'Manejo de residuos, obligaciones ambientales y buenas prácticas.' },
        { icon: 'health_and_safety', tone: 'green', title: 'Capacitación en Seguridad y Salud en el Trabajo', description: 'Prevención de riesgos laborales y procedimientos seguros.' },
        { icon: 'eco', tone: 'blue', title: 'Elaboración de Planes de Sostenibilidad', description: 'Estrategias ambientales, economía circular e indicadores ESG.' },
        { icon: 'settings', tone: 'blue', title: 'Otros servicios de consultoría', description: 'Auditorías internas, asesoría técnica ambiental y acompañamiento ante fiscalizaciones.' },
      ],
    },
    gana: {
      title: '¿Qué gana',
      titleHighlight: 'tu empresa?',
      description: 'Nuestros servicios generan valor real al optimizar la gestión ambiental, reducir riesgos y fortalecer la sostenibilidad de tu organización.',
      items: [
        { icon: 'description', title: 'Cumplimiento normativo', description: 'Evita sanciones y mantén tu operación alineada a la legislación ambiental y de seguridad y salud en el trabajo.' },
        { icon: 'savings', title: 'Ahorro de costos', description: 'Optimiza el manejo de residuos y recursos, reduciendo gastos innecesarios y mejorando la eficiencia operativa.' },
        { icon: 'trending_up', title: 'Gestión más eficiente', description: 'Identifica oportunidades de mejora y fortalece tus procesos ambientales y de seguridad.' },
        { icon: 'verified_user', title: 'Menores riesgos ambientales y laborales', description: 'Previene incidentes, minimiza impactos ambientales y garantiza condiciones seguras para tu equipo.' },
        { icon: 'eco', title: 'Reputación y sostenibilidad', description: 'Demuestra tu compromiso ambiental, mejora tu imagen corporativa y avanza hacia un modelo de negocio más sostenible.' },
      ],
    },
    why: {
      title: '¿Por qué trabajar',
      titleHighlight: 'con nosotros?',
      items: [
        { icon: 'groups', title: 'Experiencia especializada', description: 'Contamos con un equipo multidisciplinario con amplia experiencia en gestión ambiental y normativa vigente.' },
        { icon: 'verified_user', title: 'Cumplimiento garantizado', description: 'Te ayudamos a prevenir sanciones y mantener tu operación alineada a la normativa ambiental.' },
        { icon: 'support_agent', title: 'Acompañamiento continuo', description: 'Brindamos asesoría permanente en cada etapa, desde la planificación hasta la implementación.' },
        { icon: 'settings', title: 'Soluciones a medida', description: 'Diseñamos estrategias adaptadas a la realidad y objetivos de tu empresa.' },
        { icon: 'trending_up', title: 'Mayor eficiencia operativa', description: 'Optimizamos tus procesos ambientales, reduciendo costos y riesgos.' },
        { icon: 'eco', title: 'Compromiso con la sostenibilidad', description: 'Contribuimos al desarrollo responsable de tu empresa a través de prácticas innovadoras y enfoque en resultados.' },
      ],
      statValue: '100%',
      statTitle: 'Empresas que nos recomiendan',
      statDescription: 'Confían en nuestra experiencia y compromiso.',
    },
  },
  en: {
    hero: {
      eyebrow: 'ENVIRONMENTAL CONSULTING',
      titleLine1: 'Solutions',
      titleLine2: 'for responsible',
      titleHighlight: 'environmental management',
      ctaPrimary: 'Request advisory',
      ctaSecondary: 'See services',
    },
    queEs: {
      titleBefore: 'What is environmental management',
      titleHighlight: 'consulting?',
      description: 'We provide specialized advisory to help companies comply with environmental regulations, prevent risks and strengthen their sustainable performance.',
      bullets: [
        { icon: 'verified_user', title: 'Regulatory compliance', description: 'Avoid sanctions and secure your operation.' },
        { icon: 'bar_chart', title: 'Continuous improvement', description: 'We identify environmental efficiency opportunities.' },
        { icon: 'groups', title: 'Specialized support', description: 'Solutions tailored to your sector.' },
      ],
    },
    servicios: {
      title: 'What services do we',
      titleHighlight: 'provide?',
      description: 'We provide comprehensive solutions for responsible environmental management and efficient regulatory compliance.',
      items: [
        { icon: 'description', tone: 'green', title: 'Preparation of PMMRS', description: 'Minimization and Management Plans for Non-Municipal Solid Waste.' },
        { icon: 'fact_check', tone: 'blue', title: 'Environmental Management Diagnosis', description: 'Compliance assessment, identification of gaps and improvement opportunities.' },
        { icon: 'school', tone: 'blue', title: 'Environmental Management Training', description: 'Waste handling, environmental obligations and good practices.' },
        { icon: 'health_and_safety', tone: 'green', title: 'Occupational Safety and Health Training', description: 'Prevention of occupational risks and safe procedures.' },
        { icon: 'eco', tone: 'blue', title: 'Preparation of Sustainability Plans', description: 'Environmental strategies, circular economy and ESG indicators.' },
        { icon: 'settings', tone: 'blue', title: 'Other consulting services', description: 'Internal audits, environmental technical advisory and support during inspections.' },
      ],
    },
    gana: {
      title: 'What does your company',
      titleHighlight: 'gain?',
      description: 'Our services generate real value by optimizing environmental management, reducing risks and strengthening your organization sustainability.',
      items: [
        { icon: 'description', title: 'Regulatory compliance', description: 'Avoid sanctions and keep your operation aligned with environmental and occupational safety and health legislation.' },
        { icon: 'savings', title: 'Cost savings', description: 'Optimize waste and resource handling, reducing unnecessary expenses and improving operational efficiency.' },
        { icon: 'trending_up', title: 'More efficient management', description: 'Identify improvement opportunities and strengthen your environmental and safety processes.' },
        { icon: 'verified_user', title: 'Lower environmental and labor risks', description: 'Prevent incidents, minimize environmental impacts and guarantee safe conditions for your team.' },
        { icon: 'eco', title: 'Reputation and sustainability', description: 'Demonstrate your environmental commitment, improve your corporate image and move towards a more sustainable business model.' },
      ],
    },
    why: {
      title: 'Why work',
      titleHighlight: 'with us?',
      items: [
        { icon: 'groups', title: 'Specialized experience', description: 'We have a multidisciplinary team with extensive experience in environmental management and current regulations.' },
        { icon: 'verified_user', title: 'Guaranteed compliance', description: 'We help you prevent sanctions and keep your operation aligned with environmental regulations.' },
        { icon: 'support_agent', title: 'Continuous support', description: 'We provide ongoing advisory at every stage, from planning to implementation.' },
        { icon: 'settings', title: 'Tailored solutions', description: 'We design strategies adapted to your company reality and objectives.' },
        { icon: 'trending_up', title: 'Greater operational efficiency', description: 'We optimize your environmental processes, reducing costs and risks.' },
        { icon: 'eco', title: 'Commitment to sustainability', description: 'We contribute to the responsible development of your company through innovative practices and a results-oriented approach.' },
      ],
      statValue: '100%',
      statTitle: 'Companies that recommend us',
      statDescription: 'They trust our experience and commitment.',
    },
  },
  pt: {
    hero: {
      eyebrow: 'CONSULTORIA AMBIENTAL',
      titleLine1: 'Soluções',
      titleLine2: 'para uma gestão',
      titleHighlight: 'ambiental responsável',
      ctaPrimary: 'Solicitar assessoria',
      ctaSecondary: 'Ver serviços',
    },
    queEs: {
      titleBefore: 'O que é a consultoria em gestão',
      titleHighlight: 'ambiental?',
      description: 'Oferecemos assessoria especializada para ajudar as empresas a cumprir a legislação ambiental, prevenir riscos e fortalecer seu desempenho sustentável.',
      bullets: [
        { icon: 'verified_user', title: 'Cumprimento normativo', description: 'Evite sanções e assegure sua operação.' },
        { icon: 'bar_chart', title: 'Melhoria contínua', description: 'Identificamos oportunidades de eficiência ambiental.' },
        { icon: 'groups', title: 'Acompanhamento especializado', description: 'Soluções sob medida para o seu setor.' },
      ],
    },
    servicios: {
      title: 'Quais serviços',
      titleHighlight: 'realizamos?',
      description: 'Oferecemos soluções integrais para uma gestão ambiental responsável e um cumprimento normativo eficiente.',
      items: [
        { icon: 'description', tone: 'green', title: 'Elaboração de PMMRS', description: 'Planos de Minimização e Manejo de Resíduos Sólidos Não Municipais.' },
        { icon: 'fact_check', tone: 'blue', title: 'Diagnóstico de Gestão Ambiental', description: 'Avaliação de cumprimento, identificação de lacunas e oportunidades de melhoria.' },
        { icon: 'school', tone: 'blue', title: 'Capacitação em Gestão Ambiental', description: 'Manejo de resíduos, obrigações ambientais e boas práticas.' },
        { icon: 'health_and_safety', tone: 'green', title: 'Capacitação em Segurança e Saúde no Trabalho', description: 'Prevenção de riscos laborais e procedimentos seguros.' },
        { icon: 'eco', tone: 'blue', title: 'Elaboração de Planos de Sustentabilidade', description: 'Estratégias ambientais, economia circular e indicadores ESG.' },
        { icon: 'settings', tone: 'blue', title: 'Outros serviços de consultoria', description: 'Auditorias internas, assessoria técnica ambiental e acompanhamento em fiscalizações.' },
      ],
    },
    gana: {
      title: 'O que sua empresa',
      titleHighlight: 'ganha?',
      description: 'Nossos serviços geram valor real ao otimizar a gestão ambiental, reduzir riscos e fortalecer a sustentabilidade da sua organização.',
      items: [
        { icon: 'description', title: 'Cumprimento normativo', description: 'Evite sanções e mantenha sua operação alinhada à legislação ambiental e de segurança e saúde no trabalho.' },
        { icon: 'savings', title: 'Economia de custos', description: 'Otimize o manejo de resíduos e recursos, reduzindo gastos desnecessários e melhorando a eficiência operativa.' },
        { icon: 'trending_up', title: 'Gestão mais eficiente', description: 'Identifique oportunidades de melhoria e fortaleça seus processos ambientais e de segurança.' },
        { icon: 'verified_user', title: 'Menores riscos ambientais e trabalhistas', description: 'Previna incidentes, minimize impactos ambientais e garanta condições seguras para sua equipe.' },
        { icon: 'eco', title: 'Reputação e sustentabilidade', description: 'Demonstre seu compromisso ambiental, melhore sua imagem corporativa e avance para um modelo de negócio mais sustentável.' },
      ],
    },
    why: {
      title: 'Por que trabalhar',
      titleHighlight: 'conosco?',
      items: [
        { icon: 'groups', title: 'Experiência especializada', description: 'Contamos com uma equipe multidisciplinar com ampla experiência em gestão ambiental e legislação vigente.' },
        { icon: 'verified_user', title: 'Cumprimento garantido', description: 'Ajudamos a prevenir sanções e a manter sua operação alinhada à legislação ambiental.' },
        { icon: 'support_agent', title: 'Acompanhamento contínuo', description: 'Oferecemos assessoria permanente em cada etapa, desde o planejamento até a implementação.' },
        { icon: 'settings', title: 'Soluções sob medida', description: 'Projetamos estratégias adaptadas à realidade e aos objetivos da sua empresa.' },
        { icon: 'trending_up', title: 'Maior eficiência operativa', description: 'Otimizamos seus processos ambientais, reduzindo custos e riscos.' },
        { icon: 'eco', title: 'Compromisso com a sustentabilidade', description: 'Contribuímos para o desenvolvimento responsável da sua empresa por meio de práticas inovadoras e foco em resultados.' },
      ],
      statValue: '100%',
      statTitle: 'Empresas que nos recomendam',
      statDescription: 'Confiam na nossa experiência e compromisso.',
    },
  },
}

export const getConsultoriaAmbiental = (locale: SupportedLocale): ConsultoriaContent =>
  contentByLocale[locale] ?? contentByLocale.es!
