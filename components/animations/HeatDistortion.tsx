'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils/cn';

interface HeatDistortionProps {
  children: React.ReactNode;
  /** Intensidad de la distorsión (0-1) */
  intensity?: number;
  /** Velocidad de la animación */
  speed?: number;
  /** Clase CSS adicional */
  className?: string;
  /** Desactivar en móvil */
  disableOnMobile?: boolean;
}

// Shader de vertex
const vertexShader = `
  attribute vec2 a_position;
  attribute vec2 a_texCoord;
  varying vec2 v_texCoord;
  
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
    v_texCoord = a_texCoord;
  }
`;

// Shader de fragment con distorsión de calor
const fragmentShader = `
  precision mediump float;
  varying vec2 v_texCoord;
  uniform sampler2D u_texture;
  uniform float u_time;
  uniform float u_intensity;
  
  void main() {
    vec2 uv = v_texCoord;
    
    // Crear ondas de calor
    float wave1 = sin(uv.y * 10.0 + u_time * 2.0) * 0.008;
    float wave2 = cos(uv.x * 8.0 + u_time * 1.5) * 0.006;
    float wave3 = sin((uv.x + uv.y) * 6.0 + u_time * 1.8) * 0.004;
    
    // Combinar ondas
    float distortion = (wave1 + wave2 + wave3) * u_intensity;
    
    // Aplicar distorsión
    uv.x += distortion;
    uv.y += cos(uv.x * 12.0 + u_time * 2.5) * 0.003 * u_intensity;
    
    // Sampling con distorsión
    vec4 color = texture2D(u_texture, uv);
    
    // Añadir sutil tinte naranja (calor)
    float heatTint = sin(uv.y * 5.0 + u_time) * 0.02 * u_intensity;
    color.r += heatTint;
    color.g += heatTint * 0.5;
    
    gl_FragColor = color;
  }
`;

export function HeatDistortion({
  children,
  intensity = 0.5,
  speed = 1,
  className,
  disableOnMobile = true,
}: HeatDistortionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glRef = useRef<WebGLRenderingContext | null>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const textureRef = useRef<WebGLTexture | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // Verificar prefers-reduced-motion
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    // Verificar móvil
    if (disableOnMobile && window.innerWidth < 768) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false });

    if (!gl) {
      console.warn('WebGL no soportado');
      return;
    }

    glRef.current = gl;

    // Configurar tamaño del canvas
    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Compilar shaders
    const compileShader = (source: string, type: number) => {
      const shader = gl.createShader(type);
      if (!shader) return null;

      gl.shaderSource(shader, source);
      gl.compileShader(shader);

      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Error compilando shader:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }

      return shader;
    };

    const vertexShaderObj = compileShader(vertexShader, gl.VERTEX_SHADER);
    const fragmentShaderObj = compileShader(fragmentShader, gl.FRAGMENT_SHADER);

    if (!vertexShaderObj || !fragmentShaderObj) return;

    // Crear programa
    const program = gl.createProgram();
    if (!program) return;

    gl.attachShader(program, vertexShaderObj);
    gl.attachShader(program, fragmentShaderObj);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Error linkeando programa:', gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Crear geometría (quad)
    const vertices = new Float32Array([
      -1, -1, 0, 0,
      1, -1, 1, 0,
      -1, 1, 0, 1,
      1, 1, 1, 1,
    ]);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, 'a_position');
    const texCoordLocation = gl.getAttribLocation(program, 'a_texCoord');

    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 16, 0);

    gl.enableVertexAttribArray(texCoordLocation);
    gl.vertexAttribPointer(texCoordLocation, 2, gl.FLOAT, false, 16, 8);

    // Crear textura desde el contenido del contenedor
    const createTextureFromElement = async () => {
      // Capturar el contenido como imagen
      const rect = container.getBoundingClientRect();
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = rect.width;
      tempCanvas.height = rect.height;
      
      const ctx = tempCanvas.getContext('2d');
      if (!ctx) return;

      // Dibujar el contenido (esto es una simplificación)
      // En producción, usarías html2canvas o similar
      ctx.fillStyle = '#1A1A1A';
      ctx.fillRect(0, 0, rect.width, rect.height);

      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tempCanvas);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

      textureRef.current = texture;
    };

    createTextureFromElement();

    // Obtener uniforms
    const timeLocation = gl.getUniformLocation(program, 'u_time');
    const intensityLocation = gl.getUniformLocation(program, 'u_intensity');
    const textureLocation = gl.getUniformLocation(program, 'u_texture');

    gl.uniform1f(intensityLocation, intensity);

    // Loop de animación
    const animate = () => {
      const currentTime = (Date.now() - startTimeRef.current) / 1000 * speed;

      gl.uniform1f(timeLocation, currentTime);
      gl.uniform1i(textureLocation, 0);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (textureRef.current) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textureRef.current);
      }

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (program) gl.deleteProgram(program);
      if (vertexShaderObj) gl.deleteShader(vertexShaderObj);
      if (fragmentShaderObj) gl.deleteShader(fragmentShaderObj);
      if (buffer) gl.deleteBuffer(buffer);
      if (textureRef.current) gl.deleteTexture(textureRef.current);
    };
  }, [intensity, speed, disableOnMobile]);

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      {/* Contenido original */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Canvas WebGL overlay */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-20 mix-blend-screen"
        style={{ opacity: intensity }}
      />
    </div>
  );
}