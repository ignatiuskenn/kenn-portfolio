// Three.js WebGL layer rendering the undulating Y2K liquid-chrome ribbon and metallic strand
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { buildChromeStudioEnv } from '../../../utils/chromeStudioEnv';

export default function ChromeRibbon({ theme, motionPaused, containerRef }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  const pausedRef = useRef(motionPaused);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    pausedRef.current = motionPaused;
  }, [motionPaused]);

  // Initialize Three.js renderer, studio reflection environment, chrome meshes, and animation loop
  useEffect(() => {
    const stage = containerRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const envTarget = buildChromeStudioEnv(renderer);
    scene.environment = envTarget.texture;

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
    camera.position.set(0, 0, 9.2);

    // Studio key, rim, and top lights for crisp chrome edge reflections
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    keyLight.position.set(5, 6, 6);
    const rimLight = new THREE.DirectionalLight(0xe4e4e7, 2.1);
    rimLight.position.set(-6, -4, 4);
    const topLight = new THREE.PointLight(0xffffff, 18, 25);
    topLight.position.set(1, 5, 5);
    scene.add(keyLight, rimLight, topLight);

    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // Primary sculpted liquid-chrome ribbon (halved segment count on mobile to keep 60fps)
    const isNarrow = window.innerWidth < 768;
    const ribbonGeo = new THREE.PlaneGeometry(3.4, 13.5, isNarrow ? 24 : 42, isNarrow ? 64 : 120);
    const basePos = ribbonGeo.attributes.position.array.slice();
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xd8d8df,
      metalness: 1.0,
      roughness: 0.085,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.75,
      side: THREE.DoubleSide,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeo, chromeMat);
    sculptureGroup.add(ribbonMesh);

    // Secondary thin liquid-chrome strand curving across the primary wave
    const strandCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.6, 6.4, -0.6),
      new THREE.Vector3(-0.4, 2.8, 0.9),
      new THREE.Vector3(1.5, -0.4, 0.5),
      new THREE.Vector3(-0.9, -3.6, 1.0),
      new THREE.Vector3(1.8, -6.8, -0.4),
    ]);
    const strandGeo = new THREE.TubeGeometry(strandCurve, 100, 0.09, 16, false);
    const strandMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f4f6,
      metalness: 1.0,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 2.0,
    });
    const strandMesh = new THREE.Mesh(strandGeo, strandMat);
    sculptureGroup.add(strandMesh);

    // Update vertex positions along a flowing S-wave each frame
    const deformRibbon = (t) => {
      const posAttr = ribbonGeo.attributes.position;
      const arr = posAttr.array;

      for (let i = 0; i < arr.length; i += 3) {
        const bx = basePos[i];
        const by = basePos[i + 1];
        const spineX = Math.sin(by * 0.42 + t * 0.42) * 1.45 + Math.cos(by * 0.22 - t * 0.25) * 0.55;
        const twistAngle = by * 0.34 + Math.sin(by * 0.28 + t * 0.35) * 0.65;
        const widthWave = 0.85 + 0.35 * Math.sin(by * 0.55 + t * 0.38);
        const localX = bx * widthWave;
        const rippleZ = Math.sin(bx * 1.7 + by * 0.65 + t * 0.7) * 0.32;

        arr[i] = spineX + localX * Math.cos(twistAngle);
        arr[i + 1] = by;
        arr[i + 2] = localX * Math.sin(twistAngle) + rippleZ;
      }

      posAttr.needsUpdate = true;
      ribbonGeo.computeVertexNormals();
    };

    // Match chrome opacity and studio exposure to dark or light mode
    const applyTheme = () => {
      const isDark = themeRef.current === 'dark';
      chromeMat.color.setHex(isDark ? 0xd8d8df : 0xc2c2cb);
      chromeMat.envMapIntensity = isDark ? 1.8 : 1.25;
      chromeMat.opacity = isDark ? 0.96 : 0.72;
      chromeMat.transparent = !isDark;
      strandMat.opacity = isDark ? 0.98 : 0.78;
      strandMat.transparent = !isDark;
      renderer.toneMappingExposure = isDark ? 1.28 : 1.05;
      chromeMat.needsUpdate = true;
      strandMat.needsUpdate = true;
    };

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);

      if (w >= 960) {
        sculptureGroup.position.set(1.35, 0, -0.4);
        sculptureGroup.scale.setScalar(1.0);
      } else {
        sculptureGroup.position.set(0.35, 0.2, -1.6);
        sculptureGroup.scale.setScalar(0.76);
      }
    };

    applyTheme();
    deformRibbon(0);
    resize();

    const pointerTarget = { x: 0, y: 0 };
    const pointerSmooth = { x: 0, y: 0 };

    const onPointerMove = (e) => {
      pointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(stage);

    const timer = typeof THREE.Timer === 'function' ? new THREE.Timer() : null;
    if (timer?.connect) timer.connect(document);

    let lastTheme = themeRef.current;
    let prevNow = performance.now();
    let elapsed = 0;

    // Frame-rate-independent render loop
    const animate = () => {
      if (lastTheme !== themeRef.current) {
        lastTheme = themeRef.current;
        applyTheme();
        renderer.render(scene, camera);
      }

      if (!isVisible) return;

      let delta;
      if (timer) {
        timer.update();
        delta = Math.min(timer.getDelta(), 0.05);
      } else {
        const now = performance.now();
        delta = Math.min((now - prevNow) * 0.001, 0.05);
        prevNow = now;
      }

      if (!pausedRef.current && !prefersReduced) {
        elapsed += delta;
        pointerSmooth.x = THREE.MathUtils.damp(pointerSmooth.x, pointerTarget.x, 2.8, delta);
        pointerSmooth.y = THREE.MathUtils.damp(pointerSmooth.y, pointerTarget.y, 2.8, delta);

        deformRibbon(elapsed);
        sculptureGroup.rotation.y = pointerSmooth.x * 0.26;
        sculptureGroup.rotation.x = -pointerSmooth.y * 0.14;
        strandMesh.rotation.y = Math.sin(elapsed * 0.35) * 0.12;
      }

      renderer.render(scene, camera);
    };

    renderer.render(scene, camera);
    renderer.setAnimationLoop(animate);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Free all GPU geometries, materials, environment target, and renderer on unmount
    return () => {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      timer?.dispose?.();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);

      envTarget.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
    };
  }, [containerRef]);

  return <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />;
}
