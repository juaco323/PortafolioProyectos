import { education } from '../data/profile'

const facts = [
  ['Enfoque', 'Backend, móvil, cloud e IoT'],
  ['Metodología', 'Scrum · Scrum Master y developer'],
  ['Ubicación', 'Viña del Mar, Chile'],
]

const About = () => (
  <section id="about" className="section">
    <div className="container-page grid gap-12 md:grid-cols-5">
      <div className="md:col-span-3">
        <p className="eyebrow">Sobre mí</p>
        <h2 className="heading">Ingeniería aplicada a problemas reales</h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
          <p>
            Soy estudiante de último semestre de Ingeniería en Computación e Informática en la Universidad Andrés Bello.
            Me gusta llevar los proyectos desde la idea hasta producción: diseñar la API, construir la app, contenerizarla y desplegarla.
          </p>
          <p>
            Mi proyecto de título es una app de evaluación de salud muscular escolar que combina visión por computador,
            machine learning y un asistente con LLM, hoy desplegada en el servidor de la universidad.
          </p>
        </div>
      </div>

      <dl className="card divide-y divide-line self-start md:col-span-2">
        {education.map((e) => (
          <div key={e.title} className="p-5">
            <dt className="text-sm text-muted">Formación · {e.period}</dt>
            <dd className="mt-1 font-medium">{e.title}</dd>
            <dd className="text-sm text-muted">{e.org}</dd>
          </div>
        ))}
        {facts.map(([k, v]) => (
          <div key={k} className="p-5">
            <dt className="text-sm text-muted">{k}</dt>
            <dd className="mt-1 font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
)

export default About
