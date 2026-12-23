// ═══════════════════════════════════════════════════════════════════════
// ActuaYa — Fuente Centralizada de Contenido Comercial B2B (Landing + SSG)
// ═══════════════════════════════════════════════════════════════════════
// Edita ÚNICAMENTE este archivo para:
//   1. Actualizar WhatsApp comercial, correo o cobertura (CONTACT_CONFIG)
//   2. Activar nuevos nichos o editar textos por sector (SECTORS_DATA)
//   3. Ajustar titulares, comparativa, 3 capas, recorrido Escritorio+Móvil,
//      implementación en 4 pasos, escenarios de impacto o FAQs.
//
// Al ejecutar `npm run build`, el pre-renderizador estático (SSG) lee este
// mismo archivo para generar el HTML y las etiquetas Open Graph de `/` y de
// cada `/sectores/:slug`.

export type SectorStatus = 'disponible' | 'en-despliegue' | 'proximamente';

export interface HeroPreviewMetric {
  label: string;
  value: string;
  trend: string;
  tone: 'green' | 'purple' | 'amber';
}

export interface HeroPreviewItem {
  code: string;
  title: string;
  meta: string;
  badge: string;
  badgeTone: 'green' | 'purple' | 'amber' | 'slate';
}

export interface HeroPreviewData {
  boardTitle: string;
  boardSubtitle: string;
  metrics: HeroPreviewMetric[];
  items: HeroPreviewItem[];
  footerNote: string;
  syncedModule: string;
}

export interface SectorSolvedProblem {
  title: string;
  detail: string;
}

export interface SectorSyncFlowStep {
  phase: 'Escritorio' | 'Móvil' | 'Gerencia';
  icon: string;
  title: string;
  detail: string;
}

export interface SectorSuiteConnection {
  moduleName: string;
  benefit: string;
}

export interface SectorConfig {
  slug: string;
  aliases?: string[];
  name: string;
  shortName: string;
  icon: string;
  illustration: string;
  illustrationAlt: string;
  illustrationCaption: string;
  illustrationIcon: string;
  status: SectorStatus;
  statusLabel: string;
  focus: string;
  headline: string;
  subheadline: string;
  operationalProblem: string;
  desktopControlSummary: string;
  mobileReportSummary: string;
  quickHighlights: string[];
  solvedProblems: SectorSolvedProblem[];
  desktopMobileFlow: SectorSyncFlowStep[];
  features: string[];
  suiteConnections: SectorSuiteConnection[];
  ctaPrimary: string;
  ctaSecondary: string;
  whatsappMessage: string;
  seoTitle: string;
  seoDescription: string;
  heroPreview: HeroPreviewData;
}

export interface ComparisonPoint {
  area: string;
  traditional: string;
  actuaya: string;
}

export interface ArchitectureLayer {
  layerNumber: string;
  tag: string;
  title: string;
  description: string;
  items: string[];
  tone: 'navy' | 'orange' | 'slate';
  icon: string;
}

export interface TransversalModule {
  id: string;
  icon: string;
  name: string;
  tag: string;
  description: string;
  highlights: string[];
}

export interface DesktopMobilePhase {
  id: string;
  stepNumber: string;
  badge: string;
  title: string;
  summary: string;
  bullets: string[];
  // TODO: validar con captura real del producto si se desea reemplazar la maqueta vectorial
  screenshotDesktopUrl?: string;
  screenshotMobileUrl?: string;
  desktopMock: {
    windowTitle: string;
    contextTag: string;
    kpis: { label: string; value: string }[];
    rows: { code: string; task: string; owner: string; status: string; tone: 'navy' | 'orange' | 'green' }[];
  };
  mobileMock: {
    screenTitle: string;
    roleTag: string;
    activeCardTitle: string;
    activeCardMeta: string;
    checklist: { label: string; done: boolean }[];
    syncActionLabel: string;
  };
}

export interface ImplementationStep {
  number: string;
  icon: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface FitFilterConfig {
  yesTitle: string;
  yesSubtitle: string;
  yesPoints: string[];
  noTitle: string;
  noSubtitle: string;
  noPoints: string[];
}

export interface ImpactScenario {
  id: string;
  sectorContext: string;
  challenge: string;
  solution: string;
  expectedOutcome: string;
  validationNote?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface IntegrationFlow {
  id: string;
  triggerIcon: string;
  triggerLabel: string;
  triggerArea: string;
  resultIcon: string;
  resultLabel: string;
  resultArea: string;
}

// ───────────────────────────────────────────────────────────────────────
// 1. CONTACTO COMERCIAL Y CONFIGURACIÓN SEO GLOBAL
// ───────────────────────────────────────────────────────────────────────
export const CONTACT_CONFIG = {
  brandName: 'ActuaYa',
  domain: 'https://actuaya.co',
  ogImage: 'https://actuaya.co/assets/images/og-actuaya-b2b.png',
  whatsappNumber: '573212718350', // Código de país (57) + número sin espacios
  whatsappDisplay: '+57 321 271 8350',
  email: 'comercial@actuaya.co',
  location: 'Bucaramanga, Colombia — Cobertura nacional',
  defaultDemoMessage:
    'Hola equipo comercial de ActuaYa, quiero agendar una demostración personalizada para evaluar cómo aplica la plataforma a la operación de mi empresa.',
  defaultAdvisorMessage:
    'Hola equipo comercial de ActuaYa, quiero conversar con un consultor sobre la operación de mi empresa.',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encoded}`;
}

export const HOME_SEO = {
  title: 'ActuaYa — Sistema operativo B2B adaptado a la operación de tu sector',
  description:
    'Planifica en el escritorio, ejecuta en el móvil. Configuramos el flujo especializado de tu sector empresarial conectado con gestión administrativa e implementación acompañada.',
  ogTitle: 'ActuaYa — El sistema operativo adaptado a la forma en que trabaja tu sector',
  ogDescription:
    'Planifica en el escritorio, ejecuta en el móvil. Deja atrás la operación fragmentada entre Excel y chats con un módulo configurado para tu industria.',
} as const;

// ───────────────────────────────────────────────────────────────────────
// 2. NAVEGACIÓN Y HERO CONSULTIVO (BLOQUE 1)
// ───────────────────────────────────────────────────────────────────────
export const HEADER_NAV = {
  links: [
    { label: 'Sectores', fragment: 'sectores' },
    { label: 'Cómo funciona', fragment: 'como-funciona' },
    { label: 'Implementación', fragment: 'implementacion' },
    { label: 'Preguntas frecuentes', fragment: 'faq' },
  ],
  clientAccessLabel: 'Acceso clientes',
  clientAccessRoute: '/login',
  primaryCtaLabel: 'Solicitar demo para tu sector',
} as const;

export const HERO_CONTENT = {
  badge: 'Plataforma operativa B2B con implementación acompañada',
  title: 'El sistema operativo adaptado a la forma en que trabaja tu sector.',
  subtitle:
    'Planifica en el escritorio, ejecuta en el móvil. Unimos el flujo especializado de tu operación con la gestión administrativa y el acompañamiento de nuestro equipo.',
  ctaPrimary: 'Agendar demo personalizada',
  ctaSecondary: 'Ver cómo aplica a mi sector',
  executiveSummaryLinkLabel: 'Descargar resumen ejecutivo para tu equipo (1 pág.)',
  selectorEyebrow: 'Selecciona tu sector para ver cómo opera en escritorio y móvil:',
} as const;

// ───────────────────────────────────────────────────────────────────────
// 3. CATÁLOGO DE NICHOS / SECTORES EMPRESARIALES (BLOQUES 1 y 5)
// ───────────────────────────────────────────────────────────────────────
export const SECTORS_DATA: SectorConfig[] = [
  {
    slug: 'mantenimiento-de-equipos',
    aliases: [
      'mantenimiento-equipos',
      'operacion-mantenimiento',
      'climatizacion-y-mantenimiento',
    ],
    name: 'Operación, Mantenimiento de Equipos y Servicio Técnico',
    shortName: 'Mantenimiento de Equipos',
    icon: 'build_circle',
    illustration: '/assets/images/actuaya-hero-hvac.jpg',
    illustrationAlt: 'Operación de mantenimiento de equipos en escritorio y móvil con ActuaYa',
    illustrationCaption: 'Órdenes de trabajo, activos con QR y preventivos trazables',
    illustrationIcon: 'qr_code_scanner',
    status: 'disponible',
    statusLabel: 'Disponible hoy',
    focus:
      'Empresas de operación y mantenimiento técnico, maquinaria industrial y comercial, climatización, plantas eléctricas y cuadrillas en campo.',
    headline:
      'Coordina órdenes desde oficina y recibe informes técnicos cerrados desde el celular del técnico.',
    subheadline:
      'Centraliza hojas de vida por activo con código QR, cronogramas preventivos y evidencias en campo conectadas con costos reales y contratos.',
    operationalProblem:
      'Cuando la programación vive en Excel y la evidencia de campo queda dispersa en chats personales de WhatsApp, se vencen mantenimientos preventivos, se pierde el historial al rotar un técnico y facturar cada servicio tarda días.',
    desktopControlSummary:
      'Programación de órdenes, calendario de preventivos, asignación de técnicos, contratos e historial por equipo.',
    mobileReportSummary:
      'Escaneo QR del activo, checklist técnico, fotos de antes y después, repuestos usados, firma del cliente y PDF inmediato.',
    quickHighlights: [
      'Hoja de vida por equipo con QR',
      'Programación de preventivos y alertas',
      'Cierre móvil con fotos y firma',
      'Informe PDF institucional al instante',
    ],
    solvedProblems: [
      {
        title: 'Historial técnico perdido en chats',
        detail:
          'Cada equipo cuenta con código QR y hoja de vida propia: cualquier técnico o supervisor consulta intervenciones previas, repuestos y garantías en segundos.',
      },
      {
        title: 'Preventivos vencidos sin facturar',
        detail:
          'El calendario operativo alerta vencimientos por contrato o frecuencia para programar visitas a tiempo y sostener los ingresos recurrentes.',
      },
      {
        title: 'Informes manuales que frenan el cobro',
        detail:
          'Al firmar el cliente en el celular, el sistema estructura el acta o informe técnico en PDF con el logo de tu empresa listo para enviar.',
      },
      {
        title: 'Costos por servicio o contrato sin visibilidad',
        detail:
          'Registra tiempos, desplazamientos, insumos y repuestos por orden para conocer qué contratos dejan margen real.',
      },
    ],
    desktopMobileFlow: [
      {
        phase: 'Escritorio',
        icon: 'desktop_windows',
        title: 'Coordinación asigna y prioriza órdenes',
        detail:
          'Desde consola se agenda el preventivo o correctivo, se vincula el activo por cliente/sede y se asigna al técnico disponible.',
      },
      {
        phase: 'Móvil',
        icon: 'smartphone',
        title: 'El técnico ejecuta en sitio desde su celular',
        detail:
          'Escanea el QR del equipo, diligencia parámetros técnicos, adjunta fotos reales, registra insumos y recoge firma en pantalla.',
      },
      {
        phase: 'Gerencia',
        icon: 'monitoring',
        title: 'Control inmediato de cumplimiento y rentabilidad',
        detail:
          'La orden queda cerrada con PDF emitido y alimenta indicadores operativos, pendientes de garantía y flujo financiero.',
      },
    ],
    features: [
      'Hoja de vida por equipo con código QR e historial completo de intervenciones.',
      'Programación de mantenimientos preventivos y alertas de renovación por contrato.',
      'Órdenes de trabajo móviles con ficha técnica, fotografías y firma digital en sitio.',
      'Generación inmediata de informes técnicos en PDF con identidad de tu empresa.',
      'Trazabilidad de repuestos, garantías, tiempos por técnico y atención por sede.',
    ],
    suiteConnections: [
      {
        moduleName: 'Comercial / CRM',
        benefit: 'Conecta cotizaciones de correctivos, contratos anuales y seguimiento de renovaciones.',
      },
      {
        moduleName: 'Finanzas y Contabilidad',
        benefit: 'Cruza ingresos por orden o contrato frente a costos de repuestos y operación en campo.',
      },
      {
        moduleName: 'Proyectos',
        benefit: 'Controla montajes e instalaciones técnicas de varias etapas con hitos y responsables.',
      },
    ],
    ctaPrimary: 'Ver solución para Mantenimiento',
    ctaSecondary: 'Agendar demo del sector',
    whatsappMessage:
      'Hola equipo comercial de ActuaYa, dirijo una operación de mantenimiento / servicio técnico y quiero agendar una demo personalizada.',
    seoTitle: 'Software para Mantenimiento de Equipos y Servicio Técnico | ActuaYa B2B',
    seoDescription:
      'Planifica órdenes y preventivos en escritorio, ejecuta en campo desde el móvil con QR, fotos, firma e informe PDF inmediato. Solicita una demo consultiva.',
    heroPreview: {
      boardTitle: 'Consola Operativa · Mantenimiento y Campo',
      boardSubtitle: 'Sincronización en vivo entre coordinación y técnicos',
      metrics: [
        { label: 'Órdenes del día', value: 'Asignadas', trend: 'Por técnico y ruta', tone: 'green' },
        { label: 'Activos con QR', value: 'Trazables', trend: 'Hoja de vida activa', tone: 'purple' },
        { label: 'Preventivos', value: 'En alerta', trend: 'Ciclo controlado', tone: 'amber' },
      ],
      items: [
        {
          code: 'OT-1048',
          title: 'Preventivo Planta Eléctrica · Sede Clínica Norte',
          meta: 'Téc. asignado · QR verificado · Fotos y firma registradas en móvil',
          badge: 'Acta emitida',
          badgeTone: 'green',
        },
        {
          code: 'OT-1049',
          title: 'Correctivo sistema de enfriamiento · Bodega Central',
          meta: 'En ejecución en sitio · Repuesto vinculado a la orden',
          badge: 'En campo',
          badgeTone: 'purple',
        },
        {
          code: 'OT-1052',
          title: 'Cronograma trimestral · Contrato Corporativo',
          meta: 'Programado desde escritorio · Recordatorio enviado al cliente',
          badge: 'Programada',
          badgeTone: 'amber',
        },
      ],
      footerNote: 'Cierre en celular sincronizado con consola administrativa y finanzas',
      syncedModule: 'Conectado con Comercial, Proyectos y Finanzas',
    },
  },
  {
    slug: 'restaurantes-y-gastronomia',
    aliases: ['restaurantes', 'gastronomia'],
    name: 'Restaurantes y Operación Gastronómica',
    shortName: 'Restaurantes',
    icon: 'restaurant',
    illustration: '/assets/images/actuaya-sector-restaurantes.jpg',
    illustrationAlt: 'Operación de restaurantes con POS de mesas, menú QR y control gerencial ActuaYa',
    illustrationCaption: 'Salón, carta QR, turnos e insumos bajo una sola operación',
    illustrationIcon: 'restaurant_menu',
    status: 'disponible',
    statusLabel: 'Disponible hoy',
    focus:
      'Restaurantes de servicio a la mesa, cadenas gastronómicas, cafés y operaciones con salón, cocina y turnos rotativos.',
    headline:
      'Administra carta, costos, turnos e inventario en escritorio; agiliza salón y mesas en tiempo real.',
    subheadline:
      'Unifica POS gastronómico por mesas, menú digital QR actualizable al instante, programación de turnos y cierre de caja transparente.',
    operationalProblem:
      'Cuando las comandas, los cambios de precios en carta, el control de insumos y los cierres de turno se manejan por separado, aparecen descuadres diarios, demoras en servicio y pérdida silenciosa de margen.',
    desktopControlSummary:
      'Ingeniería de menú y precios, inventario de insumos, programación de turnos, cierres de caja y margen operativo.',
    mobileReportSummary:
      'Toma de pedidos en salón, estado de mesas en vivo, menú digital QR actualizado y novedades operativas del turno.',
    quickHighlights: [
      'POS gastronómico con plano de mesas',
      'Menú digital QR editable al instante',
      'Control de turnos de salón y cocina',
      'Insumos y cuadre diario conectado a caja',
    ],
    solvedProblems: [
      {
        title: 'Desconexión entre mesas, cocina y caja',
        detail:
          'El plano de mesas muestra cuentas abiertas, tiempos de atención, propinas y facturación sin papeles sueltos.',
      },
      {
        title: 'Cartas desactualizadas o platos agotados',
        detail:
          'Actualiza disponibilidad y precios desde administración y publícalos de inmediato en el menú digital QR.',
      },
      {
        title: 'Fugas de insumos sin responsable claro',
        detail:
          'Controla entradas, salidas y alertas de stock mínimo para evitar compras de urgencia y mermas invisibles.',
      },
      {
        title: 'Cierres nocturnos lentos y manuales',
        detail:
          'Consolida ventas por turno, medio de pago y productos de mayor rotación sin rehacer cuentas en Excel.',
      },
    ],
    desktopMobileFlow: [
      {
        phase: 'Escritorio',
        icon: 'desktop_windows',
        title: 'Administración configura carta, stock y turnos',
        detail:
          'Define precios, disponibilidad del día, niveles mínimos de inventario y turnos del personal de cocina y salón.',
      },
      {
        phase: 'Móvil',
        icon: 'smartphone',
        title: 'Atención ágil en mesas y punto de servicio',
        detail:
          'El equipo opera pedidos por mesa, consulta la carta QR vigente y registra cierres parciales sin fricción.',
      },
      {
        phase: 'Gerencia',
        icon: 'monitoring',
        title: 'Lectura diaria de ventas, caja y rotación',
        detail:
          'Gerencia revisa en tiempo real el corte del día, ticket promedio y alertas de reposición desde cualquier lugar.',
      },
    ],
    features: [
      'POS Restaurante con plano de mesas, cuentas divididas y gestión de propinas.',
      'Menú Digital QR sincronizado con catálogo y disponibilidad en vivo.',
      'Programación y seguimiento de turnos para personal de cocina y salón.',
      'Control de inventario operativo con alertas de stock mínimo.',
      'Reportes diarios de ventas, medios de pago y desempeño por jornada.',
    ],
    suiteConnections: [
      {
        moduleName: 'Finanzas y Contabilidad',
        benefit: 'Integra cierres diarios de caja con compras a proveedores, gastos fijos y flujo de efectivo.',
      },
      {
        moduleName: 'Productividad',
        benefit: 'Estandariza listas de apertura, alistamiento y cierre por responsable en cada turno.',
      },
      {
        moduleName: 'Marketing',
        benefit: 'Organiza campañas para fechas especiales, eventos corporativos y clientes recurrentes.',
      },
    ],
    ctaPrimary: 'Ver solución para Restaurantes',
    ctaSecondary: 'Agendar demo del sector',
    whatsappMessage:
      'Hola equipo comercial de ActuaYa, dirijo un restaurante / operación gastronómica y quiero agendar una demo personalizada.',
    seoTitle: 'Software Operativo para Restaurantes y Gastronomía | ActuaYa B2B',
    seoDescription:
      'Unifica POS de mesas, menú digital QR, turnos de personal, inventario y flujo financiero con implementación acompañada. Agenda una demo.',
    heroPreview: {
      boardTitle: 'Operación Gastronómica · Salón y Caja',
      boardSubtitle: 'POS de mesas, carta QR y turnos sincronizados',
      metrics: [
        { label: 'Plano de salón', value: 'En vivo', trend: 'Cuentas por mesa', tone: 'green' },
        { label: 'Carta QR', value: 'Sincronizada', trend: 'Precios al día', tone: 'purple' },
        { label: 'Insumos clave', value: 'Controlados', trend: 'Alertas activas', tone: 'amber' },
      ],
      items: [
        {
          code: 'SALÓN-01',
          title: 'Control de mesas activas y cuentas abiertas',
          meta: 'Comanda registrada · División de cuenta y propina configuradas',
          badge: 'En servicio',
          badgeTone: 'purple',
        },
        {
          code: 'CARTA-QR',
          title: 'Actualización inmediata de menú y disponibilidad',
          meta: 'Cambio aplicado desde escritorio · Visible al instante en QR',
          badge: 'Publicado',
          badgeTone: 'green',
        },
        {
          code: 'CIERRE',
          title: 'Consolidado de turno y cuadre por medio de pago',
          meta: 'Ventas, egresos de caja y rotación listos para gerencia',
          badge: 'Cuadrado',
          badgeTone: 'amber',
        },
      ],
      footerNote: 'Ventas de salón conectadas con inventario y flujo de caja',
      syncedModule: 'Conectado con Finanzas y Productividad',
    },
  },
  {
    slug: 'comercio-y-retail',
    aliases: ['retail', 'comercio'],
    name: 'Comercio, Distribuidoras y Retail',
    shortName: 'Comercio y Retail',
    icon: 'storefront',
    illustration: '/assets/images/actuaya-sector-retail.jpg',
    illustrationAlt: 'Operación de comercio y retail con punto de venta, catálogo e inventario ActuaYa',
    illustrationCaption: 'Mostrador, catálogo comercial e inventario sincronizados',
    illustrationIcon: 'point_of_sale',
    status: 'disponible',
    statusLabel: 'Disponible hoy',
    focus:
      'Comercios especializados, distribuidoras, almacenes técnicos y puntos de venta con inventario activo y atención comercial.',
    headline:
      'Controla compras, precios y existencias en oficina; vende, cotiza y descuenta inventario al instante.',
    subheadline:
      'Conecta punto de venta, catálogo cotizador, existencias reales y seguimiento comercial para evitar quiebres de stock y descuadres.',
    operationalProblem:
      'Vender en mostrador o por asesores comerciales sin descontar existencias en línea provoca ofrecer mercancía agotada, perder ventas por cotizaciones lentas y comprar inventario sin criterio de rotación.',
    desktopControlSummary:
      'Valorización de inventario, listas de precios, alertas de reposición, auditoría de caja y margen por línea.',
    mobileReportSummary:
      'Consulta rápida de stock y precios, envío de cotizaciones a clientes y registro ágil de ventas o entregas.',
    quickHighlights: [
      'POS ágil con múltiples medios de pago',
      'Descuento automático de existencias',
      'Catálogo y cotizador comercial',
      'Auditoría de caja y rotación real',
    ],
    solvedProblems: [
      {
        title: 'Quiebres de stock y compras a ciegas',
        detail:
          'Cada venta descuenta inventario al instante y activa alertas de mínimo en las referencias que realmente rotan.',
      },
      {
        title: 'Cotizaciones lentas que enfrían la venta',
        detail:
          'Tus asesores arman cotizaciones formales desde el catálogo actualizado listas para compartir con el cliente.',
      },
      {
        title: 'Descuadres entre mostrador y contabilidad',
        detail:
          'Registra ingresos, arqueos y movimientos por turno con trazabilidad clara por usuario y medio de pago.',
      },
    ],
    desktopMobileFlow: [
      {
        phase: 'Escritorio',
        icon: 'desktop_windows',
        title: 'Compras y administración estructuran catálogo y stock',
        detail:
          'Se cargan referencias, costos, márgenes objetivo y puntos de reorden por categoría o bodega.',
      },
      {
        phase: 'Móvil',
        icon: 'smartphone',
        title: 'Mostrador y asesores consultan, cotizan y cierran',
        detail:
          'Verifican unidades reales, atienden rápido en caja o envían propuesta formal sin depender de hojas sueltas.',
      },
      {
        phase: 'Gerencia',
        icon: 'monitoring',
        title: 'Visibilidad de rotación, caja y utilidad',
        detail:
          'Dirección identifica referencias líderes, capital inmovilizado y resultado financiero diario.',
      },
    ],
    features: [
      'Punto de venta (POS Retail) ágil con arqueo y auditoría de caja.',
      'Inventario en tiempo real con entradas, salidas y alertas de reposición.',
      'Catálogo comercial con cotizador listo para atención B2B y mostrador.',
      'Reportes de rotación por producto, categoría y jornada.',
    ],
    suiteConnections: [
      {
        moduleName: 'Comercial / CRM',
        benefit: 'Da seguimiento a cotizaciones enviadas, clientes mayoristas y recompras programadas.',
      },
      {
        moduleName: 'Finanzas y Contabilidad',
        benefit: 'Conecta ingresos de punto de venta con cuentas por pagar, gastos y rentabilidad neta.',
      },
    ],
    ctaPrimary: 'Ver solución para Comercio y Retail',
    ctaSecondary: 'Agendar demo del sector',
    whatsappMessage:
      'Hola equipo comercial de ActuaYa, dirijo una empresa comercial / retail y quiero agendar una demo personalizada.',
    seoTitle: 'Software Operativo para Comercio, Distribuidoras y Retail | ActuaYa B2B',
    seoDescription:
      'Integra punto de venta, inventario en tiempo real, cotizador comercial y finanzas con acompañamiento en la puesta en marcha.',
    heroPreview: {
      boardTitle: 'Operación Comercial · POS e Inventario',
      boardSubtitle: 'Existencias, cotizaciones y caja en una sola fuente',
      metrics: [
        { label: 'Caja y POS', value: 'Auditados', trend: 'Por turno y pago', tone: 'green' },
        { label: 'Inventario', value: 'En línea', trend: 'Descuento inmediato', tone: 'purple' },
        { label: 'Reposición', value: 'Preventiva', trend: 'Alertas de mínimo', tone: 'amber' },
      ],
      items: [
        {
          code: 'POS-904',
          title: 'Venta registrada con descuento automático de stock',
          meta: 'Comprobante emitido · Medio de pago conciliado en caja',
          badge: 'Conciliada',
          badgeTone: 'green',
        },
        {
          code: 'COT-218',
          title: 'Cotización comercial B2B enviada desde catálogo',
          meta: 'Vinculada a seguimiento en CRM · Stock verificado',
          badge: 'En seguimiento',
          badgeTone: 'purple',
        },
      ],
      footerNote: 'Sincronía directa entre mostrador, bodega y finanzas',
      syncedModule: 'Conectado con Comercial / CRM y Finanzas',
    },
  },
  {
    slug: 'inmobiliarias-y-propiedades',
    aliases: ['inmobiliarias', 'propiedades', 'administracion-propiedades'],
    name: 'Inmobiliarias y Administración de Propiedades',
    shortName: 'Inmobiliarias',
    icon: 'apartment',
    illustration: '/assets/images/actuaya-sector-inmobiliarias.jpg',
    illustrationAlt: 'Gestión inmobiliaria en escritorio y captación o entregas en móvil con ActuaYa',
    illustrationCaption: 'Inmuebles, contratos, actas de entrega y arreglos locativos',
    illustrationIcon: 'domain_verification',
    status: 'en-despliegue',
    statusLabel: 'Acceso anticipado',
    focus:
      'Inmobiliarias, administradoras de arriendos y gestores de activos inmobiliarios corporativos o residenciales.',
    headline:
      'Controla contratos, vencimientos y liquidaciones en oficina; documenta entregas y arreglos en móvil.',
    subheadline:
      'Ordena la relación entre propietarios, arrendatarios y proveedores de mantenimiento sin depender de decenas de hojas de cálculo.',
    operationalProblem:
      'Gestionar portafolios de inmuebles entre carpetas, Excels y conversaciones sueltas provoca olvidos en prórrogas o reajustes de canon, actas de entrega discutidas y tickets locativos sin trazabilidad.',
    desktopControlSummary:
      'Portafolio de inmuebles, contratos, alertas de renovación e incremento, recaudos y liquidación a propietarios.',
    mobileReportSummary:
      'Inventarios fotográficos de entrega/recibo en sitio, visitas comerciales y evidencias de arreglos locativos.',
    quickHighlights: [
      'Ficha técnica y documental por inmueble',
      'Alertas de contratos, prórrogas e IPC',
      'Inventarios móviles de entrega con fotos',
      'Tickets de mantenimiento locativo trazables',
    ],
    solvedProblems: [
      {
        title: 'Vencimientos y reajustes de canon pasados por alto',
        detail:
          'Alertas programadas sobre cada contrato para gestionar renovaciones, incrementos y garantías con anticipación.',
      },
      {
        title: 'Conflictos al entregar o recibir un inmueble',
        detail:
          'El asesor registra en celular el estado físico ambiente por ambiente con respaldo fotográfico y firma.',
      },
      {
        title: 'Arreglos locativos que desgastan al equipo',
        detail:
          'Cada novedad reportada se convierte en un ticket asignado a proveedor con presupuesto, evidencia y aprobación.',
      },
    ],
    desktopMobileFlow: [
      {
        phase: 'Escritorio',
        icon: 'desktop_windows',
        title: 'Administración gestiona contratos, alertas y cartera',
        detail:
          'Centraliza propietarios, inquilinos, fechas clave, liquidaciones mensuales y solicitudes de reparación.',
      },
      {
        phase: 'Móvil',
        icon: 'smartphone',
        title: 'Asesores e inspectores documentan en el inmueble',
        detail:
          'Capturan inventario fotográfico de entrega, visitas de prospectos y cierres de arreglos locativos.',
      },
      {
        phase: 'Gerencia',
        icon: 'monitoring',
        title: 'Portafolio controlado y propietarios informados',
        detail:
          'Visibilidad clara de ocupación, contratos próximos a vencer, tiempos de respuesta y margen de administración.',
      },
    ],
    features: [
      'Inventario centralizado de inmuebles con estado comercial y documental.',
      'Control de contratos, vencimientos, incrementos y obligaciones por propiedad.',
      'Actas móviles de entrega y recibo con fotografías y firma digital.',
      'Gestión de tickets de arreglos locativos y proveedores externos.',
      'Liquidaciones claras para propietarios conectadas a finanzas.',
    ],
    suiteConnections: [
      {
        moduleName: 'Comercial / CRM',
        benefit: 'Ordena prospectos interesados en arriendo o compra, visitas agendadas y cierre de negocios.',
      },
      {
        moduleName: 'Finanzas y Contabilidad',
        benefit: 'Separa recaudos de terceros, comisiones de administración y descuentos por reparaciones.',
      },
    ],
    ctaPrimary: 'Solicitar acceso anticipado',
    ctaSecondary: 'Conversar con un consultor',
    whatsappMessage:
      'Hola equipo comercial de ActuaYa, dirijo una inmobiliaria / administración de propiedades y quiero evaluar el módulo sectorial.',
    seoTitle: 'Software para Inmobiliarias y Administración de Propiedades | ActuaYa B2B',
    seoDescription:
      'Controla contratos, vencimientos y liquidaciones en escritorio; registra entregas e inspecciones en móvil. Conoce el acceso anticipado B2B.',
    heroPreview: {
      boardTitle: 'Portafolio Inmobiliario · Contratos y Campo',
      boardSubtitle: 'Acceso anticipado · Configuración asistida',
      metrics: [
        { label: 'Contratos', value: 'Vigilados', trend: 'Alertas de prórroga', tone: 'green' },
        { label: 'Entregas', value: 'En móvil', trend: 'Fotos y acta firmada', tone: 'purple' },
        { label: 'Locativos', value: 'Trazables', trend: 'Por inmueble', tone: 'amber' },
      ],
      items: [
        {
          code: 'INM-214',
          title: 'Alerta de renovación anual y ajuste de canon',
          meta: 'Notificación anticipada lista para gestión administrativa',
          badge: 'Por renovar',
          badgeTone: 'amber',
        },
        {
          code: 'ACTA-09',
          title: 'Inventario de entrega registrado desde celular',
          meta: 'Registro fotográfico por espacio · Firma de arrendatario',
          badge: 'Documentado',
          badgeTone: 'green',
        },
      ],
      footerNote: 'Contratos, inspecciones en sitio y liquidaciones en un mismo flujo',
      syncedModule: 'Conectado con Comercial / CRM y Finanzas',
    },
  },
  {
    slug: 'talleres-automotrices',
    aliases: ['talleres', 'automotriz', 'servitecas'],
    name: 'Talleres Automotrices, Servitecas y Flotas',
    shortName: 'Talleres Automotrices',
    icon: 'directions_car',
    illustration: '/assets/images/actuaya-sector-talleres.jpg',
    illustrationAlt: 'Gestión de taller automotriz con recepción móvil por placa y control de patio ActuaYa',
    illustrationCaption: 'Recepción fotográfica por placa, aprobación y patio en vivo',
    illustrationIcon: 'car_repair',
    status: 'proximamente',
    statusLabel: 'Próximo lanzamiento',
    focus:
      'Talleres multimarca, servitecas, centros de diagnóstico y áreas de mantenimiento de flotas empresariales.',
    headline:
      'Recibe el vehículo con fotos en celular; controla patio, repuestos y aprobaciones desde oficina.',
    subheadline:
      'Elimina órdenes de papel perdidas, reclamos por estado de ingreso y demoras en autorización de presupuestos.',
    operationalProblem:
      'Las órdenes escritas a mano, la falta de fotos de ingreso y las cotizaciones que tardan horas en aprobarse frenan la rotación de bahías y dejan sin seguimiento el próximo mantenimiento del vehículo.',
    desktopControlSummary:
      'Estado del patio por bahía, cotizaciones de repuestos y mano de obra, historial por placa y margen por orden.',
    mobileReportSummary:
      'Recepción en pista con fotos e inventario, hallazgos del mecánico con evidencia y entrega firmada.',
    quickHighlights: [
      'Recepción móvil fotográfica por placa',
      'Presupuestos rápidos listos para aprobar',
      'Tablero visual de vehículos en patio',
      'Recordatorios por fecha o kilometraje',
    ],
    solvedProblems: [
      {
        title: 'Reclamos al entregar por rayones o accesorios',
        detail:
          'Al ingresar el vehículo se documentan fotos, combustible y checklist desde el móvil con firma del cliente.',
      },
      {
        title: 'Bahías detenidas esperando aprobación',
        detail:
          'El hallazgo del técnico llega a oficina con foto para cotizar de inmediato y obtener autorización formal.',
      },
      {
        title: 'Clientes que no regresan al siguiente servicio',
        detail:
          'El historial por placa programa alertas preventivas según kilometraje estimado o ciclo de revisión.',
      },
    ],
    desktopMobileFlow: [
      {
        phase: 'Escritorio',
        icon: 'desktop_windows',
        title: 'Jefe de taller organiza citas, bahías y cotizaciones',
        detail:
          'Visualiza carga de trabajo, aprueba repuestos y envía presupuesto formal al propietario o jefe de flota.',
      },
      {
        phase: 'Móvil',
        icon: 'smartphone',
        title: 'Asesor de recepción y técnicos reportan en pista',
        detail:
          'Registran ingreso por placa con fotos, avances del diagnóstico y control de calidad previo a entrega.',
      },
      {
        phase: 'Gerencia',
        icon: 'monitoring',
        title: 'Control de tiempos de patio y rentabilidad por orden',
        detail:
          'Separa mano de obra e insumos por vehículo y activa seguimiento posventa automático.',
      },
    ],
    features: [
      'Recepción digital del vehículo con fotografías y estado de ingreso.',
      'Historial clínico completo por placa y propietario.',
      'Tablero de control de estados en patio y asignación por técnico.',
      'Cotización discriminada de mano de obra y repuestos.',
      'Seguimiento preventivo posventa por tiempo o kilometraje.',
    ],
    suiteConnections: [
      {
        moduleName: 'Finanzas y Contabilidad',
        benefit: 'Mide utilidad real por orden de taller controlando costos de repuestos y tiempos improductivos.',
      },
      {
        moduleName: 'Marketing',
        benefit: 'Automatiza recordatorios de cambio de aceite, frenos, SOAT o revisión preventiva.',
      },
    ],
    ctaPrimary: 'Separar diagnóstico de lanzamiento',
    ctaSecondary: 'Contarnos tu operación',
    whatsappMessage:
      'Hola equipo comercial de ActuaYa, dirijo un taller automotriz / flota y quiero conocer la hoja de ruta e implementación para mi sector.',
    seoTitle: 'Software para Talleres Automotrices, Servitecas y Flotas | ActuaYa B2B',
    seoDescription:
      'Recepción móvil fotográfica por placa, control de patio en escritorio, cotizaciones ágiles y seguimiento preventivo. Habla con nuestro equipo B2B.',
    heroPreview: {
      boardTitle: 'Control de Patio · Taller Automotriz',
      boardSubtitle: 'En hoja de ruta · Preventa consultiva',
      metrics: [
        { label: 'Ingreso móvil', value: 'Por placa', trend: 'Con evidencia', tone: 'green' },
        { label: 'Estado en patio', value: 'Visible', trend: 'Por bahía y técnico', tone: 'purple' },
        { label: 'Posventa', value: 'Programada', trend: 'Ciclo km / fecha', tone: 'amber' },
      ],
      items: [
        {
          code: 'ING-482',
          title: 'Recepción digital con registro fotográfico completo',
          meta: 'Checklist firmado · Diagnóstico enviado a cotización',
          badge: 'En bahía',
          badgeTone: 'purple',
        },
        {
          code: 'ENT-915',
          title: 'Control de calidad aprobado y orden lista para cierre',
          meta: 'Historial actualizado por placa · Próxima alerta agendada',
          badge: 'Listo entrega',
          badgeTone: 'green',
        },
      ],
      footerNote: 'Trazabilidad desde la recepción en pista hasta la recompra',
      syncedModule: 'Conectado con Finanzas y Seguimiento Posventa',
    },
  },
  {
    slug: 'instalaciones-y-obra-menor',
    aliases: ['instalaciones', 'obra-menor', 'proyectos-campo'],
    name: 'Instalaciones Técnicas, Ingeniería y Obra Menor',
    shortName: 'Instalaciones y Obra',
    icon: 'engineering',
    illustration: '/assets/images/actuaya-sector-instalaciones.jpg',
    illustrationAlt: 'Control de instalaciones técnicas y obra menor en escritorio y móvil ActuaYa',
    illustrationCaption: 'Presupuesto, avance por hitos en obra y actas firmadas',
    illustrationIcon: 'architecture',
    status: 'proximamente',
    statusLabel: 'Próximo lanzamiento',
    focus:
      'Empresas de instalaciones eléctricas, redes, seguridad electrónica, adecuaciones locativas y contratistas técnicos.',
    headline:
      'Presupuesta y programa fases en escritorio; captura avances de obra y actas firmadas desde campo.',
    subheadline:
      'Evita que los adicionales sin documentar, el descontrol de materiales y las entregas sin acta erosionen el margen del proyecto.',
    operationalProblem:
      'Cuando lo cotizado en oficina no conversa con lo que realmente ocurre en obra, los consumos extra de material, los cambios pedidos verbalmente y los retrasos de cuadrilla solo se descubren cuando ya se perdió rentabilidad.',
    desktopControlSummary:
      'Presupuesto base por ítem, cronograma por hitos, asignación de cuadrillas y comparativo presupuestado vs. ejecutado.',
    mobileReportSummary:
      'Reporte diario de avance con fotos, registro de adicionales en sitio y firma digital de actas parciales o finales.',
    quickHighlights: [
      'Presupuesto conectado a fases de obra',
      'Bitácora móvil de avance fotográfico',
      'Control de adicionales autorizados',
      'Actas parciales y finales firmadas',
    ],
    solvedProblems: [
      {
        title: 'Trabajos adicionales que nunca se cobran',
        detail:
          'El residente o líder de cuadrilla documenta el requerimiento adicional desde el celular con evidencia antes de ejecutarlo.',
      },
      {
        title: 'Avance real desconocido hasta fin de semana',
        detail:
          'Cada jornada deja registro fotográfico por hito para detectar atrasos a tiempo desde oficina.',
      },
      {
        title: 'Cortes de facturación frenados por falta de acta',
        detail:
          'Cierra entregas parciales o finales con acta digital firmada en sitio para respaldar el cobro y las garantías.',
      },
    ],
    desktopMobileFlow: [
      {
        phase: 'Escritorio',
        icon: 'desktop_windows',
        title: 'Ingeniería estructura presupuesto, fases y cuadrillas',
        detail:
          'Convierte la propuesta aprobada en hitos medibles con materiales estimados y fechas compromiso.',
      },
      {
        phase: 'Móvil',
        icon: 'smartphone',
        title: 'Líder en obra reporta hitos, materiales y actas',
        detail:
          'Carga fotos del avance diario, novedades de sitio y firma de entrega con el interventor o cliente.',
      },
      {
        phase: 'Gerencia',
        icon: 'monitoring',
        title: 'Desviaciones y cortes de cobro bajo control',
        detail:
          'Compara ejecución física contra presupuesto financiero antes de que termine el proyecto.',
      },
    ],
    features: [
      'Estructuración de presupuestos por capítulos, materiales y mano de obra.',
      'Cronograma operativo por fases e hitos verificables en campo.',
      'Bitácora móvil con evidencia fotográfica geolocalizada o fechada.',
      'Actas de entrega parcial y final con firma digital.',
      'Trazabilidad de garantías y pendientes posentrega.',
    ],
    suiteConnections: [
      {
        moduleName: 'Proyectos',
        benefit: 'Sincroniza tareas, dependencias, responsables y entregables de cada contrato.',
      },
      {
        moduleName: 'Finanzas y Contabilidad',
        benefit: 'Cruza anticipos, cortes de obra facturados y compras reales de materiales.',
      },
    ],
    ctaPrimary: 'Separar diagnóstico de lanzamiento',
    ctaSecondary: 'Contarnos tu operación',
    whatsappMessage:
      'Hola equipo comercial de ActuaYa, dirijo una empresa de instalaciones / proyectos técnicos y quiero evaluar ActuaYa para nuestra operación.',
    seoTitle: 'Software para Instalaciones Técnicas y Obra Menor | ActuaYa B2B',
    seoDescription:
      'Conecta presupuesto y cronograma en escritorio con reportes de avance, adicionales y actas firmadas desde el móvil en obra.',
    heroPreview: {
      boardTitle: 'Control de Ejecución · Instalaciones y Obra',
      boardSubtitle: 'En hoja de ruta · Preventa consultiva',
      metrics: [
        { label: 'Hitos de obra', value: 'Medibles', trend: 'Con foto diaria', tone: 'green' },
        { label: 'Presupuesto', value: 'Vigilado', trend: 'Base vs. real', tone: 'purple' },
        { label: 'Actas corte', value: 'Digitales', trend: 'Firma en sitio', tone: 'amber' },
      ],
      items: [
        {
          code: 'OBR-308',
          title: 'Avance Fase 3 reportado desde obra con evidencia',
          meta: 'Cuadrilla asignada · Materiales dentro de presupuesto',
          badge: 'En cronograma',
          badgeTone: 'green',
        },
        {
          code: 'ACTA-12',
          title: 'Entrega parcial firmada para liberar corte de cobro',
          meta: 'Respaldo PDF enviado a cliente y área administrativa',
          badge: 'Lista cobro',
          badgeTone: 'purple',
        },
      ],
      footerNote: 'Presupuesto, cuadrillas y actas sincronizados sin reprocesos',
      syncedModule: 'Conectado con Proyectos y Finanzas',
    },
  },
];

export const CUSTOM_SECTOR_CARD = {
  title: '¿Tu empresa opera en un nicho con reglas propias?',
  description:
    'Estructuramos y adaptamos el flujo operativo de ActuaYa para empresas B2B o de servicios con coordinación entre oficina y terreno.',
  ctaLabel: 'Evaluar mi operación con un consultor',
  whatsappMessage:
    'Hola equipo comercial de ActuaYa, quiero evaluar si podemos configurar un flujo operativo adaptado a nuestro sector empresarial.',
} as const;

// ───────────────────────────────────────────────────────────────────────
// 4. BLOQUE 2: EL "ANTES Y DESPUÉS" OPERATIVO
// ───────────────────────────────────────────────────────────────────────
export const BEFORE_AFTER_HEADER = {
  badge: 'CONTRASTE OPERATIVO REAL',
  title: 'De operar apagando incendios entre Excel y chats a tener una sola fuente de verdad.',
  subtitle:
    'El problema rara vez es falta de trabajo: es la pérdida de control cuando la oficina planifica en un lado y la operación ocurre a ciegas en otro.',
  beforeColTitle: 'Operación fragmentada (Hoy)',
  beforeColTag: 'Excel + WhatsApp + Reprocesos',
  afterColTitle: 'Operación integrada con ActuaYa',
  afterColTag: 'Escritorio + Móvil en tiempo real',
} as const;

export const BEFORE_AFTER_DATA: ComparisonPoint[] = [
  {
    area: 'Fuente de información',
    traditional:
      'Hojas de cálculo duplicadas por área donde nadie sabe cuál versión tiene el dato real del día.',
    actuaya:
      'Una sola fuente de verdad compartida entre dirección, administración y personal operativo.',
  },
  {
    area: 'Seguimiento de campo o servicio',
    traditional:
      'Fotos, novedades y acuerdos enterrados en grupos de WhatsApp que desaparecen cuando rota alguien del equipo.',
    actuaya:
      'Cada orden, activo, cliente o turno conserva su historial completo, evidencias y responsable.',
  },
  {
    area: 'Reportes y cierres',
    traditional:
      'Horas semanales transcribiendo partes en papel o chats para armar informes, actas o cierres de caja.',
    actuaya:
      'El registro en móvil actualiza tableros y genera documentos formales al instante, sin doble digitación.',
  },
  {
    area: 'Visibilidad gerencial',
    traditional:
      'Decisiones a ciegas esperando al cierre del mes para descubrir sobrecostos, atrasos o contratos vencidos.',
    actuaya:
      'Control gerencial inmediato sobre cumplimiento diario, cuellos de botella, vencimientos y rentabilidad.',
  },
];

// ───────────────────────────────────────────────────────────────────────
// 5. BLOQUE 3: ARQUITECTURA DE VALOR EN 3 CAPAS + MÓDULOS TRANSVERSALES
// ───────────────────────────────────────────────────────────────────────
export const ARCHITECTURE_HEADER = {
  badge: 'ARQUITECTURA DE SOLUCIÓN B2B',
  title: 'Tres capas diseñadas para que el software se adapte a tu empresa, y no al revés.',
  subtitle:
    'Combinamos especialización sectorial, respaldo administrativo integrado y puesta en marcha guiada por nuestro equipo.',
} as const;

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    layerNumber: 'Capa 01',
    tag: 'Núcleo operativo diario',
    title: 'Módulo especializado de tu sector',
    description:
      'El flujo crítico que mueve tu operación diaria con el vocabulario, estados, formatos y controles propios de tu actividad.',
    items: [
      'Órdenes de trabajo, activos QR, mesas, inventario o contratos según tu nicho',
      'Interfaz de escritorio para quien planifica y vista móvil simple para quien ejecuta',
      'Documentos operativos formales con la identidad de tu empresa',
    ],
    tone: 'orange',
    icon: 'precision_manufacturing',
  },
  {
    layerNumber: 'Capa 02',
    tag: 'Respaldo transversal sin reprocesos',
    title: 'Gestión empresarial integrada',
    description:
      'Lo que ocurre en la operación alimenta automáticamente las áreas comerciales, financieras y de proyectos sin volver a digitar.',
    items: [
      'Comercial / CRM: cotizaciones, embudos de venta y renovaciones',
      'Proyectos y Productividad: cronogramas, hitos, metas y responsables',
      'Finanzas, Contabilidad operativa y Marketing de seguimiento',
    ],
    tone: 'navy',
    icon: 'hub',
  },
  {
    layerNumber: 'Capa 03',
    tag: 'Adopción real garantizada',
    title: 'Implementación acompañada',
    description:
      'No te entregamos un usuario vacío para que adivines cómo configurarlo. Levantamos tu flujo y acompañamos a tu equipo hasta operar en firme.',
    items: [
      'Diagnóstico previo de tus procesos y archivos actuales en Excel',
      'Configuración de roles, permisos y flujos a tu medida operativa',
      'Entrenamiento práctico por rol (gerencia, coordinación y campo)',
    ],
    tone: 'slate',
    icon: 'handshake',
  },
];

export const COMPLEMENTARY_MODULES: TransversalModule[] = [
  {
    id: 'comercial',
    icon: 'ads_click',
    name: 'Comercial / CRM',
    tag: 'Preventa y renovación',
    description: 'Da trazabilidad a prospectos, cotizaciones enviadas, contratos y oportunidades de recompra.',
    highlights: ['Pipeline comercial B2B', 'Catálogo y cotizador', 'Alertas de seguimiento'],
  },
  {
    id: 'proyectos',
    icon: 'view_kanban',
    name: 'Proyectos',
    tag: 'Ejecución por etapas',
    description: 'Organiza implementaciones, contratos complejos u obras con hitos, fechas y responsables.',
    highlights: ['Tablero y cronograma', 'Control de entregables', 'Estado por responsable'],
  },
  {
    id: 'finanzas',
    icon: 'account_balance_wallet',
    name: 'Finanzas y Contabilidad',
    tag: 'Margen y caja real',
    description: 'Conecta ventas y órdenes cerradas con costos operativos, presupuestos y flujo de caja.',
    highlights: ['Flujo de caja operativo', 'Rentabilidad por servicio', 'Control presupuestal'],
  },
  {
    id: 'marketing',
    icon: 'campaign',
    name: 'Marketing y Seguimiento',
    tag: 'Fidelización activa',
    description: 'Activa recordatorios de mantenimientos, vencimientos y reactivación de clientes actuales.',
    highlights: ['Avisos por ciclo operativo', 'Segmentación de cartera', 'Retención recurrente'],
  },
  {
    id: 'productividad',
    icon: 'task_alt',
    name: 'Productividad',
    tag: 'Disciplina de equipo',
    description: 'Alinea metas gerenciales, compromisos semanales y tareas internas del equipo administrativo.',
    highlights: ['Objetivos e indicadores', 'Tareas móviles del día', 'Visibilidad por área'],
  },
];

// ───────────────────────────────────────────────────────────────────────
// 6. BLOQUE 4: RECORRIDO INTERACTIVO "ESCRITORIO + MÓVIL" (3 FASES)
// ───────────────────────────────────────────────────────────────────────
export const DESKTOP_MOBILE_TOUR_HEADER = {
  badge: 'SINCRONÍA ESCRITORIO + MÓVIL',
  title: 'Planifica en el escritorio, ejecuta en el móvil, decide con datos en vivo.',
  subtitle:
    'Recorre las 3 fases de un ciclo operativo real dentro de ActuaYa: cada acción del equipo en terreno actualiza la consola gerencial al instante.',
} as const;

export const DESKTOP_MOBILE_PHASES: DesktopMobilePhase[] = [
  {
    id: 'planeacion',
    stepNumber: '01',
    badge: 'Fase 1 · En oficina',
    title: 'Planeación clara desde el escritorio',
    summary:
      'Coordinación organiza la jornada con visión completa de carga operativa, prioridades, contratos vigentes y personal disponible.',
    bullets: [
      'Asignación de órdenes, turnos, entregas o tareas sin cruzar llamadas ni hojas sueltas.',
      'Cada asignación viaja con el contexto completo: cliente, historial previo y protocolo a cumplir.',
      'Prioridades claras desde primera hora para eliminar tiempos muertos.',
    ],
    desktopMock: {
      windowTitle: 'Consola de Mando · Programación del Día',
      contextTag: 'Escritorio · Coordinación',
      kpis: [
        { label: 'Programadas hoy', value: '18 servicios' },
        { label: 'Capacidad asignada', value: '6 responsables' },
        { label: 'Alertas preventivas', value: '4 por agendar' },
      ],
      rows: [
        {
          code: '#OP-401',
          task: 'Preventivo programado · Sede Industrial Norte',
          owner: 'Asignado a: A. Silva',
          status: 'Enviada al móvil',
          tone: 'navy',
        },
        {
          code: '#OP-402',
          task: 'Inspección y entrega técnica · Cliente Corporativo',
          owner: 'Asignado a: C. Rojas',
          status: 'Prioridad alta',
          tone: 'orange',
        },
        {
          code: '#OP-403',
          task: 'Revisión periódica de contrato · Punto Centro',
          owner: 'Asignado a: M. Duarte',
          status: 'Agendada 2:00 p.m.',
          tone: 'green',
        },
      ],
    },
    mobileMock: {
      screenTitle: 'Mi Jornada Operativa',
      roleTag: 'Móvil · Equipo en campo',
      activeCardTitle: 'Nueva asignación recibida: #OP-401',
      activeCardMeta: 'Sede Industrial Norte · Protocolo y ficha listos',
      checklist: [
        { label: 'Ruta, contacto e historial del activo cargados', done: true },
        { label: 'Checklist operativo listo para iniciar en sitio', done: true },
        { label: 'Iniciar ejecución al llegar al punto', done: false },
      ],
      syncActionLabel: 'Notificación recibida al instante',
    },
  },
  {
    id: 'ejecucion',
    stepNumber: '02',
    badge: 'Fase 2 · En campo o punto de servicio',
    title: 'Ejecución guiada en el móvil, sin fricción',
    summary:
      'El personal operativo trabaja desde una interfaz pensada para el terreno: pasos concretos, captura fotográfica, insumos y firma en pantalla.',
    bullets: [
      'Diseñada para adopción rápida por técnicos, supervisores, asesores o personal de salón.',
      'Evidencias fotográficas, observaciones e insumos quedan amarrados al registro exacto.',
      'Cierre formal con firma del cliente y comprobante o acta generada en segundos.',
    ],
    desktopMock: {
      windowTitle: 'Consola de Mando · Monitoreo de Ejecución',
      contextTag: 'Escritorio · Seguimiento en vivo',
      kpis: [
        { label: 'En ejecución ahora', value: '7 en sitio' },
        { label: 'Evidencias recibidas', value: 'Sincronizadas' },
        { label: 'Novedades críticas', value: '1 en revisión' },
      ],
      rows: [
        {
          code: '#OP-401',
          task: 'Checklist 4/4 · 3 fotos cargadas · Insumo registrado',
          owner: 'A. Silva · En sitio',
          status: 'Recogiendo firma',
          tone: 'orange',
        },
        {
          code: '#OP-402',
          task: 'Acta cerrada con firma digital del cliente',
          owner: 'C. Rojas · Finalizado',
          status: 'PDF emitido',
          badgeTone: undefined,
          tone: 'green',
        } as any,
        {
          code: '#OP-404',
          task: 'Solicitud de aprobación de repuesto adicional',
          owner: 'L. Gómez · Con evidencia',
          status: 'Por autorizar',
          tone: 'navy',
        },
      ],
    },
    mobileMock: {
      screenTitle: 'Cierre en Sitio · #OP-401',
      roleTag: 'Móvil · Registro guiado',
      activeCardTitle: 'Evidencia y conformidad del servicio',
      activeCardMeta: 'QR validado · 3 fotografías adjuntas',
      checklist: [
        { label: 'Parámetros y lista de verificación completados', done: true },
        { label: 'Evidencia fotográfica antes / después cargada', done: true },
        { label: 'Firma digital del cliente capturada en pantalla', done: true },
      ],
      syncActionLabel: 'Cerrar orden y emitir acta PDF',
    },
  },
  {
    id: 'control',
    stepNumber: '03',
    badge: 'Fase 3 · Dirección y gerencia',
    title: 'Control gerencial en tiempo real, sin pedir informes',
    summary:
      'Apenas se cierra la operación en el móvil, gerencia y finanzas ven el impacto real: cumplimiento, costos, facturación pendiente y cuellos de botella.',
    bullets: [
      'Cero esperas al viernes o a fin de mes para saber qué se cumplió y qué quedó pendiente.',
      'Costos operativos e ingresos conectados directamente con el módulo financiero.',
      'Trazabilidad histórica lista para auditorías, garantías o renovación de contratos.',
    ],
    desktopMock: {
      windowTitle: 'Tablero Ejecutivo · Cumplimiento y Margen',
      contextTag: 'Escritorio · Vista Gerencial',
      kpis: [
        { label: 'Cumplimiento jornada', value: 'Trazable al día' },
        { label: 'Órdenes listas cobro', value: 'Con soporte PDF' },
        { label: 'Margen operativo', value: 'Costo vs. ingreso' },
      ],
      rows: [
        {
          code: 'FINANZAS',
          task: 'Ingresos y costos de insumos reflejados en flujo operativo',
          owner: 'Sin doble digitación',
          status: 'Conciliado',
          tone: 'green',
        },
        {
          code: 'CALIDAD',
          task: 'Historial del activo / cliente actualizado con respaldos',
          owner: 'Consulta inmediata',
          status: '100% trazable',
          tone: 'navy',
        },
        {
          code: 'RENOVACIÓN',
          task: 'Próximo ciclo preventivo programado automáticamente',
          owner: 'Alerta comercial activa',
          status: 'Agendado',
          tone: 'orange',
        },
      ],
    },
    mobileMock: {
      screenTitle: 'Resumen Ejecutivo Móvil',
      roleTag: 'Móvil · Vista del Gerente',
      activeCardTitle: 'Operación del día bajo control',
      activeCardMeta: 'Consulta rápida desde el celular de gerencia',
      checklist: [
        { label: 'Servicios cerrados con acta y soporte completo', done: true },
        { label: 'Alertas de desvíos o pendientes identificadas', done: true },
        { label: 'Caja y costos operativos sincronizados', done: true },
      ],
      syncActionLabel: 'Visibilidad ejecutiva 24/7',
    },
  },
];

// ───────────────────────────────────────────────────────────────────────
// 7. BLOQUE 6: PROCESO DE IMPLEMENTACIÓN EN 4 PASOS
// ───────────────────────────────────────────────────────────────────────
export const IMPLEMENTATION_HEADER = {
  badge: 'PUESTA EN MARCHA SIN FRICCIÓN',
  title: 'Un proceso de implementación pensado para que tu equipo sí adopte el sistema.',
  subtitle:
    'Sabemos que el mayor riesgo al adquirir software B2B es que quede a medias. Por eso acompañamos cada etapa desde tus archivos actuales hasta la operación estable.',
} as const;

export const IMPLEMENTATION_STEPS: ImplementationStep[] = [
  {
    number: '01',
    icon: 'manage_search',
    title: 'Diagnóstico operativo',
    description:
      'Revisamos cómo opera hoy tu empresa, qué controlas en Excel o WhatsApp y dónde están las principales fugas de tiempo, seguimiento o dinero.',
    deliverable: 'Entregable: Mapa de flujo operativo y alcance claro de arranque.',
  },
  {
    number: '02',
    icon: 'tune',
    title: 'Configuración a medida',
    description:
      'Parametrizamos módulos, roles, formatos con tu marca y apoyamos la migración ordenada de tus bases actuales de clientes, activos o catálogo.',
    deliverable: 'Entregable: Plataforma configurada con tus datos reales.',
  },
  {
    number: '03',
    icon: 'school',
    title: 'Capacitación práctica por rol',
    description:
      'Entrenamos por separado a quienes planifican en escritorio y a quienes ejecutan en móvil, trabajando directamente sobre casos cotidianos de tu operación.',
    deliverable: 'Entregable: Equipo administrativo y de campo operando en vivo.',
  },
  {
    number: '04',
    icon: 'support_agent',
    title: 'Acompañamiento continuo',
    description:
      'Monitoreamos las primeras semanas de uso real, resolvemos dudas con soporte directo y ajustamos el sistema a medida que tu operación escala.',
    deliverable: 'Entregable: Adopción sostenida y evolución modular.',
  },
];

// ───────────────────────────────────────────────────────────────────────
// 8. BLOQUE 7: FILTRO "PARA QUIÉN SÍ ES / PARA QUIÉN NO ES"
// ───────────────────────────────────────────────────────────────────────
export const FIT_FILTER_HEADER = {
  badge: 'TRANSPARENCIA COMERCIAL',
  title: '¿Cuándo ActuaYa es la decisión correcta para tu empresa?',
  subtitle:
    'Preferimos ser directos desde la primera conversación para cuidar tu tiempo y asegurar implementaciones exitosas.',
} as const;

export const FIT_FILTER_DATA: FitFilterConfig = {
  yesTitle: 'ActuaYa SÍ es para tu empresa si:',
  yesSubtitle: 'Empresas en operación activa que buscan control y trazabilidad real',
  yesPoints: [
    'Coordinas equipos entre oficina administrativa y personal en campo, salón, patio o punto de servicio.',
    'Hoy dependes de hojas de Excel y chats de WhatsApp que ya se quedaron cortos para el volumen de tu operación.',
    'Necesitas trazabilidad verificable (actas, fotos, firmas, inventario, contratos o costos por servicio).',
    'Valoras una implementación guiada por consultores para asegurar que tu equipo adopte la herramienta.',
  ],
  noTitle: 'ActuaYa NO es lo que buscas si:',
  noSubtitle: 'Casos donde otra herramienta gratuita o individual encaja mejor',
  noPoints: [
    'Solo necesitas una aplicación gratuita de notas o listas de tareas para uso personal.',
    'Buscas un software genérico de autoservicio masivo sin diagnóstico ni configuración a tu proceso.',
    'Prefieres mantener la operación informal sin definir responsables ni estandarizar registros mínimos.',
  ],
};

// ───────────────────────────────────────────────────────────────────────
// 9. BLOQUE 8: ESCENARIOS DE IMPACTO (RETO → SOLUCIÓN → RESULTADO)
// ───────────────────────────────────────────────────────────────────────
// NOTA EDITORIAL: Cero porcentajes inventados ni logos/testimonios ficticios.
// TODO: validar con dato real — Reemplazar o enriquecer `validationNote` con nombre
// de cliente autorizado y métrica auditada cuando el cliente apruebe su publicación.
export const IMPACT_HEADER = {
  badge: 'ESCENARIOS DE TRANSFORMACIÓN OPERATIVA',
  title: 'Cómo cambia el día a día cuando oficina y terreno operan conectados.',
  subtitle:
    'Tres escenarios reales de aplicación donde eliminar los reprocesos devuelve visibilidad inmediata a la gerencia.',
} as const;

export const IMPACT_SCENARIOS: ImpactScenario[] = [
  {
    id: 'escenario-mantenimiento',
    sectorContext: 'Empresas de Mantenimiento Técnico y Cuadrillas en Campo',
    challenge:
      'Órdenes asignadas por chat, informes técnicos redactados días después en computador y contratos preventivos cuya fecha de renovación dependía de la memoria del coordinador.',
    solution:
      'Identificación de cada equipo con código QR, programación preventiva en consola de escritorio y cierre de órdenes desde el celular con fotos, repuestos y firma en sitio.',
    expectedOutcome:
      'Acta PDF entregada al finalizar la visita, historial técnico blindado ante rotación de personal y visibilidad clara de órdenes listas para facturar.',
    // TODO: validar con dato real (insertar caso y métrica validada de cliente del sector mantenimiento)
  },
  {
    id: 'escenario-gastro-retail',
    sectorContext: 'Operaciones Gastronómicas y Puntos Comerciales',
    challenge:
      'Diferencias frecuentes entre lo vendido en turno, el inventario físico de insumos o referencias y los cortes manuales reportados al cierre de la jornada.',
    solution:
      'Unificación de POS operativo (mesas o mostrador), carta/catálogo actualizado desde administración, descuento en línea de inventario y cierre estructurado por turno.',
    expectedOutcome:
      'Cuadres diarios transparentes, alertas tempranas antes de quedar sin stock clave y lectura inmediata de los productos que sostienen el margen.',
    // TODO: validar con dato real (insertar caso y métrica validada de cliente gastronómico o retail)
  },
  {
    id: 'escenario-servicios-contratos',
    sectorContext: 'Administración de Contratos, Inmuebles y Proyectos Técnicos',
    challenge:
      'Seguimiento comercial desconectado de la ejecución: cotizaciones sin trazabilidad, entregas sin respaldo fotográfico unificado y dificultad para saber cuánto dejó cada contrato.',
    solution:
      'Conexión directa entre el flujo operativo en móvil (entregas, avances, tickets) y los módulos transversales de Comercial / CRM, Proyectos y Finanzas.',
    expectedOutcome:
      'Trazabilidad desde la cotización inicial hasta el acta firmada y control gerencial de costos e ingresos sin transcribir planillas.',
    // TODO: validar con dato real (insertar caso y métrica validada de cliente de servicios B2B)
  },
];

// ───────────────────────────────────────────────────────────────────────
// 10. BLOQUE 9: PREGUNTAS FRECUENTES PARA DECISORES B2B (6 OBJECIONES)
// ───────────────────────────────────────────────────────────────────────
export const FAQ_HEADER = {
  badge: 'PREGUNTAS FRECUENTES DE GERENCIA',
  title: 'Respuestas claras antes de agendar tu diagnóstico.',
  subtitle:
    'Resolvemos las dudas habituales sobre migración desde Excel, tiempos de arranque, adopción en celular y modelo comercial.',
} as const;

export const FAQ_DATA: FaqItem[] = [
  {
    question: '¿Cómo migramos la información que hoy tenemos en Excel?',
    answer:
      'No tienes que empezar desde cero ni digitar todo manualmente. En la fase de configuración revisamos tus archivos actuales de Excel (clientes, equipos, inmuebles, productos o contratos), estructuramos la plantilla de carga y te acompañamos en la importación para arrancar con tu base histórica ordenada.',
  },
  {
    question: '¿Cuánto tiempo toma dejar el sistema operando?',
    answer:
      'Depende del alcance y del volumen de datos a migrar, pero nuestro enfoque es poner en marcha el flujo operativo principal en cuestión de días o pocas semanas —no proyectos eternos de meses—. Definimos un cronograma concreto desde la sesión de diagnóstico.',
  },
  {
    question: '¿Qué tan difícil es para el personal operativo usarlo en el celular?',
    answer:
      'La vista móvil está diseñada específicamente para trabajo en campo o punto de servicio: botones claros, pasos guiados, fotos desde la cámara y firma en pantalla, sin menús administrativos complejos. Además, realizamos capacitación práctica con tu equipo sobre sus tareas reales.',
  },
  {
    question: '¿Cómo se articula con WhatsApp y nuestras herramientas actuales?',
    answer:
      'WhatsApp deja de ser tu base de datos informal y pasa a ser un canal limpio de comunicación: desde ActuaYa puedes compartir informes PDF, cotizaciones, actas o recordatorios listos por WhatsApp, conservando toda la trazabilidad y los soportes resguardados dentro de la plataforma.',
  },
  {
    question: '¿Cómo funciona el modelo de licencia e implementación?',
    answer:
      'Trabajamos bajo un esquema consultivo B2B dimensionado según el módulo sectorial requerido, los módulos transversales que decidas activar y el tamaño de tu operación, más el acompañamiento de implementación inicial. En la demo revisamos tu caso y te entregamos una propuesta transparente y sin costos ocultos.',
  },
  {
    question: '¿Qué tipo de soporte recibimos después del arranque?',
    answer:
      'Cuentas con acompañamiento directo de nuestro equipo en español para resolver dudas operativas, incorporar nuevos usuarios, ajustar formatos y activar módulos adicionales de gestión empresarial conforme tu empresa lo necesite.',
  },
];

// ───────────────────────────────────────────────────────────────────────
// 11. BLOQUE 10: CIERRE CONSULTIVO + FORMULARIO DE CALIFICACIÓN B2B
// ───────────────────────────────────────────────────────────────────────
export const CLOSING_CONTENT = {
  badge: 'DIAGNÓSTICO Y DEMO PERSONALIZADA',
  title: 'Revisemos cómo opera hoy tu empresa y cómo se vería en ActuaYa.',
  subtitle:
    'Agenda una sesión consultiva de 25 minutos. Te mostraremos el flujo de escritorio y móvil aplicado directamente a las reglas de tu sector.',
  trustPoints: [
    'Demostración enfocada en el flujo real de tu sector (sin presentaciones genéricas).',
    'Revisión inicial de cómo migrar tus Excels y estructurar el arranque.',
    'Propuesta clara de alcance e implementación para evaluar con tus socios.',
  ],
  teamSizeOptions: [
    '2 a 5 personas',
    '6 a 15 personas',
    '16 a 40 personas',
    'Más de 40 personas',
  ],
} as const;

// ───────────────────────────────────────────────────────────────────────
// 12. FICHA EJECUTIVA IMPRIMIBLE (1 PÁGINA A4 / CARTA)
// ───────────────────────────────────────────────────────────────────────
export const EXECUTIVE_SUMMARY_META = {
  documentLabel: 'RESUMEN EJECUTIVO PARA DIRECCIÓN Y SOCIOS',
  tagline: 'Planifica en el escritorio, ejecuta en el móvil.',
  overview:
    'ActuaYa es una plataforma operativa B2B que reemplaza la fragmentación entre hojas de Excel y chats informales por un flujo especializado para cada sector empresarial, conectado con módulos administrativos y acompañado en su implementación.',
  nextStepTitle: 'Siguiente paso sugerido para comité o gerencia',
  nextStepDetail:
    'Sesión de diagnóstico y demostración guiada (25 min) sobre el flujo actual de la empresa para validar alcance funcional, migración inicial de datos y cronograma de puesta en marcha.',
} as const;

// Flujos cortos de integración transversal (compatibilidad y apoyo visual)
export const INTEGRATION_FLOWS: IntegrationFlow[] = [
  {
    id: 'flow-finanzas',
    triggerIcon: 'task_alt',
    triggerLabel: 'Orden, turno o entrega cerrada en móvil',
    triggerArea: 'Operación del Sector',
    resultIcon: 'payments',
    resultLabel: 'Ingreso, insumos y costo reflejados al instante',
    resultArea: 'Finanzas y Contabilidad',
  },
  {
    id: 'flow-comercial',
    triggerIcon: 'event_repeat',
    triggerLabel: 'Contrato, preventivo o cotización por vencer',
    triggerArea: 'Trazabilidad Operativa',
    resultIcon: 'notifications_active',
    resultLabel: 'Alerta de renovación y seguimiento comercial',
    resultArea: 'Comercial / CRM + Marketing',
  },
  {
    id: 'flow-proyectos',
    triggerIcon: 'architecture',
    triggerLabel: 'Contrato multi-etapa o instalación técnica',
    triggerArea: 'Planeación en Escritorio',
    resultIcon: 'view_kanban',
    resultLabel: 'Hitos, responsables y actas sincronizadas',
    resultArea: 'Proyectos y Productividad',
  },
];

// ───────────────────────────────────────────────────────────────────────
// HELPERS DE BÚSQUEDA POR SLUG (SOPORTA ALIAS COMERCIALES CORTOS)
// ───────────────────────────────────────────────────────────────────────
export function getSectorBySlug(slug: string | null | undefined): SectorConfig | undefined {
  if (!slug) return undefined;
  const clean = slug.trim().toLowerCase();
  return SECTORS_DATA.find(
    (s) => s.slug === clean || (s.aliases && s.aliases.includes(clean))
  );
}
