'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { HERO } from '@/lib/content';
import Magnetic from '@/components/Magnetic';
import SplitText from '@/components/SplitText';
import Lightning from '@/components/Lightning';
import { useThreeScene } from '@/components/three/EngineProvider';
import { createFX } from '@/components/three/fx';
import { prewarm } from '@/components/three/prewarm';
import { sectionProgress } from '@/lib/progress';
import { damp, clamp } from '@/lib/math';

export default function HeroBlackHole() {
  const viewRef = useRef(null);
  const hudDist = useRef(null);
  const hudTime = useRef(null);
  const contentRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [strike, setStrike] = useState(false);

  useEffect(() => {
    const onReady = () => setReady(true);
    window.addEventListener('pp:ready', onReady);
    const t = setTimeout(() => setReady(true), 2600);
    return () => {
      window.removeEventListener('pp:ready', onReady);
      clearTimeout(t);
    };
  }, []);

  const setup = useCallback(async (engine, el) => {
    const { THREE, renderer, lite } = engine;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Lite mode (phones): keep first paint cheap and start the 3D on the
    // first interaction. Desktop initialises immediately.
    if (lite && !reduced) {
      await new Promise((resolve) => {
        let done = false;
        const events = ['scroll', 'pointerdown', 'keydown', 'touchstart'];
        const cleanup = () => events.forEach((ev) => window.removeEventListener(ev, finish));
        const finish = () => {
          if (done) return;
          done = true;
          cleanup();
          resolve();
        };
        events.forEach((ev) => window.addEventListener(ev, finish, { once: true, passive: true }));
      });
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 240);
    camera.position.set(0, 0, 26);

    // ---- Accretion disc (Doppler-brightened) ----
    const discGeo = new THREE.RingGeometry(2.4, 6.4, 200, 12);
    const discMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        varying vec3 vPos;
        varying vec2 vUv;
        void main() {
          vPos = position;
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vPos;
        void main() {
          float r = length(vPos.xy);
          float ang = atan(vPos.y, vPos.x);
          float radial = smoothstep(6.4, 2.6, r) * smoothstep(2.3, 3.0, r);
          float bands = 0.6 + 0.4 * sin(r * 10.0 - uTime * 2.2 + sin(ang * 4.0) * 1.6);
          float doppler = 0.35 + 0.85 * pow(max(0.0, cos(ang - 0.9)), 1.6);
          vec3 hot = mix(vec3(0.42, 0.60, 1.0), vec3(1.0, 0.96, 0.88), pow(doppler, 2.0));
          float photon = smoothstep(2.55, 2.72, r) * (1.0 - smoothstep(2.72, 2.98, r));
          hot += vec3(1.0) * photon * 1.6;
          float alpha = radial * bands * (0.35 + doppler * 0.65) * 0.8 + photon * 0.9;
          gl_FragColor = vec4(hot * (0.35 + doppler), alpha);
        }
      `,
    });
    const disc = new THREE.Mesh(discGeo, discMat);
    disc.rotation.x = Math.PI / 2.25;
    scene.add(disc);

    // ---- Star streaks ----
    const starCount = lite ? 420 : 900;
    const starPos = new Float32Array(starCount * 2 * 3);
    const stars = [];
    for (let i = 0; i < starCount; i++) {
      const r = 10 + Math.random() * 70;
      const a = Math.random() * Math.PI * 2;
      stars.push({
        x: Math.cos(a) * r,
        y: Math.sin(a) * r * 0.7,
        z: -Math.random() * 90,
        s: 0.2 + Math.random() * 0.8,
      });
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.LineBasicMaterial({ color: 0xcfdfff, transparent: true, opacity: 0.4 });
    const starLines = new THREE.LineSegments(starGeo, starMat);
    scene.add(starLines);

    let fx = null;
    if (!lite) {
      fx = await createFX(THREE, renderer, scene, camera, {
        bloom: 0.7,
        bloomRadius: 0.55,
        bloomThreshold: 0.55,
        grade: { aberration: 0.0014, vignette: 0.6, grain: 0.035 },
      });
    }

    const state = { p: reduced ? 1 : 0, camZ: reduced ? 8 : 20, prevP: 0, vel: 0, strike: false };
    prewarm(renderer, scene, camera);
    const hud = {
      dist: el.querySelector('[data-hud="distance"]'),
      time: el.querySelector('[data-hud="time"]'),
    };
    let lastStrike = false;
    let lastDrawP = -1;
    let lastDrawAt = 0;

    return {
      render(ctx) {
        const target = reduced ? 1 : sectionProgress(el);
        state.p = damp(state.p, target, 6, ctx.dt);
        const p = clamp(state.p, 0, 1);
        const dp = (p - state.prevP) / Math.max(0.001, ctx.dt);
        state.prevP = p;
        state.vel = damp(state.vel, Math.abs(dp) * 6 + Math.abs(window.__scrollVelocity || 0) * 0.2, 6, ctx.dt);

        camera.aspect = ctx.width / ctx.height;
        camera.updateProjectionMatrix();
        state.camZ = damp(state.camZ, 20 - p * 16.4, 6, ctx.dt);
        camera.position.set(Math.sin(p * 2.4) * 0.5, Math.cos(p * 1.8) * 0.35, Math.max(3.4, state.camZ));
        camera.lookAt(0, -1.3 - p * 0.4, 0);

        disc.rotation.z = ctx.lite ? p * 1.2 : ctx.elapsed * 0.05;
        discMat.uniforms.uTime.value = ctx.lite ? p * 6 : ctx.elapsed;

        // star streaks stretch with scroll velocity
        const arr = starGeo.attributes.position.array;
        const stretch = 0.25 + Math.min(2.5, state.vel * 1.2) + p * 0.8;
        for (let i = 0; i < starCount; i++) {
          const s = stars[i];
          s.z += (0.02 + state.vel * 0.06 + p * 0.05) * (ctx.dt * 60);
          if (s.z > camera.position.z - 10) s.z = -90;
          const i6 = i * 6;
          arr[i6] = s.x;
          arr[i6 + 1] = s.y;
          arr[i6 + 2] = s.z;
          arr[i6 + 3] = s.x;
          arr[i6 + 4] = s.y;
          arr[i6 + 5] = s.z - stretch * s.s;
        }
        starGeo.attributes.position.needsUpdate = true;
        starLines.rotation.z = ctx.elapsed * 0.01;

        if (hud.dist) hud.dist.textContent = `${Math.max(0.2, 24.0 - p * 20.4).toFixed(1)}`;
        if (hud.time) hud.time.textContent = `${(1.02 + p * 2.4).toFixed(2)}`;

        const shouldStrike = !reduced && p < 0.05;
        if (shouldStrike !== lastStrike) {
          lastStrike = shouldStrike;
          if (shouldStrike) setStrike(true);
          else setStrike(false);
        }

        // Lite mode: don't burn frames when nothing moves (keeps the last frame).
        if (ctx.lite) {
          const changed = Math.abs(p - lastDrawP) > 0.0006;
          const settling = ctx.elapsed - lastDrawAt < 1.4;
          if (!changed && !settling) return;
          lastDrawP = p;
          lastDrawAt = ctx.elapsed;
        }

        if (fx) {
          fx.resize(ctx.width, ctx.height, ctx.dpr);
          fx.render(ctx.elapsed, {
            lens: 0.10 + p * 0.26,
            aberration: 0.0012 + p * 0.0012,
            vignette: 0.55,
            grain: 0.032,
          });
        } else {
          renderer.render(scene, camera);
        }
      },
      dispose() {
        if (fx) fx.dispose();
        discGeo.dispose();
        discMat.dispose();
        starGeo.dispose();
        starMat.dispose();
      },
    };
  }, []);

  useThreeScene(viewRef, setup);

  return (
    <section data-scene="hero" data-scroll-section className="relative h-[190vh] md:h-[320vh]">
      <div ref={viewRef} className="stage-shell sticky top-0">
        <div className="stage-layers">
          <div className="z-0" aria-hidden="true" />

          <div
            className="pointer-events-none z-10"
            aria-hidden="true"
            style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.55) 38%, rgba(0,0,0,0) 72%)' }}
          />

          <Lightning active={ready && strike} seed={3} x1={0.66} y1={-0.02} x2={0.52} y2={0.46} distance={0.6} />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-b from-transparent to-black" aria-hidden="true" />

          <div className="pointer-events-none z-20 flex h-full flex-col px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-20 md:px-6 md:pt-28 [@media(max-height:560px)]:pt-16">
            <p className="hud flex max-w-full items-center gap-3 text-[#BFCFE5] [@media(max-height:560px)]:hidden">
              <span className="inline-block h-px w-8 shrink-0 bg-[#9FC4FF]/70" aria-hidden="true" />
              <span className="min-w-0">{HERO.leadIn}</span>
            </p>

            <div data-hero-content className="hero-in mt-auto mb-6 max-w-[1200px] pointer-events-auto sm:mb-8 [@media(max-height:560px)]:mb-3">
              <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-black/60 px-4 py-2 backdrop-blur-md [@media(max-height:560px)]:hidden">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FC4FF]" aria-hidden="true" />
                <span className="hud truncate text-[#E8F0FC]">{HERO.chip}</span>
              </div>
              <h1 data-velocity className="display max-w-full bg-gradient-to-r from-[#F2F2F2] via-[#C7D4E8] to-[#9FC4FF] bg-clip-text text-[clamp(2.6rem,9.5vw,11rem)] text-transparent [@media(max-height:560px)]:text-[1.35rem]">
                <span className="line-mask block w-max max-w-full pb-[0.2em] pr-[0.15em] md:whitespace-nowrap">{HERO.headlineA}</span>
                <span className="line-mask block w-max max-w-full pb-[0.2em] pr-[0.15em] md:whitespace-nowrap">{HERO.headlineB}</span>
              </h1>
              <SplitText as="p" stagger={14} className="mt-5 max-w-[56ch] text-[15px] leading-7 text-[#B8B8B8] sm:mt-6 sm:text-[18px] sm:leading-8 [@media(max-height:560px)]:hidden">
                {HERO.sub}
              </SplitText>
              <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4 [@media(max-height:560px)]:mt-3">
                <Magnetic>
                  <Link href={HERO.primaryCta.href} className="pill hero-btn-primary [@media(max-height:560px)]:!px-4 [@media(max-height:560px)]:!py-2 [@media(max-height:560px)]:!text-[14px]">
                    {HERO.primaryCta.label} <span className="arrow" aria-hidden="true">→</span>
                  </Link>
                </Magnetic>
                <Link href={HERO.secondaryCta.href} className="pill hero-btn-secondary [@media(max-height:560px)]:!px-4 [@media(max-height:560px)]:!py-2 [@media(max-height:560px)]:!text-[14px]">
                  {HERO.secondaryCta.label}
                </Link>
              </div>
            </div>

            <div className="hud hidden items-end justify-between gap-4 md:flex">
              <div className="hud space-y-1.5">
                <div>
                  <span className="text-[#777]">distance</span>{' '}
                  <span data-hud="distance" ref={hudDist} className="text-[#DCE8F8] tabular-nums">24.0</span>{' '}
                  <span className="text-[#777]">Rs</span>
                </div>
                <div>
                  <span className="text-[#777]">time</span>{' '}
                  <span data-hud="time" ref={hudTime} className="text-[#DCE8F8] tabular-nums">1.02</span>
                  <span className="text-[#777]">×</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
