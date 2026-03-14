const Services = () => {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-700" data-scroll-animate>
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 scroll-fade-in">
          <p className="text-accent text-lg font-semibold mb-2">HABILIDADES PRINCIPALES</p>
          <h2 className="text-4xl font-bold text-white">Lo Que Ofrezco</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-primary/30 backdrop-blur-sm border border-gray-700 rounded-lg p-8 hover:border-accent transition group scroll-fade-in hover:shadow-lg hover:shadow-accent/20">
            <div className="text-5xl mb-4 group-hover:scale-110 transition duration-300">💻</div>
            <h3 className="text-xl font-semibold text-accent mb-3">Desarrollo de Software</h3>
            <p className="text-gray-400">Aplicaciones web, móviles y de escritorio con tecnologías modernas</p>
          </div>

          <div className="bg-primary/30 backdrop-blur-sm border border-gray-700 rounded-lg p-8 hover:border-accent transition group scroll-fade-in hover:shadow-lg hover:shadow-accent/20">
            <div className="text-5xl mb-4 group-hover:scale-110 transition duration-300">🎯</div>
            <h3 className="text-xl font-semibold text-accent mb-3">Soluciones Personalizadas</h3>
            <p className="text-gray-400">Enfoque centrado en necesidades específicas del cliente</p>
          </div>

          <div className="bg-primary/30 backdrop-blur-sm border border-gray-700 rounded-lg p-8 hover:border-accent transition group scroll-fade-in hover:shadow-lg hover:shadow-accent/20">
            <div className="text-5xl mb-4 group-hover:scale-110 transition duration-300">🚀</div>
            <h3 className="text-xl font-semibold text-accent mb-3">Implementación Ágil</h3>
            <p className="text-gray-400">Metodologías ágiles y trabajo colaborativo en equipo</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services