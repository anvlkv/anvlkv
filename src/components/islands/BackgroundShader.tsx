import { onMount, onCleanup } from 'solid-js';

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 u_res;
uniform float u_time;
uniform vec3 u_base;
uniform vec3 u_c1;
uniform vec3 u_c2;
uniform vec3 u_c3;
uniform float u_dark;

// Relative luminance limits (WCAG). They match the worst-case stops the text
// colours were checked against: #d3e1ff (light) and #182644 (dark).
const float LIGHT_FLOOR = 0.752;
const float DARK_CEIL = 0.0196;

vec3 toLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}
vec3 toSrgb(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

// Whatever the colours and tints do, no pixel leaves the readable range.
vec3 guard(vec3 c) {
  vec3 lin = toLinear(clamp(c, 0.0, 1.0));
  float l = dot(lin, vec3(0.2126, 0.7152, 0.0722));
  if (u_dark > 0.5) {
    lin *= min(1.0, DARK_CEIL / max(l, 0.0001));
  } else if (l < LIGHT_FLOOR) {
    lin = mix(lin, vec3(1.0), (LIGHT_FLOOR - l) / (1.0 - l));
  }
  return toSrgb(lin);
}

float blob(vec2 p, vec2 centre, float radius) {
  vec2 d = p - centre;
  return exp(-dot(d, d) / (radius * radius));
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = u_time * 0.05;

  // Two gentle warps turn round glows into flowing, silk-like shapes.
  p += 0.16 * vec2(sin(p.y * 2.3 + t), cos(p.x * 1.9 - t * 0.8));
  p += 0.08 * vec2(sin(p.y * 4.1 - t * 0.7), cos(p.x * 3.7 + t * 0.6));

  float r = 0.45 + 0.15 * min(aspect, 1.6);
  float g1 = blob(p, vec2(aspect * (0.12 + 0.08 * sin(t * 0.7)), 0.88 + 0.08 * cos(t * 0.5)), r);
  float g2 = blob(p, vec2(aspect * (0.90 + 0.07 * cos(t * 0.6)), 0.66 + 0.12 * sin(t * 0.8)), r);
  float g3 = blob(p, vec2(aspect * (0.45 + 0.20 * sin(t * 0.4)), 0.02 + 0.08 * sin(t * 0.9)), r);

  vec3 col = u_base;
  col = mix(col, u_c1, g1);
  col = mix(col, u_c2, g2 * 0.9);
  col = mix(col, u_c3, g3 * 0.85);

  // A calmer pool behind the middle of the page, where text usually sits.
  float calm = blob(uv, vec2(0.5, 0.5), 0.36);
  col = mix(col, u_base, calm * 0.45);

  col = guard(col);

  // Sub-pixel noise hides the banding that soft gradients otherwise show.
  float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  col += (n - 0.5) / 255.0;

  gl_FragColor = vec4(col, 1.0);
}
`;

type RGB = [number, number, number];
type Palette = { base: RGB; c1: RGB; c2: RGB; c3: RGB };

const hex = (h: string): RGB => [
  parseInt(h.slice(1, 3), 16) / 255,
  parseInt(h.slice(3, 5), 16) / 255,
  parseInt(h.slice(5, 7), 16) / 255,
];

const PALETTES: Record<'light' | 'dark', Palette> = {
  light: {
    base: hex('#fdfaf6'), // warm paper
    c1: hex('#d3e1ff'), // periwinkle
    c2: hex('#ecdcfc'), // lilac
    c3: hex('#ffe0d2'), // peach
  },
  dark: {
    base: hex('#070a13'), // ink navy
    c1: hex('#182a55'), // cobalt
    c2: hex('#2b1a4a'), // violet
    c3: hex('#082c35'), // deep teal
  },
};

// A per-lens mood added to the colours. The shader's luminance guard keeps
// text contrast safe, so these can be strong enough to notice.
const LENS_TINTS: Record<string, RGB> = {
  hiring: [0, 0, 0], // neutral cool
  audio: [0.05, 0.022, -0.03], // warm amber
  rust: [0.06, -0.004, -0.04], // rust / orange
  product: [-0.04, 0.035, 0.012], // teal / green
};

function checkedLens(): string {
  const checked = document.querySelector<HTMLInputElement>('input[name="lens"]:checked');
  return checked?.value ?? 'hiring';
}

function tintFor(lens: string): RGB {
  return LENS_TINTS[lens] ?? LENS_TINTS.hiring;
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  return sh;
}

export default function BackgroundShader() {
  let canvas: HTMLCanvasElement | undefined;

  onMount(() => {
    const el = canvas;
    if (!el) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reduced = motion.matches;
    const gl = el.getContext('webgl');
    if (!gl) return; // no WebGL -> flat body background shows

    const prog = gl.createProgram()!;
    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn('BackgroundShader:', gl.getShaderInfoLog(fs) || gl.getProgramInfoLog(prog));
      el.style.display = 'none'; // fall back to the flat body background
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(prog, name);
    const uRes = uniform('u_res');
    const uTime = uniform('u_time');
    const uDark = uniform('u_dark');
    const uColours = {
      base: uniform('u_base'),
      c1: uniform('u_c1'),
      c2: uniform('u_c2'),
      c3: uniform('u_c3'),
    };

    // Current mood eases toward the lens's target.
    const target: RGB = [...tintFor(checkedLens())];
    const current: RGB = [...target];
    let time = 0;

    const draw = () => {
      const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      const palette = PALETTES[theme];
      gl.uniform2f(uRes, el.width, el.height);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uDark, theme === 'dark' ? 1 : 0);
      for (const key of ['base', 'c1', 'c2', 'c3'] as const) {
        // The base takes less tint so the page doesn't turn one flat colour.
        const amount = key === 'base' ? 0.3 : 1;
        const [r, g, b] = palette[key];
        gl.uniform3f(
          uColours[key],
          r + current[0] * amount,
          g + current[1] * amount,
          b + current[2] * amount,
        );
      }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const resize = () => {
      // The field is very soft, so 1x resolution is enough and saves GPU.
      el.width = Math.max(1, el.clientWidth);
      el.height = Math.max(1, el.clientHeight);
      gl.viewport(0, 0, el.width, el.height);
      draw(); // resizing clears the canvas, so repaint immediately
    };
    resize();
    window.addEventListener('resize', resize);

    const onLensChange = (event: Event) => {
      const input = event.target as HTMLElement | null;
      if (!input || !input.matches('input[name="lens"]')) return;
      const next = tintFor(checkedLens());
      for (let i = 0; i < 3; i++) target[i] = next[i];
      if (reduced) {
        for (let i = 0; i < 3; i++) current[i] = next[i];
        draw();
      }
    };
    document.addEventListener('change', onLensChange);

    // Repaint on theme change (needed when the frame is static).
    const themeObserver = new MutationObserver(draw);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    let raf = 0;
    let last = 0;
    const loop = (now: number) => {
      const dt = last ? Math.min(now - last, 100) : 16;
      last = now;
      time += dt * 0.001;
      const k = 1 - Math.exp(-dt / 430); // ~300 ms half-life
      for (let i = 0; i < 3; i++) current[i] += (target[i] - current[i]) * k;
      draw();
      raf = requestAnimationFrame(loop);
    };

    const onVis = () => {
      cancelAnimationFrame(raf); // never leave two loops running
      last = 0;
      if (!document.hidden) raf = requestAnimationFrame(loop);
    };

    if (!reduced) {
      document.addEventListener('visibilitychange', onVis);
      onVis();
    }

    onCleanup(() => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
      document.removeEventListener('change', onLensChange);
      gl.deleteBuffer(buf);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(prog);
    });
  });

  return <canvas ref={canvas} class="bg-shader" aria-hidden="true" />;
}
