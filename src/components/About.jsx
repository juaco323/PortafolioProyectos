const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-700" data-scroll-animate>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Acerca de mí</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              Soy estudiante de último semestre de Ingeniería en Computación e Informática en la Universidad Andrés Bello. Desarrollo software de punta a punta: APIs con FastAPI, apps móviles con React Native y Kotlin, aplicaciones de escritorio con Tauri y Python, y plataformas IoT sobre AWS.
            </p>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              Me caracterizo por el pensamiento crítico, liderazgo y trabajo en equipo, con un enfoque centrado en entregar valor real a clientes y empresas.
            </p>
          </div>
          <div className="space-y-6">
            <div className="bg-primary/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 hover:border-accent transition">
              <h3 className="text-xl font-semibold text-accent mb-2">Experiencia</h3>
              <p className="text-gray-400">Desarrollador Full Stack en mi proyecto de título y práctica profesional: app de evaluación de salud muscular escolar con visión por computador y machine learning.</p>
            </div>
            <div className="bg-primary/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 hover:border-accent transition">
              <h3 className="text-xl font-semibold text-accent mb-2">Especialidades</h3>
              <p className="text-gray-400">Pensamiento crítico, liderazgo, trabajo en equipo y enfoque en necesidades del cliente.</p>
            </div>
            <div className="bg-primary/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 hover:border-accent transition">
              <h3 className="text-xl font-semibold text-accent mb-2">Educación</h3>
              <p className="text-gray-400">Ingeniería en Computación e Informática - Último año</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About