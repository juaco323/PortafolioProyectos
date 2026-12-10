export const profile = {
  name: 'Joaquín Fuenzalida',
  role: 'Desarrollador Full Stack',
  focus: 'Backend y APIs · Aplicaciones móviles · Cloud e IoT · Automatización con IA',
  location: 'Viña del Mar, Chile',
  email: 'joaquin.fuenzalida51@gmail.com',
  github: 'https://github.com/juaco323',
  linkedin: 'https://www.linkedin.com/in/joaqu%C3%ADn-fuenzalida-cornejo-178360224/',
  cv: '/CV_Joaquin_Fuenzalida.pdf',
}

export const experience = [
  {
    period: '2026',
    title: 'Desarrollador Full Stack — Calculadora de Salud Muscular Escolar',
    org: 'Proyecto de título y práctica profesional · Universidad Andrés Bello',
    points: [
      'App móvil (React Native, TypeScript) y backend (FastAPI, Supabase) que evalúan la salud muscular de escolares a partir de videos de salto largo y push-ups, desplegados en el servidor de la universidad con Docker Compose.',
      'Módulo de visión por computador con OpenCV, MediaPipe y marcadores ArUco para medir el salto y contar repeticiones.',
      'Modelo de machine learning versionado para riesgo de sarcopenia y biotipo, y asistente con LLM protegido ante prompt injection.',
    ],
    stack: ['React Native', 'TypeScript', 'FastAPI', 'Supabase', 'OpenCV', 'MediaPipe', 'scikit-learn', 'Docker'],
  },
  {
    period: '2025',
    title: 'Scrum Master y Developer — Reserva de espacios corporativos',
    org: 'Práctica n.º 1 · Universidad Andrés Bello',
    points: [
      'Agente que automatiza la solicitud, verificación de disponibilidad, confirmación y registro de reservas de salas con workflows en n8n integrados con Google Workspace.',
      'Despliegue con Docker y Portainer.',
    ],
    stack: ['n8n', 'Google Workspace', 'Docker', 'Portainer', 'Scrum'],
  },
]

export const education = [
  { period: '2023 — 2026', title: 'Ingeniería en Computación e Informática', org: 'Universidad Andrés Bello · Último semestre' },
]

export const skills = [
  { group: 'Lenguajes', items: ['Python', 'TypeScript', 'JavaScript', 'Kotlin', 'Rust', 'Java', 'C/C++', 'SQL'] },
  { group: 'Backend y APIs', items: ['FastAPI', 'REST', 'Swagger / OpenAPI', 'Supabase', 'PostgreSQL', 'MongoDB', 'SQLite', 'Firebase'] },
  { group: 'Móvil, web y escritorio', items: ['React Native', 'Expo', 'Jetpack Compose', 'Vue 3', 'React', 'Tauri', 'CustomTkinter', 'Tailwind CSS'] },
  { group: 'Datos, IA y visión', items: ['scikit-learn', 'Pandas', 'NumPy', 'MediaPipe', 'OpenCV', 'TensorFlow Lite', 'ML Kit', 'LLMs / agentes'] },
  { group: 'Cloud, DevOps e IoT', items: ['Docker', 'AWS EC2', 'AWS IoT Core', 'Linux', 'Nginx', 'Portainer', 'Arduino / ESP8266', 'MQTT'] },
  { group: 'Herramientas y metodologías', items: ['Git / GitHub', 'n8n', 'Scrum', 'GitHub Releases', 'Telegram Bot API'] },
]
