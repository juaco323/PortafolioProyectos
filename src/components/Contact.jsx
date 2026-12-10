import Icon from './Icon'
import { profile } from '../data/profile'
import ContactForm from './ContactForm'

const channels = [
  { icon: 'mail', label: 'Correo', value: profile.email, href: `mailto:${profile.email}` },
  { icon: 'linkedin', label: 'LinkedIn', value: 'Joaquín Fuenzalida Cornejo', href: profile.linkedin },
  { icon: 'github', label: 'GitHub', value: 'github.com/juaco323', href: profile.github },
]

const Contact = () => (
  <section id="contact" className="section">
    <div className="container-page">
      <div className="card p-8 sm:p-12">
        <p className="eyebrow">Contacto</p>
        <h2 className="heading">¿Conversamos?</h2>
        <p className="mt-4 max-w-2xl text-muted">
          Estoy buscando oportunidades como desarrollador. Si tienes un puesto, una práctica o un proyecto en mente, escríbeme.
        </p>
        <div className="mt-10 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h3 className="mb-4 font-semibold">Envíame un mensaje</h3>
            <ContactForm />
          </div>
          <div className="lg:col-span-2">
            <h3 className="mb-4 font-semibold">O encuéntrame en</h3>
            <div className="grid gap-3">
              {channels.map((c) => (
                <a key={c.label} href={c.href} target={c.icon === 'mail' ? undefined : '_blank'} rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-lg border border-line p-4 transition-colors hover:border-accent">
                  <Icon name={c.icon} className="h-5 w-5 shrink-0 text-accent" />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{c.label}</span>
                    <span className="block truncate text-sm text-muted">{c.value}</span>
                  </span>
                </a>
              ))}
            </div>
            <a href={profile.cv} download className="btn-ghost mt-6 w-full"><Icon name="download" className="h-4 w-4" /> Descargar CV</a>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default Contact
