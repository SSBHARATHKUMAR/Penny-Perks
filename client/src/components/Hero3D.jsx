import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../motion/primitives";

/**
 * Lazy-loaded Three.js orange spotlight scene: rotating rings,
 * floating particles and a wireframe orb behind the hero.
 * The CSS gradient behind it is the static fallback — if WebGL is
 * unavailable (or reduced motion is on) nothing here renders.
 * three.js is dynamically imported so it never blocks first paint.
 */
export default function Hero3D() {
  const mountRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let disposed = false;
    let cleanup = null;

    (async () => {
      try {
        // Let first paint / hero text win the race — Three.js loads after.
        await new Promise((r) => setTimeout(r, 500));
        if (disposed) return;
        const THREE = await import("three");
        if (disposed || !mountRef.current) return;

        const mount = mountRef.current;
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100);
        camera.position.set(0, 0, 7);

        const group = new THREE.Group();
        scene.add(group);

        const ringMat = new THREE.MeshBasicMaterial({ color: 0xff6a1a, transparent: true, opacity: 0.3 });
        const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.018, 12, 140), ringMat);
        const ring2 = new THREE.Mesh(
          new THREE.TorusGeometry(1.55, 0.014, 12, 120),
          new THREE.MeshBasicMaterial({ color: 0xff8a4a, transparent: true, opacity: 0.35 })
        );
        ring2.rotation.x = Math.PI / 2.4;
        const ring3 = new THREE.Mesh(
          new THREE.TorusGeometry(2.7, 0.012, 12, 160),
          new THREE.MeshBasicMaterial({ color: 0xff6a1a, transparent: true, opacity: 0.18 })
        );
        ring3.rotation.x = Math.PI / 3;
        group.add(ring1, ring2, ring3);

        const orb = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.42, 1),
          new THREE.MeshBasicMaterial({ color: 0xff6a1a, wireframe: true, transparent: true, opacity: 0.55 })
        );
        group.add(orb);

        // Sparse ambient particles (kept deliberately light for mobile).
        const count = window.innerWidth < 768 ? 90 : 180;
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
          const r = 2.4 + Math.random() * 3.4;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
          positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
          positions[i * 3 + 2] = r * Math.cos(phi) - 1;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        const points = new THREE.Points(
          pGeo,
          new THREE.PointsMaterial({ color: 0xffa05a, size: 0.035, transparent: true, opacity: 0.75 })
        );
        group.add(points);

        const placeGroup = () => {
          const small = window.innerWidth < 1024;
          group.position.x = small ? 0 : 1.6;
          group.position.y = small ? -0.9 : 0.3;
          const s = small ? 0.72 : 1;
          group.scale.set(s, s, s);
        };
        placeGroup();

        let mx = 0, my = 0, raf = 0, visible = true;
        const onMouse = (e) => {
          mx = (e.clientX / window.innerWidth - 0.5) * 2;
          my = (e.clientY / window.innerHeight - 0.5) * 2;
        };
        const onResize = () => {
          if (!mount.clientWidth || !mount.clientHeight) return;
          camera.aspect = mount.clientWidth / mount.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(mount.clientWidth, mount.clientHeight);
          placeGroup();
        };
        const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.05 });
        io.observe(mount);

        const clock = new THREE.Clock();
        const tick = () => {
          raf = requestAnimationFrame(tick);
          if (!visible || document.hidden) return;
          const t = clock.getElapsedTime();
          ring1.rotation.z = t * 0.12;
          ring1.rotation.x = Math.sin(t * 0.3) * 0.35;
          ring2.rotation.z = -t * 0.18;
          ring3.rotation.z = t * 0.07;
          orb.rotation.y = t * 0.5;
          orb.rotation.x = t * 0.22;
          orb.position.y = Math.sin(t * 0.8) * 0.14;
          points.rotation.y = t * 0.03;
          group.rotation.y += (mx * 0.35 - group.rotation.y) * 0.04;
          group.rotation.x += (my * 0.22 - group.rotation.x) * 0.04;
          renderer.render(scene, camera);
        };
        tick();

        window.addEventListener("mousemove", onMouse, { passive: true });
        window.addEventListener("resize", onResize);
        cleanup = () => {
          cancelAnimationFrame(raf);
          io.disconnect();
          window.removeEventListener("mousemove", onMouse);
          window.removeEventListener("resize", onResize);
          scene.traverse((o) => {
            o.geometry?.dispose?.();
            if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m.map?.dispose?.(); m.dispose?.(); });
          });
          renderer.dispose();
          mount.removeChild(renderer.domElement);
        };
      } catch {
        /* WebGL unavailable — CSS fallback remains visible. */
      }
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [reduced]);

  if (reduced) return null;
  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ opacity: 0.9 }}
    />
  );
}
