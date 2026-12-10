import { experience } from '../data/profile'

const Experience = () => (
  <section id="experience" className="section">
    <div className="container-page">
      <p className="eyebrow">Experiencia</p>
      <h2 className="heading">Trayectoria</h2>

      <ol className="mt-10 space-y-6">
        {experience.map((job) => (
          <li key={job.title} className="card grid gap-4 p-6 sm:grid-cols-[7rem_1fr] sm:p-8">
            <p className="text-sm font-semibold text-accent">{job.period}</p>
            <div>
              <h3 className="text-lg font-semibold">{job.title}</h3>
              <p className="mt-1 text-sm text-muted">{job.org}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-line">
                {job.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {job.stack.map((s) => <span key={s} className="tag">{s}</span>)}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
)

export default Experience
