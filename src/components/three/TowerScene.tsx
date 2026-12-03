import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { SceneProps } from './InteractiveCanvas';

/** Shared, mutable hero state written by the hero's scroll loop and read every frame (no React re-renders). */
export interface TowerState {
  /** Scroll progress through the opening film, 0..1. */
  p: number;
  /** Seconds since the film started (drives the autoplay beats). */
  t: number;
  /** Pointer, -1..1. */
  mx: number;
  my: number;
  /** Set by the scene: request a frame (frameloop is on-demand). */
  invalidate?: () => void;
}

const INK = new THREE.Color('#0e1013');
const ROOM = new THREE.Color('#17191d');
const SLAB = new THREE.Color('#2a2c31');
const SUN = new THREE.Color('#e9c88f');

const FLOORS = 14;
const TOWER_W = 2.2;
const TOWER_H = 12;
const FLOOR_H = TOWER_H / FLOORS;
const ENTRY_FLOOR = 9; // the aperture the camera enters

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));

/** Seeded random so the skyline is identical on every visit. */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  // Near-gaussian falloff so the glow never shows an edge.
  [[0, 1], [0.12, 0.62], [0.28, 0.26], [0.48, 0.09], [0.7, 0.025], [1, 0]].forEach(([o, a]) =>
    grad.addColorStop(o, `rgba(233,200,143,${a})`),
  );
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Golden-hour sky: Ink overhead, warm haze low on the horizon, a low sun to the street (left) side. */
function Sky() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        depthWrite: false,
        uniforms: { uInk: { value: INK }, uRoom: { value: ROOM }, uSun: { value: SUN } },
        vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uInk; uniform vec3 uRoom; uniform vec3 uSun; varying vec2 vUv;
          void main(){
            float h = vUv.y;
            vec3 col = mix(uRoom, uInk * 0.85, smoothstep(0.3, 0.9, h));
            float haze = smoothstep(0.6, 0.22, h) * 0.3;
            col = mix(col, uSun * 0.42, haze);
            vec2 sp = vec2(0.3, 0.34);
            float d = distance(vec2(vUv.x * 2.0, vUv.y), vec2(sp.x * 2.0, sp.y));
            col += uSun * (0.32 * exp(-d * 7.0) + 0.12 * exp(-d * 2.2));
            // a little dither so the gradient never bands
            col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
            gl_FragColor = vec4(col, 1.0);
          }`,
      }),
    [],
  );
  useEffect(() => () => mat.dispose(), [mat]);
  return (
    <mesh position={[0, 8, -60]} material={mat}>
      <planeGeometry args={[220, 70]} />
    </mesh>
  );
}

/** Warm atmospheric haze hanging low between the layers of the city (depth, not a shape). */
function Haze() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uSun: { value: SUN }, uK: { value: 0.06 } },
        vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uSun; uniform float uK; varying vec2 vUv;
          void main(){
            float v = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.25, vUv.y);
            float side = mix(1.0, 0.35, vUv.x);
            gl_FragColor = vec4(uSun * uK * v * side, 1.0);
          }`,
      }),
    [],
  );
  const horizon = useMemo(() => {
    const m = mat.clone();
    m.uniforms.uK = { value: 0.16 };
    return m;
  }, [mat]);
  useEffect(() => () => {
    mat.dispose();
    horizon.dispose();
  }, [mat, horizon]);
  return (
    <>
      <mesh material={mat} position={[0, 3, -12]}>
        <planeGeometry args={[160, 12]} />
      </mesh>
      <mesh material={mat} position={[0, 2, -24]}>
        <planeGeometry args={[200, 14]} />
      </mesh>
      {/* melts the line where the street meets the sky */}
      <mesh material={horizon} position={[0, 0.5, -52]}>
        <planeGeometry args={[260, 18]} />
      </mesh>
    </>
  );
}

