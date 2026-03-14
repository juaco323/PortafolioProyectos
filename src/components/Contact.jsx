const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-700" data-scroll-animate>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Contáctame</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <a href="https://www.linkedin.com/in/joaqu%C3%ADn-fuenzalida-cornejo-178360224/" target="_blank" rel="noopener noreferrer" className="bg-primary/30 backdrop-blur-sm border border-gray-700 rounded-lg p-8 hover:border-blue-500 transition group hover-glow">
            <div className="mb-4 transition-all duration-300 group-hover:scale-110">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-10 w-10 text-[#0A66C2]" fill="currentColor">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.03-1.84-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.37V9h3.41v1.56h.05c.48-.9 1.64-1.84 3.38-1.84 3.62 0 4.29 2.38 4.29 5.48v6.25zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.11 20.45H3.56V9h3.55v11.45z" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-white mb-2 group-hover:text-blue-400 transition">LinkedIn</h3>
            <p className="text-gray-400 mb-4 group-hover:text-gray-300 transition">Conecta conmigo en LinkedIn para ver mi perfil profesional completo</p>
            <span className="inline-flex items-center gap-2 text-blue-400 font-semibold group-hover:translate-x-2 transition">
              Visitar LinkedIn
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"></path>
              </svg>
            </span>
          </a>

          <a href="https://github.com/juaco323?tab=repositories" target="_blank" rel="noopener noreferrer" className="bg-primary/30 backdrop-blur-sm border border-gray-700 rounded-lg p-8 hover:border-gray-400 transition group hover-glow">
            <div className="mb-4 transition-all duration-300 group-hover:scale-110">
              <img src="https://cdn.simpleicons.org/github/FFFFFF" alt="GitHub" className="h-10 w-10 object-contain" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-2 group-hover:text-accent transition">GitHub</h3>
            <p className="text-gray-400 mb-4 group-hover:text-gray-300 transition">Explora mis proyectos y contribuciones en GitHub</p>
            <span className="inline-flex items-center gap-2 text-accent font-semibold group-hover:translate-x-2 transition">
              Ver Repositorios
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"></path>
              </svg>
            </span>
          </a>
        </div>

        <div className="bg-gradient-to-r from-accent/20 to-blue-600/20 border border-accent rounded-lg p-8">
          <h3 className="text-2xl font-semibold text-white mb-4">¿Interesado en colaborar?</h3>
          <p className="text-gray-400 mb-6">
            Estoy abierto a nuevas oportunidades, proyectos interesantes y colaboraciones. No dudes en contactarme para discutir cómo puedo ayudarte.
          </p>
          <div className="space-y-3">
            <p className="flex items-center gap-2 text-gray-300">
              <span className="text-accent">✉️</span>
              Para consultas profesionales, contáctame a través de LinkedIn
            </p>
            <p className="flex items-center gap-2 text-gray-300">
              <span className="text-accent">📱</span>
              Disponible para proyectos freelance y colaboraciones
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact