// seed.js — Universo de 100 registros para Match Social (Supabase)
// Uso: npm run seed
import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'node:fs'

function leerEnv() {
  try {
    const out = {}
    for (const linea of readFileSync('.env', 'utf8').split('\n')) {
      const [k, ...rest] = linea.split('=')
      if (k) out[k.trim()] = rest.join('=').trim()
    }
    return out
  } catch {
    return {}
  }
}

const env = leerEnv()
const supabase = createClient(
  process.env.SUPABASE_URL || env.VITE_SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY || env.VITE_SUPABASE_ANON_KEY,
)

const REGION = {
  Valparaíso: 'Valparaíso', 'Viña del Mar': 'Valparaíso', 'San Felipe': 'Valparaíso',
  Maipú: 'Metropolitana', 'San Bernardo': 'Metropolitana', Santiago: 'Metropolitana',
  'La Florida': 'Metropolitana', 'Puente Alto': 'Metropolitana', 'La Pintana': 'Metropolitana',
  'San Miguel': 'Metropolitana', 'La Granja': 'Metropolitana', Quilicura: 'Metropolitana',
  Concepción: 'Biobío', 'Los Ángeles': 'Biobío', Temuco: 'La Araucanía',
  'Nueva Imperial': 'La Araucanía', Panguipulli: 'Los Ríos', Valdivia: 'Los Ríos',
  Rancagua: "O'Higgins", 'San Fernando': "O'Higgins", Antofagasta: 'Antofagasta',
  Chillán: 'Ñuble', 'Puerto Montt': 'Los Lagos', 'Puerto Varas': 'Los Lagos',
  Osorno: 'Los Lagos', Curicó: 'Maule', Talca: 'Maule', Linares: 'Maule',
}

const FOTO = {
  Arquitectura: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=70',
  Jurídico: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=70',
  Salud: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=70',
  Contabilidad: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=70',
  Comunicaciones: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=70',
  'Cultura / Arte y Patrimonio': 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=70',
  Social: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=70',
}

