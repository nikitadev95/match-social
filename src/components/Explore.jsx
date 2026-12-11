import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Calculator,
  Clock3,
  FileCheck2,
  HandHeart,
  Heart,
  Lock,
  MapPin,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react'
import { useState } from 'react'
import { FILTROS } from '../data'
import { useExplorar } from '../hooks/useExplorar'

const HERO_IMG =
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80'
const HERO_ALT =
  'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80'

const COPY = {
  apoyo: {
    tag: 'Manos con oficio, dispuestas a ayudar',
    sub: 'Personas con oficio disponibles en su comuna. Si ninguna calza, se cuenta la necesidad en dos minutos y las postulaciones llegan solas.',
    listTitle: 'Personas disponibles para ayudar',
    primary: 'Invitar a colaborar',
    publish: 'Publicar solicitud de apoyo',
    asideLabel: 'Pedir una mano toma dos minutos',
    asideText:
      'Se describe lo que falta, en palabras simples, y llegan postulaciones de personas con oficio. La organización elige a quién invitar, sin costo y sin papeles.',
    asideCta: 'Publicar la necesidad',
    pills: [
      { Icono: ShieldCheck, label: 'Sin costo ni trámites' },
      { Icono: Clock3, label: 'Se acuerdan las horas' },
      { Icono: Lock, label: 'Contacto a resguardo' },
    ],
  },
  colaborador: {
    tag: 'Horas que cambian algo concreto',
    sub: 'Solicitudes de organizaciones reales. Se elige una, se ofrecen las horas que caben en el mes y se conversa antes de comprometerse.',
    listTitle: 'Organizaciones que piden una mano',
    primary: 'Postular',
    publish: null,
    asideLabel: 'Postular toma cinco minutos',
    asideText:
      'Se elige una solicitud que se sienta propia, se ofrecen las horas del mes y se conversa antes de confirmar. Nunca se promete más de lo que se puede cumplir.',
    asideCta: 'Ver los cuatro pasos',
    pills: [
      { Icono: Heart, label: 'Causas cerca de casa' },
      { Icono: Clock3, label: 'Pocas horas al mes' },
      { Icono: FileCheck2, label: 'Certificado para el CV' },
    ],
  },
}

function iniciales(nombre) {
  return (nombre || '?')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
}

function ProfileCard({ perfil, accion }) {
  const [sinFoto, setSinFoto] = useState(false)
  const pila = (perfil.nombre || '').trim().split(' ')[0]
  return (
    <article className="match-card">
      <div className="match-card__top">
        <span className="status">Disponible</span>
        <span className="chip" title={perfil.categoria}>
          {perfil.categoria}
        </span>
      </div>

      <div className="profile-head">
        {perfil.avatarUrl && !sinFoto ? (
          <img
            className="avatar"
            src={perfil.avatarUrl}
            alt={`Foto de ${pila}`}
            loading="lazy"
            onError={() => setSinFoto(true)}
          />
        ) : (
          <span className="avatar" aria-hidden="true">
            {iniciales(perfil.nombre)}
          </span>
        )}
        <div>
          <h3>{pila}</h3>
          <p>
            <MapPin size={11} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-1px' }} />{' '}
            {perfil.comuna} · {perfil.horas} h al mes
          </p>
        </div>
      </div>

      <p className="match-card__desc">{perfil.bio}</p>

      <div className="areas">
        {(perfil.areas ?? [])
          .filter((a) => a !== perfil.categoria)
          .slice(0, 3)
          .map((a) => (
            <span className="area" key={a}>
              {a}
            </span>
          ))}
      </div>

      {perfil.estrellas > 0 && (
        <p className="rating">
          <Star size={12} aria-hidden="true" />
          <strong>{Number(perfil.estrellas).toFixed(1)}</strong>
          <span>· {perfil.certificados} certificados</span>
        </p>
      )}

      <div className="match-card__meta">
        <div>
          <span className="meta-label">Compromiso</span>
          <span className="meta-value">{perfil.horas} h / mes</span>
        </div>
        <div>
          <span className="meta-label">Experiencia</span>
          <span className="meta-value">
            <BadgeCheck size={12} aria-hidden="true" />
            {perfil.experiencia ?? 'Opcional'}
          </span>
        </div>
      </div>

      {!perfil.experiencia && (
        <p className="entry-note">
          <Sparkles size={12} aria-hidden="true" />
          <span>
            <strong>Perfil de entrada.</strong> Sin años de oficio, con ganas y tiempo
          </span>
        </p>
      )}

      <p className="match-card__foot">
        <Lock size={11} aria-hidden="true" /> Contacto protegido hasta el match
      </p>

      {accion && <div className="match-card__action">{accion}</div>}
    </article>
  )
}

