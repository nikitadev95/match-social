export const FILTROS = [
  { label: 'Todas', valor: 'Todas' },
  { label: 'Arquitectura', valor: 'Arquitectura' },
  { label: 'Jurídico', valor: 'Jurídico' },
  { label: 'Salud', valor: 'Salud' },
  { label: 'Contabilidad', valor: 'Contabilidad' },
  { label: 'Comunicaciones', valor: 'Comunicaciones' },
  { label: 'Cultura', valor: 'Cultura / Arte y Patrimonio' },
  { label: 'Social', valor: 'Social' },
]

export const CATEGORIAS = [
  'Arquitectura',
  'Jurídico',
  'Salud',
  'Contabilidad',
  'Comunicaciones',
  'Cultura / Arte y Patrimonio',
  'Social',
]

export const REGIONES = [
  'Metropolitana',
  'Valparaíso',
  "O'Higgins",
  'Maule',
  'Ñuble',
  'Biobío',
  'La Araucanía',
  'Los Ríos',
  'Los Lagos',
  'Antofagasta',
  'Coquimbo',
  'Atacama',
  'Tarapacá',
  'Arica y Parinacota',
  'Aysén',
  'Magallanes',
]

// Universo de respaldo: se ve solo si Supabase no responde.
export const CASOS = [
  {
    id: 'caso-01',
    titulo: 'Reparar el techo de la sede antes del invierno',
    org: 'Junta de Vecinos Los Cipreses',
    comuna: 'Talca',
    region: 'Maule',
    categoria: 'Arquitectura',
    dias: 30,
    apoyoReciente: false,
    descripcion:
      'La sede comunitaria se llueve cada invierno. Se necesita una cotización y orientación para reparar la techumbre antes de las lluvias',
  },
  {
    id: 'caso-02',
    titulo: 'Aprender WhatsApp y videollamadas',
    org: 'Club de Adulto Mayor Nueva Esperanza',
    comuna: 'Talca',
    region: 'Maule',
    categoria: 'Comunicaciones',
    dias: 10,
    apoyoReciente: true,
    descripcion:
      'Un grupo de socias y socios quiere aprender, con paciencia, a usar WhatsApp y videollamadas para hablar con sus familias',
  },
  {
    id: 'caso-03',
    titulo: 'Asesoría legal para mujeres víctimas de violencia',
    org: 'Colectiva Feminista Las Violetas',
    comuna: 'Valparaíso',
    region: 'Valparaíso',
    categoria: 'Jurídico',
    dias: 14,
    apoyoReciente: false,
    descripcion:
      'Se necesita una abogada para orientar denuncias y medidas de protección, con lenguaje claro y cercano',
  },
  {
    id: 'caso-04',
    titulo: 'Ordenar cuentas y facturas para postular a un crédito',
    org: 'Panadería Doña Rosa',
    comuna: 'Curicó',
    region: 'Maule',
    categoria: 'Contabilidad',
    dias: 21,
    apoyoReciente: true,
    descripcion:
      'Las cuentas se llevan en un cuaderno y se necesita ordenarlas para postular a un crédito y proyectar el año',
  },
  {
    id: 'caso-05',
    titulo: 'Taller de movilidad y prevención de caídas',
    org: 'Club de Adulto Mayor Los Jazmines',
    comuna: 'Talca',
    region: 'Maule',
    categoria: 'Salud',
    dias: 14,
    apoyoReciente: false,
    descripcion:
      'Se busca un kinesiólogo que guíe un taller semanal de movilidad para las socias y socios del club',
  },
  {
    id: 'caso-06',
    titulo: 'Constituir la cooperativa y obtener personalidad jurídica',
    org: 'Cooperativa Manos a la Obra',
    comuna: 'Temuco',
    region: 'La Araucanía',
    categoria: 'Jurídico',
    dias: 30,
    apoyoReciente: false,
    descripcion:
      'Doce artesanas quieren formalizar su cooperativa para vender en ferias y postular a fondos',
  },
  {
    id: 'caso-07',
    titulo: 'Restaurar el mural del acceso al barrio',
    org: 'Junta de Vecinos Los Aromos',
    comuna: 'Maipú',
    region: 'Metropolitana',
    categoria: 'Cultura / Arte y Patrimonio',
    dias: 30,
    apoyoReciente: false,
    descripcion:
      'El mural del acceso está deteriorado y vecinos y artistas locales quieren restaurarlo antes de la primavera',
  },
  {
    id: 'caso-08',
    titulo: 'Informe social para postular a vivienda',
    org: 'Carmen G.',
    comuna: 'Puente Alto',
    region: 'Metropolitana',
    categoria: 'Social',
    dias: 21,
    apoyoReciente: false,
    descripcion:
      'Se necesita un informe social para completar la postulación al subsidio habitacional',
  },
  {
    id: 'caso-09',
    titulo: 'Catálogo en línea para vender dulces',
    org: 'Pyme Dulces del Valle',
    comuna: 'San Felipe',
    region: 'Valparaíso',
    categoria: 'Comunicaciones',
    dias: 14,
    apoyoReciente: true,
    descripcion:
      'Se quiere un catálogo con fotos y precios para recibir pedidos por WhatsApp sin complicar la operación',
  },
]