// [nombre, comuna, categoría, título, descripción, días]
const ORGS = [
  ['Colectiva Feminista "Las Violetas"', 'Valparaíso', 'Jurídico', 'Asesoría legal para mujeres víctimas de violencia', 'Somos una colectiva feminista y necesitamos una abogada para orientar a mujeres en denuncias y medidas de protección.', 14],
  ['Junta de Vecinos "Villa Los Aromos"', 'Maipú', 'Jurídico', 'Regularizar estatutos para postular a fondos', 'Necesitamos actualizar los estatutos de la junta para postular al fondo municipal de mejoramiento de barrio.', 14],
  ['Junta de Vecinos "Población El Esfuerzo"', 'San Bernardo', 'Jurídico', 'Constituir comité de vivienda', 'Queremos constituir un comité de vivienda y postular al subsidio habitacional.', 45],
  ['Restaurant "Sabor del Sur"', 'Concepción', 'Jurídico', 'Revisar contrato de arriendo del local', 'Nos ofrecieron renovar el arriendo y queremos revisar el contrato antes de firmar.', 10],
  ['Cooperativa "Manos a la Obra"', 'Temuco', 'Jurídico', 'Constituir cooperativa y personalidad jurídica', 'Somos doce artesanas y queremos formalizar nuestra cooperativa.', 30],
  ['Agrupación de Feriantes "La Feria Libre"', 'Rancagua', 'Jurídico', 'Permisos municipales y patentes', 'Necesitamos orientación para regularizar permisos y patentes de nuestros puestos.', 21],
  ['Comunidad Mapuche "Lof Weichafe"', 'Nueva Imperial', 'Jurídico', 'Regularización de tierras y derechos de agua', 'Buscamos asesoría para avanzar en la regularización de nuestras tierras.', 60],
  ['Imprenta "El Rápido"', 'Santiago', 'Jurídico', 'Revisar contrato con un proveedor', 'Necesitamos que revisen un contrato de arriendo de maquinaria antes de firmarlo.', 7],
  ['Fundación "Derecho a Techo"', 'Antofagasta', 'Jurídico', 'Orientación legal para campamentos', 'Trabajamos con familias de campamentos y necesitamos apoyo legal para sus trámites.', 21],
  ['Doña Marta', 'Chillán', 'Jurídico', 'Iniciar actividades de mi emprendimiento', 'Necesito ayuda para hacer el inicio de actividades y facturar por primera vez.', 14],
  ['Club Deportivo "Estrella del Sur"', 'Puerto Montt', 'Jurídico', 'Personería jurídica del club', 'Queremos formalizar el club para postular a fondos deportivos.', 30],
  ['Junta de Vecinos "Los Cerezos"', 'La Florida', 'Jurídico', 'Mediación por conflicto de terrenos', 'Tenemos un conflicto de límites entre vecinos y buscamos orientación para mediación.', 14],
  ['Organización "Madres Autónomas"', 'Rancagua', 'Jurídico', 'Asesoría en pensión de alimentos', 'Acompañamos a madres en procesos de pensión de alimentos y necesitamos una abogada.', 14],
  ['Transportes "Ruta Sur"', 'Osorno', 'Jurídico', 'Contratos de trabajo para choferes', 'Necesitamos revisar los contratos de nuestros choferes para cumplir la ley laboral.', 21],

  ['Panadería "Doña Rosa"', 'Curicó', 'Contabilidad', 'Ordenar cuentas y facturas', 'Llevo las cuentas en un cuaderno y quiero ordenarlas para postular a un crédito.', 21],
  ['Club Deportivo "Los Halcones"', 'Talca', 'Contabilidad', 'Ordenar finanzas y presupuesto anual', 'Necesitamos ordenar las finanzas del club y armar un presupuesto anual.', 21],
  ['Vidriería "Cristal del Centro"', 'Santiago', 'Contabilidad', 'Flujo de caja y costos', 'Queremos entender nuestros costos y armar un flujo de caja simple.', 21],
  ['Fundación "Crecer Juntos"', 'Viña del Mar', 'Contabilidad', 'Rendición de fondos públicos', 'Recibimos fondos concursables y necesitamos ordenar la rendición de cuentas.', 30],
  ['Agrupación "Artesanas del Maule"', 'Talca', 'Contabilidad', 'Precios y márgenes de productos', 'Necesitamos calcular costos y definir precios justos para nuestra feria.', 14],
  ['Junta de Vecinos "Los Nogales"', 'Talca', 'Contabilidad', 'Presupuesto para arreglar la sede', 'Reunimos fondos y necesitamos un presupuesto claro para reparar la sede.', 30],
  ['Carpintería "El Roble"', 'Concepción', 'Contabilidad', 'Ordenar inventario y compras', 'Necesitamos un sistema simple de inventario y control de compras.', 21],
  ['Club de Adulto Mayor "Renacer"', 'Talca', 'Contabilidad', 'Cuentas de la caja común', 'Manejamos una pequeña caja común y necesitamos ordenarla con transparencia.', 14],
  ['ONG "Alimenta Chile"', 'Santiago', 'Contabilidad', 'Presupuesto de campaña de donaciones', 'Necesitamos armar el presupuesto de nuestra campaña anual.', 21],
  ['Florería "Los Claveles"', 'Valdivia', 'Contabilidad', 'Declaración de impuestos mensual', 'Necesito ayuda para ordenar mis boletas y declarar impuestos.', 14],
  ['Huerta "La Florida"', 'Rancagua', 'Contabilidad', 'Costos y precios del catálogo', 'Queremos calcular costos reales para fijar precios de nuestro catálogo.', 14],
  ['Cooperativa "Recicla Sur"', 'Concepción', 'Contabilidad', 'Gestión de ingresos del reciclaje', 'Necesitamos ordenar los ingresos del reciclaje y formalizar la cooperativa.', 30],
  ['Taller Mecánico "Hermanos Pérez"', 'Talca', 'Contabilidad', 'Ordenar ingresos y gastos del taller', 'Necesitamos ordenar los ingresos y gastos del taller para proyectar el año.', 21],

  ['Junta de Vecinos "Altos del Cerro"', 'Valparaíso', 'Arquitectura', 'Proyecto de iluminación solar', 'Las calles de nuestro sector no tienen iluminación y queremos postular a un proyecto de luminarias solares.', 45],
  ['Junta de Vecinos "Los Cipreses"', 'Talca', 'Arquitectura', 'Reparar el techo de la sede', 'Nuestra sede comunitaria se llueve en invierno y necesitamos una cotización para reparar el techo.', 30],
  ['Comité de Allegados "Nuevo Amanecer"', 'Puente Alto', 'Arquitectura', 'Planos para vivienda social', 'Somos familias allegadas y necesitamos orientación para nuestros planos de vivienda.', 60],
  ['Club de Adulto Mayor "Los Años Dorados"', 'Curicó', 'Arquitectura', 'Accesibilidad en la sede', 'Queremos mejorar la accesibilidad de la sede, con rampas y baños, para nuestros socios.', 30],
  ['Junta de Vecinos "Población La Esperanza"', 'La Pintana', 'Arquitectura', 'Mejorar la plaza del barrio', 'Queremos diseñar y mejorar la plaza del barrio con áreas verdes y juegos.', 45],
  ['Escuela Rural "El Arrayán"', 'San Fernando', 'Arquitectura', 'Reparación de salas de clases', 'La escuela necesita reparar techumbres y ventanas de dos salas.', 30],
  ['Sede Vecinal "Los Copihues"', 'Temuco', 'Arquitectura', 'Habilitar cocina comunitaria', 'Queremos habilitar una cocina comunitaria en la sede para la olla común.', 21],
  ['Fundación "Hogar del Adulto Mayor"', 'Rancagua', 'Arquitectura', 'Acondicionar dormitorios', 'Necesitamos acondicionar dormitorios y baños del hogar para más residentes.', 45],
  ['Junta de Vecinos "Villa España"', 'Maipú', 'Arquitectura', 'Reparar veredas y accesos', 'Las veredas de la villa están en mal estado y necesitamos un plan para repararlas.', 30],
  ['Agrupación "Huertos Urbanos Sur"', 'San Miguel', 'Arquitectura', 'Diseñar invernadero comunitario', 'Queremos diseñar un invernadero comunitario para nuestro huerto urbano.', 21],
  ['Lavadero "El Progreso"', 'Santiago', 'Arquitectura', 'Habilitar local y baño', 'Necesitamos habilitar el local y un baño para cumplir con la normativa.', 30],
  ['Junta de Vecinos "Los Alerces"', 'Puerto Varas', 'Arquitectura', 'Aislación térmica de la sede', 'Queremos mejorar la aislación térmica de la sede para el invierno.', 30],
  ['Centro Comunitario "Raíces"', 'Los Ángeles', 'Arquitectura', 'Reparar cancha techada', 'Nuestra cancha techada necesita reparación del techo y la iluminación.', 30],
  ['Casa de Acogida "Hogar Esperanza"', 'Valdivia', 'Arquitectura', 'Mejorar instalaciones eléctricas', 'Necesitamos regularizar las instalaciones eléctricas de la casa de acogida.', 21],

  ['Club de Adulto Mayor "Nueva Esperanza"', 'Talca', 'Comunicaciones', 'Aprender WhatsApp y videollamadas', 'Queremos que alguien nos enseñe, con paciencia, a usar WhatsApp y videollamadas para hablar con nuestras familias.', 10],
  ['Organización "Tejiendo Redes"', 'Santiago', 'Comunicaciones', 'Diseñar logo y volante para colecta', 'Hacemos una colecta anual de abrigo y necesitamos un logo y un volante para difundirla.', 7],
  ['Agrupación "Mujeres que Emprenden"', 'Curicó', 'Comunicaciones', 'Plan de marketing para feria navideña', 'Vamos a participar en una feria navideña y queremos un plan simple para promocionar nuestros productos.', 10],
  ['Pyme "Dulces del Valle"', 'San Felipe', 'Comunicaciones', 'Catálogo de productos en línea', 'Queremos un catálogo en línea con fotos y precios de nuestros dulces.', 14],
  ['Fundación "Manos Solidarias"', 'Santiago', 'Comunicaciones', 'Formulario de voluntarios y turnos', 'Necesitamos un formulario en línea para inscribir voluntarios y organizar turnos.', 7],
  ['Club de Adulto Mayor "Renacer Digital"', 'Talca', 'Comunicaciones', 'Trámites en línea con ClaveÚnica', 'Varios socios no pueden hacer trámites en línea y necesitan ayuda con ClaveÚnica y formularios.', 14],
  ['Radio Comunitaria "La Voz del Barrio"', 'Concepción', 'Comunicaciones', 'Renovar la página y el podcast', 'Queremos renovar nuestra página web y subir nuestros programas como podcast.', 21],
  ['Junta de Vecinos "Los Coihues"', 'Temuco', 'Comunicaciones', 'Comunicar asambleas por WhatsApp', 'Necesitamos organizar la comunicación de asambleas y noticias con los vecinos.', 14],
  ['Vivero "El Boldo"', 'Rancagua', 'Comunicaciones', 'Catálogo y pedidos por WhatsApp', 'Queremos un catálogo con precios y un sistema simple de pedidos por WhatsApp.', 14],
  ['ONG "Educa Rural"', 'Linares', 'Comunicaciones', 'Materiales gráficos para talleres', 'Necesitamos diseñar afiches y materiales para nuestros talleres rurales.', 14],
  ['Librería "Páginas del Sur"', 'Valdivia', 'Comunicaciones', 'Tienda en línea simple', 'Queremos una tienda en línea simple para vender libros de segunda mano.', 21],
  ['Consultorio Vecinal "Salud Popular"', 'La Granja', 'Comunicaciones', 'Afiches de campañas de salud', 'Queremos afiches claros para campañas de salud en la comunidad.', 14],
  ['Cooperativa "Apícola Flor Nativa"', 'Panguipulli', 'Comunicaciones', 'Etiquetas y marca de la miel', 'Necesitamos diseñar la etiqueta y la marca de nuestra miel.', 21],

  ['Club de Adulto Mayor "Los Jazmines"', 'Talca', 'Social', 'Taller de movilidad y prevención de caídas', 'Necesitamos un kinesiólogo que guíe un taller semanal de movilidad y prevención de caídas.', 14],
  ['Carmen G.', 'Puente Alto', 'Social', 'Informe social para postulación a vivienda', 'Necesito un informe social para completar mi postulación al subsidio habitacional.', 21],
  ['Familia Rojas', 'Concepción', 'Social', 'Peritaje psicológico para causa de familia', 'Necesitamos un peritaje psicológico para presentar en una causa de familia.', 21],
  ['Comedor Comunitario "Olla Común La Esperanza"', 'Santiago', 'Social', 'Organizar turnos de voluntarios', 'Necesitamos organizar los turnos de los voluntarios de la olla común.', 7],
  ['Centro de Madres "Unidas"', 'Quilicura', 'Social', 'Taller de salud mental', 'Queremos un taller de salud mental y contención para nuestras socias.', 14],
  ['Don Manuel', 'Talca', 'Social', 'Acompañamiento para trámites médicos', 'Soy adulto mayor y necesito ayuda para agendar y acompañarme a mis controles médicos.', 14],
  ['Agrupación "Mujeres con Historia"', 'Rancagua', 'Social', 'Círculo de contención psicológica', 'Necesitamos un círculo de contención psicológica para mujeres jefas de hogar.', 14],
  ['Fundación "Abrázame"', 'Santiago', 'Social', 'Campaña de adopción responsable', 'Necesitamos apoyo para una campaña de adopción responsable de mascotas.', 21],
  ['Club Deportivo "Unión Vecinal"', 'Maipú', 'Social', 'Escuela de fútbol para niños', 'Queremos organizar una escuela de fútbol gratuita para los niños del barrio.', 30],
  ['Junta de Vecinos "Los Boldos"', 'Talca', 'Social', 'Taller de alfabetización digital', 'Necesitamos un taller de alfabetización digital para nuestros vecinos mayores.', 14],
  ['Organización "Diversidad y Derechos"', 'Santiago', 'Social', 'Talleres de inclusión laboral', 'Queremos talleres de inclusión laboral para personas de la comunidad LGBTIQ+.', 21],
  ['Hogar de Menores "Casa Esperanza"', 'Concepción', 'Social', 'Apoyo en tareas escolares', 'Necesitamos voluntarios que apoyen las tareas escolares de los niños del hogar.', 30],
  ['Agrupación "Recicladores del Barrio"', 'La Florida', 'Social', 'Organizar ruta de reciclaje', 'Queremos organizar una ruta de reciclaje y educar a los vecinos.', 21],
  ['Club de Adulto Mayor "Años Felices"', 'Valparaíso', 'Social', 'Banco de tiempo y acompañamiento', 'Queremos crear un banco de tiempo para acompañar a adultos mayores solos.', 21],
  ['Biblioteca Comunitaria "Leamos Juntos"', 'Linares', 'Cultura / Arte y Patrimonio', 'Catalogar 300 libros y préstamos', 'Tenemos 300 libros sin catalogar y queremos un sistema simple de préstamo.', 30],
  ['Agrupación "Teatro Comunitario"', 'Santiago', 'Cultura / Arte y Patrimonio', 'Difundir la temporada de teatro', 'Necesitamos ayuda para producir y difundir nuestra temporada de teatro comunitario.', 10],
  ['Junta de Vecinos "Los Aromos"', 'Maipú', 'Cultura / Arte y Patrimonio', 'Restaurar el mural del acceso al barrio', 'El mural del acceso está deteriorado y vecinos y artistas locales quieren restaurarlo antes de la primavera.', 30],
  ['Club de Adulto Mayor "Los Años Dorados"', 'Curicó', 'Cultura / Arte y Patrimonio', 'Digitalizar el archivo fotográfico del club', 'Guardamos décadas de fotografías y actas, y necesitamos catalogarlas y digitalizarlas para el aniversario.', 45],
]

