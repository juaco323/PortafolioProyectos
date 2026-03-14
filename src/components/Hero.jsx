const Hero = () => {
  return (
    <section id="home" className="pt-16 sm:pt-20 md:pt-24 pb-12 sm:pb-16 md:pb-16 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center border-b border-gray-700">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
          <div>
            <p className="text-accent text-lg font-semibold mb-2">Bienvenido</p>
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4">
              Joaquín Fuenzalida
            </h1>
            <p className="text-2xl text-gray-400 mb-3 font-semibold">
              Ingeniero en Computación e Informática
            </p>
            <p className="text-gray-500 mb-6 text-lg leading-relaxed max-w-lg">
              Estudiante de último año con experiencia en desarrollo de aplicaciones web, móvil y de escritorio. Especializado en pensamiento crítico, liderazgo y trabajo en equipo.
            </p>
            
            <div className="flex gap-4 flex-wrap mb-8">
              <a href="#projects" className="bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition">
                Ver Proyectos
              </a>
              <a href="#contact" className="border-2 border-accent text-accent px-8 py-3 rounded-lg font-semibold hover:bg-accent hover:text-white transition">
                Contactarme
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div>
                <p className="text-3xl font-bold text-accent">8+</p>
                <p className="text-gray-400 text-sm">Proyectos</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent">5</p>
                <p className="text-gray-400 text-sm">Lenguajes</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent">∞</p>
                <p className="text-gray-400 text-sm">Pasión</p>
              </div>
            </div>
          </div>
          <div className="hidden md:flex justify-center">
            <div className="w-72 h-72 rounded-full bg-gradient-to-br from-accent to-blue-600 p-1">
              <div className="w-full h-full rounded-full bg-secondary flex items-center justify-center text-8xl font-bold text-accent">
                JF
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero