import { ArrowRight, CheckCircle2, HeartHandshake, Quote, ShieldCheck, Users } from 'lucide-react'
import { PASOS } from '../data'

export function WhatIs({ onGoHow, onGoExplore }) {
  return (
    <div className="view">
      <span className="eyebrow">Qué es Match Social</span>
      <h1 className="section-title">Una red de apoyo solidario, sin dinero de por medio</h1>
      <p className="section-lede">
        Match Social conecta a organizaciones comunitarias, juntas de vecinos, clubes de adulto
        mayor y pymes sin presupuesto con personas que ofrecen horas de su talento: profesionales,
        técnicos y oficios. La organización publica lo que necesita; la persona postula con un
        compromiso mensual concreto.
      </p>

      <div className="duo">
        <div className="duo-card duo-card--azul">
          <h3>Modo Busco Apoyo</h3>
          <p>
            Para organizaciones, pymes y personas que necesitan una mano. Publican su necesidad,
            revisan perfiles disponibles e invitan a colaborar. El contacto permanece protegido
            hasta que se confirma el match.
          </p>
        </div>
        <div className="duo-card duo-card--naranja">
          <h3>Modo Colaborador</h3>
          <p>
            Para quienes ofrecen su talento. Eligen una solicitud, postulan con una bolsa mensual
            de horas y conversan antes de decidir. La experiencia suma, pero nunca es requisito.
          </p>
        </div>
      </div>

      <div className="duo" style={{ marginTop: 16 }}>
        <div className="duo-card">
          <h3>
            <Users size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} /> Dos dolores, una
            solución
          </h3>
          <p>
            Por un lado, personas cesantes o en transición acumulan vacíos en su currículum. Por
            otro, comunidades y pymes no acceden a asesoría técnica. Aquí cada micro-proyecto deja
            experiencia comprobable, referencias humanas y un servicio real.
          </p>
        </div>
        <div className="duo-card">
          <h3>
            <ShieldCheck size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} /> Confianza
            verificable
          </h3>
          <p>
            Al cerrar el trabajo, la organización deja una reseña obligatoria con estrellas y
            etiquetas de actitud. El perfil público se actualiza y se emite un certificado digital
            verificable con código único.
          </p>
        </div>
      </div>

      <div className="modal__actions" style={{ justifyContent: 'flex-start', marginTop: 22 }}>
        <button type="button" className="btn btn--primary" onClick={onGoExplore}>
          Explorar ahora <ArrowRight size={14} aria-hidden="true" />
        </button>
        <button type="button" className="btn btn--ghost" onClick={onGoHow}>
          Ver cómo funciona
        </button>
      </div>
    </div>
  )
}

export function HowItWorks({ onGoExplore }) {
  return (
    <div className="view">
      <span className="eyebrow">Cómo funciona</span>
      <h1 className="section-title">Cuatro pasos, un solo match por solicitud</h1>
      <p className="section-lede">
        El flujo está pensado para compromisos cortos y verificables. Nadie promete un año: se
        comprometen horas al mes, se conversa antes de decidir y se cierra con una reseña.
      </p>

      <div className="steps">
        {PASOS.map((paso) => (
          <article className="step" key={paso.numero}>
            <span className="step__num">{paso.numero}</span>
            <h3>{paso.titulo}</h3>
            <p>{paso.texto}</p>
          </article>
        ))}
      </div>

      <div className="duo">
        <div className="duo-card">
          <h3>
            <HeartHandshake size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} /> Equidad
            automática
          </h3>
          <p>
            La etiqueta «Apoyo reciente recibido» no se marca a mano: se calcula desde el historial
            de matches confirmados en los últimos 30 días. Así las organizaciones que aún esperan su
            turno reciben prioridad visual.
          </p>
        </div>
        <div className="duo-card">
          <h3>
            <CheckCircle2 size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} /> Cierre con
            certificado
          </h3>
          <p>
            Cuando el trabajo termina, la organización califica con estrellas y etiquetas. El
            colaborador recibe un certificado digital verificable, descargable e imprimible, con un
            código único de validación.
          </p>
        </div>
      </div>

      <div className="modal__actions" style={{ justifyContent: 'flex-start', marginTop: 22 }}>
        <button type="button" className="btn btn--primary" onClick={onGoExplore}>
          Ir a Explorar <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export function Footer({ onOpenRules }) {
  return (
    <footer className="app-footer">
      <div className="footer-inner">
        <p>
          <strong>Match Social</strong> · Talento que impulsa comunidades, experiencia que abre
          puertas. Una red de apoyo solidario donde la comunidad sostiene la comunidad.
        </p>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <button type="button" className="link-btn" onClick={onOpenRules}>
            Reglas de convivencia y privacidad
          </button>
          <span style={{ fontSize: '0.75rem', color: 'var(--ink-3)' }}>
            <Quote size={11} aria-hidden="true" /> Hecho en Chile
          </span>
        </div>
      </div>
    </footer>
  )
}
