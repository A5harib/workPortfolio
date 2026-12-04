"use client";

import { useEffect, useRef } from "react";

// The hero background: domain-warped noise, quantized with an 8x8 Bayer matrix
// into four tones. It renders at a third of the CSS size and is scaled up with
// nearest-neighbour sampling, so every dither cell is a crisp 3px block.
const CELL = 3;

const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uMouseOn;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x / 2.0 + a.y * a.y * 0.75);
}
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 sp = frag / uRes;
  // Phones are portrait: sample a wider patch of noise so the field has shape.
  float portrait = step(uRes.x, uRes.y);
  vec2 uv = frag / uRes.y * mix(1.0, 1.9, portrait);
  float t = uTime * 0.045;

  vec2 q = vec2(fbm(uv * 1.5 + vec2(0.0, t)), fbm(uv * 1.5 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(uv * 1.5 + 2.2 * q + vec2(1.7, 9.2) + 0.8 * t),
                fbm(uv * 1.5 + 2.2 * q + vec2(8.3, 2.8) - 0.6 * t));
  float f = fbm(uv * 1.5 + 2.4 * r);

  vec2 m = uMouse * vec2(uRes.x / uRes.y, 1.0) * mix(1.0, 1.9, portrait);
  float d = distance(uv, m);
  float glow = exp(-d * d * 9.0) * uMouseOn;
  f += glow * 0.35;

  // Keep the lower left calm, where the headline sits.
  // On portrait screens, lean on height instead of the diagonal.
  float mask = smoothstep(0.05, 0.95, mix(sp.x * 0.85 + sp.y * 0.75, sp.y * 1.3 + sp.x * 0.25, portrait));
  float level = (f * 1.55 - 0.42 + portrait * 0.2) * mask + glow * 0.25;

  float th = bayer8(frag);
  vec3 bg = vec3(0.043, 0.043, 0.039);
  vec3 dim = vec3(0.105, 0.105, 0.098);
  vec3 mid = vec3(0.22, 0.22, 0.207);
  vec3 acc = vec3(1.0, 0.357, 0.18);

  vec3 col = bg;
  col = mix(col, dim, step(th, level));
  col = mix(col, mid, step(th, level - 0.32));
  col = mix(col, acc, step(th, level - 0.62));
  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function DitherField({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    // One triangle that covers the screen.
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uMouse = gl.getUniformLocation(prog, "uMouse");
    const uMouseOn = gl.getUniformLocation(prog, "uMouseOn");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: 0.75, y: 0.6, tx: 0.75, ty: 0.6, on: 0, ton: 0 };
    let raf = 0;
    let visible = true;
    const start = performance.now();
    // A fixed moment of the animation for people who ask for less motion.
    const stillTime = 42;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.ceil(rect.width / CELL));
      canvas.height = Math.max(1, Math.ceil(rect.height / CELL));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };

    const draw = (time) => {
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      mouse.on += (mouse.ton - mouse.on) * 0.05;
      gl.uniform1f(uTime, time);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uMouseOn, mouse.on);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now) => {
      draw((now - start) / 1000 + stillTime);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    resize();
    if (reduce) {
      draw(stillTime);
    } else {
      raf = requestAnimationFrame(loop);
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(stillTime);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      if (visible && !raf && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    const onVisibility = () => {
      visible = !document.hidden;
      if (visible && !raf && !reduce) raf = requestAnimationFrame(loop);
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / rect.width;
      mouse.ty = 1 - (e.clientY - rect.top) / rect.height;
      mouse.ton = mouse.ty >= 0 && mouse.ty <= 1 ? 1 : 0;
    };
    const onLeave = () => {
      mouse.ton = 0;
    };
    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={`pixelated ${className}`} />;
}
