# Design System — SnS Grills Mérida LITE

**"Cinematic Fire Experience" — Edición Luminosa**

## 1. Filosofía de Diseño Lite

### El Alma de la Versión Lite

SnS Grills Lite no es una versión reducida. Es una experiencia cinematográfica que captura la esencia del fuego yucateco en cada píxel. Donde la versión full prioriza funcionalidad, la Lite prioriza emoción, asombro y memorabilidad.

Cada scroll debe sentirse como acercarse a una fogata. Cada hover, como sentir el calor de lasbrasas. Cada animación, como el baile orgánico del fuego.

### Principios de Diseño Lite

| Principio | Descripción |
|-----------|-------------|
| **Luminosidad Radical** | Cada elemento debe brillar con luz propia. No hay grises apagados, solo brasas encendidas y piedra caliza iluminada por el sol de Mérida |
| **Movimiento Orgánico** | Las animaciones imitan la naturaleza: fuego que parpadea, humo que se eleva, brasas que flotan. Nada es rígido o mecánico |
| **Cinematografía Digital** | El sitio es una película interactiva. Cada sección tiene su "toma", su ritmo, su revelado dramático |
| **Ligereza Engañosa** | Detrás del espectáculo visual, hay una arquitectura optimizada. 60fps constantes, carga instantánea, performance de élite |
| **Fuego Yucateco** | La identidad local no se diluye: piedra caliza, mezquite, cultura maya y tradición asadera son el alma visual |

---

## 2. Paleta de Colores — "Fuego Vivo"

### 🌋 Colores Primarios (Luminosidad Máxima)

La paleta Lite amplifica los colores del design system original. Más saturación, más brillo, más vida.

#### 🔥 Fuego (Energía Explosiva)

| Color | Hex | RGB | Uso |
|-------|-----|-----|-----|
| `--fire-orange` | `#FF6B1A` | (255, 107, 26) | Principal: CTAs, botones, acentos dominantes |
| `--fire-red` | `#FF3D00` | (255, 61, 0) | Secundario: Urgencia, ofertas, estados críticos |
| `--fire-yellow` | `#FFAB00` | (255, 171, 0) | Acento: Highlights, notificaciones, brillos |
| `--flame-glow` | `#FFD600` | (255, 214, 0) | Brillo: Efectos de hover, partículas, resplandor |

#### 🌿 Tierra (Raíces Vibrantes)

| Color | Hex | RGB | Uso |
|-------|-----|-----|-----|
| `--earth-brown` | `#6D4C3D` | (109, 76, 61) | Principal: Headers, footers, textos sobre fondos claros |
| `--earth-clay` | `#A0694B` | (160, 105, 75) | Secundario: Bordes, separadores, detalles |
| `--earth-sand` | `#E8B88A` | (232, 184, 138) | Fondo: Cards, secciones alternas, calidez |
| `--earth-stone` | `#8B7B6B` | (139, 123, 107) | Textos: Textos secundarios, placeholders |

#### 🪨 Piedra Caliza Yucateca (Luz Natural)

| Color | Hex | RGB | Uso |
|-------|-----|-----|-----|
| `--limestone-light` | `#FFF8F0` | (255, 248, 240) | Fondo principal: Base luminosa, áreas de contenido |
| `--limestone-medium` | `#F5EDE0` | (245, 237, 224) | Fondo secundario: Secciones alternas, formularios |
| `--limestone-dark` | `#D4C5B0` | (212, 197, 176) | Bordes sutiles: Separadores, inputs, detalles |

#### 🌳 Carbón y Madera (Profundidad)

| Color | Hex | RGB | Uso |
|-------|-----|-----|-----|
| `--charcoal-light` | `#4A4A4A` | (74, 74, 74) | Textos: Textos primarios sobre fondos claros |
| `--charcoal-dark` | `#1F1F1F` | (31, 31, 31) | Textos: Títulos principales, contrastes fuertes |
| `--wood-warm` | `#C4956B` | (196, 149, 107) | Acentos cálidos: Backgrounds de testimonios, cards |

### 🎨 Colores de Efecto (Exclusivos Lite)

Estos colores solo existen en la versión Lite y son responsables del "wow factor".

