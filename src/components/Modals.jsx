import { useEffect, useRef, useState } from 'react'
import { Mic, MicOff, Sparkles, Upload, X } from 'lucide-react'
import { CATEGORIAS, REGIONES } from '../data'

export function Modal({ open, onClose, title, subtitle, children, wide }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className={`modal${wide ? ' modal--wide' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__head">
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button type="button" className="modal__close" onClick={onClose} aria-label="Cerrar">
            <X size={15} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function LoginModal({ open, onClose, onLogin, onRegister, onDemo }) {
  const [tab, setTab] = useState('entrar')
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    email: '',
    clave: '',
    modo: 'busco_apoyo',
    comuna: '',
    region: 'Metropolitana',
    bio: '',
    horas: 8,
  })

  function set(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }))
  }

  async function submit(e) {
    e.preventDefault()
    setError(null)
    setEnviando(true)
    const mensaje =
      tab === 'entrar'
        ? await onLogin({ email: form.email, clave: form.clave })
        : await onRegister(form)
    setEnviando(false)
    if (mensaje) setError(mensaje)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Entrar a Match Social"
      subtitle="Con cuenta se guarda el avance. Sin cuenta, también se puede mirar"
    >
      <div className="tabs">
        <button type="button" aria-pressed={tab === 'entrar'} onClick={() => setTab('entrar')}>
          Iniciar sesión
        </button>
        <button type="button" aria-pressed={tab === 'crear'} onClick={() => setTab('crear')}>
          Crear cuenta
        </button>
      </div>

      <form className="form-grid" onSubmit={submit}>
        {tab === 'crear' && (
          <>
            <div className="form-grid form-grid--2">
              <label className="field">
                <span>Nombre</span>
                <input
                  required
                  value={form.nombre}
                  onChange={(e) => set('nombre', e.target.value)}
                  placeholder="Sarita"
                />
              </label>
              <label className="field">
                <span>Apellido</span>
                <input
                  required
                  value={form.apellido}
                  onChange={(e) => set('apellido', e.target.value)}
                  placeholder="Abarza"
                />
              </label>
            </div>
            <label className="field">
              <span>¿Cómo vas a usar Match Social?</span>
              <select value={form.modo} onChange={(e) => set('modo', e.target.value)}>
                <option value="busco_apoyo">Busco Apoyo — necesito una mano</option>
                <option value="colaborador">Colaborador — ofrezco mi talento</option>
              </select>
            </label>

            <div className="form-grid form-grid--2">
              <label className="field">
                <span>Comuna</span>
                <input
                  value={form.comuna}
                  onChange={(e) => set('comuna', e.target.value)}
                  placeholder="Talca"
                />
              </label>
              <label className="field">
                <span>Región</span>
                <select value={form.region} onChange={(e) => set('region', e.target.value)}>
                  {REGIONES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="field">
              <span>Quién es y qué hace</span>
              <textarea
                value={form.bio}
                onChange={(e) => set('bio', e.target.value)}
                placeholder="Junta de vecinos de Talca, o contadora con quince años de oficio"
              />
            </label>

            {form.modo === 'colaborador' && (
              <label className="field">
                <span>Horas que puedes compartir al mes</span>
                <input
                  type="number"
                  min={1}
                  max={40}
                  value={form.horas}
                  onChange={(e) => set('horas', e.target.value)}
                />
                <span className="field__hint">Compromisos cortos y reales funcionan mejor</span>
              </label>
            )}
          </>
        )}

        <label className="field">
          <span>Correo electrónico</span>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => set('email', e.target.value)}
            placeholder="correo@dominio.cl"
            autoComplete="email"
          />
        </label>
        <label className="field">
          <span>Clave</span>
          <input
            type="password"
            required
            minLength={6}
            value={form.clave}
            onChange={(e) => set('clave', e.target.value)}
            placeholder="Mínimo 6 caracteres"
            autoComplete={tab === 'entrar' ? 'current-password' : 'new-password'}
          />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="btn btn--primary btn--block" disabled={enviando}>
          {enviando ? 'Un momento…' : tab === 'entrar' ? 'Entrar' : 'Crear cuenta'}
        </button>
      </form>

      <div style={{ marginTop: 14, borderTop: '1px solid var(--line)', paddingTop: 14 }}>
        <button type="button" className="btn btn--soft btn--block" onClick={onDemo}>
          <Sparkles size={14} aria-hidden="true" /> Mirar sin crear cuenta
        </button>
        <p className="field__hint" style={{ marginTop: 6, textAlign: 'center' }}>
          Se puede cambiar entre Busco Apoyo y Colaborador en cualquier momento
        </p>
      </div>
    </Modal>
  )
}

export function PublishModal({ open, onClose, onSubmit }) {
  const [form, setForm] = useState({
    titulo: '',
    categoria: CATEGORIAS[0],
    descripcion: '',
    fechaLimite: '',
    comuna: '',
    region: 'Maule',
  })
  const [archivo, setArchivo] = useState(null)
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)
  const [dictando, setDictando] = useState(false)
  const recoRef = useRef(null)

  function set(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }))
  }

  function dictar() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) {
      setError('Este navegador no permite dictado por voz. La descripción se puede escribir a mano')
      return
    }
    if (dictando) {
      recoRef.current?.stop()
      setDictando(false)
      return
    }
    const reco = new SR()
    reco.lang = 'es-CL'
    reco.continuous = true
    reco.interimResults = false
    reco.onresult = (evento) => {
      let texto = ''
      for (let i = evento.resultIndex; i < evento.results.length; i++) {
        texto += evento.results[i][0].transcript
      }
      setForm((prev) => ({
        ...prev,
        descripcion: `${prev.descripcion}${prev.descripcion ? ' ' : ''}${texto.trim()}`,
      }))
    }
    reco.onerror = () => setDictando(false)
    reco.onend = () => setDictando(false)
    recoRef.current = reco
    reco.start()
    setDictando(true)
  }

  async function submit(e) {
    e.preventDefault()
    setError(null)
    setEnviando(true)
    const mensaje = await onSubmit({ ...form, archivo })
    setEnviando(false)
    if (mensaje) setError(mensaje)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Publicar una solicitud de apoyo"
      subtitle="Basta con contar lo que falta, en palabras simples. No hay que calcular horas técnicas"
      wide
    >
      <form className="form-grid" onSubmit={submit}>
        <label className="field">
          <span>Qué se necesita, en una línea</span>
          <input
            required
            minLength={6}
            value={form.titulo}
            onChange={(e) => set('titulo', e.target.value)}
            placeholder="Reparar el techo de la sede antes del invierno"
          />
        </label>

        <div className="form-grid form-grid--2">
          <label className="field">
            <span>Categoría</span>
            <select value={form.categoria} onChange={(e) => set('categoria', e.target.value)}>
              {CATEGORIAS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Para cuándo se necesita</span>
            <input
              type="date"
              value={form.fechaLimite}
              onChange={(e) => set('fechaLimite', e.target.value)}
            />
          </label>
        </div>

        <label className="field">
          <span>Qué pasa y para qué sirve la ayuda</span>
          <textarea
            required
            minLength={18}
            value={form.descripcion}
            onChange={(e) => set('descripcion', e.target.value)}
            placeholder="La sede se llueve cada invierno. Se necesita orientación para reparar la techumbre antes de las lluvias"
          />
        </label>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn--soft" onClick={dictar} aria-pressed={dictando}>
            {dictando ? <MicOff size={14} aria-hidden="true" /> : <Mic size={14} aria-hidden="true" />}
            {dictando ? 'Detener dictado' : 'Dictar en voz alta'}
          </button>
          <label className="btn btn--ghost" style={{ cursor: 'pointer' }}>
            <Upload size={14} aria-hidden="true" />
            {archivo ? 'Cambiar foto' : 'Agregar foto'}
            <input
              type="file"
              accept="image/*,video/mp4,video/webm"
              hidden
              onChange={(e) => setArchivo(e.target.files?.[0] ?? null)}
            />
          </label>
        </div>
        {archivo && <p className="field__hint">Archivo listo: {archivo.name}</p>}

        <div className="form-grid form-grid--2">
          <label className="field">
            <span>Comuna</span>
            <input
              required
              value={form.comuna}
              onChange={(e) => set('comuna', e.target.value)}
              placeholder="Talca"
            />
          </label>
          <label className="field">
            <span>Región</span>
            <select value={form.region} onChange={(e) => set('region', e.target.value)}>
              {REGIONES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="modal__actions">
          <button type="button" className="btn btn--ghost" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" className="btn btn--primary" disabled={enviando}>
            {enviando ? 'Publicando…' : 'Publicar solicitud'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export function ActionModal({ abierto, tipo, item, perfil, onClose, onConfirm }) {
  const [horas, setHoras] = useState(perfil?.horas ?? 6)
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setError(null)
    setEnviando(true)
    const mensaje = await onConfirm({ horas: Number(horas) })
    setEnviando(false)
    if (mensaje) setError(mensaje)
  }

  if (!abierto) return null
  return (
    <Modal
      open
      onClose={onClose}
      title={tipo === 'invitar' ? 'Invitar a colaborar' : 'Postular a esta solicitud'}
      subtitle={
        tipo === 'invitar'
          ? `Una invitación directa a ${item?.nombre ?? 'esta persona'}, con las horas acordadas`
          : `Horas al mes para ${item?.org ?? 'la organización'}, sin comprometer el año completo`
      }
    >
      <form className="form-grid" onSubmit={submit}>
        <div className="pm-card" style={{ padding: 12 }}>
          <strong style={{ fontFamily: 'var(--font-title)' }}>
            {tipo === 'invitar' ? item?.nombre : item?.titulo}
          </strong>
          <p style={{ fontSize: '0.8rem', color: 'var(--ink-2)' }}>
            {tipo === 'invitar' ? item?.bio : item?.descripcion}
          </p>
        </div>

        <label className="field">
          <span>Horas mensuales que puedes comprometer</span>
          <input
            type="number"
            min={1}
            max={40}
            required
            value={horas}
            onChange={(e) => setHoras(e.target.value)}
          />
          <span className="field__hint">Compromisos cortos y reales funcionan mejor que promesas anuales</span>
        </label>

        {error && <p className="form-error">{error}</p>}

        <div className="modal__actions">
          <button type="button" className="btn btn--ghost" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" className="btn btn--primary" disabled={enviando}>
            {enviando ? 'Enviando…' : tipo === 'invitar' ? 'Enviar invitación' : 'Enviar postulación'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export function RulesModal({ open, onClose }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Reglas de convivencia y privacidad"
      subtitle="Lo que cuidamos entre todas las personas que usan Match Social"
      wide
    >
      <ol style={{ paddingLeft: 18, display: 'grid', gap: 9, fontSize: '0.87rem', color: 'var(--ink-2)' }}>
        <li>
          <strong style={{ color: 'var(--ink)' }}>Respeto primero.</strong> No se toleran
          discriminaciones por edad, género, origen, discapacidad ni condición laboral.
        </li>
        <li>
          <strong style={{ color: 'var(--ink)' }}>Contacto protegido.</strong> Antes del match solo se
          muestra el nombre de pila. El apellido y los datos de contacto se liberan al confirmar.
        </li>
        <li>
          <strong style={{ color: 'var(--ink)' }}>Compromisos honestos.</strong> Se declaran horas
          mensuales que realmente se pueden cumplir. Si cambian las condiciones, se avisa a tiempo.
        </li>
        <li>
          <strong style={{ color: 'var(--ink)' }}>Sin dinero de por medio.</strong> El apoyo es
          solidario y gratuito. Cualquier cobro o intercambio comercial está fuera de la plataforma.
        </li>
        <li>
          <strong style={{ color: 'var(--ink)' }}>Reseñas con cuidado.</strong> La organización califica
          el trabajo realizado, sin datos personales ni comentarios ofensivos.
        </li>
        <li>
          <strong style={{ color: 'var(--ink)' }}>Datos mínimos.</strong> Solo se guarda lo necesario
          para conectar ambas partes. Nada se comparte con terceros.
        </li>
      </ol>
      <div className="modal__actions">
        <button type="button" className="btn btn--primary" onClick={onClose}>
          Entendido
        </button>
      </div>
    </Modal>
  )
}