export const PERFILES = [
  {
    id: 'perfil-01',
    nombre: 'Sofía Contreras',
    categoria: 'Arquitectura',
    comuna: 'Talca',
    horas: 8,
    bio: 'Ayuda a juntas de vecinos a planear reparaciones de sus sedes, con planos simples y cotizaciones claras',
    experiencia: '10 años en proyectos comunitarios',
    areas: ['Sedes comunitarias', 'Techumbres', 'Accesibilidad'],
  },
  {
    id: 'perfil-02',
    nombre: 'María José Fuentes',
    categoria: 'Jurídico',
    comuna: 'Valparaíso',
    horas: 8,
    bio: 'Abogada en derecho de familia y violencia de género. Explica cada paso antes de firmar cualquier documento',
    experiencia: '8 años en derecho de familia',
    areas: ['Derecho de familia', 'Violencia de género'],
  },
  {
    id: 'perfil-03',
    nombre: 'Carlos Herrera',
    categoria: 'Contabilidad',
    comuna: 'Talca',
    horas: 12,
    bio: 'Contador general. Ayuda a pymes y clubes a ordenar sus cuentas sin jerga y con planillas simples',
    experiencia: '15 años como contador',
    areas: ['Pymes', 'Presupuestos', 'Flujo de caja'],
  },
  {
    id: 'perfil-04',
    nombre: 'Belén Parra',
    categoria: 'Comunicaciones',
    comuna: 'Rancagua',
    horas: 6,
    bio: 'Redactora recién egresada. Ayuda a armar postulaciones a fondos concursables y a ordenar las ideas',
    experiencia: null,
    areas: ['Redacción', 'Fondos concursables'],
  },
  {
    id: 'perfil-05',
    nombre: 'Karina Díaz',
    categoria: 'Salud',
    comuna: 'Talca',
    horas: 8,
    bio: 'Kinesióloga. Talleres de movilidad y prevención de caídas para adultos mayores, con paciencia y humor',
    experiencia: '12 años en geriatría',
    areas: ['Adulto mayor', 'Movilidad'],
  },
  {
    id: 'perfil-06',
    nombre: 'Rocío Ibáñez',
    categoria: 'Salud',
    comuna: 'La Pintana',
    horas: 6,
    bio: 'Psicóloga comunitaria recién egresada. Talleres de contención para organizaciones y grupos de mujeres',
    experiencia: null,
    areas: ['Contención', 'Talleres comunitarios'],
  },
  {
    id: 'perfil-07',
    nombre: 'Valentina Rojas',
    categoria: 'Cultura / Arte y Patrimonio',
    comuna: 'Valparaíso',
    horas: 6,
    bio: 'Gestora cultural. Ayuda a postular a fondos, producir actividades y cuidar archivos comunitarios',
    experiencia: '4 años en gestión cultural',
    areas: ['Gestión cultural', 'Patrimonio'],
  },
  {
    id: 'perfil-08',
    nombre: 'Nicolás Vega',
    categoria: 'Social',
    comuna: 'Concepción',
    horas: 8,
    bio: 'Trabajador social. Organiza turnos y voluntariados para ollas comunes y organizaciones comunitarias',
    experiencia: '3 años en voluntariado',
    areas: ['Voluntariado', 'Turnos'],
  },
]

export const PASOS = [
  {
    numero: '01',
    titulo: 'Perfil y solicitud',
    texto:
      'La organización publica lo que necesita, con categoría y fecha ideal. La persona colaboradora define cuántas horas al mes puede compartir y qué temas le interesan',
  },
  {
    numero: '02',
    titulo: 'Interés mutuo',
    texto:
      'Ambas partes marcan interés. Se abre una conversación privada de Pre-Match y los datos de contacto siguen ocultos',
  },
  {
    numero: '03',
    titulo: 'Preguntas cruzadas',
    texto:
      'Cada lado hace una pregunta clave, en vivo. Así confirman horarios, alcance y expectativas antes de decidir',
  },
  {
    numero: '04',
    titulo: 'Elección única',
    texto:
      'La organización elige a un solo colaborador. El resto del talento queda disponible para otras organizaciones',
  },
]

export const ETIQUETAS_RESENA = [
  'Trabajó fuera de horario',
  'Gran trato con adultos mayores',
  'Muy claro al explicar',
  'Cumplió lo prometido',
  'Trabajo en equipo',
  'Respetuoso y puntual',
]
