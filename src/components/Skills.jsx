import { skills } from '../data/profile'

const Skills = () => (
  <section id="skills" className="section">
    <div className="container-page">
      <p className="eyebrow">Habilidades</p>
      <h2 className="heading">Tecnologías con las que trabajo</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <div key={s.group} className="card p-6">
            <h3 className="font-semibold">{s.group}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.items.map((i) => <span key={i} className="tag">{i}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Skills