function CaseCard({ caso, accion }) {
  const esVideo = /\.(mp4|webm|mov|m4v)(\?|$)/i.test(caso.mediaUrl ?? '')
  return (
    <article className="match-card">
      <div className="match-card__top">
        <span className="status">Solicitud abierta</span>
        <span className="chip" title={caso.categoria}>
          {caso.categoria}
        </span>
      </div>

      <h3>{caso.titulo}</h3>

      <p className="match-card__org">
        <Building2 size={12} aria-hidden="true" />
        <strong>{caso.org}</strong>
        <span aria-hidden="true">·</span>
        <span>
          <MapPin size={11} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-1px' }} />{' '}
          {caso.comuna}
        </span>
      </p>

      <p className="match-card__desc">{caso.descripcion}</p>

      {caso.mediaUrl && (
        <div className="match-media">
          {esVideo ? (
            <video src={caso.mediaUrl} controls muted playsInline preload="metadata" />
          ) : (
            <img
              src={caso.mediaUrl}
              alt={`Archivo de la solicitud ${caso.titulo}`}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          )}
        </div>
      )}

      <div className="match-card__meta">
        <div>
          <span className="meta-label">Cierre ideal</span>
          <span className="meta-value">
            <Clock3 size={12} aria-hidden="true" /> {caso.dias} días
          </span>
        </div>
        <div>
          <span className="meta-label">Equidad</span>
          <span
            className={`equity${caso.apoyoReciente ? ' equity--yes' : ''}`}
            title="Se calcula automáticamente desde los matches confirmados en los últimos 30 días"
          >
            <Calculator size={11} aria-hidden="true" />
            {caso.apoyoReciente ? 'Apoyo reciente' : 'Aún sin apoyo'}
          </span>
        </div>
      </div>

      <p className="match-card__foot">
        <Lock size={11} aria-hidden="true" /> Contacto protegido hasta el match
      </p>

      {accion && <div className="match-card__action">{accion}</div>}
    </article>
  )
}

