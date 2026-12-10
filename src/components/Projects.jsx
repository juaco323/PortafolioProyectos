import { useState } from 'react'

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)
  const [imageIndex, setImageIndex] = useState(0)

  const projects = [
    {
      id: 1,
      name: "allEmu — Emulador multi-consola",
      description: "Emulador libre y en español sobre núcleos libretro para Windows, Linux y Android: biblioteca de 15 consolas, modo consola con mando, carátulas automáticas, RetroAchievements y actualizaciones firmadas desde la app.",
      type: "Escritorio / Móvil",
      technologies: ["Rust", "Tauri 2", "JavaScript", "Kotlin", "libretro"],
      icon: "🎮",
      github: "https://github.com/juaco323/allEmu_x",
      links: [{ label: "Versión Android", url: "https://github.com/juaco323/allEmu_Android" }],
      images: ['/projects/allemu/1.png', '/projects/allemu/2.png', '/projects/allemu/3.png', '/projects/allemu/4.png', '/projects/allemu/5.png', '/projects/allemu/6.png']
    },
    {
      id: 2,
      name: "Calculadora Muscular",
      description: "App móvil que evalúa la salud muscular de alumnos grabando pruebas físicas con la cámara. Estimación de pose en el dispositivo, análisis de video en el backend y modelo de ML para riesgo de sarcopenia.",
      type: "Móvil + Backend",
      technologies: ["React Native", "TypeScript", "FastAPI", "MediaPipe / OpenCV", "scikit-learn", "Supabase"],
      icon: "💪",
      github: "https://github.com/juaco323/calculadoraMuscularAppMovil",
      links: [{ label: "Backend", url: "https://github.com/juaco323/calculadoraMuscular_Backend" }],
      images: ['/projects/calculadora/1.png']
    },
    {
      id: 3,
      name: "Monitoreo de Agua — Embalse de Arándanos",
      description: "Plataforma IoT de monitoreo en tiempo real de pH, temperatura y conductividad, con alertas, histórico y exportación a PDF. Proyecto de Ingeniería de Software (UNAB).",
      type: "IoT / Web",
      technologies: ["ESP8266", "AWS IoT Core", "FastAPI", "MongoDB", "Vue 3", "Docker"],
      icon: "💧",
      github: "https://github.com/capa8Team/IngSw2-Monitoreo_Agua_Embalse_Arandanos",
      images: []
    },
    {
      id: 4,
      name: "Asistente de ofimática con OpenClaw",
      description: "Dos agentes de IA (administrador y empleado) dockerizados, con bot de Telegram, autenticación por perfil, integración con Gmail y Google Drive y skills de auditoría de código.",
      type: "IA / Automatización",
      technologies: ["OpenClaw (LLMs)", "Python", "Docker", "Telegram Bot API"],
      icon: "🤖",
      github: "https://github.com/juaco323/asistenteOpenClaw",
      images: []
    },
    {
      id: 5,
      name: "Buscador de Clientes ISP",
      description: "Aplicación de escritorio para un proveedor de internet: importa planillas Excel a SQLite y busca clientes por nombre, IP o ubicación, con filtros por zona.",
      type: "Escritorio",
      technologies: ["Python", "CustomTkinter", "Pandas", "SQLite"],
      icon: "🖥️",
      github: "https://github.com/juaco323/filtroClientesCustomTKinter",
      images: ['/projects/project-1/1.png', '/projects/project-1/2.png', '/projects/project-1/3.png']
    },
    {
      id: 6,
      name: "Registro QR UNAB",
      description: "App Android para escanear, validar y guardar los QR de asistencia de la universidad como accesos rápidos personalizables.",
      type: "Móvil",
      technologies: ["Kotlin", "Jetpack Compose", "CameraX", "ML Kit"],
      icon: "📱",
      github: "https://github.com/juaco323/appQrUni",
      images: []
    },
    {
      id: 10,
      name: "QR Universidad React Native",
      description: "Aplicación móvil para gestión de códigos QR universitarios con React Native.",
      type: "Móvil",
      technologies: ["React Native", "JavaScript", "QR"],
      icon: "📱",
      github: "https://github.com/juaco323/QR-universidad-REACT-NATIVE",
      images: ['/projects/project-2/1.jpeg', '/projects/project-2/2.jpeg', '/projects/project-2/3.jpeg']
    },
    {
      id: 11,
      name: "Sistema de reserva de salas",
      description: "Proyecto académico de programación con enfoque en algoritmos y estructuras de datos.",
      type: "Académico",
      technologies: ["Python", "C", "Java"],
      icon: "📚",
      github: "https://github.com/juaco323/practicaN-1",
      images: ['/projects/project-3/1.png', '/projects/project-3/2.png', '/projects/project-3/3.png']
    },
    {
      id: 9,
      name: "UNAB Sporting Court",
      description: "Plataforma web para reserva y gestión de canchas deportivas de la universidad.",
      type: "Web",
      technologies: ["React", "Node.js", "MongoDB"],
      icon: "🏀",
      github: "https://github.com/rollingTrickster/unab-sporting-court",
      images: ['/projects/project-4/1.png', '/projects/project-4/2.png', '/projects/project-4/3.png', '/projects/project-4/4.png', '/projects/project-4/5.png', '/projects/project-4/6.png']
    },
    {
      id: 7,
      name: "AppGato",
      description: "Aplicación móvil divertida para entretenimiento y gestión de tareas.",
      type: "Móvil",
      technologies: ["React Native", "JavaScript"],
      icon: "🐱",
      github: "https://github.com/juaco323/AppGato",
      images: []
    },
    {
      id: 8,
      name: "App Clima con API",
      description: "Aplicación móvil que obtiene información meteorológica en tiempo real desde APIs externas.",
      type: "Móvil",
      technologies: ["React Native", "API REST", "JavaScript"],
      icon: "🌤️",
      github: "https://github.com/juaco323/App-clima-con-API",
      images: ['/projects/project-8/1.jpeg', '/projects/project-8/2.jpeg', '/projects/project-8/3.jpeg']
    }
  ]

  const handleOpenProject = (project) => {
    setSelectedProject(project)
    setImageIndex(0)
  }

  const handleCloseProject = () => {
    setSelectedProject(null)
    setImageIndex(0)
  }

  const handleNextImage = () => {
    if (selectedProject && imageIndex < selectedProject.images.length - 1) {
      setImageIndex(imageIndex + 1)
    }
  }

  const handlePrevImage = () => {
    if (imageIndex > 0) {
      setImageIndex(imageIndex - 1)
    }
  }

  return (
    <>
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-700" data-scroll-animate>
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 scroll-fade-in">
            <p className="text-accent text-lg font-semibold mb-2">PORTAFOLIO</p>
            <h2 className="text-4xl font-bold text-white">Proyectos Destacados</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map(project => (
              <div
                key={project.id}
                onClick={() => handleOpenProject(project)}
                className="bg-primary/30 backdrop-blur-sm border border-gray-700 rounded-lg overflow-hidden hover:border-accent transition group cursor-pointer h-full flex flex-col"
              >
                <div className="bg-gradient-to-br from-accent/20 to-blue-600/20 h-40 flex items-center justify-center relative group">
                  <span className="text-6xl">{project.icon}</span>
                  <div className="absolute inset-0 bg-black/60 rounded-tl-lg rounded-tr-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-center font-semibold px-4">Haz click para ver imágenes</span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2 hover:text-accent transition">
                    {project.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                  <div className="mb-4">
                    <span className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-semibold">
                      {project.type}
                    </span>
                  </div>
                  <div className="space-y-2 mb-4 flex-1">
                    {project.technologies.map(tech => (
                      <div key={tech} className="text-gray-500 text-sm">
                        • {tech}
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 text-accent hover:text-blue-400 font-semibold transition"
                  >
                    Ver Repositorio
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                  {project.links?.map(l => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-accent hover:text-blue-400 font-semibold transition"
                    >
                      {l.label}
                    </a>
                  ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={handleCloseProject}
        >
          <div
            className="bg-slate-900 rounded-lg p-6 max-w-2xl w-full border border-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl font-bold text-white">{selectedProject.name}</h2>
                <p className="text-gray-400 mt-2 text-sm">{selectedProject.description}</p>
              </div>
              <button
                onClick={handleCloseProject}
                className="text-gray-400 hover:text-white text-2xl font-bold transition"
              >
                ✕
              </button>
            </div>

            {/* Galería de Imágenes */}
            {selectedProject.images.length > 0 ? (
              <>
                <div className="bg-black rounded-lg p-4 flex justify-center items-center min-h-96 mb-4">
                  <img
                    key={imageIndex}
                    src={selectedProject.images[imageIndex]}
                    alt={`${selectedProject.name} - Image ${imageIndex + 1}`}
                    className="max-w-full h-auto object-contain"
                    style={{ maxHeight: '500px', maxWidth: '95%' }}
                  />
                </div>

                {/* Contador y Botones */}
                <div className="flex justify-between items-center">
                  <span className="text-accent font-semibold">
                    {imageIndex + 1} / {selectedProject.images.length}
                  </span>

                  <div className="flex gap-2">
                    {selectedProject.images.length > 1 && (
                      <>
                        <button
                          onClick={handlePrevImage}
                          disabled={imageIndex === 0}
                          className="bg-accent hover:bg-blue-500 disabled:bg-gray-600 text-white px-4 py-2 rounded font-semibold transition"
                        >
                          ← Anterior
                        </button>
                        <button
                          onClick={handleNextImage}
                          disabled={imageIndex === selectedProject.images.length - 1}
                          className="bg-accent hover:bg-blue-500 disabled:bg-gray-600 text-white px-4 py-2 rounded font-semibold transition"
                        >
                          Siguiente →
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-8 text-gray-400">
                <p>No hay imágenes disponibles para este proyecto</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default Projects