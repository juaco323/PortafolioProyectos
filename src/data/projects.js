// Ordenados del más reciente al más antiguo. `featured` los muestra en grande arriba.
export const categories = ['Todos', 'Móvil', 'Web', 'Escritorio', 'IA', 'IoT']

const shots = (folder, files) => files.map((f) => `/projects/${folder}/${f}`)

export const projects = [
  {
    id: 'allemu',
    featured: true,
    year: '2026',
    name: 'allEmu',
    tagline: 'Emulador multi-consola para Windows, Linux y Android',
    description:
      'Interfaz propia en español sobre núcleos libretro: biblioteca de 15 consolas, modo consola con mando, carátulas automáticas, RetroAchievements y actualizaciones firmadas desde la app.',
    role: 'Proyecto personal',
    categories: ['Escritorio', 'Móvil'],
    stack: ['Rust', 'Tauri 2', 'JavaScript', 'Kotlin', 'libretro'],
    links: [
      { label: 'Repositorio', url: 'https://github.com/juaco323/allEmu_x' },
      { label: 'Versión Android', url: 'https://github.com/juaco323/allEmu_Android' },
    ],
    images: shots('allemu', ['1.png', '2.png', '3.png', '4.png', '5.png', '6.png']),
  },
  {
    id: 'calculadora',
    featured: true,
    year: '2026',
    name: 'Calculadora de Salud Muscular',
    tagline: 'Evaluación de salud muscular escolar con visión por computador',
    description:
      'App móvil y backend que analizan videos de salto largo y push-ups para estimar el riesgo de sarcopenia y el biotipo con modelos de machine learning. Desplegada en el servidor de la universidad.',
    role: 'Proyecto de título · Full Stack',
    categories: ['Móvil', 'IA'],
    stack: ['React Native', 'TypeScript', 'FastAPI', 'OpenCV', 'MediaPipe', 'scikit-learn', 'Supabase'],
    links: [
      { label: 'App', url: 'https://github.com/juaco323/calculadoraMuscularAppMovil' },
      { label: 'Backend', url: 'https://github.com/juaco323/calculadoraMuscular_Backend' },
    ],
    images: shots('calculadora', ['01-portada.webp', '02-login.webp', '03-historialEvaluaciones.webp', '04-evaltotal.webp', '05-evSalto.webp', '06-evPush.webp', '07-resultado1.webp', '08-resultado3.webp', '09-seguimiento1.webp', '10-chatbot1.webp']),
  },
  {
    id: 'monitoreo',
    featured: true,
    year: '2026',
    name: 'Monitoreo de Agua',
    tagline: 'Plataforma IoT para un embalse de riego de arándanos',
    description:
      'Monitoreo en tiempo real de pH, temperatura y conductividad desde sensores en campo, con alertas por rangos, histórico con gráficos y exportación a PDF.',
    role: 'Proyecto de Ingeniería de Software · UNAB',
    categories: ['IoT', 'Web'],
    stack: ['ESP8266', 'AWS IoT Core', 'FastAPI', 'MongoDB', 'Vue 3', 'Docker', 'AWS EC2'],
    links: [{ label: 'Repositorio', url: 'https://github.com/capa8Team/IngSw2-Monitoreo_Agua_Embalse_Arandanos' }],
    images: [],
  },
  {
    id: 'openclaw',
    year: '2026',
    name: 'Asistente de ofimática con OpenClaw',
    description:
      'Dos agentes de IA dockerizados (administrador y empleado) con bot de Telegram, autenticación por perfil e integración con Gmail y Google Drive.',
    categories: ['IA'],
    stack: ['OpenClaw', 'Python', 'Docker', 'Telegram Bot API'],
    links: [{ label: 'Repositorio', url: 'https://github.com/juaco323/asistenteOpenClaw' }],
    images: [],
  },
  {
    id: 'filtro',
    year: '2026',
    name: 'Buscador de Clientes ISP',
    description:
      'Aplicación de escritorio para un proveedor de internet: importa planillas Excel a SQLite y busca clientes por nombre, IP o ubicación.',
    categories: ['Escritorio'],
    stack: ['Python', 'CustomTkinter', 'Pandas', 'SQLite'],
    links: [{ label: 'Repositorio', url: 'https://github.com/juaco323/filtroClientesCustomTKinter' }],
    images: shots('project-1', ['1.png', '2.png', '3.png']),
  },
  {
    id: 'reservas',
    year: '2025',
    name: 'Agente de reserva de salas',
    description:
      'Agente automatizado para la solicitud y gestión de salas de reuniones con workflows en n8n y Google Workspace. Práctica n.º 1.',
    categories: ['IA', 'Web'],
    stack: ['n8n', 'Google Workspace', 'Docker'],
    links: [{ label: 'Repositorio', url: 'https://github.com/juaco323/practicaN-1' }],
    images: [],
  },
  {
    id: 'qr-rn',
    year: '2025',
    name: 'QR Universidad',
    description: 'App para escanear, validar y guardar los QR de asistencia de la universidad, con ingreso manual, edición de cada QR y recordatorios de clases con notificaciones.',
    categories: ['Móvil'],
    stack: ['React Native', 'Expo', 'JavaScript', 'React Native Paper'],
    links: [{ label: 'Repositorio', url: 'https://github.com/juaco323/QR-universidad-REACT-NATIVE' }],
    images: shots('project-2', ['1.jpeg', '2.jpeg', '3.jpeg']),
  },
  {
    id: 'gato',
    year: '2025',
    name: 'AppGato',
    description: 'Registro de las porciones de alimento de tu gato, con historial, notificaciones y horarios configurables.',
    categories: ['Móvil'],
    stack: ['React Native', 'JavaScript'],
    links: [{ label: 'Repositorio', url: 'https://github.com/juaco323/AppGato' }],
    images: [],
  },
  {
    id: 'clima',
    year: '2025',
    name: 'App Clima',
    description: 'App Android que muestra información meteorológica de zonas específicas consumiendo una API externa.',
    categories: ['Móvil'],
    stack: ['React Native', 'API REST', 'JavaScript'],
    links: [{ label: 'Repositorio', url: 'https://github.com/juaco323/App-clima-con-API' }],
    images: shots('project-8', ['1.jpeg', '2.jpeg', '3.jpeg']),
  },
  {
    id: 'sporting',
    year: '2025',
    name: 'UNAB Sporting Court',
    description: 'Prototipo web de reservas de canchas deportivas: elección de deporte, fecha y hora, validación de disponibilidad y confirmación.',
    categories: ['Web'],
    stack: ['React', 'Node.js', 'MongoDB'],
    links: [{ label: 'Repositorio', url: 'https://github.com/rollingTrickster/unab-sporting-court' }],
    images: shots('project-4', ['1.png', '2.png', '3.png', '4.png', '5.png', '6.png']),
  },
]