/** Street level. Fixed at y = 0, so during the opening beats the city and the tower rise from behind it. */
function Ground() {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ color: INK }), []);
  useEffect(() => () => mat.dispose(), [mat]);
  return (
    <mesh material={mat} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -20]}>
      <planeGeometry args={[400, 200]} />
    </mesh>
  );
}

function Skyline({ count }: { count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const { geometry, material } = useMemo(() => {
    const g = new THREE.BoxGeometry(1, 1, 1);
    g.translate(0, 0.5, 0);
    return { geometry: g, material: new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.82, metalness: 0.25 }) };
  }, []);
  useEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const r = rng(7);
    const m = new THREE.Matrix4();
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      let x = (r() - 0.5) * 70;
      if (Math.abs(x) < 3.2) x += Math.sign(x || 1) * 3.5; // keep the tower clear
      const z = -4 - r() * 26;
      const w = 0.8 + r() * 2.2;
      const d = 0.8 + r() * 2.2;
      const h = 1 + Math.pow(r(), 2) * (Math.abs(x) < 14 ? 9 : 6);
      m.compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion(), new THREE.Vector3(w, h, d));
      mesh.setMatrixAt(i, m);
      c.copy(INK).lerp(SLAB, r() * 0.45);
      mesh.setColorAt(i, c);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [count]);
  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);
  return <instancedMesh ref={ref} args={[geometry, material, count]} />;
}

/** The Haus: a sealed dark tower; floors stacked; one aperture of Sunlight per floor, street side. */
function Tower({ glowRef }: { glowRef: React.MutableRefObject<THREE.Sprite | null> }) {
  const tex = useMemo(glowTexture, []);
  const mats = useMemo(
    () => ({
      body: new THREE.MeshStandardMaterial({ color: '#0b0d10', roughness: 0.38, metalness: 0.6 }),
      slab: new THREE.MeshStandardMaterial({ color: SLAB, roughness: 0.7, metalness: 0.2 }),
      ap: new THREE.MeshBasicMaterial({ color: SUN, toneMapped: false }),
      glow: new THREE.SpriteMaterial({ map: tex, color: SUN, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, depthTest: false, opacity: 0.42 }),
      entryGlow: new THREE.SpriteMaterial({ map: tex, color: SUN, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, depthTest: false, opacity: 0.75 }),
    }),
    [tex],
  );
  useEffect(() => () => {
    Object.values(mats).forEach((m) => m.dispose());
    tex.dispose();
  }, [mats, tex]);
  return (
    <group>
      <mesh material={mats.body} position={[0, TOWER_H / 2, 0]}>
        <boxGeometry args={[TOWER_W, TOWER_H, TOWER_W]} />
      </mesh>
      {Array.from({ length: FLOORS + 1 }, (_, i) => (
        <mesh key={`s${i}`} material={mats.slab} position={[0, i * FLOOR_H, 0]}>
          <boxGeometry args={[TOWER_W + 0.08, 0.045, TOWER_W + 0.08]} />
        </mesh>
      ))}
      {Array.from({ length: FLOORS }, (_, i) => {
        const y = i * FLOOR_H + FLOOR_H * 0.55;
        const entry = i === ENTRY_FLOOR;
        return (
          <group key={`a${i}`} position={[-TOWER_W / 2 + 0.28, y, TOWER_W / 2 + 0.005]}>
            <mesh material={mats.ap}>
              <planeGeometry args={[0.05, 0.05]} />
            </mesh>
            <sprite position={[0, 0, 0.12]} renderOrder={2} ref={entry ? glowRef : undefined} material={entry ? mats.entryGlow : mats.glow} scale={entry ? [0.5, 0.5, 1] : [0.32, 0.32, 1]} />
          </group>
        );
      })}
      {/* a thin mast so the silhouette reads as a tower */}
      <mesh material={mats.body} position={[0.4, TOWER_H + 0.9, 0]}>
        <boxGeometry args={[0.06, 1.8, 0.06]} />
      </mesh>
    </group>
  );
}

