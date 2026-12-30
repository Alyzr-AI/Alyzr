"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-media-query";

/** Drawn at this share of the screen's size; the light is soft, so nobody sees the difference. */
const DETAIL = 0.6;
const FRAME = 1000 / 30;
/** While somebody touches the light it answers on every frame. */
const FRAME_TOUCHED = 1000 / 60;
/** One soft fingertip and the marks it leaves behind. */
const MARKS = 8;
/** The moment shown in public/assets/light.webp, so the film takes over from the picture without a jump. */
const START = 3;

const vertex = "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}";
const fragment = `
precision highp float;
uniform vec2 uSize;
uniform float uTime;
// Fingertip first, then its marks: place and strength, and the way it was moving.
uniform vec3 uTouch[8];
uniform vec2 uPush[8];

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { return noise(p) * .55 + noise(p * 2.1 + 7.3) * .3 + noise(p * 4.3 + 3.1) * .15; }

// One sheet of light. d is the distance below its crest: x how much of it there is, y its folds, z its sparks.
vec3 sheet(vec2 p, float crest, float seed, float slope) {
  float d = crest - p.y;
  float body = .34 * smoothstep(-.42, .1, d) + .66 * smoothstep(-.03, .2, d);
  body *= 1. - .5 * smoothstep(.2, .7, d);
  float along = p.x * 1.4 + d * slope;
  float fold = .5 + .5 * sin(along * 6.5 + seed + 4.5 * noise(vec2(along * 1.3 + seed, d * 1.6 - uTime * .05)));
  // Small streaks of light that run along the crest.
  vec2 q = vec2(p.x * 44. + d * 70. * slope + seed * 9., d * 46. + p.x * 6.);
  float spark = pow(noise(q + vec2(uTime * .5, 0)), 8.) * pow(noise(vec2(p.x * 5. + seed, uTime * .16)), 1.5) * exp(-pow((d - .035) / .034, 2.));
  return vec3(body, fold * smoothstep(0., .12, d), spark);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  float wide = min(uSize.x / uSize.y, 2.4), t = uTime * .11;
  vec2 p = vec2((uv.x - .5) * wide, uv.y);
  // The light gives way under a fingertip, like something soft, and is carried along by it.
  vec2 under = p, shove = vec2(0.);
  float press = 0.;
  for (int i = 0; i < 8; i++) {
    vec2 r = under - uTouch[i].xy;
    float w = uTouch[i].z * exp(-dot(r, r) / .021);
    shove += uPush[i] * w + r * w * .62;
    press += w;
  }
  press = min(press, 1.);
  p -= shove;
  p += .055 * vec2(fbm(p * 1.7 + t) - .5, fbm(p * 1.9 - t + 5.) - .5);
  float s = p.x / wide + .5;

  // Amber comes in from the left, indigo from the right, like the two blocks of the logo. They cross in the middle.
  float left = .3 + .42 * smoothstep(.78, .02, s) + .075 * sin(s * 7.4 + t * 2.) + .03 * sin(s * 17. - t * 3.);
  float right = .27 + .46 * smoothstep(.24, .99, s) + .07 * sin(s * 6.6 - t * 1.7 + 2.2) + .028 * sin(s * 15. + t * 2.6);
  vec3 a = sheet(p, left, 1.7, .9), b = sheet(p, right, 6.2, -1.);

  vec3 paper = vec3(.984, .984, .976);
  vec3 amber = mix(vec3(1., .87, .62), vec3(1., .67, .14), a.y * .85);
  vec3 indigo = mix(vec3(.80, .80, 1.), vec3(.40, .41, .97), b.y * .8);
  vec3 col = mix(paper, amber, a.x * .92);
  col = mix(col, indigo, b.x * (1. - .42 * a.x));
  // Where they cross, the light turns warm pink and bright.
  float both = a.x * b.x;
  col = mix(col, vec3(1., .74, .80), min(both * 1.5, .62));
  col += (a.z + b.z) * vec3(1., .97, .9) * 3.6;
  // A glow around the fingertip, in the colour of its side.
  vec3 glow = mix(vec3(1., .86, .60), vec3(.80, .80, 1.), smoothstep(.3, .7, s));
  col = mix(col, glow, press * .42 * (1. - .75 * max(a.x, b.x)));
  col += press * press * .09;
  col = mix(paper, col, smoothstep(.02, .3, uv.y));
  col += (hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .022;
  gl_FragColor = vec4(min(col, 1.), 1.);
}
`;

