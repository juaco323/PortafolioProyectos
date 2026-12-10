import { useState } from 'react'
import Icon from './Icon'
import { profile } from '../data/profile'

const nav = [
  ['Sobre mí', '#about'],
  ['Experiencia', '#experience'],
  ['Proyectos', '#projects'],
  ['Habilidades', '#skills'],
  ['Contacto', '#contact'],
]

const Header = ({ theme, onToggleTheme }) => {
  const [open, setOpen] = useState(false)
  const themeLabel = theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#home" className="font-semibold tracking-tight">
          {profile.name}
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="text-sm text-muted transition-colors hover:text-fg">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <a href={profile.cv} download className="btn-primary hidden !px-4 !py-2 sm:inline-flex">
            <Icon name="download" className="h-4 w-4" /> CV
          </a>
          <button onClick={onToggleTheme} aria-label={themeLabel} title={themeLabel}
            className="rounded-lg p-2 text-muted transition-colors hover:text-fg">
            <Icon name={theme === 'light' ? 'moon' : 'sun'} />
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Abrir menú" aria-expanded={open}
            className="rounded-lg p-2 text-muted hover:text-fg md:hidden">
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line md:hidden" aria-label="Móvil">
          <div className="container-page flex flex-col py-2">
            {nav.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="py-3 text-sm text-muted hover:text-fg">
                {label}
              </a>
            ))}
            <a href={profile.cv} download className="py-3 text-sm font-semibold text-accent">Descargar CV</a>
          </div>
        </nav>
      )}
    </header>
  )
}

export default Header
