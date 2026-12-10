import Icon from './Icon'
import { profile } from '../data/profile'

const Hero = () => (
  <section id="home" className="container-page py-20 sm:py-28">
    <div className="reveal max-w-3xl">
      <p className="text-sm font-medium text-muted">{profile.location} · Ingeniería en Computación e Informática, UNAB</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
      <p className="mt-3 text-xl font-semibold text-accent sm:text-2xl">{profile.role}</p>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        Desarrollo software de punta a punta: APIs y backend, aplicaciones móviles y de escritorio,
        plataformas IoT sobre AWS y automatización con inteligencia artificial.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#projects" className="btn-primary">Ver proyectos</a>
        <a href={profile.cv} download className="btn-ghost"><Icon name="download" className="h-4 w-4" /> Descargar CV</a>
        <a href="#contact" className="btn-ghost">Contacto</a>
      </div>

      <div className="mt-8 flex items-center gap-5 text-muted">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-fg"><Icon name="github" /></a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-fg"><Icon name="linkedin" /></a>
        <a href={`mailto:${profile.email}`} aria-label="Correo" className="hover:text-fg"><Icon name="mail" /></a>
      </div>
    </div>
  </section>
)

export default Hero