function prepare(canvas: HTMLCanvasElement) {
  // No slow software drawing: those visitors keep the still picture.
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
  const program = gl?.createProgram();
  if (!gl || !program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const size = gl.getUniformLocation(program, "uSize"), time = gl.getUniformLocation(program, "uTime");
  const touch = gl.getUniformLocation(program, "uTouch"), push = gl.getUniformLocation(program, "uPush");
  return (seconds: number, touches: Float32Array, pushes: Float32Array) => {
    const w = Math.max(1, Math.round(canvas.clientWidth * DETAIL)), h = Math.max(1, Math.round(canvas.clientHeight * DETAIL));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.uniform2f(size, w, h);
    gl.uniform1f(time, seconds);
    gl.uniform3fv(touch, touches);
    gl.uniform2fv(push, pushes);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

/**
 * Two slow waves of light in the logo's colours: amber from the left, indigo from the right, crossing in the middle.
 * It is soft: a mouse or a finger dents it and drags it along, and it slowly closes again.
 * A still picture shows first, and stays with reduced motion or without a graphics card. Only drawn while on screen.
 */
export function TwoLights() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef<ReturnType<typeof prepare>>(undefined);
  const secondsRef = useRef(START);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduced || paused) return;
    const draw = (drawRef.current ??= prepare(canvas));
    if (!draw) return;
    let raf = 0, last = 0, shown = false;

    const touches = new Float32Array(MARKS * 3), pushes = new Float32Array(MARKS * 2);
    /** Where the visitor points, in the shader's own units, and the fingertip that follows a little behind. */
    const aim = { x: 0, y: 0, on: false }, tip = { x: 0, y: 0, vx: 0, vy: 0, strength: 0, markX: 0, markY: 0 };
    let next = 1;
    const point = (clientX: number, clientY: number) => {
      const r = canvas.getBoundingClientRect(), wide = Math.min(r.width / r.height, 2.4);
      aim.x = ((clientX - r.left) / r.width - 0.5) * wide;
      aim.y = 1 - (clientY - r.top) / r.height;
      if (!aim.on && tip.strength < 0.05) Object.assign(tip, { x: aim.x, y: aim.y, vx: 0, vy: 0, markX: aim.x, markY: aim.y });
      aim.on = true;
    };
    const release = () => {
      aim.on = false;
    };
    const onPointer = (e: PointerEvent) => e.pointerType === "mouse" && point(e.clientX, e.clientY);
    // Touch events, not pointer events: those stop as soon as the finger starts to scroll the page.
    const onTouch = (e: TouchEvent) => point(e.touches[0].clientX, e.touches[0].clientY);

    const feel = (dt: number) => {
      // A soft spring: the tip lags behind and swings a little past.
      tip.vx += ((aim.x - tip.x) * 70 - tip.vx * 11) * dt;
      tip.vy += ((aim.y - tip.y) * 70 - tip.vy * 11) * dt;
      tip.x += tip.vx * dt;
      tip.y += tip.vy * dt;
      tip.strength += ((aim.on ? 1 : 0) - tip.strength) * (1 - Math.exp(-dt / (aim.on ? 0.14 : 0.5)));
      const soft = Math.exp(-dt / 0.85);
      for (let i = 1; i < MARKS; i++) {
        touches[i * 3 + 2] *= soft;
        pushes[i * 2] *= soft;
        pushes[i * 2 + 1] *= soft;
      }
      const reach = (v: number) => Math.max(-0.17, Math.min(0.17, v * 0.11));
      touches.set([tip.x, tip.y, tip.strength]);
      pushes.set([reach(tip.vx), reach(tip.vy)]);
      if (tip.strength > 0.2 && Math.hypot(tip.x - tip.markX, tip.y - tip.markY) > 0.075) {
        touches.set([tip.x, tip.y, tip.strength * 0.7], next * 3);
        pushes.set([reach(tip.vx), reach(tip.vy)], next * 2);
        tip.markX = tip.x;
        tip.markY = tip.y;
        next = next === MARKS - 1 ? 1 : next + 1;
      }
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < (tip.strength > 0.02 || aim.on ? FRAME_TOUCHED : FRAME) - 2) return;
      const dt = Math.min(now - last, 100) / 1000;
      secondsRef.current += dt;
      last = now;
      feel(Math.min(dt, 0.034));
      draw(secondsRef.current, touches, pushes);
      if (!shown) {
        shown = true;
        setReady(true);
      }
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (!entry.isIntersecting) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    });
    const lost = () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      setReady(false);
    };
    io.observe(canvas);
    canvas.addEventListener("webglcontextlost", lost);
    const area = canvas.closest("section");
    area?.addEventListener("pointermove", onPointer);
    area?.addEventListener("pointerleave", release);
    area?.addEventListener("touchstart", onTouch, { passive: true });
    area?.addEventListener("touchmove", onTouch, { passive: true });
    area?.addEventListener("touchend", release);
    area?.addEventListener("touchcancel", release);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      area?.removeEventListener("pointermove", onPointer);
      area?.removeEventListener("pointerleave", release);
      area?.removeEventListener("touchstart", onTouch);
      area?.removeEventListener("touchmove", onTouch);
      area?.removeEventListener("touchend", release);
      area?.removeEventListener("touchcancel", release);
    };
  }, [reduced, paused]);

  return (
    <>
      <div className={`lights${ready ? " is-ready" : ""}`} aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>
      {ready && !reduced && (
        <button className="lights__pause" type="button" aria-label={paused ? "Play the moving light" : "Pause the moving light"} onClick={() => setPaused((p) => !p)}>
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d={paused ? "M3.5 2 10 6 3.5 10Z" : "M3.5 2v8M8.5 2v8"} fill={paused ? "currentColor" : "none"} />
          </svg>
        </button>
      )}
    </>
  );
}
