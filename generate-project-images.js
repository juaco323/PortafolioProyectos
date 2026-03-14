import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Project data with colors and descriptions
const projects = [
  {
    id: 1,
    name: "Filtro Clientes",
    colors: ['#FF6B6B', '#4ECDC4', '#45B7D1'],
    images: 3
  },
  {
    id: 2,
    name: "QR Universidad",
    colors: ['#95E1D3', '#F38181', '#AA96DA'],
    images: 3
  },
  {
    id: 3,
    name: "Sistema de Reserva",
    colors: ['#FCBAD3', '#A8E6CF', '#FFD3B6'],
    images: 3
  },
  {
    id: 4,
    name: "UNAB Sporting",
    colors: ['#FF8B94', '#A8D8EA', '#AA96DA'],
    images: 3
  },
  {
    id: 5,
    name: "Sporting Mobile",
    colors: ['#FFAAA5', '#FF8B94', '#A8D8EA'],
    images: 3
  },
  {
    id: 6,
    name: "Ing. Software",
    colors: ['#6C5CE7', '#00B894', '#FDCB6E'],
    images: 3
  },
  {
    id: 8,
    name: "App Clima",
    colors: ['#FFB6B9', '#8EC5FC', '#E0C3FC'],
    images: 3
  }
];

async function generateImage(projectId, imageNumber, color) {
  const svgImage = `
    <svg width="600" height="400" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad${projectId}-${imageNumber}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${color};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${darkenColor(color)};stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#grad${projectId}-${imageNumber})" />
      <text x="50%" y="40%" font-size="48" font-weight="bold" fill="white" text-anchor="middle" font-family="Arial">
        Screenshot ${imageNumber}
      </text>
      <text x="50%" y="60%" font-size="24" fill="rgba(255,255,255,0.8)" text-anchor="middle" font-family="Arial">
        Project ${projectId} - Image ${imageNumber}
      </text>
      <circle cx="100" cy="100" r="40" fill="rgba(255,255,255,0.2)" />
      <circle cx="500" cy="300" r="60" fill="rgba(255,255,255,0.1)" />
    </svg>
  `;

  const buffer = Buffer.from(svgImage);
  const outputPath = path.join(__dirname, 'public', 'projects', `project-${projectId}`, `${imageNumber}.png`);
  
  await sharp(buffer)
    .png()
    .toFile(outputPath);
  
  console.log(`✓ Generated: ${outputPath}`);
}

function darkenColor(color) {
  const hex = color.replace('#', '');
  const r = Math.floor(parseInt(hex.substring(0, 2), 16) * 0.8);
  const g = Math.floor(parseInt(hex.substring(2, 4), 16) * 0.8);
  const b = Math.floor(parseInt(hex.substring(4, 6), 16) * 0.8);
  return `rgb(${r},${g},${b})`;
}

async function generateAllImages() {
  console.log('Generating project preview images...\n');

  for (const project of projects) {
    console.log(`📁 Project ${project.id}: ${project.name}`);
    
    for (let i = 1; i <= project.images; i++) {
      const colorIndex = (i - 1) % project.colors.length;
      await generateImage(project.id, i, project.colors[colorIndex]);
    }
    console.log('');
  }

  console.log('✅ All images generated successfully!');
}

generateAllImages().catch(err => {
  console.error('Error generating images:', err);
  process.exit(1);
});