| Color | Hex | RGB | Uso |
|-------|-----|-----|-----|
| `--ember-core` | `#FF8C42` | (255, 140, 66) | Centro de brasas: Partículas, puntos de luz |
| `--ember-edge` | `#FF5722` | (255, 87, 34) | Borde de brasas: Contornos de fuego |
| `--smoke-light` | `rgba(255, 248, 240, 0.6)` | — | Humo claro: Overlays, transiciones suaves |
| `--smoke-dark` | `rgba(31, 31, 31, 0.8)` | — | Humo oscuro: Overlays de video, modales |
| `--heat-distortion` | `rgba(255, 107, 26, 0.15)` | — | Distorsión de calor: Shaders, efectos de temperatura |

### 🌈 Colores Funcionales (Alta Visibilidad)

| Función | Color | Hex | Uso |
|---------|-------|-----|-----|
| Success | Verde Yucatán Vivo | `#34C759` | Confirmaciones, stock disponible, pagos exitosos |
| Warning | Ámbar Brillante | `#FFB800` | Alertas, stock bajo, preventas |
| Error | Rojo Fuego Intenso | `#FF3B30` | Errores, pagos fallidos, validaciones |
| Info | Azul Maya Vibrante | `#5AC8FA` | Información general, tooltips, ayudas |
| Disabled | Gris Caliza Suave | `#C7C7CC` | Estados deshabilitados |

---

## 3. Tipografía — "Jerarquía Dramática"

### Fuentes Principales

| Fuente | Uso | Peso | Tracking |
|--------|-----|------|----------|
| **Oswald** | Títulos, headings, CTAs, navegación | 400-700 | Normal a Wide |
| **Inter** | Cuerpo de texto, descripciones, contenido | 300-600 | Normal |
| **Playfair Display** | Títulos decorativos, citas, testimonios | 400-700 | Normal |

### Jerarquía Tipográfica Lite

#### Estilos de Texto con Efectos

| Elemento | Fuente | Tamaño | Peso | Color | Efecto |
|----------|--------|--------|------|-------|--------|
| H1 Hero | Oswald | `--heading-display` | 700 | `--charcoal-dark` | Text reveal con GSAP SplitText |
| H2 Sección | Oswald | `--heading-xl` | 700 | `--charcoal-dark` | Scroll-triggered fade-up |
| H3 Subsección | Oswald | `--heading-lg` | 600 | `--earth-brown` | Staggered letter reveal |
| Body | Inter | `--body-md` | 400 | `--charcoal-light` | Smooth fade-in |
| CTAs | Oswald | `--button-hero` | 700 | White sobre `--fire-orange` | Magnetic hover effect |
| Precios | Oswald | `--heading-lg` | 700 | `--fire-red` | Ember glow animation |
| Testimonios | Playfair | `--quote-dramatic` | 400 italic | `--earth-brown` | Typewriter effect |

---

## 4. Animaciones GSAP — "El Corazón Cinematográfico"

### Filosofía de Movimiento

Las animaciones en Lite no son decorativas. Son narrativas. Cada movimiento cuenta una historia: el fuego que despierta, el humo que se eleva, las brasas que flotan, la piedra que se revela.

### Easing Functions (Curvas de Movimiento)

```css
--ease-fire: cubic-bezier(0.68, -0.55, 0.265, 1.55); /* Rebote */
--ease-smoke: cubic-bezier(0.4, 0.0, 0.2, 1); /* Suave */
--ease-ember: cubic-bezier(0.25, 0.46, 0.45, 0.94); /* Lento */
--ease-stone: cubic-bezier(0.55, 0.085, 0.68, 0.53); /* Rígido */
```

### Animaciones Clave (GSAP + CSS)

#### 🔥 flameRise — Revelado de Fuego

```css
@keyframes flameRise {
  0% { opacity: 0; transform: translateY(30px) scale(0.9); filter: brightness(0.5); }
  50% { opacity: 1; transform: translateY(-5px) scale(1.02); filter: brightness(1.2); }
  100% { opacity: 1; transform: translateY(0) scale(1); filter: brightness(1); }
}
```

**Uso:** Hero sections, productos al hacer scroll, modales, CTAs principales.

#### ✨ emberGlow — Brillo de Brasas

```css
@keyframes emberGlow {
  0%, 100% { box-shadow: 0 0 5px rgba(255, 140, 66, 0.4); }
  50% { box-shadow: 0 0 20px rgba(255, 140, 66, 0.8), 0 0 40px rgba(255, 107, 26, 0.4); }
}
```

**Uso:** Botones primarios (hover), badges destacados, testimonios, precios.

#### 💨 smokeRise — Elevación de Humo

