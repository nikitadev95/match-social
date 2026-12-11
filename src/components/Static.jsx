import { ArrowRight, CheckCircle2, HeartHandshake, Quote, ShieldCheck, Users } from 'lucide-react'

export function WhatIs({ onGoHow, onGoExplore }) {
  return (
    <div className="view">
      <span className="eyebrow">Qué es Match Social</span>
      <h1 className="section-title">Aquí se paga con horas, no con dinero</h1>
      <p className="section-lede">
        Hay dos problemas que se parecen. Personas que buscan trabajo y no tienen cómo mostrar
        experiencia, porque nadie les ha dado la primera oportunidad. Y juntas de vecinos, clubes de
        adulto mayor, fundaciones y pymes que necesitan una asesoría, pero no tienen presupuesto para
        pagarla. Match Social los junta: unas ponen una necesidad concreta, otras ponen horas de su
        oficio, y ambas salen con algo que antes no tenían.
      </p>

      <div className="duo">
        <div className="duo-card duo-card--azul">
          <h3>Modo Busco Apoyo</h3>
          <p>
            Para organizaciones y pymes sin presupuesto. Se describe lo que falta y llegan personas
            dispuestas a ayudar con su oficio. No se paga nada y el contacto permanece protegido
            hasta que se confirma el match.
          </p>
        </div>
        <div className="duo-card duo-card--naranja">
          <h3>Modo Colaborador</h3>
          <p>
            Para quien tiene un oficio y pocas horas libres. Se elige una solicitud concreta, se
            ofrecen las horas que caben en el mes y se conversa antes de decidir. La experiencia
            suma, pero nunca es requisito.
          </p>
        </div>
      </div>

      <div className="duo" style={{ marginTop: 16 }}>
        <div className="duo-card">
          <h3>
            <Users size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} /> Lo que queda al
            cerrar
          </h3>
          <p>
            Cada micro-proyecto deja tres cosas: un servicio real para la organización, experiencia
            comprobable para quien colaboró y una referencia con nombre y apellido que se puede
            nombrar en una entrevista. Nada de esto se compra; se gana trabajando.
          </p>
        </div>
        <div className="duo-card">
          <h3>
            <ShieldCheck size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} /> Confianza
            que se puede revisar
          </h3>
          <p>
            Al cerrar el trabajo, la organización deja una reseña obligatoria con estrellas y
            etiquetas de actitud. Esa reseña actualiza el perfil público y se suma a un certificado
            digital con código único, que cualquier persona puede revisar.
          </p>
        </div>
      </div>

      <div className="modal__actions" style={{ justifyContent: 'flex-start', marginTop: 22 }}>
        <button type="button" className="btn btn--primary" onClick={onGoExplore}>
          Ver quién puede ayudar <ArrowRight size={14} aria-hidden="true" />
        </button>
        <button type="button" className="btn btn--ghost" onClick={onGoHow}>
          Ver cómo funciona
        </button>
      </div>
    </div>
  )
}

const HISTORIA = [
  {
    numero: '01',
    titulo: 'Alguien pide una mano',
    texto:
      'Una junta de vecinos cuenta que se le llueve la sede. Del otro lado, una arquitecta anota que tiene ocho horas al mes para compartir y qué temas le acomodan',
  },
  {
    numero: '02',
    titulo: 'Se encuentran los dos',
    texto:
      'Las dos partes marcan interés y se abre una conversación privada. Por ahora solo hay nombre de pila: el apellido y el teléfono siguen guardados',
  },
  {
    numero: '03',
    titulo: 'Una pregunta cada uno',
    texto:
      'Cada lado hace una pregunta clave antes de decidir: horarios, alcance, qué espera del otro. Es el momento de saber si el trabajo calza con la vida real',
  },
  {
    numero: '04',
    titulo: 'Un solo match',
    texto:
      'La organización elige a una persona y el trato queda cerrado. El resto del talento no se pierde: sigue disponible para la próxima organización que lo necesite',
  },
]

export function HowItWorks({ onGoExplore }) {
  return (
    <div className="view">
      <span className="eyebrow">Cómo funciona</span>
      <h1 className="section-title">Cuatro pasos, del primer saludo al certificado</h1>
      <p className="section-lede">
        Nadie promete un año de trabajo. Se conversa, se acuerdan horas al mes y se cierra con una
        reseña. Si no calza, no pasa nada: la solicitud sigue abierta para otra persona.
      </p>

      <div className="steps">
        {HISTORIA.map((paso) => (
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
            <HeartHandshake size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} /> Turnos
            que se respetan
          </h3>
          <p>
            La etiqueta «Apoyo reciente recibido» no la pone nadie a mano: sale del historial de
            matches confirmados en los últimos 30 días. Así la organización que lleva más tiempo
            esperando aparece primero.
          </p>
        </div>
        <div className="duo-card">
          <h3>
            <CheckCircle2 size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} /> El cierre
            deja papel
          </h3>
          <p>
            Cuando el trabajo termina, la organización califica con estrellas y etiquetas. La persona
            recibe un certificado digital con un código único, que se puede descargar, imprimir y
            mostrar en una entrevista.
          </p>
        </div>
      </div>

      <div className="modal__actions" style={{ justifyContent: 'flex-start', marginTop: 22 }}>
        <button type="button" className="btn btn--primary" onClick={onGoExplore}>
          Ir a ver las solicitudes <ArrowRight size={14} aria-hidden="true" />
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
