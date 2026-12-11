import { useCallback, useEffect, useRef, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import Header from './components/Header'
import Explore from './components/Explore'
import { HowItWorks, WhatIs, Footer } from './components/Static'
import PreMatch from './components/PreMatch'
import Config from './components/Config'
import { ActionModal, LoginModal, PublishModal, RulesModal } from './components/Modals'
import { supabase } from './lib/supabase'

const TAMANOS = [15, 16, 17, 18]

// La UI usa 'apoyo' | 'colaborador'; la base usa 'busco_apoyo' | 'colaborador'.
const uiDesdeDb = (modo) => (modo === 'colaborador' ? 'colaborador' : 'apoyo')
const dbDesdeUi = (modo) => (modo === 'colaborador' ? 'colaborador' : 'busco_apoyo')

function leerModo() {
  if (typeof document === 'undefined') return 'apoyo'
  return document.documentElement.dataset.mode === 'colaborador' ? 'colaborador' : 'apoyo'
}

function leerTema() {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}
function leerTamano() {
  try {
    const guardado = localStorage.getItem('ms-font')
    if (guardado === null) return 1
    const numero = Number(guardado)
    return Number.isInteger(numero) && numero >= 0 && numero <= 3 ? numero : 1
  } catch {
    return 1
  }
}

function traducirAuth(mensaje) {
  if (!mensaje) return 'No se pudo completar la operación'
  if (mensaje.includes('Invalid login credentials')) return 'Correo o clave incorrectos'
  if (mensaje.includes('Email not confirmed')) return 'Debes confirmar tu correo antes de entrar'
  if (mensaje.includes('User already registered')) return 'Ese correo ya tiene una cuenta. Inicia sesión'
  if (mensaje.includes('Password should be at least')) return 'La clave debe tener al menos 6 caracteres'
  return mensaje
}

async function obtenerPerfil(authId) {
  if (!supabase) return null
  const { data } = await supabase.from('profiles').select('*').eq('auth_id', authId).maybeSingle()
  return data ?? null
}

export default function App() {
  const [mode, setMode] = useState(leerModo)
  const [theme, setTheme] = useState(leerTema)
  const [fontStep, setFontStep] = useState(leerTamano)
  const [view, setView] = useState('explorar')
  const [demo, setDemo] = useState(false)
  const [demoPerfiles, setDemoPerfiles] = useState({ apoyo: null, colaborador: null })
  const [usuario, setUsuario] = useState(null)
  const [reglasAbiertas, setReglasAbiertas] = useState(false)
  const [loginAbierto, setLoginAbierto] = useState(false)
  const [publicarAbierto, setPublicarAbierto] = useState(false)
  const [accion, setAccion] = useState(null)
  const [leyendo, setLeyendo] = useState(false)
  const [cargandoDemo, setCargandoDemo] = useState(false)
  const [toast, setToast] = useState(null)
  const mainRef = useRef(null)

  const perfilActivo = demo ? (demoPerfiles[mode] ?? null) : (usuario?.perfil ?? null)
  const esDemo = demo && Boolean(perfilActivo)

  useEffect(() => {
    document.documentElement.dataset.mode = mode
    try {
      localStorage.setItem('ms-mode', mode)
    } catch {
      /* sin almacenamiento */
    }
  }, [mode])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem('ms-theme', theme)
    } catch {
      /* sin almacenamiento */
    }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0f16' : '#ffffff')
  }, [theme])

  useEffect(() => {
    document.documentElement.style.fontSize = `${TAMANOS[fontStep]}px`
    try {
      localStorage.setItem('ms-font', String(fontStep))
    } catch {
      /* sin almacenamiento */
    }
  }, [fontStep])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [view])

  useEffect(() => {
    if (!toast) return undefined
    const t = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(t)
  }, [toast])

  useEffect(() => {
    if (!supabase) return undefined
    let activo = true

    async function restaurar() {
      const { data } = await supabase.auth.getSession()
      if (!activo || !data.session) return
      const perfil = await obtenerPerfil(data.session.user.id)
      if (activo && perfil) {
        setUsuario({ perfil, email: data.session.user.email })
        setMode(uiDesdeDb(perfil.modo))
      }
    }
    restaurar()

    const { data: suscripcion } = supabase.auth.onAuthStateChange(async (_evento, sesion) => {
      if (!activo) return
      if (!sesion) {
        setUsuario(null)
        return
      }
      const perfil = await obtenerPerfil(sesion.user.id)
      if (activo && perfil) {
        setUsuario({ perfil, email: sesion.user.email })
        setMode(uiDesdeDb(perfil.modo))
      }
    })

    return () => {
      activo = false
      suscripcion.subscription.unsubscribe()
    }
  }, [])

  const avisar = useCallback((mensaje) => {
    setToast(mensaje)
  }, [])

  function leerSeccion() {
    if (!('speechSynthesis' in window)) {
      avisar('Este navegador no permite lectura en voz alta')
      return
    }
    if (leyendo) {
      window.speechSynthesis.cancel()
      setLeyendo(false)
      return
    }
    const bloque = document.querySelector('.app-main')
    const titulo = bloque?.querySelector('h1')?.innerText?.trim() ?? 'Match Social'
    const subtitulos = [...(bloque?.querySelectorAll('h2') ?? [])]
      .map((h) => h.innerText.trim())
      .filter(Boolean)
      .slice(0, 4)
      .join('. ')
    const texto = `Sección: ${titulo}. ${subtitulos}`
    const mensaje = new SpeechSynthesisUtterance(texto)
    mensaje.lang = 'es-CL'
    mensaje.rate = 1
    const voz = window.speechSynthesis.getVoices().find((v) => v.lang?.toLowerCase().startsWith('es'))
    if (voz) mensaje.voice = voz
    mensaje.onend = () => setLeyendo(false)
    mensaje.onerror = () => setLeyendo(false)
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(mensaje)
    setLeyendo(true)
  }

  async function iniciarSesion({ email, clave }) {
    if (!supabase) return 'Supabase no está configurado'
    const { data, error } = await supabase.auth.signInWithPassword({ email, password: clave })
    if (error) return traducirAuth(error.message)
    const perfil = await obtenerPerfil(data.user.id)
    if (!perfil) return 'Tu cuenta existe pero no tiene perfil. Vuelve a crear la cuenta'
    setUsuario({ perfil, email: data.user.email })
    setMode(uiDesdeDb(perfil.modo))
    setDemo(false)
    setLoginAbierto(false)
    avisar(`Sesión iniciada como ${perfil.nombre_completo}`)
    return null
  }

  async function registrar({ nombre, apellido, email, clave, modo, comuna, region, bio, horas }) {
    if (!supabase) return 'Supabase no está configurado'
    const nombreCompleto = `${nombre} ${apellido}`.trim()
    const { data, error } = await supabase.auth.signUp({
      email,
      password: clave,
      options: { data: { nombre_completo: nombreCompleto, modo: dbDesdeUi(modo) } },
    })
    if (error) return traducirAuth(error.message)
    if (!data.user) return 'No se pudo crear la cuenta'

    let user = data.user
    let session = data.session

    // Si la confirmación de correo está activa, el registro no devuelve sesión.
    // Entramos directo para que la persona no quede a medias.
    if (!session) {
      const { data: login, error: errorLogin } = await supabase.auth.signInWithPassword({
        email,
        password: clave,
      })
      if (errorLogin) return 'Cuenta creada. Ya puedes entrar con tu correo y clave'
      user = login.user
      session = login.session
    }

    const { data: perfil, error: errorPerfil } = await supabase
      .from('profiles')
      .insert({
        auth_id: user.id,
        nombre_completo: nombreCompleto,
        nombre,
        apellido,
        modo: dbDesdeUi(modo),
        bio: bio || '',
        comuna: comuna || '',
        region: region || '',
        areas_interes: [],
        horas_mensuales: modo === 'colaborador' ? Number(horas) || 8 : null,
        metodo_contacto: 'correo',
        dato_contacto: email,
      })
      .select()
      .single()

    if (errorPerfil) return errorPerfil.message

    if (session) {
      setUsuario({ perfil, email: user.email })
      setMode(uiDesdeDb(perfil.modo))
      setDemo(false)
      setLoginAbierto(false)
      avisar(`Cuenta creada como ${perfil.nombre_completo}`)
      return null
    }
    return 'Cuenta creada. Revisa tu correo para confirmar y luego entra'
  }

  async function cerrarSesion() {
    if (supabase) await supabase.auth.signOut()
    setUsuario(null)
    setDemo(false)
    setView('explorar')
    avisar('Sesión cerrada')
  }

  async function activarDemo() {
    if (!supabase || cargandoDemo) return
    setCargandoDemo(true)
    avisar('Preparando la vista previa')
    const siguiente = mode === 'apoyo' ? 'colaborador' : 'apoyo'
    let prof = null
    let org = null

    // La vista previa sigue a la última postulación abierta: así la
    // organización y la persona colaboradora son las dos partes de la misma
    // conversación, y el demo nunca muestra una bandeja vacía ni un caso cerrado.
    const { data: abiertas } = await supabase
      .from('postulaciones')
      .select('caso_id, profesional_id')
      .in('estado', ['pendiente', 'en_prematch'])
      .order('created_at', { ascending: false })
      .limit(1)
    let ultima = abiertas?.[0] ?? null
    if (!ultima) {
      const { data: todas } = await supabase
        .from('postulaciones')
        .select('caso_id, profesional_id')
        .order('created_at', { ascending: false })
        .limit(1)
      ultima = todas?.[0] ?? null
    }

    if (ultima?.profesional_id) {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', ultima.profesional_id)
        .maybeSingle()
      prof = data ?? null
    }

    if (ultima?.caso_id) {
      const { data: caso } = await supabase
        .from('casos')
        .select('org_id')
        .eq('id', ultima.caso_id)
        .maybeSingle()
      if (caso?.org_id) {
        const { data: duenia } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', caso.org_id)
          .maybeSingle()
        org = duenia ?? null
      }
    }

    if (!prof) {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('modo', 'colaborador')
        .limit(1)
      prof = data?.[0] ?? null
    }
    if (!org) {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('modo', 'busco_apoyo')
        .limit(1)
      org = data?.[0] ?? null
    }

    if (!org || !prof) {
      setCargandoDemo(false)
      avisar('No hay perfiles para la vista previa. Carga los datos primero')
      return
    }

    setDemoPerfiles({ apoyo: org, colaborador: prof })
    setDemo(true)
    setMode(siguiente)
    setView('explorar')
    // Cerrar cualquier ventana abierta: si no, la vista previa queda detrás
    // del modal y parece que la app se trabó.
    setLoginAbierto(false)
    setPublicarAbierto(false)
    setAccion(null)
    setCargandoDemo(false)
    avisar(`Vista previa: ${siguiente === 'apoyo' ? 'Busco Apoyo' : 'Colaborador'}`)
  }

  function salirDemo() {
    setDemo(false)
    avisar('Vista previa cerrada')
  }

  async function cambiarModo(nuevoModo) {
    // Mientras la vista previa se prepara, cambiar de modo la dejaría a medias.
    if (cargandoDemo) return
    setMode(nuevoModo)
    if (usuario && !demo && supabase) {
      const { error } = await supabase
        .from('profiles')
        .update({ modo: dbDesdeUi(nuevoModo) })
        .eq('id', usuario.perfil.id)
      if (!error) {
        setUsuario({
          ...usuario,
          perfil: { ...usuario.perfil, modo: dbDesdeUi(nuevoModo) },
        })
      }
    }
  }

  async function guardarPerfil(cambios) {
    if (!usuario || demo || !supabase) {
      return 'La vista previa es de solo lectura. Crea una cuenta para guardar cambios'
    }
    const { data, error } = await supabase
      .from('profiles')
      .update(cambios)
      .eq('id', usuario.perfil.id)
      .select()
      .single()
    if (error) return error.message
    setUsuario({ ...usuario, perfil: data })
    setMode(uiDesdeDb(data.modo))
    avisar('Perfil actualizado')
    return null
  }

  function abrirPublicar() {
    if (!perfilActivo) {
      setLoginAbierto(true)
      avisar('Inicia sesión o usa la vista previa para publicar')
      return
    }
    if (perfilActivo.modo !== 'busco_apoyo') {
      setView('configuracion')
      avisar('Cambia tu modo a Busco Apoyo en Configuración para publicar')
      return
    }
    setPublicarAbierto(true)
  }

  async function publicarSolicitud(datos) {
    if (!perfilActivo) return 'Necesitas un perfil de organización'
    if (!supabase) return 'Supabase no está configurado'

    let mediaUrl = null
    if (datos.archivo) {
      const nombreArchivo = `${perfilActivo.id}/${Date.now()}-${datos.archivo.name.replace(
        /[^a-zA-Z0-9._-]/g,
        '-',
      )}`
      const { error: errorSubida } = await supabase.storage
        .from('casos-media')
        .upload(nombreArchivo, datos.archivo, { cacheControl: '3600', upsert: false })
      if (errorSubida) return `No se pudo subir el archivo: ${errorSubida.message}`
      mediaUrl = supabase.storage.from('casos-media').getPublicUrl(nombreArchivo).data.publicUrl
    }

    const { error } = await supabase.from('casos').insert({
      org_id: perfilActivo.id,
      titulo: datos.titulo,
      descripcion: datos.descripcion,
      categoria: datos.categoria,
      fecha_limite: datos.fechaLimite || null,
      ubicacion: datos.comuna || perfilActivo.comuna,
      media_url: mediaUrl,
    })
    if (error) return error.message

    setPublicarAbierto(false)
    avisar('Solicitud publicada. Ya está disponible para postular')
    return null
  }

  async function abrirAccion(item) {
    if (!perfilActivo) {
      setLoginAbierto(true)
      avisar('Inicia sesión o usa la vista previa para participar')
      return
    }
    const esperado = mode === 'apoyo' ? 'busco_apoyo' : 'colaborador'
    if (perfilActivo.modo !== esperado) {
      setView('configuracion')
      avisar('Tu perfil no coincide con este modo. Revísalo en Configuración')
      return
    }

    if (mode === 'apoyo') {
      const { data: casos } = await supabase
        .from('casos')
        .select('id')
        .eq('org_id', perfilActivo.id)
        .eq('estado', 'abierto')
        .limit(1)
      if (!casos?.length) {
        avisar('Primero publica una solicitud para invitar a alguien')
        setPublicarAbierto(true)
        return
      }
      setAccion({ tipo: 'invitar', item, casoId: casos[0].id })
    } else {
      setAccion({ tipo: 'postular', item })
    }
  }

  async function confirmarAccion({ horas }) {
    if (!perfilActivo || !accion) return 'No hay perfil o acción'
    if (!supabase) return 'Supabase no está configurado'

    const { error } = await supabase.from('postulaciones').insert({
      caso_id: accion.tipo === 'postular' ? accion.item.id : accion.casoId,
      profesional_id: accion.tipo === 'postular' ? perfilActivo.id : accion.item.id,
      horas_estimadas: horas,
      estado: 'en_prematch',
    })
    if (error) {
      if (error.code === '23505') return 'Ya existe una postulación para esta solicitud'
      return error.message
    }
    setAccion(null)
    setView('prematch')
    avisar(accion.tipo === 'postular' ? 'Postulación enviada' : 'Invitación enviada')
    return null
  }

  return (
    <>
      <div className="app-shell">
        <Header
          mode={mode}
          onModeChange={cambiarModo}
          view={view}
          onNavigate={setView}
          theme={theme}
          onToggleTheme={() => setTheme((v) => (v === 'dark' ? 'light' : 'dark'))}
          fontStep={fontStep}
          onFontDecrease={() => setFontStep((v) => Math.max(0, v - 1))}
          onFontIncrease={() => setFontStep((v) => Math.min(3, v + 1))}
          sesion={usuario}
          onLogin={() => setLoginAbierto(true)}
          onLogout={cerrarSesion}
          demo={demo}
          onDemo={activarDemo}
          onExitDemo={salirDemo}
          leyendo={leyendo}
          onReadAloud={leerSeccion}
        />

        <main className="app-main" ref={mainRef}>
          {view === 'que-es' && (
            <WhatIs onGoHow={() => setView('como-funciona')} onGoExplore={() => setView('explorar')} />
          )}
          {view === 'como-funciona' && <HowItWorks onGoExplore={() => setView('explorar')} />}
          {view === 'explorar' && (
            <Explore
              key={mode}
              mode={mode}
              onPublish={abrirPublicar}
              onAccion={abrirAccion}
              onGoHow={() => setView('como-funciona')}
            />
          )}
          {view === 'prematch' && (
            <PreMatch
              perfil={perfilActivo}
              onLogin={() => setLoginAbierto(true)}
              onNotify={avisar}
            />
          )}
          {view === 'configuracion' && (
            <Config
              key={perfilActivo?.id ?? 'anonimo'}
              perfil={perfilActivo}
              esDemo={esDemo}
              onSave={guardarPerfil}
              onLogin={() => setLoginAbierto(true)}
              onDemo={activarDemo}
              modoUi={mode}
            />
          )}
        </main>

        <Footer onOpenRules={() => setReglasAbiertas(true)} />
      </div>

      <RulesModal open={reglasAbiertas} onClose={() => setReglasAbiertas(false)} />
      <LoginModal
        open={loginAbierto}
        onClose={() => setLoginAbierto(false)}
        onLogin={iniciarSesion}
        onRegister={registrar}
        onDemo={activarDemo}
      />
      <PublishModal
        open={publicarAbierto}
        onClose={() => setPublicarAbierto(false)}
        onSubmit={publicarSolicitud}
      />
      <ActionModal
        abierto={Boolean(accion)}
        tipo={accion?.tipo}
        item={accion?.item}
        perfil={perfilActivo}
        onClose={() => setAccion(null)}
        onConfirm={confirmarAccion}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={14} aria-hidden="true" />
          {toast}
        </div>
      )}
    </>
  )
}