```css
@keyframes smokeRise {
  0% { opacity: 0; transform: translateY(20px) scale(1); }
  100% { opacity: 0;6; transform: translateY(-50px) scale(1.2); }
}
```

**Uso:** Transiciones de páginas, salidas de elementos, efectos de partículas.

#### 🪨 stoneReveal — Revelado de Piedra

```css
@keyframes stoneReveal {
  0% { opacity: 0; transform: scale(0.95); filter: blur(4px); }
  100% { opacity: 1; transform: scale(1); filter: blur(0); }
}
```

**Uso:** Cards de productos, secciones informativas, imágenes.

#### 🌊 heatDistortion — Distorsión de Calor (WebGL)

```javascript
// Fragment shader para efecto de calor
const fragmentShader = `
  precision mediump float;
  uniform float time;
  uniform vec2 resolution;

  void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    float distortion = sin(uv.y * 10.0 + time) * 0.01;
    vec3 color = mix(vec3(1.0, 0.42, 0.16), vec3(0.0), distortion);
    gl_FragColor = vec4(color, 0.15);
  }
`;
```

**Uso:** Overlay sobre videos hero, imágenes de productos, backgrounds cinemáticos.

### Animaciones GSAP Específicas

#### 🎬 Hero Section — "El Ritual del Fuego"

```typescript
// Secuencia de entrada del hero
const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
tl.from('.hero-title', {
  opacity: 0,
  scale: 0.8,
  duration: 1.2,
  filter: 'blur(20px) brightness(2)',
})
.from('.hero-subtitle', {
  opacity: 0,
  y: 40,
  duration: 0.8,
}, '-=0.6')
.from('.hero-cta', {
  opacity: 0,
  y: 30,
  scale: 0.9,
  duration: 0.6,
}, '-=0.4')
.to('.ember-canvas', {
  opacity: 0.8,
  duration: 2,
  stagger: 0.2,
}, '-=1');
```

#### 📜 Scroll Reveal — "Piedra que se Revela"

```typescript
// Hook para scroll reveal en secciones
export function useScrollReveal(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}
```

#### 🧲 Magnetic Buttons — "Atracción Magnética"

```typescript
// Efecto magnético en botones (GSAP)
const MagneticButton = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, ...props }, ref) => {
    const btnRef = useRef<HTMLButtonElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
      const btn = btnRef.current;
      if (!btn) return;

      const move = (e: MouseEvent) => {
        const { left, top, width, height } = btn.getBoundingClientRect();
        const x = e.clientX - left - width / 2;
        const y = e.clientY - top - height / 2;
        setPosition({ x: x * 0.3, y: y * 0.3 });
      };

      const reset = () => setPosition({ x: 0, y: 0 });

      btn.addEventListener('mousemove', move);
      btn.addEventListener('mouseleave', reset);
      return () => {
        btn.removeEventListener('mousemove', move);
        btn.removeEventListener('mouseleave', reset);
      };
    }, []);

    return (
      <motion.button
        ref={buttonRef}
        animate={{ x: position.x, y: position.y }}
        transition={{ type: 'spring', stiffness: 150, damping: 15 }}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);
```

#### ✍️ Text Splitter — "Inscripciones en Piedra"

```typescript
// Split animado con GSAP
export function useTextSplitter(text: string, delay: number = 0) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chars = text.split('');
    const span = chars.map(
      (char, i) => `<span style="display:inline-block;opacity:0">${char === ' ' ? '&nbsp;' : char}</span>`
    ).join('');

    if (containerRef.current) containerRef.current.innerHTML = span;

    gsap.to(containerRef.current?.children || [], {
      opacity: 1,
      y: 0,
      duration: 0.05,
      stagger: 0.03,
      delay,
      ease: 'power2.out',
    });
  }, [text, delay]);

  return containerRef;
}
```

#### Canvas de Partículas — "Brasas Flotantes"

