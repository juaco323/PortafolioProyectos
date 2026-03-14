const Footer = () => {
  return (
    <footer className="bg-primary/50 border-t border-gray-700 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-gray-400 mb-4">
          © 2026 Joaquín Fuenzalida Cornejo. Todos los derechos reservados.
        </p>
        <div className="flex justify-center gap-6">
          <a href="https://github.com/juaco323" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/joaqu%C3%ADn-fuenzalida-cornejo-178360224/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition">
            LinkedIn
          </a>
          <a href="#home" className="text-gray-400 hover:text-accent transition">
            Volver al inicio
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer