import {
   AdditiveBlending,
   BufferAttribute,
   BufferGeometry,
   DoubleSide,
   InstancedBufferAttribute,
   InstancedMesh,
   Mesh,
   PerspectiveCamera,
   PlaneGeometry,
   Points,
   Scene,
   ShaderMaterial,
   Shape,
   ShapeGeometry,
   Vector2,
   WebGLRenderer,
} from "three";

/**
 * Three.js sky behind the home page (specs/008-threejs-background).
 * One full-screen shader quad paints both skies (green galaxy for dark, warm morning light
 * for light) and blends them with `uMix`. Stars show at night; 3D leaves tumble down by day.
 * Shader colours are written as sRGB and output untouched. Brightness is capped so body,
 * muted and accent text stay at or above 4.5:1 behind the sky itself (see spec FR-004).
 */

export interface SkyScene {
   /** 1 = dark galaxy, 0 = morning light. Animates unless `instant`. */
   setDark(dark: boolean, instant?: boolean): void;
   /** Pointer position in -1..1 for a small parallax. */
   setPointer(x: number, y: number): void;
   /** Start or stop the animation loop. A stopped scene still renders on resize and theme change. */
   setAnimating(on: boolean): void;
   resize(): void;
   dispose(): void;
}

const SKY_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
   vUv = uv;
   gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const SKY_FRAGMENT = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uMix;
uniform vec2 uRes;
uniform vec2 uPointer;
varying vec2 vUv;

float hash(vec2 p) {
   p = fract(p * vec2(123.34, 456.21));
   p += dot(p, p + 45.32);
   return fract(p.x * p.y);
}
float noise(vec2 p) {
   vec2 i = floor(p);
   vec2 f = fract(p);
   vec2 u = f * f * (3.0 - 2.0 * f);
   return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
              mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
   float v = 0.0;
   float a = 0.5;
   for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = p * 2.03 + vec2(1.7, 9.2);
      a *= 0.5;
   }
   return v;
}

vec3 galaxy(vec2 uv, vec2 p, float aspect) {
   float t = uTime;
   vec3 col = mix(vec3(0.047, 0.082, 0.071), vec3(0.031, 0.067, 0.055), uv.y);
   vec2 q = p + uPointer * 0.015;
   float n = fbm(q * 1.6 + vec2(t * 0.010, -t * 0.006));
   float n2 = fbm(q * 2.8 - vec2(t * 0.008, t * 0.004) + n);
   // Emerald nebula, upper right; teal nebula, lower left.
   vec2 c1 = vec2(0.30 * aspect, 0.22);
   vec2 c2 = vec2(-0.34 * aspect, -0.30);
   float m1 = exp(-dot(q - c1, q - c1) * 2.6);
   float m2 = exp(-dot(q - c2, q - c2) * 3.2);
   col += vec3(0.07, 0.22, 0.15) * smoothstep(0.30, 0.85, n) * m1;
   col += vec3(0.04, 0.17, 0.17) * smoothstep(0.35, 0.90, n2) * m2;
   // Faint Milky Way band, tilted about 14 degrees.
   float d = dot(q, normalize(vec2(0.24, 0.97)));
   col += vec3(0.05, 0.11, 0.07) * exp(-d * d * 14.0) * fbm(q * 4.0 + t * 0.005) * 0.9;
   // Brightness cap (see FR-004).
   return min(col, vec3(0.13, 0.25, 0.20));
}

vec3 day(vec2 uv, vec2 p, float aspect) {
   float t = uTime;
   // Pale sage at the bottom left to warm off-white at the top right.
   float g = clamp(uv.y * 0.7 + uv.x * 0.3, 0.0, 1.0);
   vec3 col = mix(vec3(0.933, 0.953, 0.925), vec3(0.961, 0.965, 0.945), smoothstep(0.0, 0.5, g));
   col = mix(col, vec3(0.980, 0.973, 0.933), smoothstep(0.5, 1.0, g));
   // Warm morning bloom from the top-right corner.
   vec2 b = (uv - vec2(0.92, 1.0)) * vec2(aspect, 1.0);
   col = mix(col, vec3(1.0, 0.925, 0.73), exp(-dot(b, b) * 2.2) * 0.55);
   // Soft sage glow at the bottom-left corner.
   vec2 s = uv * vec2(aspect, 1.0);
   col = mix(col, vec3(0.80, 0.894, 0.824), exp(-dot(s, s) * 1.6) * 0.5);
   // Slow, faint light shafts from the top right, tilted 38 degrees.
   vec2 r = mat2(0.788, -0.616, 0.616, 0.788) * (p + uPointer * 0.01);
   float shaft = smoothstep(0.55, 1.0, sin(r.x * 16.0 + t * 0.05) * 0.5 + 0.5);
   shaft *= 0.6 + 0.4 * noise(vec2(r.x * 3.0, t * 0.03));
   shaft *= exp(-length((uv - vec2(1.0, 1.0)) * vec2(aspect, 1.0)) * 1.3);
   col = mix(col, vec3(1.0, 0.965, 0.84), shaft * 0.35);
   return col;
}

void main() {
   float aspect = uRes.x / uRes.y;
   vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
   vec3 col = vec3(0.0);
   if (uMix < 0.999) col += day(vUv, p, aspect) * (1.0 - uMix);
   if (uMix > 0.001) col += galaxy(vUv, p, aspect) * uMix;
   // Dither to hide gradient banding.
   col += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
   gl_FragColor = vec4(col, 1.0);
}
`;

const STARS_VERTEX = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
attribute float aSize;
attribute float aPhase;
varying float vTwinkle;
varying float vPhase;
void main() {
   vec4 mv = modelViewMatrix * vec4(position, 1.0);
   gl_Position = projectionMatrix * mv;
   vTwinkle = 0.55 + 0.45 * sin(uTime * (0.6 + aPhase * 1.4) + aPhase * 31.4);
   vPhase = aPhase;
   gl_PointSize = aSize * uPixelRatio * (60.0 / -mv.z);
}
`;

const STARS_FRAGMENT = /* glsl */ `
precision highp float;
uniform float uMix;
varying float vTwinkle;
varying float vPhase;
void main() {
   float d = length(gl_PointCoord - 0.5);
   float a = smoothstep(0.5, 0.0, d);
   a *= a;
   vec3 col = vPhase > 0.85 ? vec3(0.85, 0.98, 0.62) : vec3(0.86, 1.0, 0.93);
   float alpha = a * vTwinkle * uMix;
   if (alpha < 0.01) discard;
   gl_FragColor = vec4(col, alpha);
}
`;

/*
 * Leaves are placed in the vertex shader from per-instance attributes, so the whole fall,
 * sway and tumble costs one draw call and no per-frame CPU work.
 */
const LEAF_VERTEX = /* glsl */ `
uniform float uTime;
uniform float uAspect;
attribute vec3 aSeed;    // x position 0..1, depth 0..1, phase 0..1
attribute vec3 aMotion;  // fall duration (s), sway amount, spin speed
attribute vec3 aAxis;    // tumble axis
attribute vec4 aLook;    // rgb colour, scale
varying vec2 vLocal;
varying vec3 vNormal;
varying vec3 vColor;
varying float vDepth;

mat3 rotation(vec3 axis, float angle) {
   axis = normalize(axis);
   float s = sin(angle);
   float c = cos(angle);
   float oc = 1.0 - c;
   return mat3(
      oc * axis.x * axis.x + c,          oc * axis.x * axis.y + axis.z * s, oc * axis.z * axis.x - axis.y * s,
      oc * axis.x * axis.y - axis.z * s, oc * axis.y * axis.y + c,          oc * axis.y * axis.z + axis.x * s,
      oc * axis.z * axis.x + axis.y * s, oc * axis.y * axis.z - axis.x * s, oc * axis.z * axis.z + c);
}

void main() {
   float depth = mix(8.0, 20.0, aSeed.y);
   float halfH = 0.5774 * depth;
   float halfW = halfH * uAspect;
   float phase = aSeed.z;
   float progress = fract(uTime / aMotion.x + phase);
   float wobble = uTime * (6.2832 / aMotion.x) * 3.0 + phase * 6.2832;

   mat3 spin = rotation(aAxis, uTime * aMotion.z + phase * 12.0);
   vec3 local = spin * (position * aLook.w);

   vec3 center = vec3(
      (aSeed.x * 2.0 - 1.0) * halfW * 1.05 + sin(wobble) * aMotion.y,
      mix(halfH + 1.5, -halfH - 1.5, progress),
      -depth);

   vLocal = position.xy;
   vNormal = spin * vec3(0.0, 0.0, 1.0);
   vColor = aLook.rgb;
   vDepth = aSeed.y;
   gl_Position = projectionMatrix * viewMatrix * vec4(center + local, 1.0);
}
`;

const LEAF_FRAGMENT = /* glsl */ `
precision highp float;
uniform float uMix;
varying vec2 vLocal;
varying vec3 vNormal;
varying vec3 vColor;
varying float vDepth;
void main() {
   float light = abs(dot(normalize(vNormal), normalize(vec3(0.4, 0.6, 0.7))));
   vec3 col = vColor * (0.72 + 0.28 * light);
   // Lighter midrib down the leaf.
   col = mix(col, vec3(1.0), smoothstep(0.035, 0.0, abs(vLocal.x)) * 0.28 * step(abs(vLocal.y), 0.46));
   // Far leaves are fainter, so they read as further away.
   float alpha = (1.0 - uMix) * mix(0.85, 0.45, vDepth);
   if (alpha < 0.01) discard;
   gl_FragColor = vec4(col, alpha);
}
`;

const LEAF_COLORS: [number, number, number][] = [
   [0.498, 0.647, 0.392], // #7fa564
   [0.663, 0.769, 0.541], // #a9c48a
   [0.769, 0.678, 0.384], // #c4ad62
   [0.42, 0.58, 0.337], // #6b9456
   [0.545, 0.694, 0.455], // #8bb174
   [0.824, 0.725, 0.408], // #d2b968
];

function leafShape() {
   const shape = new Shape();
   shape.moveTo(0, -0.5);
   shape.bezierCurveTo(0.36, -0.25, 0.32, 0.22, 0, 0.5);
   shape.bezierCurveTo(-0.32, 0.22, -0.36, -0.25, 0, -0.5);
   return new ShapeGeometry(shape, 10);
}

const MIX_MS = 600;
const FRAME_MS = 1000 / 30;

export function createSkyScene(canvas: HTMLCanvasElement): SkyScene {
   const renderer = new WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "low-power",
   });
   const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
   renderer.setPixelRatio(pixelRatio);
   const small = window.innerWidth < 768;

   const scene = new Scene();
   const camera = new PerspectiveCamera(60, 1, 0.1, 200);

   // Sky
   const skyUniforms = {
      uTime: { value: 0 },
      uMix: { value: 1 },
      uRes: { value: new Vector2(1, 1) },
      uPointer: { value: new Vector2(0, 0) },
   };
   const skyGeometry = new PlaneGeometry(2, 2);
   const skyMaterial = new ShaderMaterial({
      vertexShader: SKY_VERTEX,
      fragmentShader: SKY_FRAGMENT,
      uniforms: skyUniforms,
      depthTest: false,
      depthWrite: false,
   });
   const sky = new Mesh(skyGeometry, skyMaterial);
   sky.frustumCulled = false;
   sky.renderOrder = -1;
   scene.add(sky);

   // Stars
   const starCount = small ? 1800 : 4000;
   const positions = new Float32Array(starCount * 3);
   const sizes = new Float32Array(starCount);
   const phases = new Float32Array(starCount);
   for (let i = 0; i < starCount; i++) {
      // Random direction on a shell between radius 40 and 90 around the camera.
      const u = Math.random() * 2 - 1;
      const theta = Math.random() * Math.PI * 2;
      const r = 40 + Math.random() * 50;
      const s = Math.sqrt(1 - u * u);
      positions[i * 3] = r * s * Math.cos(theta);
      positions[i * 3 + 1] = r * u;
      positions[i * 3 + 2] = r * s * Math.sin(theta);
      sizes[i] = 1 + Math.pow(Math.random(), 4) * 3;
      phases[i] = Math.random();
   }
   const starsGeometry = new BufferGeometry();
   starsGeometry.setAttribute("position", new BufferAttribute(positions, 3));
   starsGeometry.setAttribute("aSize", new BufferAttribute(sizes, 1));
   starsGeometry.setAttribute("aPhase", new BufferAttribute(phases, 1));
   const starsUniforms = {
      uTime: { value: 0 },
      uMix: { value: 1 },
      uPixelRatio: { value: pixelRatio },
   };
   const starsMaterial = new ShaderMaterial({
      vertexShader: STARS_VERTEX,
      fragmentShader: STARS_FRAGMENT,
      uniforms: starsUniforms,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
   });
   const stars = new Points(starsGeometry, starsMaterial);
   scene.add(stars);

   // Falling leaves
   const leafCount = small ? 12 : 22;
   const leafGeometry = leafShape();
   const seeds = new Float32Array(leafCount * 3);
   const motions = new Float32Array(leafCount * 3);
   const axes = new Float32Array(leafCount * 3);
   const looks = new Float32Array(leafCount * 4);
   for (let i = 0; i < leafCount; i++) {
      // Spread x evenly with jitter so leaves never bunch up.
      seeds[i * 3] = (i + 0.2 + Math.random() * 0.6) / leafCount;
      seeds[i * 3 + 1] = Math.random();
      seeds[i * 3 + 2] = Math.random();
      motions[i * 3] = 16 + Math.random() * 14;
      motions[i * 3 + 1] = 0.4 + Math.random() * 0.9;
      motions[i * 3 + 2] = (0.3 + Math.random() * 0.6) * (Math.random() < 0.5 ? -1 : 1);
      axes[i * 3] = Math.random() * 2 - 1;
      axes[i * 3 + 1] = 0.3 + Math.random();
      axes[i * 3 + 2] = Math.random() * 2 - 1;
      const color = LEAF_COLORS[i % LEAF_COLORS.length];
      looks[i * 4] = color[0];
      looks[i * 4 + 1] = color[1];
      looks[i * 4 + 2] = color[2];
      looks[i * 4 + 3] = 0.32 + Math.random() * 0.3;
   }
   leafGeometry.setAttribute("aSeed", new InstancedBufferAttribute(seeds, 3));
   leafGeometry.setAttribute("aMotion", new InstancedBufferAttribute(motions, 3));
   leafGeometry.setAttribute("aAxis", new InstancedBufferAttribute(axes, 3));
   leafGeometry.setAttribute("aLook", new InstancedBufferAttribute(looks, 4));
   const leafUniforms = {
      uTime: { value: 0 },
      uMix: { value: 1 },
      uAspect: { value: 1 },
   };
   const leafMaterial = new ShaderMaterial({
      vertexShader: LEAF_VERTEX,
      fragmentShader: LEAF_FRAGMENT,
      uniforms: leafUniforms,
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
   });
   const leaves = new InstancedMesh(leafGeometry, leafMaterial, leafCount);
   leaves.frustumCulled = false;
   scene.add(leaves);

   let mix = 1;
   let mixFrom = 1;
   let mixTo = 1;
   let mixStart = 0;
   const pointer = new Vector2(0, 0);
   const pointerTarget = new Vector2(0, 0);
   let elapsed = 0;
   let last = 0;
   let raf = 0;
   let animating = false;

   function applyMix() {
      skyUniforms.uMix.value = mix;
      starsUniforms.uMix.value = mix;
      leafUniforms.uMix.value = mix;
      stars.visible = mix > 0.001;
      leaves.visible = mix < 0.999;
   }

   function render() {
      skyUniforms.uTime.value = elapsed;
      starsUniforms.uTime.value = elapsed;
      leafUniforms.uTime.value = elapsed;
      pointer.lerp(pointerTarget, animating ? 0.05 : 1);
      skyUniforms.uPointer.value.copy(pointer);
      stars.rotation.y = elapsed * 0.004;
      stars.rotation.x = Math.sin(elapsed * 0.02) * 0.05;
      camera.rotation.y = -pointer.x * 0.03;
      camera.rotation.x = pointer.y * 0.02;
      renderer.render(scene, camera);
   }

   function stepMix(now: number) {
      if (mix === mixTo) return false;
      const k = Math.min(1, (now - mixStart) / MIX_MS);
      const eased = 1 - Math.pow(1 - k, 3);
      mix = mixFrom + (mixTo - mixFrom) * eased;
      if (k >= 1) mix = mixTo;
      applyMix();
      return true;
   }

   function frame(now: number) {
      raf = requestAnimationFrame(frame);
      if (now - last < FRAME_MS) return;
      const dt = last ? Math.min(now - last, 100) : FRAME_MS;
      last = now;
      elapsed += dt / 1000;
      stepMix(now);
      render();
   }

   /** Without the loop, a theme change still fades: a short rAF run for the mix only. */
   function runMixOnly(now: number) {
      if (animating) return;
      const moving = stepMix(now);
      render();
      if (moving) raf = requestAnimationFrame(runMixOnly);
   }

   function resize() {
      const width = canvas.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      skyUniforms.uRes.value.set(width * pixelRatio, height * pixelRatio);
      leafUniforms.uAspect.value = width / height;
      if (!animating) render();
   }

   applyMix();
   resize();

   return {
      setDark(dark, instant = false) {
         const target = dark ? 1 : 0;
         if (instant) {
            mix = mixFrom = mixTo = target;
            applyMix();
            if (!animating) render();
            return;
         }
         if (target === mixTo) return;
         mixFrom = mix;
         mixTo = target;
         mixStart = performance.now();
         if (!animating) {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(runMixOnly);
         }
      },
      setPointer(x, y) {
         pointerTarget.set(x, y);
      },
      setAnimating(on) {
         if (on === animating) return;
         animating = on;
         cancelAnimationFrame(raf);
         last = 0;
         if (on) raf = requestAnimationFrame(frame);
      },
      resize,
      dispose() {
         cancelAnimationFrame(raf);
         animating = false;
         skyGeometry.dispose();
         skyMaterial.dispose();
         starsGeometry.dispose();
         starsMaterial.dispose();
         leafGeometry.dispose();
         leafMaterial.dispose();
         leaves.dispose();
         renderer.dispose();
      },
   };
}
