
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/* 3D FLOOR GRID (shader eken adinawa, geometry lines nehe => sahaththu) */
/* ------------------------------------------------------------------ */

const floorVertex = /* glsl */ `
  varying vec3 vWorld;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const floorFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uBase;
  uniform vec3 uAccent;
  uniform float uFloor;
  varying vec3 vWorld;

  void main() {
    // grid lines (cell size = 2 units)
    vec2 coord = vWorld.xz / 2.0;
    vec2 fw = fwidth(coord);
    vec2 grid = abs(fract(coord - 0.5) - 0.5) / fw;
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);

    // duren lines ekata wela moire wenna denne na
    line *= 1.0 - smoothstep(0.45, 1.0, max(fw.x, fw.y));

    // fades: duren, langin, passen
    float dist = distance(vWorld, cameraPosition);
    float fade = (1.0 - smoothstep(22.0, 75.0, dist))
               * smoothstep(3.0, 10.0, dist)
               * (1.0 - smoothstep(20.0, 45.0, abs(vWorld.x)));

    // SHINE band: duren langata enawa (diagonal), soft but visible
    float c = vWorld.z + vWorld.x * 0.35;
    float shineC = 10.0 - mod(uTime * 9.0, 90.0);
    float s = exp(-pow((c - shineC) / 9.0, 2.0));

    // green eka wadi mix wenawa, brightness eka chuttak wadi
    vec3 col = mix(uBase, uAccent, s * 0.85);
    float alpha = line * fade * (0.14 + s * 0.26) * uFloor;

    if (alpha < 0.002) discard;

    gl_FragColor = vec4(col, alpha);
  }
`;

/* ------------------------------------------------------------------ */
/* PARTICLES (move wenne GPU eke, CPU eke update na)                   */
/* ------------------------------------------------------------------ */

const particleVertex = /* glsl */ `
  attribute float aSeed;
  attribute float aSize;

  uniform float uTime;
  uniform float uPixel;
  uniform float uScroll;

  varying float vSeed;
  varying float vAlpha;

  void main() {
    float range = 24.0;

    // scroll karaddi dots, content ekata wada hemin udata yanawa (parallax)
    float yy = mod(
      position.y + uTime * (0.15 + aSeed * 0.25) + uScroll * (0.010 + aSeed * 0.012),
      range
    );

    vec3 p = position;
    p.y = yy - 8.0;
    p.x += sin(uTime * 0.3 + aSeed * 20.0) * 0.6;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);

    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixel * (14.0 / -mv.z);

    float edge = smoothstep(0.0, 2.0, yy) * (1.0 - smoothstep(range - 3.0, range, yy));

    vAlpha = edge * (0.35 + 0.65 * aSeed);
    vSeed = aSeed;
  }
`;

const particleFragment = /* glsl */ `
  uniform vec3 uAccent;

  varying float vSeed;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);

    a *= a;

    vec3 col = mix(vec3(0.85, 0.88, 0.95), uAccent, step(0.72, vSeed));

    gl_FragColor = vec4(col, a * vAlpha);
  }
`;

