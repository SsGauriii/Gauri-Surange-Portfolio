import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ROWS = 12;
const COLS = 20;
const BASE_SQ = 1.84;
const BOT_W = 1.12;
const TOP_W = 0.7616;
const HEIGHT = 0.76;
const FADE_EDGE = 0.55;

const STAGE_OUTER: [number, number] = [0, 0.35];
const STAGE_INNER: [number, number] = [0.2, 0.6];

// Custom palette stops ONLY: Powder Blue -> Soft Lavender -> Warm Sunset Peach -> Deep Powder Blue
const PALETTE_STOPS = [0x8cb8da, 0xb0d0e8, 0xd8ccf2, 0xffc4a3];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smoothstep = (v: number) => v * v * (3 - 2 * v);

const sampleColor = (t: number, stops: number[]) => {
  const n = stops.length - 1;
  const i = Math.min(Math.floor(t * n), n - 1);
  const f = t * n - i;
  return new THREE.Color(stops[i]).lerp(new THREE.Color(stops[i + 1]), f);
};

const lerp3 = (a: number[], b: number[], t: number): [number, number, number] => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

function createLineGeometry(flatPositions: number[]): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(flatPositions, 3));
  return geo;
}

export function HeroGrid3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0xffffff, 1);
    container.style.transition = 'opacity 0.4s ease';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const frustum = 8.5;
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 500);
    camera.position.set(-14, 20, 25);
    camera.lookAt(0, 0, 0);

    const updateCamera = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      camera.left = -frustum * aspect;
      camera.right = frustum * aspect;
      camera.top = frustum;
      camera.bottom = -frustum;
      camera.updateProjectionMatrix();
    };
    updateCamera(width, height);

    scene.add(new THREE.AmbientLight(0xf3f7fc, 1.8));
    const dirLight = new THREE.DirectionalLight(0xd8ccf2, 1.3);
    dirLight.position.set(-5, 12, 8);
    scene.add(dirLight);

    // Invisible raycast plane
    const planeGeo = new THREE.PlaneGeometry(52, 36);
    const planeMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, depthTest: false });
    const rayPlane = new THREE.Mesh(planeGeo, planeMat);
    rayPlane.rotation.x = -Math.PI / 2;
    scene.add(rayPlane);

    // Shared tapered beveled tile geometry (1:1 reference cylinder frustum)
    const botR = BOT_W / Math.SQRT2;
    const topR = TOP_W / Math.SQRT2;
    const bodyGeo = new THREE.CylinderGeometry(topR, botR, HEIGHT, 4, 1, false, Math.PI / 4);

    const hb = 0.56;
    const ht = TOP_W / 2;
    const hy = 0.38;

    const b0 = [hb, -hy, hb];
    const b1 = [hb, -hy, -hb];
    const b2 = [-hb, -hy, -hb];
    const b3 = [-hb, -hy, hb];
    const t0 = [ht, hy, ht];
    const t1 = [ht, hy, -ht];
    const t2 = [-ht, hy, -ht];
    const t3 = [-ht, hy, ht];

    const outerPos: number[] = [];
    const innerPos: number[] = [];

    [
      [b0, b1], [b1, b2], [b2, b3], [b3, b0],
      [t0, t1], [t1, t2], [t2, t3], [t3, t0],
    ].forEach(([a, b]) => {
      const p1 = lerp3(a, b, 0.35);
      const p2 = lerp3(b, a, 0.35);
      outerPos.push(...a, ...p1, ...b, ...p2);
      innerPos.push(...p1, ...p2);
    });

    [[b0, t0], [b1, t1], [b2, t2], [b3, t3]].forEach(([a, b]) => {
      outerPos.push(...a, ...b);
    });

    const outerGeo = createLineGeometry(outerPos);
    const innerGeo = createLineGeometry(innerPos);

    const sq = 0.92;
    const baseOutlineGeo = createLineGeometry([
      -sq, 0, -sq, sq, 0, -sq,
      sq, 0, -sq, sq, 0, sq,
      sq, 0, sq, -sq, 0, sq,
      -sq, 0, sq, -sq, 0, -sq,
    ]);
    const glowPlaneGeo = new THREE.PlaneGeometry(BASE_SQ, BASE_SQ);

    const startX = -19;
    const startZ = -11;
    const total = ROWS * COLS;

    const groups: THREE.Group[] = [];
    const xs = new Float32Array(total);
    const zs = new Float32Array(total);
    const weights = new Float32Array(total);
    const current = new Float32Array(total);
    const target = new Float32Array(total);
    const hoverTime = new Float32Array(total);
    const baseH = new Float32Array(total);
    const baseS = new Float32Array(total);
    const baseL = new Float32Array(total);

    const bodyMats: THREE.MeshPhongMaterial[] = [];
    const outerMats: THREE.LineBasicMaterial[] = [];
    const innerMats: THREE.LineBasicMaterial[] = [];
    const baseMats: THREE.LineBasicMaterial[] = [];
    const glowMats: THREE.MeshBasicMaterial[] = [];

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const idx = r * COLS + c;
        const col = sampleColor((r + c) / 30, PALETTE_STOPS);
        const nx = (c - 9.5) / 9.5;
        const nz = (r - 5.5) / 5.5;
        const dist = Math.min(1, Math.hypot(nx, nz));
        const w = 1 - smoothstep(clamp01((dist - FADE_EDGE) / (1 - FADE_EDGE)));
        weights[idx] = w;

        const hsl = { h: 0, s: 0, l: 0 };
        col.getHSL(hsl);
        baseH[idx] = hsl.h;
        baseS[idx] = hsl.s;
        baseL[idx] = hsl.l;

        const bodyMat = new THREE.MeshPhongMaterial({
          color: 0xf7f9fc,
          emissive: col,
          emissiveIntensity: 0.12,
          shininess: 14,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: 1,
          polygonOffsetUnits: 1,
        });

        const outerMat = new THREE.LineBasicMaterial({
          color: col.getHex(),
          transparent: true,
          opacity: 0,
          depthWrite: false,
        });

        const innerMat = new THREE.LineBasicMaterial({
          color: col.getHex(),
          transparent: true,
          opacity: 0,
          depthWrite: false,
        });

        const baseMat = new THREE.LineBasicMaterial({
          color: col.getHex(),
          transparent: true,
          opacity: 0,
          depthWrite: false,
        });

        const glowMat = new THREE.MeshBasicMaterial({
          color: col.getHex(),
          transparent: true,
          opacity: 0,
          depthWrite: false,
        });

        const grp = new THREE.Group();
        grp.add(new THREE.Mesh(bodyGeo, bodyMat));
        grp.add(new THREE.LineSegments(outerGeo, outerMat));
        grp.add(new THREE.LineSegments(innerGeo, innerMat));

        const px = startX + 2 * c;
        const pz = startZ + 2 * r;
        grp.position.set(px, 0, pz);
        grp.scale.set(1, 0.02, 1);
        scene.add(grp);

        const baseLine = new THREE.LineSegments(baseOutlineGeo, baseMat);
        baseLine.position.set(px, 0, pz);
        scene.add(baseLine);

        const glowMesh = new THREE.Mesh(glowPlaneGeo, glowMat);
        glowMesh.rotation.x = -Math.PI / 2;
        glowMesh.position.set(px, 0.006, pz);
        scene.add(glowMesh);

        groups.push(grp);
        xs[idx] = px;
        zs[idx] = pz;
        bodyMats.push(bodyMat);
        outerMats.push(outerMat);
        innerMats.push(innerMat);
        baseMats.push(baseMat);
        glowMats.push(glowMat);
      }
    }

    // Twinkling grid intersection shader dots (3 sizes: 3px, 5px, 8px)
    const buckets: number[][] = [[], [], []];
    for (let r = 0; r < 13; r++) {
      for (let c = 0; c < 21; c++) {
        const px = 2 * c - 20;
        const pz = 2 * r - 12;
        const col = sampleColor((r + c) / 32, PALETTE_STOPS);
        const nx = (c - 10) / 10;
        const nz = (r - 6) / 6;
        const dist = Math.min(1, Math.hypot(nx, nz));
        const w = 1 - smoothstep(clamp01((dist - FADE_EDGE) / (1 - FADE_EDGE)));
        const rand = Math.random();
        const bIdx = rand < 0.55 ? 0 : rand < 0.85 ? 1 : 2;
        buckets[bIdx].push(
          px, 0.02, pz,
          col.r, col.g, col.b,
          w,
          Math.random(),
          0.5 + 0.8 * Math.random()
        );
      }
    }

    const sizes = [4, 6.5, 9.5];
    const dotGeos: THREE.BufferGeometry[] = [];
    const dotMats: THREE.ShaderMaterial[] = [];

    buckets.forEach((arr, idx) => {
      if (!arr.length) return;
      const count = arr.length / 9;
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      const wt = new Float32Array(count);
      const ph = new Float32Array(count);
      const sp = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        pos[i * 3] = arr[i * 9];
        pos[i * 3 + 1] = arr[i * 9 + 1];
        pos[i * 3 + 2] = arr[i * 9 + 2];
        col[i * 3] = arr[i * 9 + 3];
        col[i * 3 + 1] = arr[i * 9 + 4];
        col[i * 3 + 2] = arr[i * 9 + 5];
        wt[i] = arr[i * 9 + 6];
        ph[i] = arr[i * 9 + 7];
        sp[i] = arr[i * 9 + 8];
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      geo.setAttribute('weight', new THREE.BufferAttribute(wt, 1));
      geo.setAttribute('phase', new THREE.BufferAttribute(ph, 1));
      geo.setAttribute('speed', new THREE.BufferAttribute(sp, 1));

      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uBaseSize: { value: sizes[idx] },
          uOpacity: { value: 0.72 },
        },
        vertexShader: `
          attribute vec3 color;
          attribute float weight;
          attribute float phase;
          attribute float speed;
          uniform float uTime;
          uniform float uBaseSize;
          varying vec3 vColor;
          varying float vTwinkle;
          varying float vWeight;
          void main() {
            vColor = color;
            vWeight = weight;
            float tw = 0.5 + 0.5 * sin(uTime * speed * 3.0 + phase * 6.28318);
            vTwinkle = tw;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = uBaseSize * (0.5 + 0.8 * tw);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          uniform float uOpacity;
          varying vec3 vColor;
          varying float vTwinkle;
          varying float vWeight;
          void main() {
            vec2 d = gl_PointCoord - vec2(0.5);
            if (dot(d, d) > 0.25) discard;
            gl_FragColor = vec4(vColor, uOpacity * vWeight * (0.35 + 0.65 * vTwinkle));
          }
        `,
        transparent: true,
        depthWrite: false,
      });

      scene.add(new THREE.Points(geo, mat));
      dotGeos.push(geo);
      dotMats.push(mat);
    });

    let scrollRatio = 0;
    let isVisible = true;
    const hideSections = ['skills', 'education']
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const onScroll = () => {
      scrollRatio = clamp01(window.scrollY / (0.9 * window.innerHeight));
      const mid = window.innerHeight / 2;
      const inHidden = hideSections.some((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top < mid && rect.bottom > mid;
      });
      container.style.opacity = inHidden ? '0' : '1';
      isVisible = window.scrollY < window.innerHeight * 1.15;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-9999, -9999);
    let lastMove = performance.now() - 2500; // Start with gentle diagonal wave immediately

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
      lastMove = performance.now();
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    const waveStart = new THREE.Vector3(startX, 0, startZ);
    const waveEnd = new THREE.Vector3(19, 0, 11);
    const wavePoint = new THREE.Vector3();
    const tempColor = new THREE.Color();

    let prevTime = performance.now();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) {
        prevTime = performance.now();
        return;
      }

      const now = performance.now();
      const dt = Math.min(0.1, (now - prevTime) / 1000);
      prevTime = now;
      const sec = now / 1000;

      dotMats.forEach((m) => {
        m.uniforms.uTime.value = prefersReduced ? 0 : sec;
      });

      let hit: THREE.Vector3 | null = null;
      let isIdle = prefersReduced || now - lastMove > 1800;

      if (!isIdle) {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObject(rayPlane);
        hit = hits.length > 0 ? hits[0].point : null;
        isIdle = !hit;
      }

      if (isIdle) {
        const cycle = ((now % 7000) / 7000) * 2;
        const p = cycle < 1 ? cycle : 2 - cycle;
        wavePoint.copy(waveStart).lerp(waveEnd, prefersReduced ? 0.5 : smoothstep(p));
        hit = wavePoint;
      }

      const radius = isIdle ? 6 : 2.3;
      const pow = isIdle ? 2.6 : 0.6;
      const baseFloorAlpha = 0.16 * scrollRatio;

      for (let i = 0; i < total; i++) {
        const d = Math.hypot(hit!.x - xs[i], hit!.z - zs[i]) / 2;
        const n = clamp01(1 - d / radius);
        target[i] = smoothstep(Math.pow(n, pow));
        const tgt = target[i];
        const cur = current[i];
        current[i] += (tgt - cur) * (tgt > cur ? 0.22 : 0.12);

        const u = current[i];
        const w = weights[i];
        const sy = THREE.MathUtils.lerp(0.02, 1, u);

        groups[i].scale.set(1, sy, 1);
        groups[i].position.y = (sy * HEIGHT) / 2 + 0.1 * u;

        outerMats[i].opacity = smoothstep(clamp01((u - STAGE_OUTER[0]) / (STAGE_OUTER[1] - STAGE_OUTER[0]))) * w * 0.9;
        innerMats[i].opacity = smoothstep(clamp01((u - STAGE_INNER[0]) / (STAGE_INNER[1] - STAGE_INNER[0]))) * w * 0.8;
        bodyMats[i].opacity = smoothstep(Math.max(0, (u - 0.58) / 0.42)) * w * 0.92;
        baseMats[i].opacity = THREE.MathUtils.lerp(baseFloorAlpha, 0.88, u) * w;
        glowMats[i].opacity = 0.46 * smoothstep(u) * w;

        hoverTime[i] = !isIdle && u > 0.72 ? Math.min(20, hoverTime[i] + dt) : Math.max(0, hoverTime[i] - 2 * dt);
        if (hoverTime[i] > 0.05) {
          // Gentle shift within the cool-to-peach hue neighborhood
          const h = (baseH[i] + 0.04 * Math.sin(hoverTime[i])) % 1;
          tempColor.setHSL(h < 0 ? h + 1 : h, baseS[i], baseL[i]);
          outerMats[i].color.copy(tempColor);
          innerMats[i].color.copy(tempColor);
          bodyMats[i].emissive.copy(tempColor);
          baseMats[i].color.copy(tempColor);
          glowMats[i].color.copy(tempColor);
        }
      }

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      updateCamera(w, h);
      renderer.setSize(w, h);
      onScroll();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', onResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      bodyGeo.dispose();
      outerGeo.dispose();
      innerGeo.dispose();
      baseOutlineGeo.dispose();
      glowPlaneGeo.dispose();
      planeGeo.dispose();
      planeMat.dispose();
      dotGeos.forEach((g) => g.dispose());
      dotMats.forEach((m) => m.dispose());
      bodyMats.forEach((m) => m.dispose());
      outerMats.forEach((m) => m.dispose());
      innerMats.forEach((m) => m.dispose());
      baseMats.forEach((m) => m.dispose());
      glowMats.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: -12,
        bottom: -12,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    />
  );
}
