const Header = ({ theme, onToggleTheme }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-secondary/95 backdrop-blur-md border-b border-gray-700 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-bold text-accent">Mi portafolio</div>
          <div className="hidden md:flex gap-8">
            <a href="#home" className="text-gray-300 hover:text-accent transition text-sm font-medium">Inicio</a>
            <a href="#about" className="text-gray-300 hover:text-accent transition text-sm font-medium">Acerca de</a>
            <a href="#services" className="text-gray-300 hover:text-accent transition text-sm font-medium">Servicios</a>
            <a href="#timeline" className="text-gray-300 hover:text-accent transition text-sm font-medium">Trayectoria</a>
            <a href="#skills" className="text-gray-300 hover:text-accent transition text-sm font-medium">Habilidades</a>
            <a href="#projects" className="text-gray-300 hover:text-accent transition text-sm font-medium">Proyectos</a>
            <a href="#contact" className="text-gray-300 hover:text-accent transition text-sm font-medium">Contacto</a>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className="theme-toggle ml-4 rounded-full px-4 py-1.5 text-xs font-semibold"
          >
            {theme === 'light' ? 'Modo oscuro' : 'Modo claro'}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Header