const PROS = [
  ['María José Fuentes', 'Jurídico', 'Valparaíso', 'Abogada con experiencia en derecho de familia y violencia de género.', 8, '8 años en derecho de familia'],
  ['Rodrigo Salazar', 'Jurídico', 'Santiago', 'Abogado laboral, ayudo a pymes y trabajadores con contratos y despidos.', 10, '12 años en derecho laboral'],
  ['Camila Torres', 'Jurídico', 'Concepción', 'Abogada especialista en constitución de cooperativas y ONGs.', 6, '5 años en cooperativas'],
  ['Felipe Rojas', 'Jurídico', 'Temuco', 'Abogado de vivienda y regularización de terrenos.', 6, '7 años en vivienda'],
  ['Daniela Muñoz', 'Jurídico', 'Rancagua', 'Abogada tributaria y de formalización de emprendimientos.', 8, '6 años en tributario'],
  ['Carlos Herrera', 'Contabilidad', 'Talca', 'Contador general, ayudo a pymes a ordenar sus cuentas.', 12, '15 años como contador'],
  ['Valentina Silva', 'Contabilidad', 'Santiago', 'Contadora auditora, experta en rendición de fondos públicos.', 8, '10 años en auditoría'],
  ['Jorge Pérez', 'Contabilidad', 'Curicó', 'Gestor de flujo de caja y presupuestos para negocios pequeños.', 10, '8 años en pymes'],
  ['Francisca Ríos', 'Contabilidad', 'Valdivia', 'Contadora, ayudo con impuestos mensuales y boletas.', 8, '4 años en impuestos'],
  ['Andrés Morales', 'Contabilidad', 'Concepción', 'Asesor financiero de cooperativas y organizaciones comunitarias.', 6, '9 años en cooperativas'],
  ['Sofía Contreras', 'Arquitectura', 'Talca', 'Arquitecta, ayudo a juntas de vecinos a planear reparaciones de sedes.', 8, '10 años en proyectos comunitarios'],
  ['Matías Fuenzalida', 'Arquitectura', 'Valparaíso', 'Arquitecto especialista en iluminación y espacios comunitarios.', 10, '8 años en espacio público'],
  ['Ignacia Vargas', 'Arquitectura', 'La Florida', 'Arquitecta, ayudo con cotizaciones y planos simples de habilitación.', 6, '5 años en habilitación'],
  ['Tomás Espinoza', 'Arquitectura', 'San Fernando', 'Maestro constructor, apoyo con techumbres y mejoras de viviendas.', 12, '20 años como maestro constructor'],
  ['Antonia Lagos', 'Arquitectura', 'Puerto Varas', 'Arquitecta paisajista, diseño de huertas y áreas verdes comunitarias.', 6, '4 años en paisajismo'],
  ['Pablo Gutiérrez', 'Comunicaciones', 'Santiago', 'Diseñador gráfico, creo logos y volantes para colectas.', 8, '7 años en diseño'],
  ['Fernanda Araya', 'Comunicaciones', 'Viña del Mar', 'Community manager, ayudo a difundir causas en redes sociales.', 10, '6 años en redes'],
  ['Diego Soto', 'Comunicaciones', 'Concepción', 'Desarrollador web, creo páginas simples para pymes y fundaciones.', 10, '5 años en desarrollo web'],
  ['Catalina Vergara', 'Comunicaciones', 'Temuco', 'Fotógrafa, ayudo con fotos de productos para catálogos.', 6, '3 años en fotografía'],
  ['Ignacio Rojas', 'Comunicaciones', 'Talca', 'Alfabetización digital, enseño WhatsApp y trámites en línea a adultos mayores.', 8, '4 años como facilitador digital'],
  ['Belén Parra', 'Comunicaciones', 'Rancagua', 'Redactora recién egresada, ayudo a armar postulaciones a fondos concursables.', 6, null],
  ['Karina Díaz', 'Salud', 'Talca', 'Kinesióloga, talleres de movilidad y prevención de caídas para adultos mayores.', 8, '12 años en geriatría'],
  ['Luis Navarro', 'Salud', 'Santiago', 'Kinesiólogo deportivo, apoyo a clubes y talleres de actividad física.', 6, '6 años en deporte'],
  ['Javiera Orellana', 'Salud', 'Concepción', 'Kinesióloga, rehabilitación y ergonomía para pymes y talleres.', 6, '4 años en ergonomía'],
  ['Paula Sandoval', 'Salud', 'Valparaíso', 'Psicóloga clínica, círculos de contención y talleres de salud mental.', 8, '9 años en clínica'],
  ['Sebastián Fuentes', 'Salud', 'Santiago', 'Psicólogo, peritajes psicológicos para causas de familia.', 4, '6 años en peritajes'],
  ['Rocío Ibáñez', 'Salud', 'La Pintana', 'Psicóloga comunitaria recién egresada, talleres de contención para organizaciones.', 6, null],
  ['Claudio Reyes', 'Social', 'Puente Alto', 'Trabajador social, informes sociales para postulación a vivienda.', 8, '8 años en vivienda'],
  ['Marcela Pino', 'Social', 'Talca', 'Trabajadora social, acompaño trámites de pensión y beneficios.', 10, '11 años en beneficios'],
  ['Nicolás Vega', 'Social', 'Concepción', 'Trabajador social, organizo turnos y voluntariados para ollas comunes.', 8, '3 años en voluntariado'],
  ['Valentina Rojas', 'Cultura / Arte y Patrimonio', 'Valparaíso', 'Gestora cultural, ayudo a postular a fondos y cuidar archivos comunitarios.', 6, '4 años en gestión cultural'],
]