export default function Explore({ mode, onPublish, onAccion, onGoHow }) {
  const copy = COPY[mode]
  const { items, cargando, origen, error } = useExplorar(mode)
  const [filtro, setFiltro] = useState('Todas')
  const [imgError, setImgError] = useState(false)

  const lista = filtro === 'Todas' ? items : items.filter((i) => i.categoria === filtro)
  const sinDatos = !cargando && lista.length === 0

  return (
    <div className="view">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__copy">
          <span className="hero__tag">
            <Sparkles size={12} aria-hidden="true" /> {copy.tag}
          </span>
          <h1 id="hero-title">
            Un país donde faltan manos,
            <br />
            <em>pero sobra talento</em>
          </h1>
          <p className="hero__brandline">
            Match Social · Talento que impulsa comunidades, experiencia que abre puertas
          </p>
          <p className="hero__sub">{copy.sub}</p>
          <div className="hero__pills">
            {copy.pills.map(({ Icono, label }) => (
              <span className="pill" key={label}>
                <Icono size={11} aria-hidden="true" /> {label}
              </span>
            ))}
          </div>
        </div>

        <div>
          <figure className="hero__media">
            <img
              src={imgError ? HERO_ALT : HERO_IMG}
              alt="Equipo joven latinoamericano trabajando junto por su comunidad"
              loading="eager"
              onError={() => setImgError(true)}
            />
            <figcaption>La comunidad sostiene la comunidad</figcaption>
          </figure>
        </div>
      </section>

      <section className="explore-section" aria-labelledby="deck-title">
        <div className="explore-toolbar">
          <div>
            <span className="eyebrow">{mode === 'apoyo' ? 'Talento disponible' : 'Solicitudes'}</span>
            <h2 id="deck-title">{copy.listTitle}</h2>
          </div>
          <span className="results-count" aria-live="polite">
            {lista.length} {lista.length === 1 ? 'resultado' : 'resultados'}
          </span>
          {copy.publish && (
            <button type="button" className="btn btn--primary" onClick={onPublish}>
              <Plus size={14} aria-hidden="true" /> Publicar necesidad
            </button>
          )}
        </div>

        <div className="filters" role="group" aria-label="Filtrar por categoría">
          {FILTROS.map(({ label, valor }) => (
            <button
              key={valor}
              type="button"
              className="filter"
              aria-pressed={filtro === valor}
              onClick={() => setFiltro(valor)}
            >
              {label}
            </button>
          ))}
        </div>

        {origen === 'demo' && error && (
          <p className="source-note">
            Mostrando datos de referencia mientras se conecta la base de datos
          </p>
        )}

        {cargando && (
          <div className="loading-state" role="status">
            Cargando {mode === 'apoyo' ? 'colaboradores' : 'solicitudes'}
          </div>
        )}

        {sinDatos && (
          <div className="empty-card">
            <p>
              {filtro === 'Todas'
                ? 'Aún no hay registros en este modo'
                : 'No hay resultados en esta categoría'}
            </p>
            {filtro !== 'Todas' && (
              <button type="button" className="btn btn--soft" onClick={() => setFiltro('Todas')}>
                Ver todas las opciones
              </button>
            )}
          </div>
        )}

        <div className="explore-grid">
          {lista.map((item) => {
            const accion = (
              <button
                type="button"
                className="btn btn--primary btn--block"
                onClick={() => onAccion(item)}
              >
                {mode === 'apoyo' ? (
                  <Heart size={15} aria-hidden="true" />
                ) : (
                  <HandHeart size={15} aria-hidden="true" />
                )}
                {copy.primary}
              </button>
            )
            return mode === 'apoyo' ? (
              <ProfileCard key={item.id} perfil={item} accion={accion} />
            ) : (
              <CaseCard key={item.id} caso={item} accion={accion} />
            )
          })}
        </div>

        <div className="hero__aside" style={{ marginTop: 18 }}>
          <p className="hero__aside-label">{copy.asideLabel}</p>
          <p className="hero__aside-text">{copy.asideText}</p>
          {copy.publish ? (
            <button type="button" className="btn btn--primary" onClick={onPublish}>
              <Plus size={15} aria-hidden="true" /> {copy.asideCta}
            </button>
          ) : (
            <button type="button" className="btn btn--soft" onClick={onGoHow}>
              {copy.asideCta} <ArrowRight size={14} aria-hidden="true" />
            </button>
          )}
        </div>

        <Impacto />

        <p className="explore-note">
          {mode === 'apoyo'
            ? 'La etiqueta de equidad se calcula desde el historial de matches de cada organización, nunca a mano'
            : 'Los datos de contacto se liberan solo cuando ambas partes confirman el match único'}
          <ArrowRight size={12} aria-hidden="true" />
        </p>
      </section>
    </div>
  )
}

function Impacto() {
  const { metricas } = useExplorar('impacto')
  return (
    <section className="impacto" aria-label="Impacto en vivo">
      <div className="impacto__item">
        <strong>{metricas.horas}</strong>
        <span>horas de oficio comprometidas cada mes</span>
      </div>
      <div className="impacto__item">
        <strong>{metricas.organizaciones}</strong>
        <span>organizaciones que ya recibieron una mano</span>
      </div>
      <div className="impacto__item">
        <strong>{metricas.colaboradores}</strong>
        <span>personas dispuestas a dar horas de su talento</span>
      </div>
      <p className="impacto__nota">
        Cifras que se actualizan solas · 12 regiones conectadas, de Arica a Magallanes
      </p>
    </section>
  )
}