export default function ThreeBackground() {
  // TypeScript: mount element eka HTMLDivElement ekak kiyala specify karanawa
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;

    if (!mount) return;

    // WebGL nathnam (hari fail unoth) kisima aulak nethuwa nawathinawa
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isSmall = window.innerWidth < 768;

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = "block h-full w-full";

    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 200);

    camera.rotation.order = "YXZ";
    camera.position.set(0, 2.6, 6);

    const accent = new THREE.Color("#35D6B0");

    /* FLOOR */

    const floorGeo = new THREE.PlaneGeometry(120, 120);

    floorGeo.rotateX(-Math.PI / 2);

    const floorMat = new THREE.ShaderMaterial({
      vertexShader: floorVertex,
      fragmentShader: floorFragment,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: reduceMotion ? 4 : 0 },
        uFloor: { value: 1 },
        uBase: { value: new THREE.Color(0.82, 0.85, 0.9) },
        uAccent: { value: accent },
      },
    });

    const floor = new THREE.Mesh(floorGeo, floorMat);

    floor.position.z = -35;

    scene.add(floor);

    /* PARTICLES */

    const count = isSmall ? 70 : 140;

    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 32;
      positions[i * 3 + 1] = Math.random() * 24;
      positions[i * 3 + 2] = -35 + Math.random() * 37;

      seeds[i] = Math.random();
      sizes[i] = 2 + Math.random() * 3;
    }

    const pGeo = new THREE.BufferGeometry();

    pGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    pGeo.setAttribute(
      "aSeed",
      new THREE.BufferAttribute(seeds, 1)
    );

    pGeo.setAttribute(
      "aSize",
      new THREE.BufferAttribute(sizes, 1)
    );

    const pMat = new THREE.ShaderMaterial({
      vertexShader: particleVertex,
      fragmentShader: particleFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: reduceMotion ? 4 : 0 },
        uPixel: { value: pixelRatio },
        uScroll: { value: 0 },
        uAccent: { value: accent },
      },
    });

    const points = new THREE.Points(pGeo, pMat);

    points.frustumCulled = false;

    scene.add(points);

    /* RESIZE */

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;

      if (!w || !h) return;

      renderer.setSize(w, h, false);

      camera.aspect = w / h;
      camera.fov = w / h < 1 ? 72 : 58;

      // horizon eka screen eke udin ~40% thaanata
      camera.rotation.x = -Math.atan(
        0.2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
      );

      camera.updateProjectionMatrix();

      if (reduceMotion) {
        renderer.render(scene, camera);
      }
    };

    resize();

    const ro = new ResizeObserver(resize);

    ro.observe(mount);

    /* MOUSE PARALLAX (pona wage) */

    let targetX = 0;

    // TypeScript: pointer event type eka specify karanawa
    const onMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 1.2;
    };

    if (!reduceMotion) {
      window.addEventListener("pointermove", onMove, {
        passive: true,
      });
    }

    /* SCROLL: dots parallax + grid eka hero ekata witharai */

    let scrollSmooth = window.scrollY;

    const applyScroll = (sy: number) => {
      pMat.uniforms.uScroll.value = sy;

      const H = window.innerHeight;

      const f =
        1 -
        THREE.MathUtils.smoothstep(
          sy,
          0.15 * H,
          0.85 * H
        );

      floorMat.uniforms.uFloor.value = f;
      floor.visible = f > 0.01;
    };

    applyScroll(scrollSmooth);

    const onScroll = () => {
      // reduce-motion walata loop ekak nathi nisa, scroll weddi frame ekak adinawa
      applyScroll(window.scrollY);

      renderer.render(scene, camera);
    };

    if (reduceMotion) {
      window.addEventListener("scroll", onScroll, {
        passive: true,
      });
    }

    /* LOOP: tab eka active unama okkoma sections walata run wenawa */

    const t0 = performance.now();

    let raf = 0;
    let running = false;

    const frame = () => {
      raf = requestAnimationFrame(frame);

      const t = (performance.now() - t0) / 1000;

      floorMat.uniforms.uTime.value = t;
      pMat.uniforms.uTime.value = t;

      camera.position.x +=
        (targetX - camera.position.x) * 0.04;

      scrollSmooth +=
        (window.scrollY - scrollSmooth) * 0.08;

      applyScroll(scrollSmooth);

      camera.rotation.y = -camera.position.x * 0.03;

      renderer.render(scene, camera);
    };

    const start = () => {
      if (running || document.hidden || reduceMotion) return;

      running = true;

      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;

      cancelAnimationFrame(raf);
    };

    const onVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    document.addEventListener(
      "visibilitychange",
      onVisibility
    );

    // first frame render karala fade in karanawa
    renderer.render(scene, camera);

    setReady(true);

    start();

    return () => {
      stop();

      ro.disconnect();

      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);

      document.removeEventListener(
        "visibilitychange",
        onVisibility
      );

      floorGeo.dispose();
      floorMat.dispose();

      pGeo.dispose();
      pMat.dispose();

      renderer.dispose();

      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-0 h-[100lvh] w-full transition-opacity duration-[1600ms] ${
        ready ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