```typescript
// Componente Canvas para brasas flotantes
export function EmberCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: Particle[] = [];
    const PARTICLE_COUNT = 60;

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      size: number;

      constructor() {
        this.reset();
      }

      reset() {
        this.x = canvas.width / 2 + (Math.random() - 0.5) * 200;
        this.y = canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = -0.5 - Math.random() * 1.5;
        this.life = 1;
        this.maxLife = 120 + Math.random() * 180;
        this.size = 1 + Math.random() * 3;
      }

      update() {
        this.x += this.vx + Math.sin(Date.now() * 0.001 + this.y * 0.01) * 0.2;
        this.y += this.vy;
        this.life -= 1 / this.maxLife;

        if (this.life <= 0 || this.y < 0) this.reset();
      }

      draw() {
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
        gradient.addColorStop(0, `rgba(255, 140, 66, ${this.life})`);
        gradient.addColorStop(1, `rgba(255, 87, 34, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = new Particle();
        p.life = Math.random();
        particles.push(p);
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => { p.update(); p.draw(); });
      requestAnimationFrame(animate);
    };

    init();
    animate();
  }, []);

  return <canvas ref={canvasRef} className="ember-canvas" />;
}
```

---

## 5. Componentes UI — "Piezas Vivas"

### 🔘 Botones

#### Primario — "Fuego Vivo"

```css
.btn-primary {
  background: linear-gradient(135deg, var(--fire-orange) 0%, var(--fire-red) 100%);
  color: white;
  padding: 16px 32px;
  border-radius: 8px;
  font-family: 'Oswald', sans-serif;
  font-weight: 700;
  font-size: var(--button-hero);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  border: none;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: transform 0.3s var(--ease-fire), box-shadow 0.3s var(--ease-ember);
}

.btn-primary::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: linear-gradient(135deg, transparent 0%, rgba(255, 255, 255, 0.2) 50%, transparent 100%);
  transform: translateX(-100%);
  transition: transform 0.6s var(--ease-fire);
}

.btn-primary:hover::before {
  transform: translateX(100%);
}

.btn-primary:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 10px 40px rgba(255, 107, 26, 0.4);
}
```

#### Secundario — "Carbón Brillante"

```css
.btn-secondary {
  background: transparent;
  color: var(--fire-orange);
  padding: 14px 30px;
  border-radius: 8px;
  font-family: 'Oswald', sans-serif;
  font-weight: 600;
  font-size: var(--button-hero);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  border: 2px solid var(--fire-orange);
  cursor: pointer;
  transition: all 0.3s var(--ease-fire);
}

.btn-secondary:hover {
  background: var(--fire-orange);
  color: white;
  box-shadow: 0 0 30px rgba(255, 107, 26, 0.3);
}
```

#### Terciario — "Piedra Caliza Luminosa"

```css
.btn-ghost {
  background: var(--limestone-light);
  color: var(--charcoal-dark);
  padding: 14px 30px;
  border-radius: 8px;
  font-family: 'Oswald', sans-serif;
  font-weight: 600;
  font-size: var(--button-md);
  letter-spacing: 0.02em;
  border: none;
  cursor: pointer;
  transition: all 0.3s var(--ease-smoke);
}

.btn-ghost:hover {
  background: var(--limestone-medium);
  transform: translateY(-1px);
}
```

### 🃏 Cards de Producto — "Piedras Vivas"

```css
.product-card {
  background: var(--limestone-light);
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--limestone-dark);
  transition: transform 0.4s var(--ease-stone), box-shadow 0.4s var(--ease-ember);
  position: relative;
}

.product-card::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 30% 30%, rgba(255, 140, 66, 0.1) 0%, transparent 60%);
  opacity: 0;
  transition: opacity 0.5s ease;
  pointer-events: none;
}

.product-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
}

.product-card:hover::before {
  opacity: 1;
}

.product-card-image {
  aspect-ratio: 4/3;
  object-fit: cover;
  transition: transform 0.6s var(--ease-smoke);
}

.product-card:hover .product-card-image {
  transform: scale(1.05);
}
```

### 🎯 Badges y Etiquetas

```css
.badge {
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: 999px;
  font-family: 'Oswald', sans-serif;
  font-weight: 500;
  font-size: var(--body-sm);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  transition: transform 0.2s var(--ease-fire);
}

.badge-featured {
  background: linear-gradient(135deg, var(--fire-orange), var(--fire-yellow));
  color: white;
  animation: emberGlow 3s ease-in-out infinite;
}

.badge-heritage {
  background: var(--earth-clay);
  color: var(--limestone-light);
}

.badge-certified {
  background: var(--limestone-dark);
  color: var(--charcoal-dark);
  border: 1px solid var(--earth-clay);
}

.badge:hover {
  transform: scale(1.05);
}
```

---

## 6. Iconografía — "Símbolos Vivos"

### Estilo de Iconos

- **Trazo**: Lineal con stroke-width de 2px
- **Cap**: *[documento en progreso — contenido pendiente por completar]*