const ENTRY = new THREE.Vector3(-TOWER_W / 2 + 0.28, ENTRY_FLOOR * FLOOR_H + FLOOR_H * 0.55, TOWER_W / 2);

function Director({ state, onFirst }: { state: React.MutableRefObject<TowerState>; onFirst: () => void }) {
  const { camera, invalidate } = useThree();
  const world = useRef<THREE.Group>(null);
  const glow = useRef<THREE.Sprite | null>(null);
  const first = useRef(false);
  const look = useMemo(() => new THREE.Vector3(), []);
  const from = useMemo(() => new THREE.Vector3(0, 5.5, 30), []);
  const to = useMemo(() => ENTRY.clone().add(new THREE.Vector3(0.6, -0.4, 11)), []);
  const cam = camera as THREE.PerspectiveCamera;

  useEffect(() => {
    state.current.invalidate = invalidate;
    invalidate();
    return () => {
      state.current.invalidate = undefined;
    };
  }, [invalidate, state]);

  useFrame(() => {
    const s = state.current;
    // Beat 2: the skyline rises (1.5–3.0 s)
    const rise = ease(range(s.t, 1.2, 3.0));
    if (world.current) world.current.position.y = -7 * (1 - rise);
    // Beat 3: a slow push towards the tower; one aperture grows (scroll 0 → 0.32)
    const push = ease(range(s.p, 0, 0.32));
    camera.position.lerpVectors(from, to, push);
    camera.position.x += s.mx * 0.6 * (1 - push);
    camera.position.y += -s.my * 0.35 * (1 - push);
    look.set(0, 6, 0).lerp(ENTRY, push);
    camera.lookAt(look);
    // Telephoto push: the lens tightens on the aperture instead of the camera flying into the facade.
    const fov = 38 - 26 * push;
    if (Math.abs(cam.fov - fov) > 0.01) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    if (glow.current) {
      const k = 0.5 + push * push * 1.4 + Math.sin(s.t * 1.2) * 0.02;
      glow.current.scale.set(k, k, 1);
    }
    if (!first.current) {
      first.current = true;
      onFirst();
    }
  });

  return (
    <group ref={world}>
      <Tower glowRef={glow} />
    </group>
  );
}

function SkylineWorld({ count }: { count: number }) {
  return (
    <>
      <Skyline count={count} />
      <hemisphereLight args={['#3a3f4a', '#0e1013', 0.55]} />
      <directionalLight color={SUN} intensity={2.2} position={[-16, 6, -55]} />
      <directionalLight color="#9aa3b5" intensity={0.25} position={[20, 18, 30]} />
      <Haze />
    </>
  );
}

export default function TowerScene({ onReady, onFail, dpr, tier, state }: SceneProps & { state: React.MutableRefObject<TowerState> }) {
  const count = tier === 'high' ? 110 : tier === 'balanced' ? 70 : 36;
  return (
    <Canvas
      dpr={dpr}
      frameloop="demand"
      camera={{ position: [0, 5.5, 30], fov: 38, near: 0.1, far: 200 }}
      gl={{ antialias: tier !== 'low', alpha: false, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      onCreated={({ gl, scene }) => {
        scene.background = INK;
        scene.fog = new THREE.FogExp2(INK, 0.018);
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          onFail();
        });
      }}
    >
      <Sky />
      <Ground />
      <SkylineWorldRising state={state} count={count} />
      <Director state={state} onFirst={onReady} />
    </Canvas>
  );
}

/** The city rises with the tower during the opening beats. */
function SkylineWorldRising({ state, count }: { state: React.MutableRefObject<TowerState>; count: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (ref.current) ref.current.position.y = -7 * (1 - ease(range(state.current.t, 1.0, 2.8)));
  });
  return (
    <group ref={ref}>
      <SkylineWorld count={count} />
    </group>
  );
}
