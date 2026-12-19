'use client';

import { useCallback, useRef } from 'react';
import { APPROACH } from '@/lib/content';
import { useThreeScene } from '@/components/three/EngineProvider';
import { createFX } from '@/components/three/fx';
import { prewarm } from '@/components/three/prewarm';
import { sectionProgress } from '@/lib/progress';
import { damp, clamp, smoothstep } from '@/lib/math';
import { sampleLogoPoints } from '@/lib/logo';

export default function ApproachScene() {
  const viewRef = useRef(null);

  const setup = useCallback(async (engine, el) => {
    const { THREE, renderer, lite } = engine;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 0, 15);
    camera.lookAt(0, 0, 0);

    // Lights
    scene.add(new THREE.AmbientLight(0x8899bb, 0.5));
    const key = new THREE.DirectionalLight(0xdfe9ff, 2.2);
    key.position.set(4, 7, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(lite ? 512 : 1024, lite ? 512 : 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 30;
    key.shadow.radius = 4;
    scene.add(key);
    const rim = new THREE.PointLight(0x9fc4ff, 8, 24, 2);
    rim.position.set(-3, 1, 4);
    scene.add(rim);

    // Floor for soft shadows
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.ShadowMaterial({ color: 0x000000, opacity: 0.4 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -3.4;
    floor.receiveShadow = true;
    scene.add(floor);

    // Eye
    const eye = new THREE.Group();
    eye.position.set(-4.4, 0.2, 0);
    scene.add(eye);
    const iris = new THREE.Mesh(
      new THREE.RingGeometry(0.9, 1.55, 96),
      new THREE.MeshBasicMaterial({ color: 0x9fc4ff, transparent: true, opacity: 0.7, side: THREE.DoubleSide })
    );
    eye.add(iris);
    const pupil = new THREE.Mesh(
      new THREE.CircleGeometry(0.42, 48),
      new THREE.MeshBasicMaterial({ color: 0xf2f2f2, transparent: true, opacity: 0.95 })
    );
    pupil.position.z = 0.02;
    eye.add(pupil);
    const eyeRing = new THREE.Mesh(
      new THREE.RingGeometry(1.85, 1.92, 128),
      new THREE.MeshBasicMaterial({ color: 0xf2f2f2, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
    );
    eye.add(eyeRing);

    // Light beam
    const beamGeo = new THREE.CylinderGeometry(0.015, 0.32, 12, 24, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0x9fc4ff, transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.rotation.z = -Math.PI / 2;
    scene.add(beam);

    // Instanced cubes
    const COUNT = lite ? 32 : 64;
    const cubeGeo = new THREE.BoxGeometry(0.55, 0.55, 0.55);
    const cubeMat = new THREE.MeshStandardMaterial({ color: 0xcfd8ea, metalness: 0.7, roughness: 0.26, emissive: 0x0a1020, emissiveIntensity: 1 });
    const cubes = new THREE.InstancedMesh(cubeGeo, cubeMat, COUNT);
    cubes.castShadow = true;
    cubes.receiveShadow = true;
    cubes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(cubes);

    const logoPoints = await sampleLogoPoints(COUNT, 21);
    const cols = 8;
    const items = [];
    for (let i = 0; i < COUNT; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      items.push({
        scatter: new THREE.Vector3((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 6),
        logo: new THREE.Vector3(logoPoints[i].x * 2.5, logoPoints[i].y * 2.5 + 0.25, 0),
        screen: new THREE.Vector3(1.1 + (col - cols / 2) * 0.62, (row - Math.floor(COUNT / cols) / 2) * 0.62, 0),
        pos: new THREE.Vector3(),
        rot: new THREE.Euler(Math.random() * 3, Math.random() * 3, 0),
        targetRot: new THREE.Euler(),
        lambda: 3.5 + Math.random() * 3,
        scale: 1,
      });
      items[i].pos.copy(items[i].scatter);
    }

    // POS frame
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(5.4, 5.4, 0.06),
      new THREE.MeshBasicMaterial({ color: 0x9fc4ff, transparent: true, opacity: 0, wireframe: true })
    );
    frame.position.set(1.1, 0, -0.4);
    scene.add(frame);
    const accent = new THREE.Mesh(
      new THREE.BoxGeometry(4.7, 0.06, 0.08),
      new THREE.MeshBasicMaterial({ color: 0x9fc4ff, transparent: true, opacity: 0 })
    );
    accent.position.set(1.1, 2.1, -0.2);
    scene.add(accent);

    let fx = null;
    if (!lite) {
      fx = await createFX(THREE, renderer, scene, camera, {
        bloom: 0.55,
        bloomThreshold: 0.6,
        grade: { aberration: 0.0009, vignette: 0.45, grain: 0.028 },
      });
    }

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    const dummy = new THREE.Object3D();
    const v = new THREE.Vector3();
    const captions = Array.from(el.querySelectorAll('[data-caption]'));
    let lastCaption = -1;
    const state = { p: reduced ? 1 : 0, prev: reduced ? 1 : 0 };
    prewarm(renderer, scene, camera);

    return {
      render(ctx) {
        const target = reduced ? 1 : sectionProgress(el);
        state.p = damp(state.p, target, 7, ctx.dt);
        const p = clamp(state.p, 0, 1);

        mouse.x = damp(mouse.x, mouse.tx, 6, ctx.dt);
        mouse.y = damp(mouse.y, mouse.ty, 6, ctx.dt);

        camera.aspect = ctx.width / ctx.height;
        camera.updateProjectionMatrix();
        camera.position.x = damp(camera.position.x, mouse.x * 0.5, 2, ctx.dt);
        camera.position.y = damp(camera.position.y, mouse.y * 0.3, 2, ctx.dt);
        camera.lookAt(0, 0, 0);

        // Eye follows cursor
        pupil.position.x = damp(pupil.position.x, mouse.x * 0.22, 5, ctx.dt);
        pupil.position.y = damp(pupil.position.y, mouse.y * 0.18, 5, ctx.dt);
        const eyeVis = 1 - smoothstep(0.4, 0.6, p);
        iris.material.opacity = 0.7 * eyeVis;
        pupil.material.opacity = 0.95 * eyeVis;
        eyeRing.material.opacity = 0.22 * eyeVis;
        eye.visible = eyeVis > 0.01;
        iris.scale.setScalar(1 + Math.sin(ctx.elapsed * 0.9) * 0.012);

        // Beam
        const beamVis = smoothstep(0.06, 0.2, p) * (1 - smoothstep(0.42, 0.55, p));
        beamMat.opacity = 0.32 * beamVis;
        const beamLen = 4 + smoothstep(0.08, 0.5, p) * 10;
        beam.scale.set(1, Math.max(0.001, beamLen / 12), 1);
        beam.position.set(-4.4 + beamLen / 2, mouse.y * 0.25, 0);
        beam.rotation.z = -Math.PI / 2 + mouse.y * 0.02;
        rim.position.set(-4.4 + beamLen * 0.8, 0.5, 2);

        // Cubes: scatter → logo → POS screen
        const logoWeight = p < 0.55 ? smoothstep(0.28, 0.46, p) : 1 - smoothstep(0.58, 0.72, p);
        const screenWeight = smoothstep(0.64, 0.82, p);
        for (let i = 0; i < COUNT; i++) {
          const it = items[i];
          v.copy(it.scatter).lerp(it.logo, logoWeight).lerp(it.screen, screenWeight);
          it.pos.x = damp(it.pos.x, v.x, it.lambda, ctx.dt);
          it.pos.y = damp(it.pos.y, v.y, it.lambda, ctx.dt);
          it.pos.z = damp(it.pos.z, v.z, it.lambda, ctx.dt);
          it.rot.x = damp(it.rot.x, 0, 2.4, ctx.dt);
          it.rot.y = damp(it.rot.y, 0, 2.4, ctx.dt);
          it.rot.z = damp(it.rot.z, 0, 2.4, ctx.dt);
          const s = 0.7 + screenWeight * 0.3;
          dummy.position.copy(it.pos);
          dummy.rotation.copy(it.rot);
          dummy.scale.setScalar(s);
          dummy.updateMatrix();
          cubes.setMatrixAt(i, dummy.matrix);
        }
        cubes.instanceMatrix.needsUpdate = true;

        frame.material.opacity = smoothstep(0.74, 0.92, p) * 0.32;
        accent.material.opacity = smoothstep(0.8, 0.96, p) * 0.7;

        const idx = reduced ? 1 : p < 0.5 ? 0 : 1;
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
              cap.style.transform = 'translateY(14px)';
            }
          });
        }

        if (fx) {
          fx.resize(ctx.width, ctx.height, ctx.dpr);
          fx.render(ctx.elapsed, { lens: 0.0, vignette: 0.4, grain: 0.026 });
        } else {
          renderer.render(scene, camera);
        }
      },
      dispose() {
        window.removeEventListener('mousemove', onMove);
        if (fx) fx.dispose();
        cubeGeo.dispose();
        cubeMat.dispose();
        beamGeo.dispose();
        beamMat.dispose();
      },
    };
  }, []);

  useThreeScene(viewRef, setup);

  return (
    <>
      <section data-scene="approach" data-scroll-section className="relative h-[190vh] md:h-[380vh]">
        <div ref={viewRef} className="stage-shell sticky top-0">
          <div className="stage-layers">
            <div className="z-0" aria-hidden="true" />

            <div
              className="pointer-events-none z-10"
              aria-hidden="true"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.45) 34%, rgba(0,0,0,0) 65%)' }}
            />

            <div className="pointer-events-none z-20 flex h-full flex-col justify-end px-4 pb-8 pt-24 md:px-6">
              <div className="relative min-h-[6.5rem] w-full max-w-[34rem] sm:min-h-[8rem]">
                {APPROACH.captions.map((c, i) => (
                  <p
                    key={i}
                    data-caption
                    className="absolute inset-x-0 bottom-0 max-w-[26ch] text-[clamp(1.35rem,3.6vw,2.6rem)] font-medium leading-[1.15] tracking-[-0.02em] text-paper"
                    style={{ opacity: i === 0 ? 1 : 0 }}
                  >
                    {c}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
