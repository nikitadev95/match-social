import {
  Compass,
  HandHeart,
  Info,
  Moon,
  Route,
  Settings,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  HeartHandshake,
} from 'lucide-react'

const NAV = [
  { id: 'que-es', label: 'Qué es', Icono: Info },
  { id: 'como-funciona', label: 'Cómo funciona', Icono: Route },
  { id: 'explorar', label: 'Explorar', Icono: Compass },
  { id: 'prematch', label: 'Pre-Match', Icono: HeartHandshake, accesorio: true },
  { id: 'configuracion', label: 'Configuración', Icono: Settings, accesorio: true },
]

const MODO_LABEL = { apoyo: 'Busco Apoyo', colaborador: 'Colaborador' }

export default function Header({
  mode,
  onModeChange,
  view,
  onNavigate,
  theme,
  onToggleTheme,
  fontStep,
  onFontDecrease,
  onFontIncrease,
  sesion,
  onLogin,
  onLogout,
  demo,
  onDemo,
  onExitDemo,
  leyendo,
  onReadAloud,
}) {
  const oscuro = theme === 'dark'

  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="topline">
          <button
            type="button"
            className="brand"
            onClick={() => onNavigate('explorar')}
            aria-label="Match Social, ir a Explorar"
          >
            <span className="brand__mark" aria-hidden="true" />
            <span>
              <span className="brand__name">Match Social</span>
              <span className="brand__sub">Red de apoyo solidario</span>
            </span>
          </button>

          <div className="top-actions">
            <button
              type="button"
              className="login-btn"
              onClick={sesion ? onLogout : onLogin}
            >
              {sesion ? 'Salir' : 'Iniciar sesión'}
            </button>
            <button
              type="button"
              className="demo-btn"
              onClick={onDemo}
              title="Explorar en 1 clic (Demo)"
            >
              <Sparkles size={13} strokeWidth={2.2} aria-hidden="true" />
              <span>{demo ? 'Cambiar vista' : 'Explorar'}</span>
              {!demo && <span className="demo-hint">1 clic</span>}
            </button>
          </div>
        </div>

        {demo && (
          <div className="demo-strip" role="status">
            <span>Vista previa activa · {MODO_LABEL[mode]} con un perfil real</span>
            <button type="button" onClick={onExitDemo}>
              Salir
            </button>
          </div>
        )}

        <div className="header-controls">
          <div className="mode-switch" role="group" aria-label="Elegir modo de uso">
            <button
              type="button"
              className="mode-switch__btn"
              aria-pressed={mode === 'apoyo'}
              onClick={() => onModeChange('apoyo')}
            >
              <HandHeart size={14} aria-hidden="true" />
              Busco Apoyo
            </button>
            <button
              type="button"
              className="mode-switch__btn"
              aria-pressed={mode === 'colaborador'}
              onClick={() => onModeChange('colaborador')}
            >
              <Sparkles size={14} aria-hidden="true" />
              Quiero Colaborar
            </button>
          </div>

          <div className="nav-row">
            <nav className="quick-nav" aria-label="Índice rápido">
              {NAV.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-btn${item.accesorio ? ' nav-btn--accesorio' : ''}`}
                  aria-pressed={view === item.id}
                  aria-label={item.label}
                  title={item.label}
                  onClick={() => onNavigate(item.id)}
                >
                  <item.Icono size={13} strokeWidth={2} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="a11y-controls" role="group" aria-label="Tamaño de letra y tema">
              <button
                type="button"
                className="icon-btn font-btn"
                onClick={onFontDecrease}
                disabled={fontStep === 0}
                aria-label="Disminuir tamaño de letra"
                title="Disminuir tamaño de letra"
              >
                A−
              </button>
              <button
                type="button"
                className="icon-btn font-btn"
                onClick={onFontIncrease}
                disabled={fontStep === 3}
                aria-label="Aumentar tamaño de letra"
                title="Aumentar tamaño de letra"
              >
                A+
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={onReadAloud}
                aria-label={leyendo ? 'Detener lectura en voz alta' : 'Leer sección en voz alta'}
                aria-pressed={leyendo}
                title={leyendo ? 'Detener lectura' : 'Leer sección en voz alta'}
              >
                {leyendo ? (
                  <VolumeX size={16} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Volume2 size={16} strokeWidth={2} aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                className="icon-btn theme-btn"
                onClick={onToggleTheme}
                aria-label={oscuro ? 'Activar modo claro' : 'Activar modo oscuro'}
                aria-pressed={oscuro}
                title={oscuro ? 'Activar modo claro' : 'Activar modo oscuro'}
              >
                {oscuro ? (
                  <Sun size={16} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Moon size={16} strokeWidth={2} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
