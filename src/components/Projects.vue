<template>
  <section id="projects" class="py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-700">
    <div class="max-w-7xl mx-auto">
      <h2 class="text-4xl font-bold text-white mb-12 text-center">Proyectos Destacados</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="project in projects" :key="project.id" class="bg-primary/30 backdrop-blur-sm border border-gray-700 rounded-lg overflow-hidden hover:border-accent transition group">
          <div class="bg-gradient-to-br from-accent/20 to-blue-600/20 h-40 flex items-center justify-center">
            <span class="text-6xl">{{ project.icon }}</span>
          </div>
          <div class="p-6">
            <h3 class="text-xl font-semibold text-white mb-2">{{ project.name }}</h3>
            <p class="text-gray-400 text-sm mb-4">{{ project.description }}</p>
            <div class="mb-4">
              <span class="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-semibold">
                {{ project.type }}
              </span>
            </div>
            <div class="space-y-2 mb-4">
              <div v-for="tech in project.technologies" :key="tech" class="text-gray-500 text-sm">
                • {{ tech }}
              </div>
            </div>
            <a :href="project.github" target="_blank" class="inline-flex items-center gap-2 text-accent hover:text-blue-400 font-semibold transition">
              Ver Repositorio
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const projects = [
  {
    id: 1,
    name: "Filtro Clientes Custom TKinter",
    description: "Aplicación de escritorio para gestión de clientes con interfaz personalizados en TKinter.",
    type: "Escritorio",
    technologies: ["Python", "TKinter", "SQLite"],
    icon: "🖥️",
    github: "https://github.com/juaco323/filtroClientesCustomTKinter"
  },
  {
    id: 2,
    name: "QR Universidad React Native",
    description: "Aplicación móvil para gestión de códigos QR universitarios con React Native.",
    type: "Móvil",
    technologies: ["React Native", "JavaScript", "QR"],
    icon: "📱",
    github: "https://github.com/juaco323/QR-universidad-REACT-NATIVE"
  },
  {
    id: 3,
    name: "Practica N-1",
    description: "Proyecto académico de programación con enfoque en algoritmos y estructuras de datos.",
    type: "Académico",
    technologies: ["Python", "C", "Java"],
    icon: "📚",
    github: "https://github.com/juaco323/practicaN-1"
  },
  {
    id: 4,
    name: "UNAB Sporting Court",
    description: "Plataforma web para reserva y gestión de canchas deportivas de la universidad.",
    type: "Web",
    technologies: ["React", "Node.js", "MongoDB"],
    icon: "🏀",
    github: "https://github.com/rollingTrickster/unab-sporting-court"
  },
  {
    id: 5,
    name: "Sporting Court App Móvil",
    description: "Aplicación móvil complementaria para gestión de reservas de canchas deportivas.",
    type: "Móvil",
    technologies: ["React Native", "Firebase"],
    icon: "⚽",
    github: "https://github.com/juaco323/Sporting-Court-App-m-vil"
  },
  {
    id: 6,
    name: "Ing. Software - V1",
    description: "Proyecto colaborativo de ingeniería de software con enfoque en metodologías ágiles.",
    type: "Colaborativo",
    technologies: ["JavaScript", "Vue.js", "Docker"],
    icon: "👥",
    github: "https://github.com/DoriaJacke/IngSoft1V1"
  },
  {
    id: 7,
    name: "AppGato",
    description: "Aplicación móvil divertida para entretenimiento y gestión de tareas.",
    type: "Móvil",
    technologies: ["React Native", "JavaScript"],
    icon: "🐱",
    github: "https://github.com/juaco323/AppGato"
  },
  {
    id: 8,
    name: "App Clima con API",
    description: "Aplicación móvil que obtiene información meteorológica en tiempo real desde APIs externas.",
    type: "Móvil",
    technologies: ["React Native", "API REST", "JavaScript"],
    icon: "🌤️",
    github: "https://github.com/juaco323/App-clima-con-API"
  }
]
</script>

<style scoped>
</style>
