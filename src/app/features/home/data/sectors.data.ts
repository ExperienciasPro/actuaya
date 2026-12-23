// ═══════════════════════════════════════════════════════════════
// ActuaYa — Configuración Data-Driven de Sectores y Landing Pública
// ═══════════════════════════════════════════════════════════════
// Edita este archivo para activar nuevos sectores, ajustar textos,
// configurar planes o actualizar los datos de contacto y WhatsApp.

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

export interface SectorSuiteConnection {
  moduleName: string;
  benefit: string;
}

export interface SectorConfig {
  slug: string;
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
  operationalProblem: string;
  quickHighlights: string[];
  features: string[];
  suiteConnections: SectorSuiteConnection[];
  ctaPrimary: string;
  ctaSecondary: string;
  whatsappMessage: string;
  heroPreview: HeroPreviewData;
}

export interface ComplementaryModule {
  id: string;
  icon: string;
  name: string;
  tag: string;
  description: string;
  highlights: string[];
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

export interface ComparisonPoint {
  traditional: string;
  actuaya: string;
}

export interface PlanConfig {
  id: string;
  name: string;
  badge?: string;
  recommended?: boolean;
  subtitle: string;
  priceLabel?: string; // Opcional: ej. 'Desde $XXX.XXX / mes' si deciden mostrar precios luego
  priceNote: string;
  features: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

// ───────────────────────────────────────────────────────────────
// DATOS DE CONTACTO Y WHATSAPP (Centralizados para fácil edición)
// ───────────────────────────────────────────────────────────────
export const CONTACT_CONFIG = {
  brandName: 'ActuaYa',
  domain: 'https://actuaya.co',
  whatsappNumber: '573212718350', // Código de país (57) + número sin espacios
  whatsappDisplay: '+57 321 271 8350',
  email: 'contacto@actuaya.co',
  location: 'Bucaramanga, Colombia — Cobertura nacional',
  defaultDemoMessage:
    'Hola equipo de ActuaYa, quiero agendar una demostración para conocer cómo funciona la plataforma en mi sector.',
  defaultAdvisorMessage:
    'Hola, quiero hablar con un asesor de ActuaYa sobre una solución operativa para mi empresa.',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encoded}`;
}

// ───────────────────────────────────────────────────────────────
// CATÁLOGO DE SECTORES EMPRESARIALES (Data-Driven)
// ───────────────────────────────────────────────────────────────
export const SECTORS_DATA: SectorConfig[] = [
  {
    slug: 'mantenimiento-de-equipos',
    name: 'Mantenimiento de Equipos y Servicio Técnico',
    shortName: 'Mantenimiento de Equipos',
    icon: 'build_circle',
    illustration: '/assets/images/actuaya-hero-hvac.jpg',
    illustrationAlt: 'Módulo vertical de mantenimiento de equipos y servicio técnico ActuaYa',
    illustrationCaption: 'Trazabilidad por equipo desde el primer servicio',
    illustrationIcon: 'qr_code_scanner',
    status: 'disponible',
    statusLabel: 'Disponible ahora',
    focus: 'Empresas de mantenimiento industrial y comercial, maquinaria, equipos técnicos, plantas eléctricas, climatización y servicio técnico en campo.',
    headline: 'Control total de tus técnicos en campo, hojas de vida con QR y mantenimientos preventivos.',
    operationalProblem:
      'Cuando cada técnico lleva el historial en su WhatsApp y los preventivos viven en hojas de Excel, se pierden contratos, se repiten fallas y entregar un informe técnico toma horas.',
    quickHighlights: [
      'Hoja de vida por equipo con QR',
      'Alertas automáticas de preventivos',
      'Órdenes móviles con fotos y firma',
      'Informe PDF listo para WhatsApp',
    ],
    features: [
      'Hoja de vida por equipo con código QR e historial completo de intervenciones.',
      'Programación automática de mantenimientos preventivos para no perder renovaciones.',
      'Órdenes de servicio desde el celular con ficha técnica, fotos de antes/después y firma del cliente.',
      'Informes técnicos automáticos en PDF con tu marca listos para enviar por WhatsApp.',
      'Control de repuestos, insumos, garantías, tiempos de ejecución y técnicos en campo.',
    ],
    suiteConnections: [
      {
        moduleName: 'Finanzas y Contabilidad Operativa',
        benefit: 'Cada orden cerrada registra mano de obra, repuestos e insumos para medir la rentabilidad real por contrato o sede.',
      },
      {
        moduleName: 'Marketing y Seguimiento',
        benefit: 'Dispara recordatorios automáticos a tus clientes cuando un equipo cumple su ciclo de mantenimiento preventivo.',
      },
      {
        moduleName: 'Project Manager',
        benefit: 'Organiza montajes, instalaciones técnicas o adecuaciones complejas por fases, entregables y responsables.',
      },
    ],
    ctaPrimary: 'Ver solución para Mantenimiento de Equipos',
    ctaSecondary: 'Solicitar demo',
    whatsappMessage:
      'Hola equipo de ActuaYa, tengo una empresa de mantenimiento de equipos / servicio técnico y quiero ver una demo.',
    heroPreview: {
      boardTitle: 'Operación en campo · Mantenimiento de Equipos',
      boardSubtitle: 'Tablero en vivo · Órdenes de trabajo y activos QR',
      metrics: [
        { label: 'Órdenes hoy', value: '14', trend: '9 cerradas', tone: 'green' },
        { label: 'Equipos con QR', value: '328', trend: '100% trazables', tone: 'purple' },
        { label: 'Preventivos próx.', value: '11', trend: 'Próximos 7 días', tone: 'amber' },
      ],
      items: [
        {
          code: 'OT-1048',
          title: 'Mantenimiento preventivo Planta Eléctrica 150kVA · Clínica Norte',
          meta: 'Téc. Andrés Silva · QR #EQ-084 · Firma y fotos listas',
          badge: 'PDF enviado',
          badgeTone: 'green',
        },
        {
          code: 'OT-1049',
          title: 'Correctivo compresor industrial · Planta de Producción 2',
          meta: 'Téc. Camilo Rojas · En ejecución en campo · Repuesto asignado',
          badge: 'En campo',
          badgeTone: 'purple',
        },
        {
          code: 'OT-1052',
          title: 'Preventivo trimestral 8 equipos técnicos · Hotel San Mateo',
          meta: 'Programado mañana 8:00 a.m. · Alerta enviada al cliente',
          badge: 'Preventivo',
          badgeTone: 'amber',
        },
      ],
      footerNote: 'Informe técnico PDF enviado automáticamente por WhatsApp',
      syncedModule: 'Sincronizado con Finanzas + Marketing',
    },
  },
  {
    slug: 'restaurantes-y-gastronomia',
    name: 'Restaurantes y Gastronomía',
    shortName: 'Restaurantes',
    icon: 'restaurant',
    illustration: '/assets/images/actuaya-sector-restaurantes.jpg',
    illustrationAlt: 'Módulo vertical de restaurantes: POS de mesas, menú digital QR y comandas ActuaYa',
    illustrationCaption: 'Mesas, menú QR y comandas sincronizados en vivo',
    illustrationIcon: 'restaurant_menu',
    status: 'disponible',
    statusLabel: 'Disponible ahora',
    focus: 'Restaurantes, cafés, bares y negocios gastronómicos que necesitan agilizar mesas, menú y operación diaria.',
    headline: 'POS Restaurante, menú digital con QR, turnos de personal y reportes operativos en un solo lugar.',
    operationalProblem:
      'Operar un restaurante entre comandas sueltas, cartas desactualizadas, turnos desordenados y cierres manuales genera demoras en salón y fugas de margen.',
    quickHighlights: [
      'POS con plano de mesas y propinas',
      'Menú digital QR en tiempo real',
      'Turnos de cocina y salón sin cruces',
      'Insumos, caja y ventas del día',
    ],
    features: [
      'POS Restaurante con plano de mesas interactivo, cuentas abiertas, pedidos y control de propinas.',
      'Menú Digital público con código QR para actualizar platos, precios y disponibilidad al instante.',
      'Gestión de turnos y horarios del equipo de cocina y salón sin cruces ni confusiones.',
      'Control de inventario de insumos con alertas de stock mínimo y trazabilidad de salidas.',
      'Reportes diarios de ventas, ticket promedio y productos más vendidos conectados a caja.',
    ],
    suiteConnections: [
      {
        moduleName: 'Finanzas y Contabilidad Operativa',
        benefit: 'Cruza ventas diarias del POS con egresos, compras de insumos y flujo de caja real.',
      },
      {
        moduleName: 'Productividad y Equipos',
        benefit: 'Estandariza metas diarias, tareas de apertura/cierre y seguimiento del equipo.',
      },
    ],
    ctaPrimary: 'Ver solución para Restaurantes',
    ctaSecondary: 'Solicitar demo',
    whatsappMessage:
      'Hola equipo de ActuaYa, tengo un restaurante/negocio gastronómico y quiero ver una demo del módulo de Restaurantes.',
    heroPreview: {
      boardTitle: 'Operación en salón · Restaurantes',
      boardSubtitle: 'POS Restaurante + Menú Digital QR en vivo',
      metrics: [
        { label: 'Mesas activas', value: '16', trend: '4 por cerrar', tone: 'green' },
        { label: 'Ticket promedio', value: '$68k', trend: '+12% hoy', tone: 'purple' },
        { label: 'Menú QR activo', value: '64', trend: 'Platos al día', tone: 'amber' },
      ],
      items: [
        {
          code: 'MESA-08',
          title: 'Cuenta abierta · 4 comensales · Salón Principal',
          meta: 'Comanda enviada a cocina · Propina sugerida activa',
          badge: 'En servicio',
          badgeTone: 'purple',
        },
        {
          code: 'QR-MENU',
          title: 'Carta Digital actualizada · Especial del mediodía',
          meta: 'Publicado en actuaya.co/menu · Visible al instante en mesas',
          badge: 'Publicado',
          badgeTone: 'green',
        },
        {
          code: 'TUR-02',
          title: 'Turno tarde-noche · Cocina y meseros confirmados',
          meta: '6 personas en turno · Reporte de cierre conectado',
          badge: 'Al día',
          badgeTone: 'amber',
        },
      ],
      footerNote: 'POS Restaurante, Menú QR y Turnos sincronizados en tiempo real',
      syncedModule: 'Sincronizado con Finanzas + Reportes',
    },
  },
  {
    slug: 'comercio-y-retail',
    name: 'Comercio y Retail',
    shortName: 'Comercio y Retail',
    icon: 'storefront',
    illustration: '/assets/images/actuaya-sector-retail.jpg',
    illustrationAlt: 'Módulo vertical de comercio y retail: POS rápido e inventario en tiempo real ActuaYa',
    illustrationCaption: 'Cada venta descuenta stock y actualiza tus reportes',
    illustrationIcon: 'point_of_sale',
    status: 'disponible',
    statusLabel: 'Disponible ahora',
    focus: 'Tiendas físicas, minimarkets, distribuidoras y comercios con punto de venta e inventario activo.',
    headline: 'POS Retail ágil, control de inventario en tiempo real y reportes de rotación conectados a tu caja.',
    operationalProblem:
      'Vender en mostrador sin descontar inventario automáticamente ni medir rotación real genera quiebres de stock, descuadres de caja y compras a ciegas.',
    quickHighlights: [
      'POS ágil de mostrador y caja',
      'Inventario en vivo y alertas de mínimo',
      'Catálogo y cotizador por WhatsApp',
      'Ranking de rotación y ticket diario',
    ],
    features: [
      'POS Retail rápido para caja registradora, ventas de mostrador y múltiples medios de pago.',
      'Control de inventario en tiempo real con entradas, salidas y alertas automáticas de stock mínimo.',
      'Valorización de inventario y ranking de productos más vendidos por periodo.',
      'Catálogo de productos y cotizaciones profesionales listas para enviar por WhatsApp.',
      'Reportes operativos diarios, semanales y mensuales de ventas, transacciones y ticket promedio.',
    ],
    suiteConnections: [
      {
        moduleName: 'Finanzas y Contabilidad Operativa',
        benefit: 'Conoce utilidad real, flujo de caja diario y margen por línea de producto sin doble digitación.',
      },
      {
        moduleName: 'Marketing y Seguimiento',
        benefit: 'Activa campañas de reactivación y seguimiento a clientes frecuentes o cotizaciones pendientes.',
      },
    ],
    ctaPrimary: 'Ver solución para Retail',
    ctaSecondary: 'Solicitar demo',
    whatsappMessage:
      'Hola equipo de ActuaYa, tengo una empresa de comercio/retail y quiero ver una demo de POS Retail e Inventario.',
    heroPreview: {
      boardTitle: 'Punto de venta e inventario · Retail',
      boardSubtitle: 'POS Retail + Control de Stock en vivo',
      metrics: [
        { label: 'Ventas hoy', value: '48', trend: 'Caja cuadrada', tone: 'green' },
        { label: 'Referencias', value: '412', trend: 'Stock en línea', tone: 'purple' },
        { label: 'Alertas mínimo', value: '5', trend: 'Reponer pronto', tone: 'amber' },
      ],
      items: [
        {
          code: 'POS-904',
          title: 'Venta mostrador · 6 artículos · Transferencia',
          meta: 'Inventario descontado automáticamente · Recibo generado',
          badge: 'Cerrada',
          badgeTone: 'green',
        },
        {
          code: 'INV-019',
          title: 'Alerta stock mínimo · Ref. SKU-408 (4 uds)',
          meta: 'Top 10 producto en rotación · Sugerencia de reposición',
          badge: 'Stock bajo',
          badgeTone: 'amber',
        },
        {
          code: 'REP-DIA',
          title: 'Reporte operativo del día · Ticket promedio +9%',
          meta: 'Consolidado por categoría y medio de pago',
          badge: 'Actualizado',
          badgeTone: 'purple',
        },
      ],
      footerNote: 'Cada venta en POS descuenta inventario y actualiza tus reportes al instante',
      syncedModule: 'Sincronizado con Finanzas + Catálogo',
    },
  },
  {
    slug: 'inmobiliarias-y-propiedades',
    name: 'Inmobiliarias y Administración de Propiedades',
    shortName: 'Inmobiliarias',
    icon: 'apartment',
    illustration: '/assets/images/actuaya-sector-inmobiliarias.jpg',
    illustrationAlt: 'Módulo vertical de inmobiliarias: portafolio de propiedades, contratos y vencimientos ActuaYa',
    illustrationCaption: 'Contratos, vencimientos y liquidaciones centralizados',
    illustrationIcon: 'domain_verification',
    status: 'en-despliegue',
    statusLabel: 'Próximamente / Acceso anticipado',
    focus: 'Inmobiliarias, administradores de arriendos y gestores de portafolios de inmuebles.',
    headline: 'Centraliza contratos, vencimientos, propietarios y arreglos locativos sin planillas paralelas.',
    operationalProblem:
      'Administrar decenas o cientos de inmuebles entre Excel, correos y chats genera olvidos en incrementos de canon, demoras en liquidaciones y reclamos sin seguimiento.',
    quickHighlights: [
      'Ficha e inventario de inmuebles',
      'Contratos, vencimientos e IPC',
      'Liquidaciones a propietarios',
      'Tickets de arreglos locativos',
    ],
    features: [
      'Inventario estructurado de inmuebles con ficha técnica, fotografías y estado de ocupación.',
      'Gestión centralizada de propietarios, inquilinos y codeudores con historial documental.',
      'Control de contratos, vencimientos, prórrogas e incrementos anuales de canon.',
      'Liquidaciones claras para propietarios y control de recaudos por inmueble.',
      'Tickets de arreglos locativos con asignación a proveedores y evidencia de cierre.',
    ],
    suiteConnections: [
      {
        moduleName: 'Finanzas y Contabilidad Operativa',
        benefit: 'Controla recaudos, comisiones de administración y gastos de reparaciones por cada propiedad.',
      },
      {
        moduleName: 'Marketing y Seguimiento',
        benefit: 'Automatiza alertas de renovación de contratos y seguimiento a interesados en inmuebles disponibles.',
      },
      {
        moduleName: 'Productividad y Equipos',
        benefit: 'Asigna entregas, inventarios de entrada/salida y visitas comerciales con responsables claros.',
      },
    ],
    ctaPrimary: 'Solicitar acceso anticipado',
    ctaSecondary: 'Hablar con un asesor',
    whatsappMessage:
      'Hola equipo de ActuaYa, administro inmuebles/inmobiliaria y me interesa acceder anticipadamente al módulo sectorial.',
    heroPreview: {
      boardTitle: 'Gestión de portafolio · Inmobiliarias',
      boardSubtitle: 'Vista preliminar · Acceso anticipado',
      metrics: [
        { label: 'Inmuebles activos', value: '142', trend: '96% ocupados', tone: 'green' },
        { label: 'Contratos por vencer', value: '8', trend: 'Próximos 30 días', tone: 'amber' },
        { label: 'Tickets locativos', value: '5', trend: '3 en proceso', tone: 'purple' },
      ],
      items: [
        {
          code: 'INM-214',
          title: 'Apto 602 Edificio Mirador · Renovación anual IPC',
          meta: 'Propietario: C. Mendoza · Contrato vence en 18 días',
          badge: 'Alerta activa',
          badgeTone: 'amber',
        },
        {
          code: 'LOC-089',
          title: 'Ticket plomería · Local 104 Centro Comercial',
          meta: 'Proveedor asignado · Evidencia fotográfica cargada',
          badge: 'En gestión',
          badgeTone: 'purple',
        },
        {
          code: 'LIQ-042',
          title: 'Corte de liquidaciones propietarios · Mes actual',
          meta: '128 liquidaciones listas para envío automático',
          badge: 'Listo',
          badgeTone: 'green',
        },
      ],
      footerNote: 'Vencimientos y liquidaciones conectados en un mismo panel',
      syncedModule: 'Sincronizado con Finanzas + Seguimiento',
    },
  },
  {
    slug: 'talleres-automotrices',
    name: 'Talleres Automotrices y Servitecas',
    shortName: 'Talleres Automotrices',
    icon: 'directions_car',
    illustration: '/assets/images/actuaya-sector-talleres.jpg',
    illustrationAlt: 'Módulo vertical de talleres automotrices: recepción por placa, control en patio y posventa ActuaYa',
    illustrationCaption: 'Recepción fotográfica, patio y alertas por kilometraje',
    illustrationIcon: 'car_repair',
    status: 'proximamente',
    statusLabel: 'Próximamente',
    focus: 'Talleres mecánicos, servitecas, centros de diagnóstico y mantenimiento de flotas.',
    headline: 'Recepción digital por placa, trazabilidad en patio y alertas que hacen volver al cliente.',
    operationalProblem:
      'Órdenes en papel, cotizaciones que tardan en aprobarse y clientes que no saben en qué estado va su vehículo frenan la rotación del patio y la recompra.',
    quickHighlights: [
      'Recepción fotográfica por placa',
      'Cotizaciones aprobadas por WhatsApp',
      'Estado en vivo de vehículos en patio',
      'Alertas por fecha o kilometraje',
    ],
    features: [
      'Recepción fotográfica del vehículo en celular para evitar reclamos por daños previos.',
      'Historial técnico completo por placa, kilometraje y servicios realizados.',
      'Cotizaciones rápidas con aprobación del cliente por WhatsApp antes de intervenir.',
      'Control visual del estado de cada vehículo en patio y técnico asignado.',
      'Alertas automáticas de próximo mantenimiento por fecha o kilometraje estimado.',
    ],
    suiteConnections: [
      {
        moduleName: 'Finanzas y Contabilidad Operativa',
        benefit: 'Conoce margen real por orden de taller separando repuestos de mano de obra.',
      },
      {
        moduleName: 'Marketing y Seguimiento',
        benefit: 'Recuerda al cliente su cambio de aceite, frenos o sincronización antes de que vaya a otro taller.',
      },
    ],
    ctaPrimary: 'Notificarme cuando abra acceso',
    ctaSecondary: 'Contarnos tu operación',
    whatsappMessage:
      'Hola equipo de ActuaYa, tengo un taller automotriz/serviteca y quiero enterarme del lanzamiento de este módulo.',
    heroPreview: {
      boardTitle: 'Control de patio · Taller Automotriz',
      boardSubtitle: 'Vista preliminar · En hoja de ruta',
      metrics: [
        { label: 'Vehículos en patio', value: '12', trend: '4 por entregar', tone: 'purple' },
        { label: 'Cotizaciones env.', value: '7', trend: '5 aprobadas', tone: 'green' },
        { label: 'Alertas km/fecha', value: '24', trend: 'Clientes esta semana', tone: 'amber' },
      ],
      items: [
        {
          code: 'KLM-482',
          title: 'Toyota Hilux 2022 · Mantenimiento 40.000 km',
          meta: 'Recepción con 8 fotos · Cotización aprobada por WhatsApp',
          badge: 'En elevador',
          badgeTone: 'purple',
        },
        {
          code: 'JTR-915',
          title: 'Mazda CX-5 · Cambio pastillas y rectificación',
          meta: 'Control de calidad completado · Listo para entrega',
          badge: 'Listo',
          badgeTone: 'green',
        },
      ],
      footerNote: 'Historial por placa y avisos de recompra automatizados',
      syncedModule: 'Sincronizado con Finanzas + Marketing',
    },
  },
  {
    slug: 'instalaciones-y-obra-menor',
    name: 'Instalaciones y Obra Menor',
    shortName: 'Instalaciones y Obra',
    icon: 'engineering',
    illustration: '/assets/images/actuaya-sector-instalaciones.jpg',
    illustrationAlt: 'Módulo vertical de instalaciones y obra menor: fases, cronogramas y actas de entrega ActuaYa',
    illustrationCaption: 'Avance por fases, materiales y actas con evidencia',
    illustrationIcon: 'architecture',
    status: 'proximamente',
    statusLabel: 'Próximamente',
    focus: 'Empresas de instalaciones eléctricas, redes, seguridad electrónica, drywall, vidrio y remodelaciones.',
    headline: 'Cotiza con precisión, controla cada fase en obra y cierra con actas de entrega respaldadas.',
    operationalProblem:
      'Sin control entre lo cotizado y lo ejecutado en campo, los sobrecostos en materiales, retrasos en cuadrillas y entregas sin acta firmada se comen la utilidad del proyecto.',
    quickHighlights: [
      'Cotización por materiales y medidas',
      'Cronograma de obra por fases',
      'Actas digitales con fotos y firma',
      'Seguimiento de garantías y posventa',
    ],
    features: [
      'Cotizaciones ágiles por materiales, medidas y mano de obra con margen visible.',
      'Cronogramas de ejecución por fases, hitos y cuadrillas en campo.',
      'Actas de entrega digitales con evidencia fotográfica y firma del cliente.',
      'Seguimiento de garantías, pólizas y pendientes de posventa por obra.',
    ],
    suiteConnections: [
      {
        moduleName: 'Project Manager',
        benefit: 'Convierte cada cotización aprobada en un cronograma por etapas con responsables y fechas límite.',
      },
      {
        moduleName: 'Finanzas y Contabilidad Operativa',
        benefit: 'Compara el presupuesto inicial contra compras reales de material y anticipos cobrados.',
      },
    ],
    ctaPrimary: 'Notificarme cuando abra acceso',
    ctaSecondary: 'Contarnos tu operación',
    whatsappMessage:
      'Hola equipo de ActuaYa, tengo una empresa de instalaciones/obra menor y me interesa el módulo sectorial.',
    heroPreview: {
      boardTitle: 'Control de proyectos · Instalaciones',
      boardSubtitle: 'Vista preliminar · En hoja de ruta',
      metrics: [
        { label: 'Obras activas', value: '6', trend: '2 en entrega', tone: 'purple' },
        { label: 'Margen promedio', value: '28%', trend: 'Sobre presupuesto', tone: 'green' },
        { label: 'Garantías vigentes', value: '19', trend: 'Con acta firmada', tone: 'amber' },
      ],
      items: [
        {
          code: 'OBR-308',
          title: 'Red eléctrica y CCTV · Bodega Industrial Girón',
          meta: 'Fase 3/4 · Cuadrilla B · Avance 78% con registro fotográfico',
          badge: 'En cronograma',
          badgeTone: 'green',
        },
        {
          code: 'OBR-311',
          title: 'Adecuación oficinas · Piso 4 Torre Empresarial',
          meta: 'Acta parcial firmada · Corte de facturación listo',
          badge: 'Acta firmada',
          badgeTone: 'purple',
        },
      ],
      footerNote: 'Presupuesto, avance en obra y actas de entrega en un solo flujo',
      syncedModule: 'Sincronizado con Project Manager + Finanzas',
    },
  },
];

export const CUSTOM_SECTOR_CARD = {
  title: '¿Tu sector tiene una operación específica?',
  description:
    'Diseñamos módulos a la medida para sectores empresariales con procesos operativos propios. Cuéntanos cómo opera tu empresa.',
  ctaLabel: 'Proponer mi sector',
  whatsappMessage:
    'Hola equipo de ActuaYa, quiero proponer un módulo a la medida para la operación de mi sector empresarial.',
};

// ───────────────────────────────────────────────────────────────
// MODELO NÚCLEO VERTICAL + SUITE COMPLEMENTARIA
// ───────────────────────────────────────────────────────────────
export const COMPLEMENTARY_MODULES: ComplementaryModule[] = [
  {
    id: 'finanzas',
    icon: 'account_balance_wallet',
    name: 'Finanzas y Contabilidad Operativa',
    tag: 'Rentabilidad real',
    description:
      'Conoce la rentabilidad real por contrato, servicio o sede sin doble digitación.',
    highlights: ['Flujo de caja operativo', 'Costos y márgenes por servicio', 'Control de presupuestos'],
  },
  {
    id: 'marketing',
    icon: 'campaign',
    name: 'Marketing y Seguimiento',
    tag: 'Retención y ventas',
    description:
      'Automatiza recordatorios de mantenimientos, renovaciones y reactivación de clientes.',
    highlights: ['Alertas de recompra y preventivos', 'Pipeline de oportunidades', 'Seguimiento a cotizaciones'],
  },
  {
    id: 'proyectos',
    icon: 'view_kanban',
    name: 'Project Manager',
    tag: 'Ejecución por hitos',
    description:
      'Controla instalaciones complejas, obras por hitos y entregas por etapas.',
    highlights: ['Tablero visual por fases', 'Responsables y fechas límite', 'Avance en tiempo real'],
  },
  {
    id: 'productividad',
    icon: 'task_alt',
    name: 'Productividad y Equipos',
    tag: 'Control diario',
    description:
      'Organiza tareas internas, responsables y metas en el mismo lugar.',
    highlights: ['Metas e indicadores clave', 'Tareas operativas en celular', 'Seguimiento de equipo'],
  },
];

export const INTEGRATION_FLOWS: IntegrationFlow[] = [
  {
    id: 'flow-finanzas',
    triggerIcon: 'task_alt',
    triggerLabel: 'Servicio, orden o entrega cerrada',
    triggerArea: 'Módulo de tu Sector',
    resultIcon: 'payments',
    resultLabel: 'Ingreso y costo reflejados en Finanzas',
    resultArea: 'Finanzas Operativas',
  },
  {
    id: 'flow-marketing',
    triggerIcon: 'event_repeat',
    triggerLabel: 'Contrato, ciclo o revisión por vencer',
    triggerArea: 'Seguimiento Operativo',
    resultIcon: 'notifications_active',
    resultLabel: 'Recordatorio automático desde Marketing',
    resultArea: 'Marketing y Seguimiento',
  },
  {
    id: 'flow-proyectos',
    triggerIcon: 'architecture',
    triggerLabel: 'Proyecto, obra o implementación compleja',
    triggerArea: 'Operación Comercial',
    resultIcon: 'view_kanban',
    resultLabel: 'Cronograma y responsables en Project Manager',
    resultArea: 'Project Manager',
  },
];

// ───────────────────────────────────────────────────────────────
// COMPARATIVA: ANTES VS. CON ACTUAYA
// ───────────────────────────────────────────────────────────────
export const BEFORE_AFTER_DATA: ComparisonPoint[] = [
  {
    traditional: 'Información crítica dispersa en Excels y chats de WhatsApp que se pierde cuando rota el personal.',
    actuaya: 'Historial centralizado y trazable de cada cliente, contrato, activo, vehículo o proyecto en un solo lugar.',
  },
  {
    traditional: 'Renovaciones, vencimientos, mantenimientos y seguimientos olvidados que hacen perder ingresos recurrentes.',
    actuaya: 'Alertas y recordatorios automáticos programados según las reglas y ciclos reales de tu sector.',
  },
  {
    traditional: 'Informes, actas, liquidaciones o cotizaciones hechos a mano que consumen horas cada semana.',
    actuaya: 'Documentos y reportes profesionales generados al instante con el logo de tu empresa, listos para compartir.',
  },
  {
    traditional: 'Sin claridad real de cuánto deja cada contrato, servicio, sede o línea de negocio al cierre del mes.',
    actuaya: 'Control real de tiempos, insumos, costos y márgenes conectado automáticamente con tus finanzas.',
  },
];

// ───────────────────────────────────────────────────────────────
// MODALIDADES DE IMPLEMENTACIÓN Y PLANES
// ───────────────────────────────────────────────────────────────
export const PLANS_DATA: PlanConfig[] = [
  {
    id: 'sectorial',
    name: 'Plan Sectorial',
    subtitle: 'Ideal para ordenar la operación diaria de tu nicho de negocio de inmediato.',
    priceLabel: 'Según volumen de operación',
    priceNote: 'Definimos el alcance exacto en un diagnóstico gratuito de 20 minutos.',
    features: [
      'Módulo vertical completo diseñado para tu industria (flujos, trazabilidad y reportes).',
      'App operativa móvil para tu equipo en oficina o en campo.',
      'Indicadores clave de cumplimiento, tiempos y control operativo.',
      'Envío directo de informes, actas o reportes profesionales a tus clientes.',
    ],
    ctaLabel: 'Cotizar Plan Sectorial',
    whatsappMessage:
      'Hola equipo de ActuaYa, me interesa cotizar el Plan Sectorial para ordenar la operación de mi empresa.',
  },
  {
    id: 'integral',
    name: 'Plan Empresa Integral',
    badge: 'Recomendado',
    recommended: true,
    subtitle: 'Conecta el módulo de tu sector con las finanzas, ventas y proyectos de tu empresa.',
    priceLabel: 'Operación + Gestión conectada',
    priceNote: 'Un solo ecosistema sin doble digitación entre áreas.',
    features: [
      'Todo lo incluido en el Plan Sectorial.',
      'Finanzas y Contabilidad Operativa conectadas a cada servicio, venta o contrato.',
      'Marketing y Seguimiento automático de renovaciones, ciclos y reactivación.',
      'Project Manager y Productividad para proyectos, obras y tareas del equipo.',
    ],
    ctaLabel: 'Solicitar demo Integral',
    whatsappMessage:
      'Hola equipo de ActuaYa, me interesa el Plan Empresa Integral (módulo sectorial + suite complementaria).',
  },
  {
    id: 'medida',
    name: 'Implementación a la Medida',
    badge: 'Empresas Fundadoras',
    subtitle: 'Acompañamiento llave en mano para migrar tus Excels o estructurar un vertical para tu nicho.',
    priceLabel: 'Programa Empresas Fundadoras',
    priceNote: 'Cupos limitados con acompañamiento directo del equipo de producto.',
    features: [
      'Migración asistida de tus bases actuales de clientes, contratos o activos en Excel.',
      'Parametrización de flujos, checklists y formatos PDF con la identidad de tu marca.',
      'Capacitación práctica a administradores y equipo operativo.',
      'Prioridad en ajustes y diseño de nuevos módulos específicos para tu sector.',
    ],
    ctaLabel: 'Postular a Empresas Fundadoras',
    whatsappMessage:
      'Hola equipo de ActuaYa, quiero postular al Programa Empresas Fundadoras / Implementación a la Medida.',
  },
];

// ───────────────────────────────────────────────────────────────
// PREGUNTAS FRECUENTES
// ───────────────────────────────────────────────────────────────
export const FAQ_DATA: FaqItem[] = [
  {
    question: '¿Es un software genérico o realmente está diseñado para mi sector?',
    answer:
      'En ActuaYa no te obligamos a forzar una herramienta genérica. Diseñamos módulos exclusivos para las reglas y procesos de cada nicho empresarial —como mantenimiento de equipos, restaurantes, comercio retail, inmobiliarias, talleres automotrices u obra menor—, y seguimos incorporando nuevos verticales según las necesidades reales de cada industria.',
  },
  {
    question: '¿Qué pasa si solo necesito el módulo de mi sector y aún no quiero usar Finanzas o Marketing?',
    answer:
      'Puedes empezar únicamente con el módulo operativo de tu sector (Plan Sectorial). La plataforma es modular: cuando tu equipo ya tenga ordenada la operación diaria, activas Finanzas, Marketing o Project Manager en el mismo entorno sin migrar datos.',
  },
  {
    question: '¿Mi equipo operativo o en campo puede usarlo desde el celular?',
    answer:
      'Sí. Cada módulo cuenta con operación móvil pensada para el ritmo real de trabajo: consultar asignaciones del día, registrar evidencias fotográficas, llenar checklists, recoger firmas o aprobaciones y emitir reportes al instante desde el celular.',
  },
  {
    question: '¿Cómo pasamos la información que hoy tenemos en Excel?',
    answer:
      'Te acompañamos en el arranque para importar tus clientes, contratos, sedes, equipos o catálogos desde tus archivos actuales de Excel, sin frenar tu operación diaria. En pocos días ya operas con información centralizada.',
  },
  {
    question: '¿Cómo puedo solicitar un módulo para un sector que aún no aparece activo?',
    answer:
      'Usa el botón «Proponer mi sector» o escríbenos directamente por WhatsApp. Evaluamos los procesos operativos críticos de tu nicho y te indicamos si aplica para acceso anticipado o diseño a la medida dentro del Programa Empresas Fundadoras.',
  },
];

export function getSectorBySlug(slug: string | null | undefined): SectorConfig | undefined {
  if (!slug) return undefined;
  const normalized = slug === 'climatizacion-y-mantenimiento' ? 'mantenimiento-de-equipos' : slug;
  return SECTORS_DATA.find((s) => s.slug === normalized);
}
