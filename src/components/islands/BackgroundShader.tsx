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
  float t = u_time * 0.04;
  float n = sin(uv.x * 4.0 + t) + sin(uv.y * 3.0 - t) + sin((uv.x + uv.y) * 2.0 + t * 0.6);
  float m = 0.5 + 0.5 * sin(n);
  gl_FragColor = vec4(mix(u_a, u_b, m), 1.0);
}
`;

type Palette = [number, number, number][];

const PALETTES: Record<'light' | 'dark', Palette> = {
  light: [
    [0.92, 0.94, 0.96],
    [0.82, 0.86, 0.90],
  ],
  dark: [
    [0.06, 0.07, 0.09],
    [0.02, 0.03, 0.05],
  ],
};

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
      gl.uniform3f(uA, a[0], a[1], a[2]);
      gl.uniform3f(uB, b[0], b[1], b[2]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    if (reduced) {
      draw(0);
      return;
    }

    let raf = 0;
    let running = true;
    const loop = (t: number) => {
      if (!running) return;
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onVis = () => {
      running = !document.hidden;
      if (running) raf = requestAnimationFrame(loop);
    };
    document.addEventListener('visibilitychange', onVis);

    onCleanup(() => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    });
  });

  return <canvas ref={canvas} class="bg-shader" aria-hidden="true" />;
}