const regionDe = (comuna) => REGION[comuna] || null

async function main() {
  let orgs = 0, casos = 0, pros = 0, historial = 0

  for (const [nombre, comuna, categoria, titulo, descripcion, dias] of ORGS) {
    const { data: p, error } = await supabase
      .from('profiles')
      .insert({
        nombre_completo: nombre,
        modo: 'busco_apoyo',
        bio: `${nombre} es una organización de ${comuna} que necesita apoyo en ${categoria}.`,
        comuna,
        region: regionDe(comuna),
        areas_interes: [categoria],
        metodo_contacto: 'correo',
        dato_contacto: `contacto@${nombre.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 18)}.cl`,
      })
      .select('id')
      .single()
    if (error || !p) {
      console.error('org', error?.message, nombre)
      continue
    }
    orgs++

    const fecha = new Date(Date.now() + dias * 864e5).toISOString().slice(0, 10)
    const { error: e2 } = await supabase.from('casos').insert({
      org_id: p.id,
      titulo,
      descripcion,
      categoria,
      ubicacion: comuna,
      fecha_limite: fecha,
      media_url: FOTO[categoria],
    })
    if (e2) console.error('caso', e2.message, titulo)
    else casos++
  }

  for (const [nombre, categoria, comuna, bio, horas, experiencia] of PROS) {
    const partes = nombre.split(' ')
    const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(nombre)}&background=0284C7&color=fff&size=128&bold=true`
    const { error } = await supabase.from('profiles').insert({
      nombre_completo: nombre,
      nombre: partes[0],
      apellido: partes.slice(1).join(' '),
      avatar_url: avatar,
      modo: 'colaborador',
      categoria_brinda: categoria,
      bio,
      comuna,
      region: regionDe(comuna),
      areas_interes: [categoria],
      experiencia,
      horas_mensuales: horas,
      metodo_contacto: 'whatsapp',
      dato_contacto: '+56 9 0000 0000',
    })
    if (error) console.error('colaborador', error.message, nombre)
    else pros++
  }

  const { data: casosCreados } = await supabase
    .from('casos')
    .select('id')
    .order('created_at')
    .limit(12)
  const { data: colaboradores } = await supabase
    .from('profiles')
    .select('id')
    .eq('modo', 'colaborador')
    .limit(12)

  if (casosCreados && colaboradores) {
    for (let i = 0; i < Math.min(casosCreados.length, colaboradores.length); i++) {
      const { error } = await supabase.from('matches').insert({
        caso_id: casosCreados[i].id,
        profesional_id: colaboradores[i].id,
        estado: 'finalizado',
        confirmado_at: new Date(Date.now() - (i + 1) * 2 * 864e5).toISOString(),
      })
      if (!error) historial++
    }
  }

  console.log(
    `✓ ${orgs} organizaciones, ${casos} casos, ${pros} colaboradores y ${historial} matches de historial`,
  )
}

main()
