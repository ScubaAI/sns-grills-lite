import fs from 'fs';
import path from 'path';

const PUBLIC_DIR = path.join(process.cwd(), 'public', 'images');

// ============================================
// 🎨 CONFIGURACIÓN DE PLACEHOLDERS
// ============================================

interface PlaceholderConfig {
  filename: string;
  label: string;
  bgColor: string;
  textColor: string;
  icon?: string; // SVG path opcional
  width?: number;
  height?: number;
}

const placeholders: PlaceholderConfig[] = [
  // ─── Categorías ───
  {
    filename: 'placeholder-category-kettle.svg',
    label: 'KETTLE',
    bgColor: '#E8B88A', // earth-sand
    textColor: '#6D4C3D', // earth-brown
    icon: '<circle cx="60" cy="55" r="25" fill="none" stroke="currentColor" stroke-width="3"/><path d="M35 55 Q60 85 85 55" fill="none" stroke="currentColor" stroke-width="3"/>',
  },
  {
    filename: 'placeholder-category-kamado.svg',
    label: 'KAMADO',
    bgColor: '#A0694B', // earth-clay
    textColor: '#FFF8F0', // limestone-light
    icon: '<ellipse cx="60" cy="55" rx="28" ry="32" fill="none" stroke="currentColor" stroke-width="3"/><line x1="60" y1="23" x2="60" y2="15" stroke="currentColor" stroke-width="3"/>',
  },
  {
    filename: 'placeholder-category-gas.svg',
    label: 'GAS',
    bgColor: '#4A4A4A', // charcoal-light
    textColor: '#FF6B1A', // fire-orange
    icon: '<rect x="35" y="40" width="50" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="48" cy="55" r="5" fill="currentColor"/><circle cx="72" cy="55" r="5" fill="currentColor"/>',
  },
  {
    filename: 'placeholder-category-accessories.svg',
    label: 'ACCESORIOS',
    bgColor: '#D4C5B0', // limestone-dark
    textColor: '#1F1F1F', // charcoal-dark
    icon: '<path d="M45 35 L75 35 L70 75 L50 75 Z" fill="none" stroke="currentColor" stroke-width="3"/><line x1="60" y1="35" x2="60" y2="25" stroke="currentColor" stroke-width="3"/>',
  },

  // ─── Productos genéricos ───
  {
    filename: 'placeholder-product.svg',
    label: 'PRODUCTO\nSNS GRILLS',
    bgColor: '#F5EDE0', // limestone-medium
    textColor: '#8B7B6B', // earth-stone
    width: 800,
    height: 600,
  },

  // ─── Blog / Eventos ───
  {
    filename: 'placeholder-blog.svg',
    label: 'BLOG\nGRILLMASTER',
    bgColor: '#1F1F1F', // charcoal-dark
    textColor: '#FF6B1A', // fire-orange
    width: 1200,
    height: 630,
  },
  {
    filename: 'placeholder-event.svg',
    label: 'EVENTO\nCOMUNIDAD',
    bgColor: '#6D4C3D', // earth-brown
    textColor: '#FFAB00', // fire-yellow
    width: 1200,
    height: 630,
  },

  // ─── Nosotros / Equipo ───
  {
    filename: 'placeholder-grillmaster.svg',
    label: 'GRILLMASTER',
    bgColor: '#E8B88A', // earth-sand
    textColor: '#6D4C3D', // earth-brown
    width: 400,
    height: 533,
  },
  {
    filename: 'placeholder-team.svg',
    label: 'EQUIPO\nSNS GRILLS',
    bgColor: '#A0694B', // earth-clay
    textColor: '#FFF8F0', // limestone-light
    width: 800,
    height: 1000,
  },

  // ─── Avatares ───
  {
    filename: 'placeholder-avatar.svg',
    label: '',
    bgColor: '#D4C5B0', // limestone-dark
    textColor: '#6D4C3D', // earth-brown
    width: 96,
    height: 96,
    icon: '<circle cx="48" cy="38" r="14" fill="currentColor"/><path d="M20 80 Q48 55 76 80" fill="currentColor"/>',
  },

  // ─── Hero / Backgrounds ───
  {
    filename: 'placeholder-hero.svg',
    label: '',
    bgColor: '#1F1F1F', // charcoal-dark
    textColor: '#FF6B1A', // fire-orange
    width: 1920,
    height: 1080,
    icon: '<path d="M960 400 Q920 500 960 600 Q1000 500 960 400Z" fill="currentColor" opacity="0.3"/><path d="M940 450 Q910 530 940 610 Q970 530 940 450Z" fill="currentColor" opacity="0.2"/><path d="M980 450 Q950 530 980 610 Q1010 530 980 450Z" fill="currentColor" opacity="0.2"/>',
  },
];

// ============================================
// 🔧 GENERADOR SVG
// ============================================

function generateSVG(config: PlaceholderConfig): string {
  const w = config.width || 120;
  const h = config.height || 120;
  const lines = config.label.split('\n');
  const fontSize = Math.min(w, h) > 200 ? 24 : 14;
  const lineHeight = fontSize * 1.3;
  const startY = h / 2 - ((lines.length - 1) * lineHeight) / 2 + (config.icon ? 15 : 0);

  const textElements = lines
    .map(
      (line, i) =>
        `<text x="${w / 2}" y="${startY + i * lineHeight}" 
          font-family="'Oswald', sans-serif" 
          font-weight="700" 
          font-size="${fontSize}" 
          fill="${config.textColor}" 
          text-anchor="middle" 
          dominant-baseline="central"
          letter-spacing="0.1em"
          text-transform="uppercase">${line}</text>`
    )
    .join('\n    ');

  const iconElement = config.icon
    ? `<g transform="translate(${w / 2 - 60}, ${h / 2 - 70})" color="${config.textColor}">${config.icon}</g>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${config.bgColor}"/>
  ${iconElement}
  ${textElements}
</svg>`;
}

// ============================================
// 🚀 EJECUTAR
// ============================================

function main() {
  if (!fs.existsSync(PUBLIC_DIR)) {
    fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  }

  console.log('🔥 Generating SnS Grills placeholders...\n');

  for (const config of placeholders) {
    const svg = generateSVG(config);
    const filepath = path.join(PUBLIC_DIR, config.filename);
    fs.writeFileSync(filepath, svg, 'utf-8');
    const sizeKB = (Buffer.byteLength(svg) / 1024).toFixed(1);
    console.log(`  ✅ ${config.filename} (${sizeKB} KB)`);
  }

  console.log(`\n🎉 Generated ${placeholders.length} placeholders in public/images/`);
}

main();
