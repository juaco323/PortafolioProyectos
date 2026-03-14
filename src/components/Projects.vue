<template>
  <section id="projects" class="py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-700">
    <div class="max-w-7xl mx-auto">
      <h2 class="text-4xl font-bold text-white mb-12 text-center">Proyectos Destacados</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Project Card -->
        <div 
          v-for="project in projects" 
          :key="project.id"
          @click="openProject(project)"
          class="bg-primary/30 backdrop-blur-sm border border-gray-700 rounded-lg overflow-hidden hover:border-accent transition group cursor-pointer h-full flex flex-col"
        >
          <div class="bg-gradient-to-br from-accent/20 to-blue-600/20 h-40 flex items-center justify-center">
            <span class="text-6xl">{{ project.icon }}</span>
          </div>
          <div class="p-6 flex flex-col flex-1">
            <h3 class="text-xl font-semibold text-white mb-2 hover:text-accent transition">
              {{ project.name }}
            </h3>
            <p class="text-gray-400 text-sm mb-4">{{ project.description }}</p>
            <div class="mb-4">
              <span class="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-semibold">
                {{ project.type }}
              </span>
            </div>
            <div class="space-y-2 mb-4 flex-1">
              <div v-for="tech in project.technologies" :key="tech" class="text-gray-500 text-sm">
                • {{ tech }}
              </div>
            </div>
            <a :href="project.github" target="_blank" @click.stop class="inline-flex items-center gap-2 text-accent hover:text-blue-400 font-semibold transition">
              Ver Repositorio
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de Galería -->
    <div v-if="selectedProject" class="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" @click="closeProject">
      <div class="bg-slate-900 rounded-lg p-6 max-w-2xl w-full border border-slate-700" @click.stop>
        <!-- Header -->
        <div class="flex justify-between items-start mb-6">
          <div>
            <h2 class="text-3xl font-bold text-white">{{ selectedProject.name }}</h2>
            <p class="text-gray-400 mt-2 text-sm">{{ selectedProject.description }}</p>
          </div>
          <button 
            @click="closeProject"
            class="text-gray-400 hover:text-white text-2xl font-bold transition"
          >
            ✕
          </button>
        </div>

        <!-- Galería de Imágenes -->
        <div v-if="selectedProject.images.length > 0" class="mb-6">
          <div class="bg-black rounded-lg p-4 flex justify-center items-center min-h-96 mb-4">
            <img 
              :src="selectedProject.images[selectedImageIndex]" 
              :alt="`${selectedProject.name}`"
              class="max-h-80 object-contain"
            />
          </div>

          <!-- Contador y Botones de Navegación -->
          <div class="flex justify-between items-center">
            <span class="text-accent font-semibold">
              {{ selectedImageIndex + 1 }} / {{ selectedProject.images.length }}
            </span>
            
            <div class="flex gap-2">
              <button 
                v-if="selectedProject.images.length > 1"
                @click="previousImage"
                class="bg-accent hover:bg-blue-500 text-white px-4 py-2 rounded font-semibold transition"
              >
                ← Anterior
              </button>
              <button 
                v-if="selectedProject.images.length > 1"
                @click="nextImage"
                class="bg-accent hover:bg-blue-500 text-white px-4 py-2 rounded font-semibold transition"
              >
                Siguiente →
              </button>
            </div>
          </div>
        </div>

        <!-- Mensaje si no hay imágenes -->
        <div v-else class="text-center py-8 text-gray-400">
          <p>No hay imágenes disponibles para este proyecto</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const projects = [
  {
    id: 1,
    name: "Filtro Clientes Custom TKinter",
    description: "Aplicación de escritorio para gestión de clientes con interfaz personalizados en TKinter.",
    type: "Escritorio",
    technologies: ["Python", "TKinter", "SQLite"],
    icon: "🖥️",
    github: "https://github.com/juaco323/filtroClientesCustomTKinter",
    images: ['/projects/project-1/1.png', '/projects/project-1/2.png', '/projects/project-1/3.png']
  },
  {
    id: 2,
    name: "QR Universidad React Native",
    description: "Aplicación móvil para gestión de códigos QR universitarios con React Native.",
    type: "Móvil",
    technologies: ["React Native", "JavaScript", "QR"],
    icon: "📱",
    github: "https://github.com/juaco323/QR-universidad-REACT-NATIVE",
    images: ['/projects/project-2/1.png', '/projects/project-2/2.png', '/projects/project-2/3.png']
  },
  {
    id: 3,
    name: "Sistema de reserva de salas",
    description: "Proyecto académico de programación con enfoque en algoritmos y estructuras de datos.",
    type: "Académico",
    technologies: ["Python", "C", "Java"],
    icon: "📚",
    github: "https://github.com/juaco323/practicaN-1",
    images: ['/projects/project-3/1.png', '/projects/project-3/2.png', '/projects/project-3/3.png']
  },
  {
    id: 4,
    name: "UNAB Sporting Court",
    description: "Plataforma web para reserva y gestión de canchas deportivas de la universidad.",
    type: "Web",
    technologies: ["React", "Node.js", "MongoDB"],
    icon: "🏀",
    github: "https://github.com/rollingTrickster/unab-sporting-court",
    images: ['/projects/project-4/1.png', '/projects/project-4/2.png', '/projects/project-4/3.png']
  },
  {
    id: 5,
    name: "Sporting Court App Móvil",
    description: "Aplicación móvil complementaria para gestión de reservas de canchas deportivas.",
    type: "Móvil",
    technologies: ["React Native", "Firebase"],
    icon: "⚽",
    github: "https://github.com/juaco323/Sporting-Court-App-m-vil",
    images: ['/projects/project-5/1.png', '/projects/project-5/2.png', '/projects/project-5/3.png']
  },
  {
    id: 6,
    name: "Ing. Software - V1",
    description: "Proyecto colaborativo de ingeniería de software con enfoque en metodologías ágiles.",
    type: "Colaborativo",
    technologies: ["JavaScript", "Vue.js", "Docker"],
    icon: "👥",
    github: "https://github.com/DoriaJacke/IngSoft1V1",
    images: ['/projects/project-6/1.png', '/projects/project-6/2.png', '/projects/project-6/3.png']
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
    images: ['/projects/project-8/1.png', '/projects/project-8/2.png', '/projects/project-8/3.png']
  }
]

const selectedProject = ref(null)
const selectedImageIndex = ref(0)

const openProject = (project) => {
  selectedProject.value = project
  selectedImageIndex.value = 0
}

const closeProject = () => {
  selectedProject.value = null
  selectedImageIndex.value = 0
}

const nextImage = () => {
  if (selectedProject.value && selectedImageIndex.value < selectedProject.value.images.length - 1) {
    selectedImageIndex.value++
  }
}

const previousImage = () => {
  if (selectedProject.value && selectedImageIndex.value > 0) {
    selectedImageIndex.value--
  }
}
</script>

<style scoped>
.group:hover {
  box-shadow: 0 0 20px rgba(80, 182, 217, 0.2);
  transform: translateY(-2px);
}
</style>
