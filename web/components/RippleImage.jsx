'use client';

import { useEffect, useRef, useState } from 'react';

const VERT = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAG = `
precision mediump float;
uniform sampler2D uTex;
uniform float uTime;
uniform vec2 uMouse;
uniform float uHover;
uniform float uCanvasAspect;
uniform float uImageAspect;
varying vec2 vUv;

vec2 coverUv(vec2 uv) {
  vec2 st = uv - 0.5;
  if (uCanvasAspect > uImageAspect) st.y *= uImageAspect / uCanvasAspect;
  else st.x *= uCanvasAspect / uImageAspect;
  return st + 0.5;
}

void main() {
  vec2 uv = coverUv(vUv);
  vec2 m = uMouse;
  float d = distance(vUv, m);
  float wave = sin(d * 46.0 - uTime * 5.0) * exp(-d * 7.0) * uHover;
  vec2 dir = normalize(vUv - m + 1e-5);
  uv += dir * wave * 0.012;

  vec3 col;
  col.r = texture2D(uTex, uv + dir * wave * 0.004).r;
  col.g = texture2D(uTex, uv).g;
  col.b = texture2D(uTex, uv - dir * wave * 0.004).b;
  gl_FragColor = vec4(col, 1.0);
}
`;

/** WebGL ripple/liquid distortion on hover. Falls back to a plain img. */
export default function RippleImage({ src, alt, className = '', imgClassName = '', priority = false }) {
  const canvasRef = useRef(null);
  const [fallback, setFallback] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const stateRef = useRef({ hover: 0, mouse: { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 }, time: 0, last: 0 });

  useEffect(() => {
    if (!engaged) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = canvas.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'low-power' });
    if (!gl) { setFallback(true); return; }

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) { setFallback(true); return; }
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { setFallback(true); return; }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'position');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTex = gl.getUniformLocation(prog, 'uTex');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    const uHover = gl.getUniformLocation(prog, 'uHover');
    const uCA = gl.getUniformLocation(prog, 'uCanvasAspect');
    const uIA = gl.getUniformLocation(prog, 'uImageAspect');

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([20, 20, 20, 255]));

    let imageAspect = 1.5;
    let mounted = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!mounted) return;
      imageAspect = img.width / img.height;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    };
    img.src = src;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = Math.max(2, Math.round(rect.width * dpr));
      canvas.height = Math.max(2, Math.round(rect.height * dpr));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement);

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      const s = stateRef.current;
      s.mouse.tx = (e.clientX - r.left) / r.width;
      s.mouse.ty = 1 - (e.clientY - r.top) / r.height;
      s.hover = Math.min(1, s.hover + 0.35);
    };
    const onLeave = () => { stateRef.current.hover = 0; };
    canvas.parentElement.addEventListener('mousemove', onMove);
    canvas.parentElement.addEventListener('mouseleave', onLeave);

    let raf = 0;
    const tick = (now) => {
      if (!mounted) return;
      raf = requestAnimationFrame(tick);
      const s = stateRef.current;
      const dt = Math.min(0.05, (now - (s.last || now)) / 1000);
      s.last = now;
      if (!reduced) s.time += dt;
      const k = 1 - Math.exp(-10 * dt);
      s.mouse.x += (s.mouse.tx - s.mouse.x) * k;
      s.mouse.y += (s.mouse.ty - s.mouse.y) * k;
      s.hover += (0 - s.hover) * (1 - Math.exp(-2.2 * dt));

      gl.uniform1i(uTex, 0);
      gl.uniform1f(uTime, s.time);
      gl.uniform2f(uMouse, s.mouse.x, s.mouse.y);
      gl.uniform1f(uHover, s.hover);
      gl.uniform1f(uCA, canvas.width / Math.max(1, canvas.height));
      gl.uniform1f(uIA, imageAspect);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      mounted = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.parentElement?.removeEventListener('mousemove', onMove);
      canvas.parentElement?.removeEventListener('mouseleave', onLeave);
      gl.deleteProgram(prog);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [engaged, src]);

  if (fallback) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img src={src} alt={alt} className={`h-full w-full object-cover ${imgClassName}`} loading={priority ? 'eager' : 'lazy'} />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      role="img"
      aria-label={alt}
      onPointerEnter={() => setEngaged(true)}
    >
      {!engaged && (
        <img
          src={src}
          alt=""
          aria-hidden="true"
          width={1200}
          height={800}
          loading={priority ? 'eager' : 'lazy'}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      )}
      <canvas ref={canvasRef} className={`block h-full w-full ${imgClassName}`} aria-hidden="true" />
    </div>
  );
}
