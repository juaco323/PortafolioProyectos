import { useEffect, useState } from 'react'
import Icon from './Icon'
import { categories, projects } from '../data/projects'

const Cover = ({ project, large }) => {
  const img = project.images[0]
  return (
    <div className={`relative overflow-hidden border-b border-line bg-bg ${large ? 'aspect-[16/9]' : 'aspect-[16/10]'}`}>
      {img ? (
        <img src={img} alt={`Captura de ${project.name}`} loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]" />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-accent/10 to-transparent px-6 text-center">
          <span className="text-lg font-semibold tracking-tight text-accent">{project.categories.join(' · ')}</span>
          <span className="text-xs text-muted">{project.stack.slice(0, 3).join(' · ')}</span>
        </div>
      )}
      {project.images.length > 1 && (
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-black/60 px-2 py-1 text-xs text-white">
          <Icon name="image" className="h-3.5 w-3.5" /> {project.images.length}
        </span>
      )}
    </div>
  )
}

const Links = ({ project }) => (
  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
    {project.links.map((l) => (
      <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
        className="link inline-flex items-center gap-1 text-sm">
        {l.label} <Icon name="external" className="h-3.5 w-3.5" />
      </a>
    ))}
  </div>
)

const Card = ({ project, large, onOpen }) => {
  const clickable = project.images.length > 0
  return (
    <article
      onClick={clickable ? () => onOpen(project) : undefined}
      className={`group card flex flex-col overflow-hidden transition-colors hover:border-accent/60 ${clickable ? 'cursor-pointer' : ''}`}
    >
      <Cover project={project} large={large} />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className={`${large ? 'text-xl' : 'text-lg'} font-semibold`}>{project.name}</h3>
          <span className="shrink-0 text-xs text-muted">{project.year}</span>
        </div>
        {project.tagline && <p className="mt-1 text-sm font-medium text-accent">{project.tagline}</p>}
        {project.role && <p className="mt-1 text-xs text-muted">{project.role}</p>}
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((s) => <span key={s} className="tag">{s}</span>)}
        </div>
        <Links project={project} />
      </div>
    </article>
  )
}

const Gallery = ({ project, onClose }) => {
  const [i, setI] = useState(0)
  const n = project.images.length
  const prev = () => setI((v) => (v - 1 + n) % n)
  const next = () => setI((v) => (v + 1) % n)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.name}>
      <div className="card w-full max-w-4xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <p className="font-semibold">{project.name}</p>
          <button onClick={onClose} aria-label="Cerrar" className="rounded-lg p-1.5 text-muted hover:text-fg"><Icon name="close" /></button>
        </div>
        <div className="relative flex h-[65vh] items-center justify-center bg-bg">
          <img src={project.images[i]} alt={`${project.name}, imagen ${i + 1} de ${n}`} className="max-h-full max-w-full object-contain" />
          {n > 1 && (
            <>
              <button onClick={prev} aria-label="Imagen anterior" className="absolute left-3 rounded-full border border-line bg-surface/90 p-2 hover:text-accent"><Icon name="left" /></button>
              <button onClick={next} aria-label="Imagen siguiente" className="absolute right-3 rounded-full border border-line bg-surface/90 p-2 hover:text-accent"><Icon name="right" /></button>
            </>
          )}
        </div>
        {n > 1 && <p className="border-t border-line px-5 py-2 text-center text-xs text-muted">{i + 1} / {n}</p>}
      </div>
    </div>
  )
}

const Projects = () => {
  const [filter, setFilter] = useState('Todos')
  const [open, setOpen] = useState(null)
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured && (filter === 'Todos' || p.categories.includes(filter)))

  return (
    <section id="projects" className="section">
      <div className="container-page">
        <p className="eyebrow">Proyectos</p>
        <h2 className="heading">Proyectos destacados</h2>
        <p className="mt-3 max-w-2xl text-muted">Haz clic en un proyecto con capturas para verlas en grande.</p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {featured.map((p) => <Card key={p.id} project={p} large onOpen={setOpen} />)}
        </div>

        <div className="mt-20 flex flex-wrap items-end justify-between gap-4">
          <h3 className="text-2xl font-bold tracking-tight">Otros proyectos</h3>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar proyectos">
            {categories.map((c) => (
              <button key={c} role="tab" aria-selected={filter === c} onClick={() => setFilter(c)}
                className={`rounded-full border px-3 py-1 text-sm transition-colors ${filter === c ? 'border-accent bg-accent text-white' : 'border-line text-muted hover:text-fg'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => <Card key={p.id} project={p} onOpen={setOpen} />)}
        </div>
        {rest.length === 0 && <p className="mt-8 text-muted">No hay otros proyectos en esta categoría.</p>}
      </div>

      {open && <Gallery project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}

export default Projects
