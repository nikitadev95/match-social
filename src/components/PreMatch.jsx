import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  BadgeCheck,
  CheckCircle2,
  HeartHandshake,
  Lock,
  MessageSquare,
  Printer,
  Send,
  Star,
} from 'lucide-react'
import { ETIQUETAS_RESENA } from '../data'
import { supabase } from '../lib/supabase'

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

function nombrePila(nombre) {
  return (nombre ?? '').trim().split(' ')[0] || 'Alguien'
}

function hashCertificado(matchId) {
  const base = `${matchId}-match-social`
  let h = 0
  for (let i = 0; i < base.length; i++) {
    h = (h * 31 + base.charCodeAt(i)) >>> 0
  }
  return `MS-${h.toString(36).toUpperCase().padStart(7, '0')}`
}

export default function PreMatch({ perfil, onLogin, onNotify }) {
  const [filas, setFilas] = useState([])
  const [casos, setCasos] = useState({})
  const [personas, setPersonas] = useState({})
  const [seleccion, setSeleccion] = useState(null)
  const [preguntas, setPreguntas] = useState([])
  const [match, setMatch] = useState(null)
  const [resena, setResena] = useState(null)
  const [certificado, setCertificado] = useState(null)
  const [texto, setTexto] = useState('')
  const [cargando, setCargando] = useState(true)
  const canal = useRef(null)

  const esOrganizacion = perfil?.modo === 'busco_apoyo'

  const cargar = useCallback(async () => {
    if (!supabase || !perfil || !UUID_RE.test(perfil.id ?? '')) {
      setCargando(false)
      return
    }
    setCargando(true)
    const { data: postulaciones, error } = await supabase
      .from('postulaciones')
      .select('*')
      .in('estado', ['pendiente', 'en_prematch', 'aceptado'])
      .order('created_at', { ascending: false })
      .limit(80)

    if (error) {
      setCargando(false)
      onNotify?.('No se pudo leer el Pre-Match. Revisa la base de datos')
      return
    }

    const idsCasos = [...new Set((postulaciones ?? []).map((p) => p.caso_id).filter(Boolean))]
    const idsPros = [...new Set((postulaciones ?? []).map((p) => p.profesional_id).filter(Boolean))]

    const resCasos = idsCasos.length
      ? await supabase.from('casos').select('*').in('id', idsCasos)
      : { data: [] }

    const mapCasos = Object.fromEntries((resCasos.data ?? []).map((c) => [c.id, c]))
    const idsOrgs = [...new Set((resCasos.data ?? []).map((c) => c.org_id).filter(Boolean))]
    const idsPersonas = [...new Set([...idsPros, ...idsOrgs])]

    const resPros = idsPersonas.length
      ? await supabase.from('profiles').select('*').in('id', idsPersonas)
      : { data: [] }

    const mapPros = Object.fromEntries((resPros.data ?? []).map((p) => [p.id, p]))

    // Solo las que me involucran: soy la organización dueña del caso o soy el profesional.
    const mias = (postulaciones ?? []).filter((p) => {
      const caso = mapCasos[p.caso_id]
      return p.profesional_id === perfil.id || (caso && caso.org_id === perfil.id)
    })

    setFilas(mias)
    setCasos(mapCasos)
    setPersonas(mapPros)
    setCargando(false)
    setSeleccion((prev) => prev ?? mias[0] ?? null)
  }, [perfil, onNotify])

  useEffect(() => {
    cargar()
  }, [cargar])

  // Realtime: un canal por tabla, así una suscripción no arrastra a las otras.
  useEffect(() => {
    if (!supabase) return undefined
    const canales = ['prematch_preguntas', 'postulaciones', 'matches'].map((tabla) =>
      supabase
        .channel(`ms-${tabla}`)
        .on('postgres_changes', { event: '*', schema: 'public', table: tabla }, () => cargar())
        .subscribe(),
    )
    canal.current = canales
    return () => {
      canales.forEach((c) => supabase.removeChannel(c))
    }
  }, [cargar])

  const caso = seleccion ? casos[seleccion.caso_id] : null
  const profesional = seleccion ? personas[seleccion.profesional_id] : null
  const org = caso ? personas[caso.org_id] : null

  // Preguntas y match de la postulación seleccionada.
  useEffect(() => {
    if (!supabase || !seleccion) return undefined
    let vivo = true

    async function cargarDetalle() {
      const [{ data: preg }, { data: matches }, { data: resenas }, { data: certs }] =
        await Promise.all([
          supabase
            .from('prematch_preguntas')
            .select('*')
            .eq('postulacion_id', seleccion.id)
            .order('created_at', { ascending: true }),
          supabase.from('matches').select('*').eq('caso_id', seleccion.caso_id),
          supabase.from('resenas').select('*').eq('match_id', seleccion.id).limit(1),
          supabase
            .from('certificados')
            .select('*')
            .eq('profesional_id', seleccion.profesional_id)
            .order('generado_at', { ascending: false })
            .limit(1),
        ])
      if (!vivo) return
      setPreguntas(preg ?? [])
      const mio = (matches ?? []).find((m) => m.profesional_id === seleccion.profesional_id) ?? null
      setMatch(mio)
      setResena(resenas?.[0] ?? null)
      setCertificado(certs?.[0] ?? null)
    }

    cargarDetalle()
    const id = setInterval(cargarDetalle, 4000)
    return () => {
      vivo = false
      clearInterval(id)
    }
  }, [seleccion])

  const contactoLiberado = Boolean(match)
  const yaPregunte = preguntas.some((q) => q.remitente_id === perfil?.id)
  const porResponder = preguntas.some((q) => !q.respuesta && q.remitente_id !== perfil?.id)
  const bloquearPregunta = yaPregunte && !porResponder

  async function enviarPregunta(e) {
    e.preventDefault()
    if (!texto.trim() || !seleccion) return
    const { error } = await supabase.from('prematch_preguntas').insert({
      postulacion_id: seleccion.id,
      remitente_id: perfil.id,
      pregunta: texto.trim(),
    })
    if (error) return onNotify?.(error.message)
    setTexto('')
    onNotify?.('Pregunta enviada en vivo')
  }

  async function responder(pregunta) {
    if (!texto.trim()) return onNotify?.('Escribe tu respuesta antes de enviar')
    const { error } = await supabase
      .from('prematch_preguntas')
      .update({ respuesta: texto.trim() })
      .eq('id', pregunta.id)
    if (error) return onNotify?.(error.message)
    setTexto('')
    onNotify?.('Respuesta enviada')
  }

  async function confirmarMatch() {
    const { error } = await supabase.from('matches').insert({
      caso_id: seleccion.caso_id,
      profesional_id: seleccion.profesional_id,
      estado: 'activo',
    })
    if (error) return onNotify?.(error.message)

    await supabase
      .from('postulaciones')
      .update({ estado: 'aceptado' })
      .eq('id', seleccion.id)
    await supabase
      .from('postulaciones')
      .update({ estado: 'rechazado' })
      .eq('caso_id', seleccion.caso_id)
      .neq('id', seleccion.id)
    await supabase.from('casos').update({ estado: 'matcheado' }).eq('id', seleccion.caso_id)

    onNotify?.('Match confirmado · contacto liberado para ambas partes')
  }

  async function enviarResena({ estrellas, etiquetas, comentario }) {
    if (!match) return onNotify?.('Primero confirma el match')
    const { error } = await supabase.from('resenas').insert({
      match_id: match.id,
      organizacion_id: caso.org_id,
      profesional_id: seleccion.profesional_id,
      estrellas,
      etiquetas,
      comentario,
    })
    if (error) return onNotify?.(error.message)

    await supabase.from('matches').update({ estado: 'finalizado' }).eq('id', match.id)
    await supabase.from('casos').update({ estado: 'cerrado' }).eq('id', seleccion.caso_id)

    const hash = hashCertificado(match.id)
    await supabase.from('certificados').insert({
      profesional_id: seleccion.profesional_id,
      match_id: match.id,
      hash_verificable: hash,
    })
    const certificados = Number(profesional?.certificados ?? 0) + 1
    await supabase
      .from('profiles')
      .update({ estrellas_promedio: estrellas, certificados })
      .eq('id', seleccion.profesional_id)

    onNotify?.('Reseña registrada y certificado emitido')
  }

  const vista = useMemo(() => {
    if (!perfil) return 'anonimo'
    if (cargando) return 'cargando'
    if (!filas.length) return 'vacio'
    return 'listo'
  }, [perfil, cargando, filas.length])

  if (vista === 'anonimo') {
    return (
      <div className="view">
        <h1 className="section-title">Pre-Match</h1>
        <p className="section-lede">
          La sala privada donde ambas partes se hacen una pregunta antes de confirmar el match.
        </p>
        <div className="empty-card">
          <p style={{ marginBottom: 12 }}>Inicia sesión o explora con un perfil para entrar</p>
          <button type="button" className="btn btn--primary" onClick={onLogin}>
            Iniciar sesión
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="view">
      <span className="eyebrow">Pre-Match</span>
      <h1 className="section-title">Una pregunta por lado, antes de decidir</h1>
      <p className="section-lede">
        Los datos de contacto siguen ocultos. Cuando la organización confirma, se libera el nombre
        completo y el método de contacto para ambas partes.
      </p>

      {vista === 'cargando' && <div className="loading-state">Cargando tus conversaciones</div>}

      {vista === 'vacio' && (
        <div className="empty-card">
          <p>
            Aún no tienes conversaciones de Pre-Match. {esOrganizacion
              ? 'Invita a un colaborador desde Explorar.'
              : 'Postula a una solicitud desde Explorar.'}
          </p>
        </div>
      )}

      {vista === 'listo' && (
        <div className="pm-grid">
          <div className="pm-card">
            <h3>Conversaciones abiertas</h3>
            <p>Elige una para ver el detalle y hacer tu pregunta</p>
            <div className="pm-list">
              {filas.map((f) => {
                const c = casos[f.caso_id]
                const p = personas[f.profesional_id]
                const activa = seleccion?.id === f.id
                return (
                  <button
                    key={f.id}
                    type="button"
                    className="pm-item"
                    style={{
                      cursor: 'pointer',
                      borderColor: activa ? 'var(--accent)' : 'var(--line)',
                      background: activa ? 'var(--accent-soft)' : 'var(--surface-2)',
                      textAlign: 'left',
                    }}
                    onClick={() => setSeleccion(f)}
                  >
                    <span>
                      <strong>{c?.titulo ?? 'Solicitud'}</strong>
                      <span>
                        {nombrePila(p?.nombre_completo)} · {f.horas_estimadas ?? 0} h/mes
                      </span>
                    </span>
                    <span className="badge">{f.estado}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="pm-card">
            {seleccion && (
              <>
                <h3>{caso?.titulo ?? 'Solicitud'}</h3>
                <p>
                  {esOrganizacion
                    ? `Colaborador: ${nombrePila(profesional?.nombre_completo)}`
                    : `Organización: ${org?.nombre_completo ?? 'Organización'}`}{' '}
                  · {seleccion.horas_estimadas ?? 0} h/mes
                </p>

                <div className="chat">
                  {preguntas.length === 0 && (
                    <p className="chat-empty">
                      Todavía no hay preguntas. Escribe la tuya: una por lado es suficiente.
                    </p>
                  )}
                  {preguntas.map((q) => {
                    const mia = q.remitente_id === perfil.id
                    return (
                      <div key={q.id} style={{ display: 'grid', gap: 4 }}>
                        <div className={`bubble ${mia ? 'bubble--mio' : 'bubble--otro'}`}>
                          {q.pregunta}
                          <small>{mia ? 'Tu pregunta' : 'Pregunta de la otra parte'}</small>
                        </div>
                        {q.respuesta ? (
                          <div className={`bubble ${mia ? 'bubble--otro' : 'bubble--mio'}`}>
                            {q.respuesta}
                            <small>Respuesta</small>
                          </div>
                        ) : (
                          !mia && (
                            <div className="bubble bubble--otro" style={{ opacity: 0.75 }}>
                              Sin responder todavía
                            </div>
                          )
                        )}
                      </div>
                    )
                  })}
                </div>

                <form onSubmit={enviarPregunta} style={{ display: 'flex', gap: 8 }}>
                  {bloquearPregunta ? (
                    <p className="field__hint" style={{ flex: 1 }}>
                      Ya hiciste tu pregunta. Espera la respuesta de la otra parte
                    </p>
                  ) : (
                    <>
                      <input
                        value={texto}
                        onChange={(e) => setTexto(e.target.value)}
                        placeholder="Escribe tu pregunta o respuesta"
                        style={{
                          flex: 1,
                          border: '1px solid var(--line-strong)',
                          borderRadius: 10,
                          padding: '9px 11px',
                          background: 'var(--surface-2)',
                          color: 'var(--ink)',
                          fontFamily: 'var(--font-body)',
                        }}
                      />
                      <button type="submit" className="btn btn--primary">
                        <Send size={14} aria-hidden="true" /> Enviar
                      </button>
                    </>
                  )}
                </form>

                {preguntas.some((q) => !q.respuesta && q.remitente_id !== perfil.id) && (
                  <div style={{ marginTop: 10 }}>
                    {preguntas
                      .filter((q) => !q.respuesta && q.remitente_id !== perfil.id)
                      .map((q) => (
                        <button
                          key={q.id}
                          type="button"
                          className="btn btn--soft"
                          onClick={() => responder(q)}
                          style={{ marginRight: 6 }}
                        >
                          <MessageSquare size={13} aria-hidden="true" /> Responder arriba
                        </button>
                      ))}
                  </div>
                )}

                <div style={{ marginTop: 16, borderTop: '1px solid var(--line)', paddingTop: 14 }}>
                  {!contactoLiberado && (
                    <>
                      <p className="match-card__foot" style={{ marginBottom: 10 }}>
                        <Lock size={11} aria-hidden="true" /> El contacto se libera al confirmar
                      </p>
                      {esOrganizacion ? (
                        <button type="button" className="btn btn--primary btn--block" onClick={confirmarMatch}>
                          <CheckCircle2 size={15} aria-hidden="true" /> Confirmar Match Único
                        </button>
                      ) : (
                        <p className="field__hint">
                          Esperando que la organización confirme a un solo colaborador
                        </p>
                      )}
                    </>
                  )}

                  {contactoLiberado && (
                    <div style={{ display: 'grid', gap: 10 }}>
                      <div className="contacto-card">
                        <strong>Match confirmado</strong>
                        <span>
                          {org?.nombre_completo} · {org?.comuna ?? ''}
                        </span>
                        <br />
                        <span>
                          {profesional?.nombre_completo} · {profesional?.comuna ?? ''}
                        </span>
                      </div>

                      {match.estado !== 'finalizado' ? (
                        esOrganizacion ? (
                          <FormResena onEnviar={enviarResena} />
                        ) : (
                          <p className="field__hint">
                            Cuando el trabajo termine, la organización dejará la reseña y se emitirá
                            tu certificado
                          </p>
                        )
                      ) : (
                        <div className="certificado">
                          <BadgeCheck size={22} aria-hidden="true" style={{ color: 'var(--accent)' }} />
                          <h3>Certificado Digital Verificable</h3>
                          <p style={{ fontSize: '0.82rem', color: 'var(--ink-2)' }}>
                            {profesional?.nombre_completo} participó en «{caso?.titulo}» con {org?.nombre_completo}
                          </p>
                          <p className="hash">{certificado?.hash_verificable ?? hashCertificado(match.id)}</p>
                          <button
                            type="button"
                            className="btn btn--ghost"
                            onClick={() => window.print()}
                          >
                            <Printer size={14} aria-hidden="true" /> Imprimir o guardar en PDF
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function FormResena({ onEnviar }) {
  const [estrellas, setEstrellas] = useState(5)
  const [etiquetas, setEtiquetas] = useState([])
  const [comentario, setComentario] = useState('')

  function alternar(tag) {
    setEtiquetas((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  return (
    <div className="pm-card" style={{ padding: 14 }}>
      <h3 style={{ fontSize: '0.95rem' }}>
        <Star size={14} aria-hidden="true" /> Reseña obligatoria
      </h3>
      <p style={{ marginBottom: 8 }}>Califica el trabajo para liberar el certificado</p>
      <div className="stars" style={{ marginBottom: 10 }}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            className="star-btn"
            data-on={n <= estrellas}
            onClick={() => setEstrellas(n)}
            aria-label={`${n} estrellas`}
          >
            <Star size={20} fill={n <= estrellas ? 'currentColor' : 'none'} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="tag-pick" style={{ marginBottom: 10 }}>
        {ETIQUETAS_RESENA.map((tag) => (
          <button
            key={tag}
            type="button"
            aria-pressed={etiquetas.includes(tag)}
            onClick={() => alternar(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
      <textarea
        placeholder="Un comentario breve sobre el trabajo realizado"
        value={comentario}
        onChange={(e) => setComentario(e.target.value)}
        style={{
          width: '100%',
          minHeight: 70,
          border: '1px solid var(--line-strong)',
          borderRadius: 10,
          padding: 10,
          background: 'var(--surface-2)',
          color: 'var(--ink)',
          fontFamily: 'var(--font-body)',
          marginBottom: 10,
        }}
      />
      <button
        type="button"
        className="btn btn--primary btn--block"
        onClick={() => onEnviar({ estrellas, etiquetas, comentario })}
      >
        <HeartHandshake size={15} aria-hidden="true" /> Cerrar y emitir certificado
      </button>
    </div>
  )
}
