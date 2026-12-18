import type { SupportedLocale } from '../i18n/utils'

export interface DropdownItem {
  label: string
  href: string
}

export interface NavItem {
  key?: string
  label: string
  href: string
  dropdown?: DropdownItem[]
}

const mainNavByLocale: Record<SupportedLocale, NavItem[]> = {
  es: [
    { key: 'home', label: 'Inicio', href: '/' },
    { label: 'Nosotros', href: '/nosotros' },
    {
      key: 'services',
      label: 'Servicios',
      href: '#servicios',
      dropdown: [
        { label: 'Tarifa Plana Ambiental', href: '/servicios/tarifa-plana' },
        { label: 'Reclasificación de Residuos Peligrosos', href: '/servicios/reclasificacion-de-residuos' },
        { label: 'Caracterización de Residuos Sólidos', href: '/servicios/caracterizacion-de-residuos' },
        { label: 'Disposición final de residuos peligrosos y no peligrosos', href: '/servicios/disposicion-final' },
        { label: 'Tratamiento y disposición final de biocontaminados', href: '/servicios/tratamiento-biocontaminados' },
        { label: 'Saneamiento ambiental', href: '/servicios/saneamiento-ambiental' },
        { label: 'Logística verde de residuos', href: '/servicios/logistica-verde' },
        { label: 'Consultoría ambiental', href: '/servicios/consultoria-ambiental' },
      ],
    },
    { label: 'Acreditaciones', href: '/acreditaciones' },
    { label: 'Infraestructura', href: '/infraestructura' },
    { label: 'Proyectos', href: '/proyectos' },
    {
      key: 'resources',
      label: 'Recursos',
      href: '/recursos',
      dropdown: [
        { label: 'Software de Trazabilidad', href: '/servicios/software-trazabilidad' },
      ],
    },
    { label: 'Contacto', href: '/contacto' },
    { label: 'Inversionistas', href: '/inversionistas' },
    { label: 'Blog', href: '/blog' },
  ],
  en: [
    { key: 'home', label: 'Home', href: '/en/' },
    { label: 'About Us', href: '/en/nosotros' },
    {
      key: 'services',
      label: 'Services',
      href: '#servicios',
      dropdown: [
        { label: 'Environmental Flat Rate', href: '/en/servicios/tarifa-plana' },
        { label: 'Hazardous Waste Reclassification', href: '/en/servicios/reclasificacion-de-residuos' },
        { label: 'Solid Waste Characterization', href: '/en/servicios/caracterizacion-de-residuos' },
        { label: 'Final disposal of hazardous and non-hazardous waste', href: '/en/servicios/disposicion-final' },
        { label: 'Treatment and final disposal of biohazardous waste', href: '/en/servicios/tratamiento-biocontaminados' },
        { label: 'Environmental sanitation', href: '/en/servicios/saneamiento-ambiental' },
        { label: 'Green waste logistics', href: '/en/servicios/logistica-verde' },
        { label: 'Environmental consulting', href: '/en/servicios/consultoria-ambiental' },
      ],
    },
    { label: 'Accreditations', href: '/en/acreditaciones' },
    { label: 'Infrastructure', href: '/en/infraestructura' },
    { label: 'Projects', href: '/en/proyectos' },
    {
      key: 'resources',
      label: 'Resources',
      href: '/en/recursos',
      dropdown: [
        { label: 'Traceability Software', href: '/en/servicios/software-trazabilidad' },
      ],
    },
    { label: 'Contact', href: '/en/contacto' },
    { label: 'Investors', href: '/en/inversionistas' },
    { label: 'Blog', href: '/blog' },
  ],
  pt: [
    { key: 'home', label: 'Início', href: '/pt/' },
    { label: 'Sobre nós', href: '/pt/nosotros' },
    {
      key: 'services',
      label: 'Serviços',
      href: '#servicios',
      dropdown: [
        { label: 'Tarifa Plana Ambiental', href: '/pt/servicios/tarifa-plana' },
        { label: 'Reclassificação de Resíduos Perigosos', href: '/pt/servicios/reclasificacion-de-residuos' },
        { label: 'Caracterização de Resíduos Sólidos', href: '/pt/servicios/caracterizacion-de-residuos' },
        { label: 'Destinação final de resíduos perigosos e não perigosos', href: '/pt/servicios/disposicion-final' },
        { label: 'Tratamento e destinação final de biocontaminados', href: '/pt/servicios/tratamiento-biocontaminados' },
        { label: 'Saneamento ambiental', href: '/pt/servicios/saneamiento-ambiental' },
        { label: 'Logística verde de resíduos', href: '/pt/servicios/logistica-verde' },
        { label: 'Consultoria ambiental', href: '/pt/servicios/consultoria-ambiental' },
      ],
    },
    { label: 'Acreditações', href: '/pt/acreditaciones' },
    { label: 'Infraestrutura', href: '/pt/infraestructura' },
    { label: 'Projetos', href: '/pt/proyectos' },
    {
      key: 'resources',
      label: 'Recursos',
      href: '/pt/recursos',
      dropdown: [
        { label: 'Software de Rastreabilidade', href: '/pt/servicios/software-trazabilidad' },
      ],
    },
    { label: 'Contato', href: '/pt/contacto' },
    { label: 'Investidores', href: '/pt/inversionistas' },
    { label: 'Blog', href: '/blog' },
  ],
}

export const getMainNav = (locale: SupportedLocale): NavItem[] =>
  mainNavByLocale[locale].length > 0 ? mainNavByLocale[locale] : mainNavByLocale.es

// Backward-compat — remove after Phase 3
export const mainNav = mainNavByLocale.es
