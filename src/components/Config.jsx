import { useState } from 'react'
import { CATEGORIAS, REGIONES } from '../data'

export default function Config({ perfil, esDemo, onSave, onLogin, onDemo, modoUi }) {
  const [form, setForm] = useState(() => ({
    nombre_completo: perfil?.nombre_completo ?? '',
    bio: perfil?.bio ?? '',
    comuna: perfil?.comuna ?? '',
    region: perfil?.region ?? 'Maule',
    categoria_brinda: perfil?.categoria_brinda ?? CATEGORIAS[0],
    areas: (perfil?.areas_interes ?? []).join(', '),
    experiencia: perfil?.experiencia ?? '',
    horas_mensuales: perfil?.horas_mensuales ?? 8,
    metodo_contacto: perfil?.metodo_contacto ?? 'whatsapp',
    dato_contacto: perfil?.dato_contacto ?? '',
  }))
  const [error, setError] = useState(null)
  const [guardando, setGuardando] = useState(false)
  const [guardado, setGuardado] = useState(false)

  if (!perfil) {
    return (
      <div className="view">
        <h1 className="section-title">Configuración</h1>
        <p className="section-lede">Aquí ajustas tu perfil, tu modo de uso y tu bolsa de horas.</p>
        <div className="empty-card">
          <p style={{ marginBottom: 12 }}>Necesitas una cuenta para editar tu perfil</p>
          <button type="button" className="btn btn--primary" onClick={onLogin}>
            Iniciar sesión
          </button>{' '}
          <button type="button" className="btn btn--soft" onClick={onDemo}>
            Explorar en 1 clic
          </button>
        </div>
      </div>
    )
  }

  function set(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }))
    setGuardado(false)
  }

  async function submit(e) {
    e.preventDefault()
    setError(null)
    setGuardando(true)
    const mensaje = await onSave({
      ...form,
      areas_interes: form.areas
        .split(',')
        .map((a) => a.trim())
        .filter(Boolean),
      experiencia: form.experiencia || null,
      horas_mensuales: Number(form.horas_mensuales),
    })
    setGuardando(false)
    if (mensaje) setError(mensaje)
    else setGuardado(true)
  }

  return (
    <div className="view">
      <span className="eyebrow">Configuración</span>
      <h1 className="section-title">Tu perfil y tu compromiso</h1>
      <p className="section-lede">
        Estás en <strong>{modoUi === 'apoyo' ? 'Modo Busco Apoyo' : 'Modo Colaborador'}</strong>. La
        experiencia es opcional: suma, pero nunca es requisito.
      </p>

      {esDemo && (
        <p className="source-note" style={{ marginBottom: 14 }}>
          Estás en la vista previa. Crea una cuenta para guardar cambios.
        </p>
      )}

      <form className="pm-card" onSubmit={submit} style={{ display: 'grid', gap: 12 }}>
        <label className="field">
          <span>Nombre de la organización o nombre completo</span>
          <input value={form.nombre_completo} onChange={(e) => set('nombre_completo', e.target.value)} />
        </label>

        <label className="field">
          <span>Biografía o descripción</span>
          <textarea value={form.bio} onChange={(e) => set('bio', e.target.value)} />
        </label>

        <div className="form-grid form-grid--2">
          <label className="field">
            <span>Comuna</span>
            <input value={form.comuna} onChange={(e) => set('comuna', e.target.value)} />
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

        <div className="form-grid form-grid--2">
          <label className="field">
            <span>Área principal</span>
            <select
              value={form.categoria_brinda}
              onChange={(e) => set('categoria_brinda', e.target.value)}
            >
              {CATEGORIAS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Horas mensuales comprometidas</span>
            <input
              type="number"
              min={1}
              max={40}
              value={form.horas_mensuales}
              onChange={(e) => set('horas_mensuales', e.target.value)}
            />
          </label>
        </div>

        <label className="field">
          <span>Áreas de interés (separadas por coma)</span>
          <input value={form.areas} onChange={(e) => set('areas', e.target.value)} />
        </label>

        <label className="field">
          <span>Experiencia (opcional)</span>
          <input
            value={form.experiencia}
            onChange={(e) => set('experiencia', e.target.value)}
            placeholder="Ej. 8 años en derecho de familia"
          />
        </label>

        <div className="form-grid form-grid--2">
          <label className="field">
            <span>Método de contacto preferido</span>
            <select
              value={form.metodo_contacto}
              onChange={(e) => set('metodo_contacto', e.target.value)}
            >
              <option value="whatsapp">WhatsApp o teléfono</option>
              <option value="correo">Correo electrónico</option>
            </select>
          </label>
          <label className="field">
            <span>Dato de contacto (privado)</span>
            <input
              value={form.dato_contacto}
              onChange={(e) => set('dato_contacto', e.target.value)}
              placeholder="+56 9 1234 5678"
            />
          </label>
        </div>

        {error && <p className="form-error">{error}</p>}
        {guardado && <p className="source-note">Perfil actualizado</p>}

        <div className="modal__actions">
          <button type="submit" className="btn btn--primary" disabled={guardando || esDemo}>
            {guardando ? 'Guardando…' : 'Guardar cambios'}
          </button>
        </div>
      </form>
    </div>
  )
}
