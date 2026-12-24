import { Color, MeshPhysicalMaterial, MeshStandardMaterial, Vector3 } from "three";

/** Core light runs cyan, blue, violet from bottom to top. The site's accents come from here. */
export const CORE_LOW = new Color("#3fc4e6");
export const CORE_MID = new Color("#356cff");
export const CORE_HIGH = new Color("#7a5cff");

export function createDiscMaterial(quality: "high" | "low") {
  const shared = { color: new Color("#a4a8b4"), metalness: 1, roughness: 0.24 };
  // Anisotropy gives the discs the radial sheen of lathe-turned metal. It is the costly part, so phones skip it.
  const material =
    quality === "high"
      ? new MeshPhysicalMaterial({ ...shared, anisotropy: 0.7 })
      : new MeshStandardMaterial(shared);

  const uniforms = {
    uCore: { value: 1 },
    uCoreLow: { value: CORE_LOW },
    uCoreMid: { value: CORE_MID },
    uCoreHigh: { value: CORE_HIGH },
    uSpan: { value: 1.7 },
    /** Camera position in the sculpture's local space. */
    uEye: { value: new Vector3(0, 0, 13) },
  };

  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);

    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        /* glsl */ `#include <common>
        attribute float side;
        attribute vec4 disc;
        attribute vec4 face;
        attribute vec2 neighbours;
        varying vec3 vLocal;
        varying vec3 vLocalNormal;
        varying vec3 vAround;
        varying vec4 vRing; // radius, outer, inner, tint
        varying vec4 vCover; // open above, open below, neighbour radius above, below`,
      )
      .replace(
        "#include <beginnormal_vertex>",
        /* glsl */ `
        float ringAngle = disc.z + mix(face.x, 6.28318530718 - face.x, position.x);
        vec3 radial = vec3(cos(ringAngle), 0.0, sin(ringAngle));
        vec3 around = vec3(-sin(ringAngle), 0.0, cos(ringAngle));
        vec3 objectNormal = radial * normal.x + vec3(0.0, normal.y, 0.0) + around * normal.z;
        vAround = normalMatrix * around;`,
      )
      .replace(
        "#include <begin_vertex>",
        /* glsl */ `
        float ringRadius = mix(disc.y, disc.x, side) + position.y;
        vec3 transformed = radial * ringRadius + vec3(0.0, disc.w + position.z, 0.0);
        vLocal = transformed;
        vLocalNormal = objectNormal;
        vRing = vec4(ringRadius, disc.x, disc.y, face.w);
        vCover = vec4(face.yz, neighbours);`,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        /* glsl */ `#include <common>
        uniform float uCore;
        uniform float uSpan;
        uniform vec3 uCoreLow;
        uniform vec3 uCoreMid;
        uniform vec3 uCoreHigh;
        uniform vec3 uEye;
        varying vec3 vLocal;
        varying vec3 vLocalNormal;
        varying vec3 vAround;
        varying vec4 vRing;
        varying vec4 vCover;

        vec3 coreColor(float y) {
          float h = clamp(y / uSpan, -1.0, 1.0);
          return h < 0.0 ? mix(uCoreMid, uCoreLow, -h) : mix(uCoreMid, uCoreHigh, h);
        }

        float brushed(vec3 tangent, vec3 view, vec3 light) {
          float th = dot(tangent, normalize(view + light));
          return pow(max(1.0 - th * th, 0.0), 90.0);
        }

        // Mirror image of the lit rod. It stands on the y axis, so the closest approach has a closed form.
        float rodReflection(vec3 p, vec3 n, float rough) {
          vec3 r = reflect(normalize(p - uEye), n);
          float flat2 = max(dot(r.xz, r.xz), 1e-4);
          float t = -dot(p.xz, r.xz) / flat2;
          if (t <= 0.0) return 0.0;
          float miss = abs(p.x * r.z - p.z * r.x) / sqrt(flat2);
          float width = 0.05 + rough * t * 0.55;
          return exp(-(miss * miss) / (width * width)) * (0.09 / width) * exp(-abs(t * r.y) * 1.1);
        }`,
      )
      .replace(
        "#include <color_fragment>",
        /* glsl */ `#include <color_fragment>
        // Some discs are anodized: the oxide tints the metal itself, not the light.
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.30), coreColor(vLocal.y), 0.62) * 0.92, vRing.w);`,
      )
      .replace(
        "#include <lights_physical_fragment>",
        /* glsl */ `#include <lights_physical_fragment>
        #ifdef USE_ANISOTROPY
          // Only the faces are lathe-turned. The outer walls are polished, so they mirror the studio cleanly.
          material.anisotropy *= smoothstep(0.35, 0.95, abs(normalize(vLocalNormal).y));
        #endif`,
      )
      .replace(
        "#include <normal_fragment_begin>",
        /* glsl */ `#include <normal_fragment_begin>
        #ifdef USE_ANISOTROPY
          // Follow the lathe exactly, instead of estimating the tangent per triangle.
          vec3 turned = normalize(vAround - normal * dot(vAround, normal));
          tbn = mat3(turned, cross(normal, turned), normal);
        #endif`,
      )
      .replace(
        "#include <aomap_fragment>",
        /* glsl */ `#include <aomap_fragment>
        {
          vec3 n = normalize(vLocalNormal);
          vec3 inward = -normalize(vec3(vLocal.x, 0.0, vLocal.z));
          float facingCore = dot(n, inward);
          float flatness = smoothstep(0.2, 0.9, abs(n.y));
          float notch = (1.0 - abs(n.y)) * (1.0 - abs(facingCore));
          float across = clamp((vRing.x - vRing.z) / max(vRing.y - vRing.z, 1e-4), 0.0, 1.0);

          // The next disc along blocks the studio wherever it overlaps, and shades the step beside it.
          float open = n.y > 0.0 ? vCover.x : vCover.y;
          float neighbour = n.y > 0.0 ? vCover.z : vCover.w;
          float covered = 1.0 - smoothstep(neighbour - 0.012, neighbour + 0.012, vRing.x);
          float step_ = mix(0.3, 1.0, smoothstep(neighbour, neighbour + 0.15, vRing.x));
          float faceLight = mix(mix(step_, 0.05, covered), mix(0.42, 1.0, across), open);
          float wallLight = facingCore > 0.0 ? 0.06 : 1.0;
          float studio = mix(wallLight, faceLight, flatness);
          studio = mix(studio, 0.05 + 0.55 * across * across, smoothstep(0.4, 0.9, notch));
          #ifndef USE_ANISOTROPY
            // Phones skip real anisotropy. These lobes give the faces the same radial glints for a fraction of the cost.
            vec3 t = normalize(vAround);
            vec3 v = normalize(vViewPosition);
            vec3 lobes = vec3(0.0);
            lobes += brushed(t, v, vec3(-0.62, 0.55, 0.56)) * vec3(0.78, 0.84, 1.0) * 0.62;
            lobes += brushed(t, v, vec3(0.70, 0.62, -0.35)) * vec3(0.56, 0.47, 1.0) * 0.75;
            lobes += brushed(t, v, vec3(0.30, 0.80, 0.52)) * vec3(1.0) * 0.42;
            reflectedLight.indirectSpecular += lobes * flatness * diffuseColor.rgb;
          #endif
          reflectedLight.indirectSpecular *= studio;
          reflectedLight.indirectDiffuse *= studio;

          // Core light: a soft wash that dies off across the disc, plus the rod's own reflection.
          float distance_ = vRing.x - vRing.z;
          float reach = 1.0 / (1.0 + distance_ * distance_ * 14.0);
          float lit = mix(covered, 1.0, open);
          float wash = max(facingCore, 0.0) * 0.34 + notch * 0.42 + flatness * 0.16 * lit;
          float seam = flatness * covered * (1.0 - open) * smoothstep(neighbour - 0.07, neighbour, vRing.x) * 0.10;
          float mirror = rodReflection(vLocal, n, roughness) * mix(1.0, lit, flatness);
          vec3 glow = coreColor(vLocal.y);
          totalEmissiveRadiance += uCore * (glow * (wash * reach + seam) + (glow + 0.18) * mirror * 1.5);
        }`,
      );
  };
  material.customProgramCacheKey = () => `disc-${quality}`;

  return { material, uniforms };
}
