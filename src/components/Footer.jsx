import { profile } from '../data/profile'

const Footer = () => (
  <footer className="border-t border-line py-8">
    <div className="container-page flex flex-col items-center justify-between gap-2 text-sm text-muted sm:flex-row">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <a href="#home" className="hover:text-fg">Volver arriba ↑</a>
    </div>
  </footer>
)

export default Footer
