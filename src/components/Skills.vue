<template>
  <section id="skills" class="py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-700">
    <div class="max-w-7xl mx-auto">
      <h2 class="text-4xl font-bold text-white mb-12 text-center">Habilidades Técnicas</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 class="text-2xl font-semibold text-white mb-6">Lenguajes de Programación</h3>
          <div class="space-y-4">
            <div v-for="skill in programmingLanguages" :key="skill" class="bg-primary/30 backdrop-blur-sm border border-gray-700 rounded-lg p-4 hover:border-accent transition">
              <p class="text-white font-semibold">{{ skill }}</p>
            </div>
          </div>
        </div>
        
        <div>
          <h3 class="text-2xl font-semibold text-white mb-6">Tecnologías y Frameworks</h3>
          <div class="space-y-4">
            <div v-for="tech in technologies" :key="tech" class="bg-primary/30 backdrop-blur-sm border border-gray-700 rounded-lg p-4 hover:border-accent transition">
              <p class="text-white font-semibold">{{ tech }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-12">
        <h3 class="text-2xl font-semibold text-white mb-6">Habilidades Blandas</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div v-for="skill in softSkills" :key="skill" class="bg-accent/20 border border-accent rounded-lg p-4 flex items-center gap-3">
            <span class="text-2xl">{{ skillIcons[skill] }}</span>
            <p class="text-white font-semibold">{{ skill }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const programmingLanguages = ["Python", "C", "C++", "Java", "JavaScript"];

const technologies = [
  "React & React Native",
  "Vue.js",
  "Node.js",
  "SQL",
  "MongoDB",
  "Firebase",
  "HTML & CSS",
  "TKinter",
  "Docker",
  "Git"
];

const softSkills = [
  "Pensamiento Crítico",
  "Liderazgo",
  "Trabajo en Equipo",
  "Comunicación",
  "Resolución de Problemas",
  "Enfoque al Cliente"
];

const skillIcons = {
  "Pensamiento Crítico": "🧠",
  "Liderazgo": "👨‍💼",
  "Trabajo en Equipo": "🤝",
  "Comunicación": "💬",
  "Resolución de Problemas": "🔧",
  "Enfoque al Cliente": "🎯"
};
</script>

<style scoped>
</style>
