const Timeline = () => {
  return (
    <section id="timeline" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-700" data-scroll-animate>
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 scroll-fade-in">
          <p className="text-accent text-lg font-semibold mb-2">TRAYECTORIA</p>
          <h2 className="text-4xl font-bold text-white">Educación y Experiencia</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Educación */}
          <div className="scroll-fade-in">
            <h3 className="text-2xl font-bold text-white mb-8">Educación</h3>
            <div className="space-y-8">
              <div className="flex gap-4 relative pb-8 border-l-2 border-accent pl-6 hover:border-blue-500 transition">
                <div className="absolute -left-3 mt-1.5 w-4 h-4 rounded-full bg-accent"></div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-accent font-semibold">2023 - 2026</span>
                  </div>
                  <h4 className="text-xl font-semibold text-white mb-1">Ingeniería en Computación e Informática</h4>
                  <p className="text-gray-400 text-sm mb-2">Último Año</p>
                  <p className="text-gray-500 text-sm">Universidad Andrés Bello</p>
                </div>
              </div>
            </div>
          </div>

          {/* Experiencia */}
          <div className="scroll-fade-in">
            <h3 className="text-2xl font-bold text-white mb-8">Experiencia Profesional</h3>
            <div className="space-y-8">
              <div className="flex gap-4 relative pb-8 border-l-2 border-accent pl-6 hover:border-blue-500 transition">
                <div className="absolute -left-3 mt-1.5 w-4 h-4 rounded-full bg-accent"></div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-accent font-semibold">2023 - Presente</span>
                  </div>
                  <h4 className="text-xl font-semibold text-white mb-1">Desarrollador Freelancer</h4>
                  <p className="text-gray-400 text-sm mb-2">Trabajo Independiente</p>
                  <p className="text-gray-500 text-sm">Desarrollo de múltiples proyectos web, móviles y de escritorio</p>
                </div>
              </div>

              <div className="flex gap-4 relative border-l-2 border-gray-700 pl-6">
                <div className="absolute -left-3 mt-1.5 w-4 h-4 rounded-full bg-gray-700"></div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-gray-400 font-semibold">Proyectos en Equipo</span>
                  </div>
                  <h4 className="text-xl font-semibold text-white mb-1">Colaboración en Proyectos</h4>
                  <p className="text-gray-400 text-sm mb-2">Metodologías Ágiles</p>
                  <p className="text-gray-500 text-sm">Participación en proyectos universitarios y colaborativos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Timeline