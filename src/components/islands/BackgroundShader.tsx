import { onMount, onCleanup } from 'solid-js';

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform vec3 u_a;
uniform vec3 u_b;
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  // Large, slow frequencies read as one ambient field rather than fine
  // noise, so the canvas stays atmosphere behind the text.
  float t = u_time * 0.018;
  float x = uv.x * 1.9 + t * 0.8;
  float y = uv.y * 1.3 - t * 0.5;
  float n = sin(x + 0.7 * sin(y * 1.4)) + 0.5 * sin((y + x * 0.45) * 1.2 - t * 0.3);
  float m = smoothstep(0.0, 1.0, 0.5 + 0.5 * sin(n));
  gl_FragColor = vec4(mix(u_a, u_b, m), 1.0);
}
`;

type Palette = [number, number, number][];
type RGB = [number, number, number];

// Stops are chosen so the animated mix stays a soft ambient field: light
// enough in the light theme (and dark enough in the dark theme) that body,
// muted and accent text keep WCAG AA contrast over the canvas. The light
// stops trade luminance for hue contrast (warm ivory -> cool periwinkle)
// rather than dropping brightness, so the wash reads without dimming text.
// Worst-case (darker light stop) #d3e1ff: text 12.02:1, muted 4.86:1,
// accent 4.90:1; dark #182644: muted 4.88:1, accent 6.94:1.
const PALETTES: Record<'light' | 'dark', Palette> = {
  light: [
    [0.9843, 0.9686, 0.949], // #fbf7f2 — warm ivory
    [0.8275, 0.8824, 1.0], // #d3e1ff — saturated periwinkle
  ],
  dark: [
    [0.0275, 0.0431, 0.0784], // #070b14 — deep navy shadow
    [0.0941, 0.149, 0.2667], // #182644 — indigo
  ],
};

// A per-lens mood, added to both stops so the ambient field drifts in colour
// without moving how legible the page is over it. The offsets are deliberately
// tiny: in the dark theme the lighter stop (#182644) must stay dark enough for
// muted text to hold 4.5:1, and in the light theme the periwinkle stop must
// stay light enough for dark text. Teams is the neutral baseline.
const LENS_TINTS: Record<string, RGB> = {
  hiring: [0, 0, 0], // neutral cool, unchanged
  audio: [0.03, 0.014, -0.01], // warm amber drift
  rust: [0.032, 0.006, -0.014], // rust / orange drift
  product: [-0.018, 0.02, 0.018], // teal / green drift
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
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = el.getContext('webgl');
    if (!gl) return; // no WebGL -> flat body background shows

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uA = gl.getUniformLocation(prog, 'u_a');
    const uB = gl.getUniformLocation(prog, 'u_b');

    // Current mood eases toward the lens's target; both stops stay in range.
    const target: RGB = tintFor(checkedLens());
    const current: RGB = [target[0], target[1], target[2]];
    const tinted = (c: RGB, i: number) => Math.min(1, Math.max(0, c[i] + current[i]));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = el.clientWidth;
      const h = el.clientHeight;
      el.width = Math.max(1, Math.floor(w * dpr));
      el.height = Math.max(1, Math.floor(h * dpr));
      gl.viewport(0, 0, el.width, el.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (t: number) => {
      const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      const [a, b] = PALETTES[theme];
      gl.uniform2f(uRes, el.width, el.height);
      gl.uniform1f(uTime, t * 0.001);
      gl.uniform3f(uA, tinted(a, 0), tinted(a, 1), tinted(a, 2));
      gl.uniform3f(uB, tinted(b, 0), tinted(b, 1), tinted(b, 2));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const setLens = (lens: string) => {
      const next = tintFor(lens);
      target[0] = next[0];
      target[1] = next[1];
      target[2] = next[2];
    };

    const onLensChange = (event: Event) => {
      const input = event.target as HTMLElement | null;
      if (!input || !input.matches('input[name="lens"]')) return;
      setLens(checkedLens());
      if (reduced) {
        // No motion, so jump straight to the new mood and repaint once.
        current[0] = target[0];
        current[1] = target[1];
        current[2] = target[2];
        draw(0);
      }
    };
    document.addEventListener('change', onLensChange);

    if (reduced) {
      draw(0);
      // The frame is static, so repaint it if the theme changes underneath.
      const themeObserver = new MutationObserver(() => draw(0));
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme'],
      });
      onCleanup(() => {
        themeObserver.disconnect();
        document.removeEventListener('change', onLensChange);
      });
      return;
    }

    let raf = 0;
    let running = true;
    let last = 0;
    const loop = (t: number) => {
      if (!running) return;
      // Ease the palette toward the selected lens rather than snapping, so a
      // change of perspective reads as a drift of light (~300 ms half-life).
      const dt = last ? Math.min(t - last, 100) : 16;
      last = t;
      const k = 1 - Math.exp(-dt / 300);
      current[0] += (target[0] - current[0]) * k;
      current[1] += (target[1] - current[1]) * k;
      current[2] += (target[2] - current[2]) * k;
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onVis = () => {
      running = !document.hidden;
      if (running) {
        last = 0;
        raf = requestAnimationFrame(loop);
      }
    };
    document.addEventListener('visibilitychange', onVis);

    onCleanup(() => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
      document.removeEventListener('change', onLensChange);
    });
  });

  return <canvas ref={canvas} class="bg-shader" aria-hidden="true" />;
}
