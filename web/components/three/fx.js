// Post-processing stack: bloom + grade (lensing, chromatic aberration,
// vignette, grain) + ACES/sRGB output. Shared renderer, per-view composer.

const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uAberration: { value: 0.0012 },
    uVignette: { value: 0.5 },
    uGrain: { value: 0.035 },
    uLens: { value: 0.0 },
    uAspect: { value: 1.0 },
    uLensCenter: { value: [0.5, 0.5] },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uAberration;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uLens;
    uniform float uAspect;
    uniform vec2 uLensCenter;
    varying vec2 vUv;

    vec2 lensWarp(vec2 uv) {
      vec2 d = uv - uLensCenter;
      d.x *= uAspect;
      float r = length(d);
      float pull = uLens / (r + 0.16);
      d *= (1.0 - clamp(pull, 0.0, 0.32));
      d.x /= uAspect;
      return uLensCenter + d;
    }

    void main() {
      vec2 uv = lensWarp(vUv);
      vec2 dir = uv - uLensCenter;
      float edge = smoothstep(0.15, 0.75, length(dir));
      vec2 off = normalize(dir + 1e-6) * uAberration * edge * 3.0;

      vec4 base = texture2D(tDiffuse, uv);
      vec3 col;
      col.r = texture2D(tDiffuse, uv + off).r;
      col.g = base.g;
      col.b = texture2D(tDiffuse, uv - off).b;

      float vig = smoothstep(1.25, 0.35, length(vUv - 0.5));
      col *= mix(1.0, vig, uVignette);

      float n = fract(sin(dot(vUv * (1.0 + uTime * 0.001), vec2(12.9898, 78.233))) * 43758.5453);
      col += (n - 0.5) * uGrain * base.a;

      gl_FragColor = vec4(col, base.a);
    }
  `,
};

export async function createFX(THREE, renderer, scene, camera, opts = {}) {
  const { bloom = 0.55, bloomRadius = 0.5, bloomThreshold = 0.82, grade = {} } = opts;

  const [
    { EffectComposer },
    { RenderPass },
    { UnrealBloomPass },
    { ShaderPass },
    { OutputPass },
  ] = await Promise.all([
    import('three/examples/jsm/postprocessing/EffectComposer.js'),
    import('three/examples/jsm/postprocessing/RenderPass.js'),
    import('three/examples/jsm/postprocessing/UnrealBloomPass.js'),
    import('three/examples/jsm/postprocessing/ShaderPass.js'),
    import('three/examples/jsm/postprocessing/OutputPass.js'),
  ]);

  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const bloomPass = new UnrealBloomPass(new THREE.Vector2(256, 256), bloom, bloomRadius, bloomThreshold);
  composer.addPass(bloomPass);

  const gradePass = new ShaderPass(GradeShader);
  Object.assign(gradePass.uniforms, {
    uAberration: { value: grade.aberration ?? 0.0011 },
    uVignette: { value: grade.vignette ?? 0.45 },
    uGrain: { value: grade.grain ?? 0.03 },
  });
  composer.addPass(gradePass);

  composer.addPass(new OutputPass());

  const fx = {
    sizeKey: '',
    resize(width, height, dpr) {
      const key = `${Math.round(width)}x${Math.round(height)}x${dpr}`;
      if (key === this.sizeKey) return;
      this.sizeKey = key;
      composer.setSize(width, height);
      bloomPass.setSize(width * dpr, height * dpr);
      gradePass.uniforms.uAspect.value = width / Math.max(1, height);
    },
    render(time, { lens = 0, aberration, vignette, grain, lensCenter } = {}) {
      gradePass.uniforms.uTime.value = time * 1000;
      gradePass.uniforms.uLens.value = lens;
      if (aberration !== undefined) gradePass.uniforms.uAberration.value = aberration;
      if (vignette !== undefined) gradePass.uniforms.uVignette.value = vignette;
      if (grain !== undefined) gradePass.uniforms.uGrain.value = grain;
      if (lensCenter) gradePass.uniforms.uLensCenter.value = lensCenter;
      composer.render();
    },
    dispose() {
      composer.dispose?.();
      bloomPass.dispose?.();
      gradePass.dispose?.();
    },
  };
  return fx;
}
