const Skills = () => {
  const skills = {
    languages: [
      { name: 'Python', logo: 'https://cdn.simpleicons.org/python/3776AB' },
      { name: 'TypeScript', logo: 'https://cdn.simpleicons.org/typescript/3178C6' },
      { name: 'JavaScript', logo: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
      { name: 'Kotlin', logo: 'https://cdn.simpleicons.org/kotlin/7F52FF' },
      { name: 'Rust', logo: 'https://cdn.simpleicons.org/rust/CE422B' },
      { name: 'Java', logo: 'https://cdn.simpleicons.org/openjdk/ED8B00' },
      { name: 'C++', logo: 'https://cdn.simpleicons.org/cplusplus/00599C' }
    ],
    technologies: [
      { name: 'FastAPI', logo: 'https://cdn.simpleicons.org/fastapi/009688' },
      { name: 'React Native', logo: 'https://cdn.simpleicons.org/react/61DAFB' },
      { name: 'Vue 3', logo: 'https://cdn.simpleicons.org/vuedotjs/4FC08D' },
      { name: 'Tauri', logo: 'https://cdn.simpleicons.org/tauri/FFC131' },
      { name: 'Docker', logo: 'https://cdn.simpleicons.org/docker/2496ED' },
      { name: 'AWS (EC2, IoT Core)', logo: 'https://cdn.simpleicons.org/amazonwebservices/FF9900' },
      { name: 'Supabase / PostgreSQL', logo: 'https://cdn.simpleicons.org/supabase/3FCF8E' },
      { name: 'MongoDB', logo: 'https://cdn.simpleicons.org/mongodb/47A248' },
      { name: 'OpenCV / MediaPipe', logo: 'https://cdn.simpleicons.org/opencv/5C3EE8' },
      { name: 'n8n', logo: 'https://cdn.simpleicons.org/n8n/EA4B71' }
    ],
    softSkills: [
      { name: 'Trabajo en Equipo', emoji: '👥' },
      { name: 'Comunicación', emoji: '💬' },
      { name: 'Resolución de Problemas', emoji: '🧩' },
      { name: 'Liderazgo', emoji: '🎯' }
    ]
  }

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8" data-scroll-animate>
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-accent text-lg font-semibold mb-2">COMPETENCIAS</p>
          <h2 className="text-4xl font-bold text-white">Habilidades</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lenguajes de Programación */}
          <div className="bg-primary/30 backdrop-blur-sm border border-gray-700 rounded-lg p-8 hover:border-accent transition hover-glow">
            <h3 className="text-xl font-semibold text-accent mb-6">Lenguajes</h3>
            <div className="space-y-4">
              {skills.languages.map((skill) => (
                <div key={skill.name} className="flex items-center gap-4 text-gray-300 hover:text-white transition cursor-pointer group">
                  <img src={skill.logo} alt={skill.name} className="h-6 w-6 object-contain transition-all duration-300 group-hover:scale-125" />
                  <span className="group-hover:translate-x-1 transition-transform text-sm font-medium">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tecnologías */}
          <div className="bg-primary/30 backdrop-blur-sm border border-gray-700 rounded-lg p-8 hover:border-accent transition hover-glow">
            <h3 className="text-xl font-semibold text-accent mb-6">Tecnologías</h3>
            <div className="space-y-4">
              {skills.technologies.map((skill) => (
                <div key={skill.name} className="flex items-center gap-4 text-gray-300 hover:text-white transition cursor-pointer group">
                  <img src={skill.logo} alt={skill.name} className="h-6 w-6 object-contain transition-all duration-300 group-hover:scale-125" />
                  <span className="group-hover:translate-x-1 transition-transform text-sm font-medium">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Habilidades Blandas */}
          <div className="bg-primary/30 backdrop-blur-sm border border-gray-700 rounded-lg p-8 hover:border-accent transition hover-glow">
            <h3 className="text-xl font-semibold text-accent mb-6">Habilidades Blandas</h3>
            <div className="space-y-4">
              {skills.softSkills.map((skill) => (
                <div key={skill.name} className="flex items-center gap-4 text-gray-300 hover:text-white transition cursor-pointer group">
                  <span className="text-2xl transition-all duration-300 group-hover:scale-125">{skill.emoji}</span>
                  <span className="group-hover:translate-x-1 transition-transform text-sm font-medium">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills