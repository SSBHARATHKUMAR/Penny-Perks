'use client';

import { useCallback, useRef, useState } from 'react';
import Lightning from '@/components/Lightning';
import { useThreeScene } from '@/components/three/EngineProvider';
import { createFX } from '@/components/three/fx';
import { prewarm } from '@/components/three/prewarm';
import { sectionProgress } from '@/lib/progress';
import { clamp, damp, smoothstep } from '@/lib/math';
import { sampleLogoPoints } from '@/lib/logo';

const CAPTIONS = [
  'Everything starts as an idea in the dark.',
  'On the other side, your business has colour.',
];
const CLOSING = 'Every business is a universe. We give it shape.';

export default function WhiteHole() {
  const viewRef = useRef(null);
  const [strike, setStrike] = useState({ active: false, seed: 1 });

  const setup = useCallback(async (engine, el) => {
    const { THREE, renderer, lite } = engine;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.set(0, 0, 16);

    // Logo core (points sampled from the PNG)
    const logoPts = await sampleLogoPoints(lite ? 220 : 420, 31);
    const logoGeo = new THREE.BufferGeometry();
    const logoArr = new Float32Array(logoPts.length * 3);
    logoPts.forEach((p, i) => {
      logoArr[i * 3] = p.x * 2.0;
      logoArr[i * 3 + 1] = p.y * 2.0;
      logoArr[i * 3 + 2] = (Math.random() - 0.5) * 0.12;
    });
    logoGeo.setAttribute('position', new THREE.BufferAttribute(logoArr, 3));
    const logoMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.05, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
    const logo = new THREE.Points(logoGeo, logoMat);
    scene.add(logo);

    // Core glow
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(1.9, 48, 48),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12 })
    );
    scene.add(core);

    // Ring
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(3.1, 0.02, 8, 220),
      new THREE.MeshBasicMaterial({ color: 0xfff4e4, transparent: true, opacity: 0.5 })
    );
    ring.rotation.x = Math.PI / 2.4;
    scene.add(ring);

    // Burst particles
    const N = lite ? 260 : 520;
    const burstGeo = new THREE.BufferGeometry();
    const bArr = new Float32Array(N * 3);
    const vel = [];
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.6;
      bArr[i * 3] = Math.cos(a) * r;
      bArr[i * 3 + 1] = Math.sin(a) * r;
      bArr[i * 3 + 2] = (Math.random() - 0.5) * 0.4;
      const sp = 0.6 + Math.random() * 2.4;
      vel.push({ x: Math.cos(a) * sp, y: Math.sin(a) * sp, z: (Math.random() - 0.5) * 0.6 });
    }
    burstGeo.setAttribute('position', new THREE.BufferAttribute(bArr, 3));
    const burstMat = new THREE.PointsMaterial({ color: 0xfff6e2, size: 0.055, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const burst = new THREE.Points(burstGeo, burstMat);
    scene.add(burst);

    let fx = null;
    if (!lite) {
      fx = await createFX(THREE, renderer, scene, camera, {
        bloom: 0.9,
        bloomThreshold: 0.4,
        bloomRadius: 0.6,
        grade: { aberration: 0.001, vignette: 0.25, grain: 0.03 },
      });
    }

    // DOM refs
    const captions = Array.from(el.querySelectorAll('[data-wh-caption]'));
    const closingEl = el.querySelector('[data-wh-closing]');
    let lastCaption = -1;
    let lastClosing = null;
    let lastDark = null;
    let lastStrikeBucket = -1;
    let lastActive = false;

    const state = { p: reduced ? 1 : 0 };
    const bgDark = new THREE.Color(0x000000);
    const bgLight = new THREE.Color(0xf4f4f2);
    prewarm(renderer, scene, camera);
    const c = new THREE.Color();
    const orange = new THREE.Color(0xff6a1a);
    const white = new THREE.Color(0xffffff);
    const darkTone = new THREE.Color(0x1c1c1c);
    const warmTone = new THREE.Color(0xc9b8a6);

    return {
      render(ctx) {
        const target = reduced ? 1 : sectionProgress(el);
        state.p = damp(state.p, target, 6, ctx.dt);
        const p = clamp(state.p, 0, 1);
        const inv = smoothstep(0.34, 0.66, p);
        const burstAmt = smoothstep(0.2, 0.5, p) * (1 - smoothstep(0.6, 0.85, p) * 0.55);

        camera.aspect = ctx.width / ctx.height;
        camera.updateProjectionMatrix();
        camera.position.z = 16 - burstAmt * 4;
        camera.lookAt(0, 0, 0);

        // Background inversion
        c.copy(bgDark).lerp(bgLight, inv);
        scene.background.copy(c);

        // logo core
        logoMat.opacity = 0.5 + burstAmt * 0.5;
        logoMat.size = 0.075 + burstAmt * 0.045;
        logo.rotation.z = Math.sin(ctx.elapsed * 0.2) * 0.03;
        logo.scale.setScalar(0.9 + burstAmt * 0.25);
        const colorMix = smoothstep(0.7, 0.95, p);
        const onLight = inv > 0.5;
        logoMat.color.copy(onLight ? darkTone : white).lerp(orange, colorMix);
        const wantBlend = onLight ? THREE.NormalBlending : THREE.AdditiveBlending;
        if (logoMat.blending !== wantBlend) {
          logoMat.blending = wantBlend;
          logoMat.needsUpdate = true;
        }

        core.material.opacity = onLight ? 0.03 : 0.08 + burstAmt * 0.16;
        core.material.color.copy(onLight ? warmTone : white).lerp(orange, colorMix * 0.6);
        core.scale.setScalar(1 + burstAmt * (onLight ? 0.7 : 1.6));

        ring.material.opacity = (onLight ? 0.4 : 0.3) + burstAmt * 0.3;
        ring.scale.setScalar(1 + burstAmt * 0.35);
        ring.rotation.z = ctx.elapsed * 0.08;
        ring.material.color.copy(onLight ? darkTone : white).lerp(orange, colorMix);

        burstMat.color.copy(onLight ? warmTone : white).lerp(orange, colorMix);

        const arr = burstGeo.attributes.position.array;
        for (let i = 0; i < N; i++) {
          const i3 = i * 3;
          arr[i3] = Math.cos(i * 12.9898) * 0.2 + vel[i].x * burstAmt * 4.6;
          arr[i3 + 1] = Math.sin(i * 78.233) * 0.2 + vel[i].y * burstAmt * 4.6;
          arr[i3 + 2] = vel[i].z * burstAmt * 2.2;
        }
        burstGeo.attributes.position.needsUpdate = true;
        burstMat.opacity = burstAmt * (onLight ? 0.35 : 0.85);

        // Text theme
        const dark = inv > 0.55;
        if (dark !== lastDark) {
          lastDark = dark;
          el.style.setProperty('--wh-fg', dark ? '#111111' : '#F2F2F2');
          el.style.setProperty('--wh-muted', dark ? 'rgba(0,0,0,0.62)' : 'rgba(242,242,242,0.62)');
          el.style.setProperty('--wh-dim', dark ? 'rgba(0,0,0,0.42)' : 'rgba(242,242,242,0.42)');
          el.setAttribute('data-nav-light', dark ? 'true' : 'false');
          document.documentElement.classList.toggle('nav-light', dark);
        }

        // Captions (2 lines, then the closing statement)
        const closing = p >= 0.78;
        const idx = closing ? -1 : reduced ? 1 : p < 0.5 ? 0 : 1;
        if (idx !== lastCaption) {
          lastCaption = idx;
          captions.forEach((cap, i) => {
            if (i === idx) {
              cap.style.transition = 'opacity 600ms ease, transform 600ms ease';
              cap.style.opacity = '1';
              cap.style.transform = 'translateY(0)';
            } else {
              cap.style.transition = 'none';
              cap.style.opacity = '0';
              cap.style.transform = 'translateY(16px)';
            }
          });
        }

        if (closing !== lastClosing) {
          lastClosing = closing;
          if (closingEl) {
            closingEl.style.transition = closing ? 'opacity 600ms ease, transform 600ms ease' : 'none';
            closingEl.style.opacity = closing ? '1' : '0';
            closingEl.style.transform = closing ? 'translateY(0)' : 'translateY(16px)';
          }
        }

        // Lightning at the burst, seeded by scroll bucket
        if (!reduced) {
          const bucket = Math.floor(p * 20);
          const active = p > 0.48 && p < 0.62;
          if (active && bucket !== lastStrikeBucket) {
            lastStrikeBucket = bucket;
            lastActive = true;
            setStrike({ active: true, seed: bucket });
          } else if (!active && lastActive) {
            lastActive = false;
            setStrike((s) => ({ ...s, active: false }));
          }
        }

        if (fx) {
          fx.resize(ctx.width, ctx.height, ctx.dpr);
          fx.render(ctx.elapsed, {
            lens: burstAmt * 0.18,
            aberration: 0.0008 + burstAmt * 0.002,
            vignette: 0.2 + burstAmt * 0.15,
            grain: 0.028,
          });
        } else {
          renderer.render(scene, camera);
        }
      },
      dispose() {
        if (fx) fx.dispose();
        logoGeo.dispose();
        logoMat.dispose();
        burstGeo.dispose();
        burstMat.dispose();
        document.documentElement.classList.remove('nav-light');
        el.removeAttribute('data-nav-light');
      },
    };
  }, []);

  useThreeScene(viewRef, setup);

  return (
    <section data-scene="whitehole" data-scroll-section className="relative h-[240vh] md:h-[450vh]">
      <div ref={viewRef} className="stage-shell sticky top-0">
        <div className="stage-layers">
          <div className="z-0" aria-hidden="true" />

          <Lightning
            active={strike.active}
            seed={strike.seed}
            x1={0.52}
            y1={-0.02}
            x2={0.5}
            y2={0.55}
            intensity={1.6}
            distance={0.3}
          />

          <div className="pointer-events-none z-20 flex h-full flex-col justify-end px-4 pb-10 pt-24 md:px-6">
            <div className="relative mx-auto w-full max-w-[1100px] min-h-[7rem] text-center sm:min-h-[10rem]">
              {CAPTIONS.map((cap, i) => (
                <p
                  key={i}
                  data-wh-caption
                  className="absolute inset-x-0 bottom-0 text-[clamp(1.5rem,5.2vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.04em] [@media(max-height:560px)]:text-[1.2rem]"
                  style={{ color: 'var(--wh-fg, #F2F2F2)', opacity: 0 }}
                >
                  {i === 1 ? (
                    <>On the other side, your business has <span className="text-penny">colour.</span></>
                  ) : cap}
                </p>
              ))}
              <p
                data-wh-closing
                className="absolute inset-x-0 bottom-0 mx-auto max-w-[26ch] text-center text-[clamp(1.3rem,3.2vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.02em]"
                style={{ color: 'var(--wh-fg, #F2F2F2)', opacity: 0 }}
              >
                {CLOSING}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
