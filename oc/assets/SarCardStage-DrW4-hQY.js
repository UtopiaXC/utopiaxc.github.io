import{c as Lt,e as ta,i as aa,F as Vt,f as Oe,g as ra,N as na,u as oa,r as v,h as sa,B as We,k as dt,l as ia,m as ca,p as la,n as fa,o as ua,q as da,j as a,X as mt,C as ma,s as pa,M as ha,P as ga,b as va,t as Bt,D as xa,V as _a,v as de,w as pt,x as ya,_ as ba}from"./index-C8JABIkk.js";import{F as wa}from"./folder-open-DKSfS7MZ.js";/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ca=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],La=Lt("minimize-2",Ca);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pa=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],Sa=Lt("pause",Pa);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aa=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],Dt=Lt("save",Aa),Ea=`// Fragment shader adapted from holo-card-3d docs/pack-opener/js/sar_webgl.js (MIT, see vendor/holo-card-3d.LICENSE)\r
#ifdef GL_FRAGMENT_PRECISION_HIGH\r
precision highp float;\r
#else\r
precision mediump float;\r
#endif\r
\r
uniform vec2 u_res;\r
uniform vec2 u_cardSize;\r
uniform float u_dCam;\r
uniform float u_time;\r
uniform float u_yaw;\r
uniform float u_pitch;\r
uniform float u_hoverY;\r
uniform float u_fade;\r
uniform float u_popAmt;\r
uniform float u_popPull;\r
uniform vec2 u_charPull;\r
uniform float u_cardScale;\r
uniform vec2 u_gyroVel;\r
uniform int u_holoPattern;\r
uniform int u_materialPreset;\r
uniform int u_lightingPreset;\r
uniform int u_bgMode;\r
uniform int u_breakoutOn;\r
uniform vec3 u_studioCol;\r
uniform vec2 u_astroCenter;\r
uniform mat3 u_R;\r
uniform mat3 u_RT;\r
uniform vec4 u_glints[15];\r
uniform int u_glintCount;\r
\r
uniform vec3 u_edgeBase;\r
uniform vec3 u_edgeSpec;\r
uniform vec3 u_metalTint;\r
uniform vec3 u_auraCol;\r
uniform vec3 u_sandCol1;\r
uniform vec3 u_sandCol2;\r
uniform vec3 u_seqCol0;\r
uniform vec3 u_seqCol1;\r
uniform vec3 u_seqCol2;\r
uniform vec3 u_seqCol3;\r
uniform vec3 u_partCol1;\r
uniform vec3 u_partCol2;\r
\r
uniform int u_propEnabled;\r
uniform vec2 u_propTip;\r
uniform vec3 u_propTint;\r
uniform float u_propGain;\r
uniform int u_motifKind;\r
uniform vec4 u_faceLock;\r
\r
uniform sampler2D u_bg;\r
uniform sampler2D u_mid;\r
uniform sampler2D u_fg;\r
uniform sampler2D u_map;\r
uniform sampler2D u_spec;\r
uniform vec4 u_charRect;\r
uniform float u_holoGain;\r
uniform float u_glassGain;\r
uniform float u_sandGain;\r
uniform float u_depthGain;\r
uniform float u_glintGain;\r
uniform vec2 u_arm;\r
vec2 toChar(vec2 uv) { return u_charRect.xy + uv * u_charRect.zw; }\r
float inChar(vec2 uv) { vec2 c = toChar(uv); return step(0.0, c.x) * step(c.x, 1.0) * step(0.0, c.y) * step(c.y, 1.0); }\r
vec2 rotAbout(vec2 p, vec2 c, float a) { float s = sin(a), k = cos(a); vec2 d = p - c; return c + vec2(k * d.x - s * d.y, s * d.x + k * d.y); }\r
// Reaching arm: the whole arm swings about the shoulder (u_arm.x, radians) and reaches toward the viewer (u_arm.y, scale).\r
// A smooth warp of the character texture: rigid from the forearm out, bending through the upper sleeve, fading to 0 at the body.\r
// Texture space is the 1200x1500 character canvas; design pixels are offset by (100, 50).\r
vec2 armWarp(vec2 c) {\r
  vec2 p = c * vec2(1200.0, 1500.0) - vec2(100.0, 50.0);\r
  float w = (1.0 - smoothstep(250.0, 360.0, p.x)) * smoothstep(540.0, 600.0, p.y) * (1.0 - smoothstep(880.0, 1010.0, p.y));\r
  vec2 sh = vec2(350.0, 640.0);\r
  p = sh + rotAbout(p, sh, -u_arm.x * w) - sh;\r
  p = sh + (p - sh) / (1.0 + u_arm.y * w);\r
  return (p + vec2(100.0, 50.0)) / vec2(1200.0, 1500.0);\r
}\r
vec4 midAt(vec2 uv) { return texture2D(u_mid, clamp(armWarp(toChar(uv)), 0.0, 1.0)) * inChar(uv); }\r
vec4 mapAt(vec2 uv) { return texture2D(u_map, clamp(armWarp(toChar(uv)), 0.0, 1.0)) * inChar(uv); }\r
\r
const float PI = 3.14159265;\r
\r
float hash12(vec2 p) {\r
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);\r
  p3 += dot(p3, p3.yzx + 33.33);\r
  return fract((p3.x + p3.y) * p3.z);\r
}\r
\r
vec3 hash32(vec2 p) {\r
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));\r
  p3 += dot(p3, p3.yxz + 33.33);\r
  return fract((p3.xxy + p3.yzz) * p3.zyx);\r
}\r
\r
float sdRoundedBox(vec2 p, vec2 b, float r) {\r
  vec2 q = abs(p) - b + r;\r
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;\r
}\r
\r
vec3 spectral(float phase) {\r
  float p = phase * 2.0 * PI;\r
  return 0.5 + 0.5 * cos(p + vec3(0.0, 2.0944, 4.1888));\r
}\r
\r
vec2 planeUV(float zPlane, vec3 oLoc, vec3 dLoc, float cw, float ch) {\r
  float dz = abs(dLoc.z) < 1e-4 ? -1e-4 : dLoc.z;\r
  float tp = (zPlane - oLoc.z) / dz;\r
  vec2 p = oLoc.xy + tp * dLoc.xy;\r
  float comp = u_dCam / (u_dCam - zPlane);\r
  return vec2(0.5) + (p * comp) / vec2(cw, ch);\r
}\r
\r
vec2 applyCharPullUV(vec2 uv) {\r
  float sc = 1.0 + 0.085 * max(0.0, u_popPull);\r
  vec2 anchor = vec2(0.5, 0.86);\r
  return anchor + (uv - anchor - u_charPull) / sc;\r
}\r
\r
vec3 evalCrackedIce(vec2 uv, vec3 halfVec, float tiltShift) {\r
  vec2 g = uv * vec2(10.0, 13.0);\r
  vec2 cell = floor(g);\r
  float d1 = 8.0;\r
  float d2 = 8.0;\r
  vec2 bestId = cell;\r
  for (int dy = -1; dy <= 1; dy++) {\r
    for (int dx = -1; dx <= 1; dx++) {\r
      vec2 nc = cell + vec2(float(dx), float(dy));\r
      vec3 r = hash32(nc + 31.7);\r
      vec2 pt = nc + 0.14 + 0.72 * r.xy;\r
      float d = length(g - pt);\r
      if (d < d1) {\r
        d2 = d1;\r
        d1 = d;\r
        bestId = nc;\r
      } else if (d < d2) {\r
        d2 = d;\r
      }\r
    }\r
  }\r
  vec3 rCell = hash32(bestId * 2.13 + 19.4);\r
  vec2 nXY = (rCell.xy * 2.0 - 1.0) * 0.72;\r
  vec3 nLoc = normalize(vec3(nXY, sqrt(max(0.12, 1.0 - dot(nXY, nXY)))));\r
  vec3 nW = normalize(u_R * nLoc);\r
  float ndh = clamp(abs(dot(nW, halfVec)), 0.0, 1.0);\r
  float spec = pow(ndh, 7.5);\r
  float flash = smoothstep(0.32, 0.88, spec);\r
  float edge = exp(-pow((d2 - d1) / 0.036, 2.0)) * (0.28 + 0.85 * spec);\r
  vec3 prism = spectral(rCell.z * 2.4 + tiltShift * 1.9 + 0.45 * ndh);\r
  return prism * (0.08 + 0.92 * flash) + vec3(0.98, 0.99, 1.0) * (edge * 0.58 + pow(ndh, 24.0) * 0.55);\r
}\r
\r
vec3 evalHoloPattern(vec2 uv, int patId, float tiltShift, vec3 halfVec, float aspect) {\r
  vec2 dAstro = (uv - u_astroCenter) * vec2(1.0, aspect);\r
  float safeAtanX = (abs(dAstro.x) + abs(dAstro.y) < 1e-4) ? 1.0 : dAstro.x;\r
  float angA = atan(dAstro.y, safeAtanX);\r
  float radA = length(dAstro);\r
  if (patId == 1) {\r
    vec2 g = uv * vec2(9.0, 12.0);\r
    vec2 tid = floor(g);\r
    vec2 tf = fract(g);\r
    float tileMask = smoothstep(0.0, 0.08, tf.x) * smoothstep(0.0, 0.08, 1.0 - tf.x)\r
                   * smoothstep(0.0, 0.08, tf.y) * smoothstep(0.0, 0.08, 1.0 - tf.y);\r
    float cph = hash12(tid + 7.13);\r
    float sh = pow(0.5 + 0.5 * cos(cph * 6.283 + u_yaw * 0.20 + u_pitch * 0.15), 2.2);\r
    vec3 col = spectral(cph * 1.9 + tiltShift * 1.8);\r
    float gridLine = (1.0 - tileMask) * 0.25;\r
    return col * (tileMask * (0.12 + 0.95 * sh)) + vec3(0.95, 0.98, 1.0) * gridLine;\r
  } else if (patId == 2) {\r
    float wave = pow(0.5 + 0.5 * sin(radA * 32.0 - angA * 4.0 + u_yaw * 0.18), 2.3);\r
    vec3 col = spectral(radA * 2.1 - tiltShift * 1.5 + 0.18 * wave);\r
    return col * (0.10 + 0.95 * wave);\r
  } else if (patId == 3) {\r
    return evalCrackedIce(uv, halfVec, tiltShift);\r
  } else if (patId == 4) {\r
    float diag = uv.x - uv.y * 1.35;\r
    float band = pow(0.5 + 0.5 * cos(diag * 24.0 + u_yaw * 0.22 + u_pitch * 0.12), 2.4);\r
    float brush = 0.72 + 0.28 * sin((uv.x * 95.0 + uv.y * 125.0) * PI);\r
    vec3 col = spectral(diag * 1.55 + tiltShift * 1.85);\r
    return col * (0.10 + 0.95 * band * brush);\r
  } else if (patId == 5) {\r
    float d1 = abs(sin((uv.x * 11.0 + uv.y * 14.5) * PI));\r
    float d2 = abs(sin((uv.x * 11.0 - uv.y * 14.5) * PI));\r
    float ridge = max(1.0 - smoothstep(0.0, 0.24, d1), 1.0 - smoothstep(0.0, 0.24, d2));\r
    float sweepMod = 0.35 + 0.65 * pow(0.5 + 0.5 * cos((uv.x * 5.0 - uv.y * 6.5) * PI + u_yaw * 0.18), 1.6);\r
    vec3 col = spectral(uv.x * 1.35 + uv.y * 1.10 + tiltShift * 1.7);\r
    return col * (ridge * sweepMod * 1.05);\r
  }\r
  float rays = pow(0.5 + 0.5 * cos(angA * 24.0 + u_yaw * 0.14), 2.4);\r
  float micro = 0.76 + 0.24 * sin((uv.x * 110.0 + uv.y * 145.0) * PI + u_yaw * 0.14);\r
  vec3 col = spectral(angA / (2.0 * PI) + radA * 1.35 + tiltShift * 1.6);\r
  return col * (0.10 + 0.95 * rays * micro);\r
}\r
\r
vec3 pickSeqCol(float sel) {\r
  if (sel < 0.35) return u_seqCol0;\r
  if (sel < 0.68) return u_seqCol1;\r
  if (sel < 0.85) return u_seqCol2;\r
  return u_seqCol3;\r
}\r
\r
vec3 evalQuicksandSequins(vec2 uv, vec2 grid, vec3 lightDir, vec3 halfVec, float ang, vec2 extraGrav) {\r
  vec2 grav = vec2(0.026 * sin(radians(u_yaw)), 0.020 * sin(radians(u_pitch))) + extraGrav;\r
  vec2 guv = (uv + grav) * grid;\r
  vec2 baseCell = floor(guv - 0.5);\r
  vec3 acc = vec3(0.0);\r
  for (int dy = 0; dy <= 1; dy++) {\r
    for (int dx = 0; dx <= 1; dx++) {\r
      vec2 nc = baseCell + vec2(float(dx), float(dy));\r
      if (nc.x < 0.0 || nc.x >= grid.x || nc.y < 0.0 || nc.y >= grid.y) continue;\r
      vec3 r3 = hash32(nc + 17.3);\r
      if (r3.x < 0.08) continue;\r
      float speed = r3.y > 0.65 ? 2.0 : 1.0;\r
      float ph = r3.z * 2.0 * PI;\r
      float zShift = (r3.x - 0.5) * 0.35;\r
      vec2 center = nc + vec2(0.24 + 0.52 * r3.y, 0.24 + 0.52 * r3.z)\r
                  + grav * zShift * grid\r
                  + vec2(0.14 * sin(ang * speed + ph), 0.14 * cos(ang * speed + ph));\r
      vec2 delta = center - guv;\r
      float dist2 = dot(delta, delta);\r
      float rad = 0.09 + 0.07 * hash12(nc + 9.1);\r
      if (dist2 > rad * rad * 8.0) continue;\r
      float spot = exp(-dist2 / (2.0 * rad * rad));\r
      vec3 rn = hash32(nc * 3.17 + 41.0) * 2.0 - 1.0;\r
      rn.z = abs(rn.z) + 0.35;\r
      vec3 nWorld = normalize(u_R * normalize(rn));\r
      float spec = pow(clamp(abs(dot(nWorld, halfVec)), 0.0, 1.0), 34.0);\r
      float diff = 0.22 + 0.78 * clamp(abs(dot(nWorld, lightDir)), 0.0, 1.0);\r
      float br = diff * 0.36 + spec * 1.80;\r
      acc += spot * pickSeqCol(r3.y) * br * 1.15;\r
    }\r
  }\r
  return acc;\r
}\r
\r
vec4 evalBespokeMotif(vec2 dp, float sizePx, float rotAngle, float tumblePhase, float seedId, float isSubBubble) {\r
  float cR = cos(rotAngle);\r
  float sR = sin(rotAngle);\r
  vec2 rp = vec2(dp.x * cR + dp.y * sR, -dp.x * sR + dp.y * cR);\r
  float foreshorten = 0.48 + 0.52 * abs(cos(tumblePhase));\r
  rp.y /= max(0.35, foreshorten);\r
\r
  float aa = max(1.0, sizePx * 0.095);\r
  float fillA = 0.0;\r
  float rimGlow = 0.0;\r
  float gradT = 0.5;\r
\r
  if (u_motifKind == 0) {\r
    if (isSubBubble > 0.5) {\r
      float r = length(rp);\r
      float rad = sizePx * 0.58;\r
      float ring = exp(-pow((r - rad) / max(1.1, sizePx * 0.14), 2.0));\r
      vec2 hiD = rp - vec2(-rad * 0.38, -rad * 0.38);\r
      float hi = exp(-dot(hiD, hiD) / max(1.0, pow(rad * 0.28, 2.0)));\r
      fillA = clamp(ring * 0.72 + hi * 0.85, 0.0, 1.0);\r
      rimGlow = hi * 0.9;\r
      gradT = 0.25 + 0.75 * hi;\r
    } else {\r
      float x = rp.x / max(sizePx * 1.15, 1.0);\r
      if (abs(x) <= 1.05) {\r
        float y = rp.y / max(sizePx * 0.38, 1.0) - 0.34 * (x * x);\r
        float profile = max(0.0, 1.0 - x * x);\r
        float d = (abs(y) - profile) * sizePx * 0.38;\r
        fillA = 1.0 - smoothstep(-aa, aa, d);\r
        rimGlow = exp(-(y * y) / 0.032) * profile * 0.55;\r
        gradT = clamp(0.5 + 0.5 * x, 0.0, 1.0);\r
      }\r
    }\r
  } else if (u_motifKind == 1) {\r
    vec2 q = abs(rp) / max(sizePx * 0.96, 1.0);\r
    if (q.x < 1.25 && q.y < 1.25) {\r
      float ast = pow(max(q.x, 1e-4), 0.56) + pow(max(q.y, 1e-4), 0.56);\r
      float d = (ast - 1.0) * sizePx * 0.75;\r
      fillA = 1.0 - smoothstep(-aa, aa, d);\r
      rimGlow = exp(-dot(q, q) * 9.0) * 0.65;\r
      gradT = clamp(0.5 + 0.5 * (rp.x - rp.y) / max(sizePx, 1.0), 0.0, 1.0);\r
    }\r
  } else if (u_motifKind == 2) {\r
    float x = rp.x / max(sizePx * 1.12, 1.0);\r
    if (abs(x) <= 1.08) {\r
      float y = rp.y / max(sizePx * 0.44, 1.0);\r
      float w = clamp(1.0 - x * x, 0.0, 1.0) * (0.64 + 0.36 * sin((x + 1.0) * 1.35)) * (1.0 - 0.14 * exp(-pow((x - 0.92) / 0.22, 2.0)));\r
      float d = (abs(y) - w) * sizePx * 0.44;\r
      fillA = 1.0 - smoothstep(-aa, aa, d);\r
      rimGlow = exp(-(y * y) / 0.045) * w * 0.35;\r
      gradT = clamp(0.5 + 0.5 * x, 0.0, 1.0);\r
    }\r
  } else if (u_motifKind == 3) {\r
    vec2 q = vec2(abs(rp.x) / max(sizePx * 1.15, 1.0), abs(rp.y) / max(sizePx * 0.45, 1.0));\r
    float d = (q.x + q.y - 1.0) * sizePx * 0.45;\r
    fillA = 1.0 - smoothstep(-aa, aa, d);\r
    rimGlow = exp(-dot(q, q) * 5.0) * 0.75;\r
    gradT = clamp(q.x, 0.0, 1.0);\r
  } else {\r
    float r = length(rp);\r
    if (r < sizePx * 1.15) {\r
      float safeX = (abs(rp.x) + abs(rp.y) < 1e-4) ? 1.0 : rp.x;\r
      float a6 = mod(atan(rp.y, safeX) + PI / 6.0, PI / 3.0) - PI / 6.0;\r
      vec2 p6 = r * vec2(cos(a6), abs(sin(a6)));\r
      float arm = max(p6.x - sizePx, p6.y - sizePx * 0.11);\r
      float barb = max(abs(p6.x - 0.55 * sizePx - p6.y * 0.7) - sizePx * 0.08, p6.y - 0.38 * sizePx);\r
      float d = min(arm, barb);\r
      fillA = 1.0 - smoothstep(-aa, aa, d);\r
      rimGlow = exp(-(r * r) / max(1.0, pow(sizePx * 0.25, 2.0))) * 0.6;\r
      gradT = clamp(r / max(sizePx, 1.0), 0.0, 1.0);\r
    }\r
  }\r
\r
  vec3 baseCol = mix(u_partCol1, u_partCol2, gradT);\r
  float shimmer = 0.72 + 0.28 * sin(u_time * 2.0 + seedId * 3.1 + tumblePhase);\r
  vec3 col = clamp(baseCol * (0.85 + 0.35 * shimmer) + vec3(0.98, 0.98, 1.0) * rimGlow * 0.42, 0.0, 1.0);\r
  return vec4(col, fillA);\r
}\r
\r
vec2 charHit(vec3 oLoc, vec3 dLoc, float cw, float ch, float pullLift, out float hit) {\r
  float liveBreath = 0.004 * cw * sin(u_time * 1.4);\r
  float zMidBase = mix(-0.022, -0.004, u_popAmt) * cw + 0.038 * pullLift * cw + liveBreath;\r
  float zMidAmp = mix(0.036, 0.070, u_popAmt) * cw * u_depthGain + 0.024 * pullLift * cw;\r
  float zStart = zMidBase + zMidAmp;\r
  float dzStep = -zMidAmp / 10.0;\r
  float zLo = zMidBase;\r
  float zHi = zStart;\r
  hit = 0.0;\r
  for (int i = 0; i <= 10; i++) {\r
    float zTest = zStart + float(i) * dzStep;\r
    vec2 ut = applyCharPullUV(planeUV(zTest, oLoc, dLoc, cw, ch));\r
    // thin shell instead of a solid extrusion: a ray that slips past the edge does not hit the side wall,\r
    // which would smear the edge colour sideways (worst on fingers held out in front of the card)\r
    float zS = zMidBase + mapAt(ut).r * zMidAmp;\r
    if (hit < 0.5 && zTest <= zS && zTest >= zS + 1.6 * dzStep && midAt(ut).a > 0.14) {\r
      hit = 1.0;\r
      zLo = zTest;\r
      zHi = zTest - dzStep;\r
    }\r
  }\r
  if (hit > 0.5) {\r
    for (int b = 0; b < 4; b++) {\r
      float zMidB = 0.5 * (zLo + zHi);\r
      vec2 ut = applyCharPullUV(planeUV(zMidB, oLoc, dLoc, cw, ch));\r
      if (zMidB <= zMidBase + mapAt(ut).r * zMidAmp && midAt(ut).a > 0.14) zLo = zMidB;\r
      else zHi = zMidB;\r
    }\r
  }\r
  return applyCharPullUV(planeUV(0.5 * (zLo + zHi), oLoc, dLoc, cw, ch));\r
}\r
\r
void main() {\r
  float cw = u_cardSize.x * u_cardScale;\r
  float ch = u_cardSize.y * u_cardScale;\r
  float cornerR = 0.045 * cw;\r
  float tNorm = u_time / (2.0 * PI);\r
  float cyc = fract(tNorm);\r
  float pullLift = max(0.0, u_popPull);\r
\r
  vec2 pxBase = vec2(gl_FragCoord.x - 0.5 * u_res.x, (u_res.y - gl_FragCoord.y) - 0.5 * u_res.y);\r
  vec2 radNorm = pxBase / (u_res * 0.62);\r
  float vig = clamp(1.0 - 0.62 * pow(length(radNorm), 1.55), 0.08, 1.0);\r
  vec2 spotUV = vec2(pxBase.x / max(u_res.x * 0.44, 1.0), (pxBase.y + u_res.y * 0.30) / max(u_res.y * 0.72, 1.0));\r
  float overheadCone = exp(-dot(spotUV, spotUV) * 1.55);\r
  vec3 studioNeutral = mix(vec3(0.026, 0.028, 0.036), vec3(0.072, 0.078, 0.092), clamp(0.42 * vig + 0.58 * overheadCone, 0.0, 1.0));\r
  vec3 studioWhisper = u_studioCol * (0.14 + 0.24 * overheadCone) + u_auraCol * (0.03 * overheadCone);\r
  vec3 bgStudio = clamp(studioNeutral + studioWhisper, 0.0, 1.0);\r
  float floorSheen = exp(-pow((pxBase.y - u_res.y * 0.34) / max(u_res.y * 0.20, 1.0), 2.0)) * 0.040;\r
  vec3 bgObsidian = mix(vec3(0.008, 0.009, 0.012), vec3(0.024, 0.026, 0.032), clamp(0.45 * vig + 0.55 * overheadCone, 0.0, 1.0)) + vec3(floorSheen * 0.55);\r
  vec3 bgGallery = mix(vec3(0.872, 0.884, 0.906), vec3(0.960, 0.964, 0.974), clamp(0.32 * vig + 0.68 * overheadCone, 0.0, 1.0));\r
  vec3 backdrop = u_bgMode == 2 ? bgGallery : (u_bgMode == 1 ? bgObsidian : bgStudio);\r
\r
  float shCy = 0.5 * ch + 0.095 * cw;\r
  vec2 shRad = vec2(cw * 0.44, 0.056 * cw);\r
  vec2 shDelta = vec2(pxBase.x + u_yaw * (cw / 510.0) * 1.4, pxBase.y - shCy) / shRad;\r
  float shD2 = dot(shDelta, shDelta);\r
  float groundSh = (exp(-shD2 * 2.2) * 0.62 + exp(-shD2 * 0.72) * 0.38) * (u_bgMode == 2 ? 0.25 : 0.64);\r
\r
  vec2 auraDelta = vec2(pxBase.x / (cw * 0.60), (pxBase.y - u_hoverY) / (ch * 0.56));\r
  float auraPulse = 0.82 + 0.18 * sin(2.0 * u_time);\r
  float aura = exp(-dot(auraDelta, auraDelta) / 0.62) * (0.14 + 0.08 * pullLift) * auraPulse;\r
  vec3 canvasCol = backdrop * (1.0 - groundSh) + u_auraCol * aura * (u_bgMode == 2 ? 0.0 : (u_bgMode == 1 ? 0.40 : 1.0));\r
\r
  bool insideBox = abs(pxBase.x) <= cw * 0.80 && abs(pxBase.y - u_hoverY) <= ch * 0.80;\r
  if (insideBox) {\r
    vec3 lightDir = normalize(vec3(\r
      0.36 * cos(u_time) - 0.25 * sin(u_time) + 0.28 * sin(radians(u_yaw)),\r
      -0.42 + 0.14 * sin(2.0 * u_time) - 0.20 * sin(radians(u_pitch)),\r
      0.84\r
    ));\r
    vec3 lightLoc = normalize(u_RT * lightDir);\r
    vec3 halfCam = normalize(lightDir + vec3(0.0, 0.0, 1.0));\r
    vec3 dCam = normalize(vec3(pxBase.x, pxBase.y, -u_dCam));\r
    vec3 oLoc = u_RT * vec3(0.0, -u_hoverY, u_dCam);\r
    vec3 dLoc = u_RT * dCam;\r
    float invDlz = 1.0 / (abs(dLoc.z) < 1e-4 ? -1e-4 : dLoc.z);\r
\r
    float t0 = -oLoc.z * invDlz;\r
    vec2 p0 = oLoc.xy + t0 * dLoc.xy;\r
    float sd0 = sdRoundedBox(p0, vec2(0.5 * cw, 0.5 * ch), cornerR);\r
    float aaW = max(1.1, cw / 450.0);\r
    float frontMask = 1.0 - smoothstep(-aaW, aaW, sd0);\r
\r
    float matThick = u_materialPreset == 1 ? 1.85 : (u_materialPreset == 3 ? 1.14 : 1.0);\r
    float matHolo = u_materialPreset == 1 ? 0.35 : (u_materialPreset == 2 ? 0.85 : (u_materialPreset == 3 ? 0.65 : (u_materialPreset == 5 ? 1.45 : 1.0)));\r
    float matSand = u_materialPreset == 0 ? 1.0 : (u_materialPreset == 1 ? 0.78 : (u_materialPreset == 2 ? 0.15 : 0.0));\r
    float matSeq = u_materialPreset == 0 ? 1.0 : (u_materialPreset == 1 ? 1.85 : (u_materialPreset == 2 ? 0.30 : 0.0));\r
    float matEmboss = u_materialPreset == 1 ? 0.75 : (u_materialPreset == 2 ? 1.15 : (u_materialPreset == 3 ? 2.60 : (u_materialPreset == 5 ? 1.05 : 1.0)));\r
    float matMetal = u_materialPreset == 1 ? 0.95 : (u_materialPreset == 2 ? 1.15 : (u_materialPreset == 3 ? 1.75 : 1.05));\r
    float matPearl = u_materialPreset == 1 ? 0.65 : (u_materialPreset == 2 ? 0.75 : (u_materialPreset == 3 ? 0.35 : (u_materialPreset == 5 ? 0.90 : 1.0)));\r
    float matGlass = u_materialPreset == 1 ? 1.60 : (u_materialPreset == 2 ? 0.95 : (u_materialPreset == 3 ? 0.80 : (u_materialPreset == 5 ? 1.25 : 1.0)));\r
    bool useIceOverlay = (u_materialPreset == 2);\r
    matHolo *= u_holoGain; matSand *= u_sandGain; matSeq *= u_sandGain; matGlass *= u_glassGain;\r
\r
    vec3 litKeyCol = u_lightingPreset == 1 ? vec3(0.96, 0.99, 1.05)\r
                   : (u_lightingPreset == 2 ? vec3(1.06, 0.96, 0.82)\r
                   : (u_lightingPreset == 3 ? vec3(0.86, 0.94, 1.07) : vec3(1.0)));\r
    float litDiffBase = u_lightingPreset == 1 ? 0.76 : (u_lightingPreset == 2 ? 0.88 : (u_lightingPreset == 3 ? 0.84 : 0.90));\r
    float litDiffAmp  = u_lightingPreset == 1 ? 0.32 : (u_lightingPreset == 2 ? 0.20 : (u_lightingPreset == 3 ? 0.22 : 0.16));\r
    float litRimStr   = u_lightingPreset == 1 ? 0.48 : (u_lightingPreset == 2 ? 0.28 : (u_lightingPreset == 3 ? 0.34 : 0.14));\r
    vec3 litRimCol    = u_lightingPreset == 1 ? mix(u_auraCol, u_sandCol2, 0.45)\r
                    : (u_lightingPreset == 2 ? vec3(1.00, 0.84, 0.48)\r
                    : (u_lightingPreset == 3 ? vec3(0.58, 0.82, 1.00) : u_auraCol));\r
    float litShadowStr = u_lightingPreset == 1 ? 0.56 : (u_lightingPreset == 2 ? 0.46 : (u_lightingPreset == 3 ? 0.52 : 0.44));\r
\r
    float edgeAlpha = 0.0;\r
    vec3 edgeCol = vec3(0.0);\r
    if (frontMask < 0.995) {\r
      float thickness = 0.036 * cw * matThick;\r
      float tb = (-thickness - oLoc.z) * invDlz;\r
      float sdb = sdRoundedBox(oLoc.xy + tb * dLoc.xy, vec2(0.5 * cw, 0.5 * ch), cornerR);\r
      if (sdb <= aaW || sd0 <= aaW + thickness * 0.65) {\r
        vec2 edgeHitXY = vec2(0.0);\r
        float edgeHitS = 0.0;\r
        for (int s = 1; s <= 6; s++) {\r
          float fs = float(s) / 6.0;\r
          float sz = -thickness * fs;\r
          float ts = (sz - oLoc.z) * invDlz;\r
          vec2 ps = oLoc.xy + ts * dLoc.xy;\r
          float sds = sdRoundedBox(ps, vec2(0.5 * cw, 0.5 * ch), cornerR);\r
          float sm = 1.0 - smoothstep(-aaW, aaW, sds);\r
          float w = clamp(sm * (1.0 - edgeAlpha), 0.0, 1.0);\r
          edgeHitXY += ps * w;\r
          edgeHitS += fs * w;\r
          edgeAlpha = clamp(edgeAlpha + w, 0.0, 1.0);\r
        }\r
        if (edgeAlpha > 0.005) {\r
          vec2 nXY = sign(edgeHitXY) * smoothstep(vec2(cw * 0.42, ch * 0.42), vec2(cw * 0.5, ch * 0.5), abs(edgeHitXY));\r
          vec3 nEdge = normalize(vec3(nXY, 0.25 + 0.35 * (1.0 - edgeHitS)));\r
          vec3 hLocEdge = normalize(lightLoc - vec3(0.0, 0.0, -1.0));\r
          float ndotlE = clamp(dot(nEdge, lightLoc), 0.0, 1.0);\r
          float ndothE = clamp(dot(nEdge, hLocEdge), 0.0, 1.0);\r
          float grain = 0.88 + 0.12 * sin((edgeHitXY.x + edgeHitXY.y) * 0.55 + edgeHitS * 14.0);\r
          if (u_materialPreset == 1) {\r
            vec3 crystBase = mix(vec3(0.74, 0.82, 0.92), u_edgeSpec, 0.35);\r
            edgeCol = (crystBase * (0.48 + 0.52 * ndotlE) + vec3(0.96, 0.99, 1.0) * 1.05 * pow(ndothE, 24.0)) * (0.94 + 0.06 * grain) * (1.0 - 0.16 * edgeHitS);\r
          } else {\r
            edgeCol = (u_edgeBase * (0.45 + 0.65 * ndotlE) + u_edgeSpec * 0.85 * pow(ndothE, 18.0)) * grain * (1.0 - 0.28 * edgeHitS);\r
          }\r
        }\r
      }\r
    }\r
\r
    vec3 cardCol = vec3(0.0);\r
    if (frontMask > 0.004) {\r
      vec3 vLoc = -dLoc;\r
      vec3 hLoc = normalize(vLoc + lightLoc);\r
      vec2 ug = planeUV(0.0, oLoc, dLoc, cw, ch);\r
      float tiltShift = 0.016 * u_yaw + 0.012 * u_pitch;\r
\r
      // LAYER 1: Embossed Cast-Metal Frame using baked fgBevel normals + ridge mask\r
      vec3 fgAccCol = vec3(0.0);\r
      float fgAccA = 0.0;\r
      for (int fi = 0; fi < 2; fi++) {\r
        float zf = (fi == 0 ? 0.006 : 0.012) * cw;\r
        vec2 uf = planeUV(zf, oLoc, dLoc, cw, ch);\r
        float inFg = step(0.0, uf.x) * step(uf.x, 1.0) * step(0.0, uf.y) * step(uf.y, 1.0);\r
        vec2 ufc = clamp(uf, 0.0, 1.0);\r
        vec4 fgS = texture2D(u_fg, ufc);\r
        float fa = fgS.a * inFg;\r
        if (fa > 0.005) {\r
          vec3 fBev = texture2D(u_spec, ufc).rgb;\r
          if (fi == 1) fa *= smoothstep(0.18, 0.45, fBev.r);\r
          vec2 fNxy = fBev.gb * 2.0 - 1.0;\r
          vec3 fn = normalize(vec3(fNxy, sqrt(max(0.08, 1.0 - dot(fNxy, fNxy)))));\r
          float fNdotL = clamp(dot(fn, lightLoc), 0.0, 1.0);\r
          float fNdotH = clamp(dot(fn, hLoc), 0.0, 1.0);\r
          vec3 iridFg = spectral(uf.x * 0.8 + uf.y * 1.1 + 0.022 * u_yaw + 0.015 * u_pitch);\r
          vec3 sheenTint = 0.62 * u_metalTint + 0.22 * u_edgeSpec + 0.16 * iridFg;\r
          vec3 fCol = fgS.rgb * (0.76 + 0.24 * fNdotL) + sheenTint * 0.48 * pow(fNdotH, 16.0);\r
          fCol = mix(fCol, 0.85 + (fCol - 0.85) / (1.0 + 1.5 * max(fCol - 0.85, 0.0)), step(0.85, fCol));\r
          if (fi == 0) fCol *= 0.86;\r
          fgAccCol = mix(fgAccCol, clamp(fCol, 0.0, 1.0), fa);\r
          fgAccA = clamp(fgAccA + fa * (1.0 - fgAccA), 0.0, 1.0);\r
        }\r
      }\r
\r
      // LAYER 2: Interactive Spring Pull-Out 3D Subject (u_mid)\r
      vec3 mLit = vec3(0.0);\r
      float mA = 0.0;\r
      float boM = 0.0;\r
      float pullBreak = 0.0;\r
      if (fgAccA < 0.99 || u_breakoutOn == 1 || pullLift > 0.03) {\r
        float liveBreath = 0.004 * cw * sin(u_time * 1.4);\r
        float zMidBase = mix(-0.022, -0.004, u_popAmt) * cw + 0.038 * pullLift * cw + liveBreath;\r
        float zMidAmp = mix(0.036, 0.070, u_popAmt) * cw * u_depthGain + 0.024 * pullLift * cw;\r
        float hitF = 0.0;\r
        vec2 um = charHit(oLoc, dLoc, cw, ch, pullLift, hitF);\r
        bool hitFound = hitF > 0.5;\r
\r
        if (hitFound) {\r
          float inMid = inChar(um);\r
          vec2 umc = um;\r
          vec4 midTex = midAt(umc);\r
          mA = midTex.a * inMid;\r
          if (mA > 0.005) {\r
            vec2 dEps = vec2(1.0 / 192.0, 1.0 / 256.0);\r
            float dC = mapAt(umc).r;\r
            float dX = mapAt(umc + vec2(dEps.x, 0.0)).r;\r
            float dY = mapAt(umc + vec2(0.0, dEps.y)).r;\r
            vec2 mNxy = clamp(vec2((dC - dX) * 4.5, (dC - dY) * 4.5), -0.84, 0.84);\r
            vec3 mNorm = normalize(vec3(mNxy, sqrt(max(0.08, 1.0 - dot(mNxy, mNxy)))));\r
            float mMetal = 0.18;\r
\r
            float halfLambert = clamp(0.5 * dot(mNorm, lightLoc) + 0.5, 0.0, 1.0);\r
            float diffGain = litDiffBase + litDiffAmp * halfLambert;\r
            float ndoth = clamp(dot(mNorm, hLoc), 0.0, 1.0);\r
            float ndotv = clamp(dot(mNorm, vLoc), 0.0, 1.0);\r
\r
            float metalSpec = pow(ndoth, 28.0) * mMetal * 0.78 * matMetal;\r
            float metalBrushed = (0.5 + 0.5 * sin((um.x * 95.0 - um.y * 35.0) * PI + u_yaw * 0.1)) * mMetal * 0.14 * matMetal;\r
            float sarEmboss = clamp(0.42 + 0.58 * dot(mNxy, lightLoc.xy), 0.0, 1.0) * smoothstep(0.12, 0.72, mMetal + 0.25) * 0.16 * matEmboss;\r
            float fresnel = pow(1.0 - ndotv, 3.2);\r
            vec3 pearlRim = spectral(um.x + um.y + 0.015 * u_yaw) * (fresnel * 0.22 * matPearl) * 0.55;\r
            vec3 litRim = litRimCol * (fresnel * (litRimStr + 0.22 * pullLift));\r
\r
            mLit = midTex.rgb * (diffGain * litKeyCol)\r
                 + u_metalTint * (metalSpec + metalBrushed)\r
                 + vec3(sarEmboss)\r
                 + pearlRim\r
                 + litRim;\r
            mLit = mix(mLit, 0.85 + (mLit - 0.85) / (1.0 + 1.4 * max(mLit - 0.85, 0.0)), step(0.85, mLit));\r
\r
            vec2 ufSh = planeUV(0.009 * cw, oLoc, dLoc, cw, ch) + lightLoc.xy * 0.018;\r
            float fgShA = texture2D(u_fg, clamp(ufSh, 0.0, 1.0)).a * step(0.0, ufSh.x) * step(ufSh.x, 1.0) * step(0.0, ufSh.y) * step(ufSh.y, 1.0);\r
            if (u_breakoutOn == 1) boM = mapAt(umc).g;\r
            pullBreak = smoothstep(0.84, 0.66, umc.y) * smoothstep(0.06, 0.42, pullLift);\r
            float topOcclusion = max(boM, pullBreak);\r
            mLit *= (1.0 - 0.18 * fgShA * (1.0 - topOcclusion));\r
          }\r
        }\r
      }\r
\r
      // LAYER 3: Deep Background + Holo Foil + Inner Motifs + Quicksand Streams + 3D Sequins + Dynamic Pull Shadow\r
      vec3 bgWithSand = vec3(0.0);\r
      if (fgAccA < 0.99 && mA < 0.985) {\r
        vec2 ub = planeUV(-0.082 * cw, oLoc, dLoc, cw, ch);\r
        vec2 ubOs = clamp(vec2(0.5) + (ub - 0.5) / 1.07, 0.0, 1.0);\r
        vec3 bgCol = texture2D(u_bg, ubOs).rgb;\r
        float rHoloMask = max(0.30, mapAt(ubOs).b);\r
        vec3 holoPatBg = evalHoloPattern(ubOs, u_holoPattern, tiltShift, halfCam, ch / cw);\r
        vec3 bgLit = bgCol + holoPatBg * (rHoloMask * 0.52 * matHolo);\r
        if (useIceOverlay && u_holoPattern != 3) {\r
          bgLit += evalCrackedIce(ubOs, halfCam, tiltShift) * (rHoloMask * 0.42 * u_holoGain);\r
        }\r
\r
        if (u_motifKind >= 0) {\r
          vec2 udMotif = planeUV(-0.044 * cw, oLoc, dLoc, cw, ch);\r
          for (int db = 0; db < 2; db++) {\r
            float fdb = float(db);\r
            float dirX = u_motifKind == 2 ? -1.0 : (u_motifKind == 1 ? 1.0 : 0.0);\r
            float dirY = (u_motifKind == 0 || u_motifKind == 3) ? -1.0 : 1.0;\r
            vec2 posUv = vec2(\r
              0.12 + 0.76 * fract(hash12(vec2(fdb, 11.3)) + tNorm * dirX + ((u_motifKind == 0 || u_motifKind == 3) ? 0.03 * sin(u_time + fdb * 2.0) : 0.0)),\r
              0.12 + 0.76 * fract(hash12(vec2(fdb, 23.7)) + tNorm * dirY)\r
            );\r
            vec2 dpUv = (udMotif - posUv) * vec2(cw, ch);\r
            float sz = (0.014 + 0.005 * hash12(vec2(fdb, 3.1))) * cw;\r
            if (abs(dpUv.x) < sz * 2.2 && abs(dpUv.y) < sz * 2.2) {\r
              float rotA = hash12(vec2(fdb, 5.2)) * 6.283 + u_time * (db == 0 ? 1.0 : -1.0);\r
              vec4 mRes = evalBespokeMotif(dpUv, sz, rotA, u_time + fdb * 1.7, fdb, 0.0);\r
              bgLit = mix(bgLit, mRes.rgb, mRes.a * 0.72);\r
            }\r
          }\r
        }\r
\r
        vec2 us1 = planeUV(-0.058 * cw, oLoc, dLoc, cw, ch);\r
        vec3 sandStreams = vec3(0.0);\r
        if (matSand > 0.01) {\r
          vec2 us2 = planeUV(-0.036 * cw, oLoc, dLoc, cw, ch);\r
          vec2 grav = vec2(0.028 * sin(radians(u_yaw)), 0.022 * sin(radians(u_pitch))) + u_gyroVel * 0.018 + u_charPull * 0.45;\r
          float f1 = sin((us1.x + grav.x) * 18.0 + us1.y * 9.0 + u_time) * cos((us1.y + grav.y) * 14.0 - us1.x * 7.0 - u_time);\r
          float silk1 = pow(clamp(0.5 + 0.5 * f1, 0.0, 1.0), 3.2) * (0.4 + 0.6 * rHoloMask);\r
          float f2 = sin((us2.x - grav.x * 1.3) * 24.0 - us2.y * 13.0 - 2.0 * u_time) * cos((us2.y + grav.y * 1.2) * 19.0 + us2.x * 11.0 + u_time);\r
          float silk2 = pow(clamp(0.5 + 0.5 * f2, 0.0, 1.0), 3.6) * (0.35 + 0.65 * rHoloMask);\r
          sandStreams = (silk1 * u_sandCol1 * 0.24 + silk2 * u_sandCol2 * 0.22) * matSand;\r
        }\r
\r
        vec3 seq = vec3(0.0);\r
        if (matSeq > 0.01) {\r
          vec2 seqGrid = u_materialPreset == 1 ? vec2(17.0, 22.0) : vec2(14.0, 18.0);\r
          seq = evalQuicksandSequins(us1, seqGrid, lightDir, halfCam, u_time, u_gyroVel * 0.015 + u_charPull * 0.35) * (0.85 * matSeq);\r
        }\r
        bgWithSand = bgLit + sandStreams + seq;\r
\r
        vec2 shBase = applyCharPullUV(us1) + lightLoc.xy * (0.042 + 0.036 * pullLift) * vec2(1.0, cw / ch);\r
        float inSh = step(0.0, shBase.x) * step(shBase.x, 1.0) * step(0.0, shBase.y) * step(shBase.y, 1.0);\r
        float shBlur = mapAt(clamp(shBase, 0.0, 1.0)).a * inSh;\r
        bgWithSand *= (1.0 - litShadowStr * shBlur);\r
      }\r
\r
      // LAYER 4: Composite bg -> mid -> fg -> BREAKOUT & PULLED SUBJECT OVER FRAME!\r
      cardCol = mix(bgWithSand, clamp(mLit, 0.0, 1.0), mA);\r
      cardCol = mix(cardCol, fgAccCol, fgAccA);\r
      float effBo = max(boM, pullBreak);\r
      if (u_breakoutOn == 1 || pullLift > 0.03) {\r
        vec2 ubo = clamp(applyCharPullUV(ug) + lightLoc.xy * (0.014 + 0.018 * pullLift), 0.0, 1.0);\r
        float boSh = mapAt(ubo).a * max(mapAt(ubo).g, smoothstep(0.06, 0.45, pullLift));\r
        cardCol *= 1.0 - 0.38 * boSh * fgAccA * (1.0 - mA * effBo);\r
        cardCol = mix(cardCol, clamp(mLit, 0.0, 1.0), mA * effBo);\r
      }\r
\r
      vec3 preLam = cardCol;\r
      float handEdge = mA * effBo * smoothstep(-0.10 * cw, -0.004 * cw, sd0);\r
      // LAYER 5: Face-protected Top Holo Lamination + Craft Coat\r
      vec2 ugC = clamp(ug, 0.0, 1.0);\r
      vec2 fCenC = 0.5 * (u_faceLock.xy + u_faceLock.zw);\r
      vec2 fRadC = max(0.5 * (u_faceLock.zw - u_faceLock.xy), vec2(0.08));\r
      float faceProtect = smoothstep(0.66, 1.38, length((ugC - fCenC) / fRadC));\r
      float sweepU = 0.62 + 0.78 * sin(u_time);\r
      float bandD = (ug.x * 0.72 + ug.y * 0.52) - sweepU;\r
      float broadSweep = 0.28 + 0.72 * exp(-(bandD * bandD) / 0.14);\r
\r
      float topHoloBase = u_materialPreset == 5 ? 0.44 : (u_materialPreset == 1 ? 0.12 : (u_materialPreset == 3 ? 0.16 : 0.28));\r
      vec3 topHoloRgb = evalHoloPattern(ugC, u_holoPattern, tiltShift, halfCam, ch / cw);\r
      float topHoloAmt = topHoloBase * faceProtect * broadSweep * u_holoGain;\r
      cardCol += topHoloRgb * topHoloAmt * (1.0 - 0.52 * cardCol);\r
\r
      if (u_materialPreset == 1) {\r
        float innerGlass = smoothstep(-15.0, -1.2, sd0) * (1.0 - smoothstep(-1.5, 0.5, sd0));\r
        vec3 prismRim = mix(vec3(0.92, 0.97, 1.0), spectral(ug.x * 2.0 + ug.y * 2.0 + tiltShift * 2.5), 0.38);\r
        cardCol += prismRim * innerGlass * (0.28 + 0.35 * broadSweep);\r
        vec2 uFront = planeUV(0.015 * cw, oLoc, dLoc, cw, ch);\r
        vec3 frontGlitter = evalQuicksandSequins(uFront, vec2(11.0, 15.0), lightDir, halfCam, u_time + 1.4, u_gyroVel * 0.018);\r
        cardCol += frontGlitter * (0.62 * faceProtect * u_sandGain);\r
      } else if (u_materialPreset == 2) {\r
        vec3 iceTop = evalCrackedIce(ugC, halfCam, tiltShift);\r
        float iceAmt = (0.32 + 0.16 * (1.0 - mA)) * faceProtect * u_holoGain;\r
        cardCol += iceTop * iceAmt * (1.0 - 0.56 * cardCol);\r
      } else if (u_materialPreset == 3) {\r
        float dTop = mapAt(ugC).r;\r
        float lumaTop = dot(cardCol, vec3(0.299, 0.587, 0.114));\r
        float ridgeWave = sin(dTop * 130.0 + (ugC.x * 20.0 - ugC.y * 16.0) + lumaTop * 14.0 + u_yaw * 0.14);\r
        float etchLine = pow(0.5 + 0.5 * ridgeWave, 5.0);\r
        vec3 foilCol = mix(u_metalTint, u_edgeSpec, 0.45);\r
        cardCol += foilCol * (etchLine * faceProtect * (0.22 + 0.44 * broadSweep) * u_holoGain);\r
      }\r
\r
      float glassBand = exp(-(bandD * bandD) / 0.0085) * 0.11 + exp(-(bandD * bandD) / 0.0009) * 0.13;\r
      if (u_materialPreset == 1) {\r
        float bandD2 = (ug.x * 0.72 + ug.y * 0.52) - (sweepU - 0.24);\r
        glassBand += exp(-(bandD2 * bandD2) / 0.0022) * 0.14;\r
      }\r
      vec2 spotC = vec2(0.5 + 0.28 * sin(u_time), 0.44 + 0.22 * cos(2.0 * u_time));\r
      vec2 spotD = (ug - spotC) * vec2(1.0, ch / cw);\r
      float spotlight = exp(-dot(spotD, spotD) / 0.16) * 0.08;\r
      float bevelRim = smoothstep(-4.5, -0.5, sd0) * (0.09 + 0.20 * max(0.0, sin(u_time) * (ug.x - 0.5) * 2.0 + 0.5));\r
      vec3 sheenCol = vec3(0.92, 0.96, 1.0) * ((glassBand + spotlight + bevelRim) * matGlass);\r
      cardCol = clamp(cardCol + sheenCol * (1.0 - 0.72 * cardCol), 0.0, 1.0);\r
      cardCol = mix(cardCol, preLam, handEdge);\r
    }\r
\r
    float totalCardA = clamp(frontMask + edgeAlpha * (1.0 - frontMask), 0.0, 1.0);\r
    vec3 totalCardCol = mix(edgeCol, cardCol, frontMask);\r
\r
    // LAYER 6: 15x 3D Spatial Cross-Star Glints & Prop/Staff Tip Flare\r
    if (totalCardA > 0.005) {\r
      float sweepU = 0.62 + 0.78 * sin(u_time);\r
      for (int i = 0; i < 15; i++) {\r
        if (i >= u_glintCount) break;\r
        vec4 g = u_glints[i];\r
        float zg = g.w < 0.0 ? -0.082 * cw : (g.w > 0.5 ? 0.012 * cw : 0.016 * cw);\r
        float compG = (u_dCam - zg) / u_dCam;\r
        vec3 gLoc = vec3((g.x - 0.5) * cw * compG, (g.y - 0.5) * ch * compG, zg);\r
        vec3 gCam = u_R * gLoc;\r
        vec2 gPx = vec2(gCam.x, gCam.y + u_hoverY) * (u_dCam / (u_dCam - gCam.z));\r
        float arm = g.z * cw;\r
        vec2 d = pxBase - gPx;\r
        if (abs(d.x) < arm * 1.4 && abs(d.y) < arm * 1.4) {\r
          float distBand = abs((g.x * 0.72 + g.y * 0.52) - sweepU);\r
          float sweepTrig = exp(-(distBand * distBand) / 0.018);\r
          float twinkle = 0.25 + 0.75 * (0.5 + 0.5 * sin(2.0 * u_time + abs(g.w) * 6.283));\r
          float glintCap = u_propEnabled == 1 ? 0.92 : 1.35;\r
          float inten = min(glintCap, (u_propEnabled == 1 ? 0.20 : 0.28) * twinkle + (u_propEnabled == 1 ? 0.68 : 1.05) * sweepTrig);\r
          float curArm = arm * (0.65 + 0.55 * sweepTrig);\r
          float sig = max(1.1, curArm * 0.045);\r
          float ah = exp(-(d.y * d.y) / (2.0 * sig * sig)) * exp(-abs(d.x) / (curArm * 0.36));\r
          float av = exp(-(d.x * d.x) / (2.0 * sig * sig)) * exp(-abs(d.y) / (curArm * 0.36));\r
          float core = exp(-dot(d, d) / (2.0 * pow(curArm * 0.14, 2.0)));\r
          vec3 tint = g.w < 0.0 ? vec3(0.82, 0.95, 1.0) : vec3(1.0, 0.96, 0.86);\r
          totalCardCol += clamp((ah + av + core * 1.1) * inten * u_glintGain, 0.0, glintCap) * tint * totalCardA;\r
        }\r
      }\r
      canvasCol = mix(canvasCol, clamp(totalCardCol, 0.0, 1.0), totalCardA * u_fade);\r
\r
      if (u_propEnabled == 1) {\r
        float fLife = (cyc - 0.43) / 0.22;\r
        if (fLife > 0.0 && fLife < 1.0) {\r
          float zf = 0.018 * cw;\r
          float compF = (u_dCam - zf) / u_dCam;\r
          vec3 fLoc = vec3((u_propTip.x - 0.5) * cw * compF, (u_propTip.y - 0.5) * ch * compF, zf);\r
          vec3 fCam = u_R * fLoc;\r
          vec2 fPx = vec2(fCam.x, fCam.y + u_hoverY) * (u_dCam / (u_dCam - fCam.z));\r
          vec2 df = pxBase - fPx;\r
          float distF = length(df);\r
          if (distF < 0.16 * cw) {\r
            float fadeIn = smoothstep(0.0, 0.10, fLife);\r
            float fadeOut = pow(1.0 - fLife, 1.75);\r
            float ringStr = fadeIn * fadeOut * u_propGain;\r
            float curR = (0.014 + 0.105 * pow(fLife, 0.58)) * cw;\r
            float ringW = max(1.1, cw * 0.0018);\r
            float safeDfX = (abs(df.x) + abs(df.y) < 1e-4) ? 1.0 : df.x;\r
            float ang = atan(df.y, safeDfX);\r
            float arcMod = 0.70 + 0.30 * sin(ang * 2.0 + 0.65 + u_time);\r
            float ring = exp(-pow((distF - curR) / ringW, 2.0)) * arcMod * ringStr * 0.62;\r
            float flareEnv = fadeIn * pow(1.0 - fLife, 2.05) * u_propGain;\r
            float cArm = (0.052 + 0.075 * (1.0 - fLife)) * cw;\r
            float cSig = max(0.85, cArm * 0.022);\r
            float needleH = exp(-(df.y * df.y) / (2.0 * cSig * cSig)) * exp(-abs(df.x) / (cArm * 0.44));\r
            float needleV = exp(-(df.x * df.x) / (2.0 * cSig * cSig)) * exp(-abs(df.y) / (cArm * 0.44));\r
            float pinhole = exp(-dot(df, df) / (2.0 * pow(max(1.2, cArm * 0.042), 2.0)));\r
            vec3 flareTint = mix(u_propTint, vec3(1.0, 0.99, 0.96), 0.55);\r
            vec3 propAdd = ring * u_propTint + clamp(needleH + needleV + pinhole * 0.65, 0.0, 0.92) * flareTint * flareEnv * 0.94;\r
            canvasCol += propAdd * u_fade;\r
          }\r
        }\r
      }\r
    }\r
\r
    // LAYER 6B: Out-of-Border Pop-Out Character Silhouette! (extends beyond rounded edge when pulled)\r
    if (frontMask < 0.995 && (pullLift > 0.03 || u_breakoutOn == 1)) {\r
      float hitO = 0.0;\r
      vec2 uOut = charHit(oLoc, dLoc, cw, ch, pullLift, hitO);\r
      if (hitO > 0.5) {\r
        vec4 outTex = midAt(uOut);\r
        float outMask = outTex.a * max(smoothstep(0.84, 0.68, uOut.y) * smoothstep(0.03, 0.24, pullLift), u_breakoutOn == 1 ? mapAt(uOut).g : 0.0);\r
        if (outMask > 0.01) {\r
          vec2 dEpsO = vec2(1.0 / 192.0, 1.0 / 256.0);\r
          float dCO = mapAt(uOut).r;\r
          float dXO = mapAt(uOut + vec2(dEpsO.x, 0.0)).r;\r
          float dYO = mapAt(uOut + vec2(0.0, dEpsO.y)).r;\r
          vec2 oNxy = clamp(vec2((dCO - dXO) * 4.5, (dCO - dYO) * 4.5), -0.84, 0.84);\r
          vec3 oNorm = normalize(vec3(oNxy, sqrt(max(0.08, 1.0 - dot(oNxy, oNxy)))));\r
          float oHL = clamp(0.5 * dot(oNorm, lightLoc) + 0.5, 0.0, 1.0);\r
          float oDiff = litDiffBase + litDiffAmp * oHL;\r
          vec3 oH = normalize(-dLoc + lightLoc);\r
          float oNdh = clamp(dot(oNorm, oH), 0.0, 1.0);\r
          float oNdv = clamp(dot(oNorm, -dLoc), 0.0, 1.0);\r
          float oMet = 0.18;\r
          float oFr = pow(1.0 - oNdv, 3.2);\r
          vec3 outLit = outTex.rgb * (oDiff * litKeyCol)\r
            + u_metalTint * (pow(oNdh, 28.0) * oMet * 0.78 * matMetal + (0.5 + 0.5 * sin((uOut.x * 95.0 - uOut.y * 35.0) * PI + u_yaw * 0.1)) * oMet * 0.14 * matMetal)\r
            + vec3(clamp(0.42 + 0.58 * dot(oNxy, lightLoc.xy), 0.0, 1.0) * smoothstep(0.12, 0.72, oMet + 0.25) * 0.16 * matEmboss)\r
            + spectral(uOut.x + uOut.y + 0.015 * u_yaw) * (oFr * 0.22 * matPearl) * 0.55\r
            + litRimCol * (oFr * (litRimStr + 0.22 * pullLift));\r
          outLit = mix(outLit, 0.85 + (outLit - 0.85) / (1.0 + 1.4 * max(outLit - 0.85, 0.0)), step(0.85, outLit));\r
          outLit = clamp(outLit, 0.0, 1.0);\r
          canvasCol = mix(canvasCol, outLit, outMask * clamp((1.0 - frontMask) * 4.0, 0.0, 1.0) * u_fade);\r
        }\r
      }\r
    }\r
  }\r
\r
  // LAYER 7: 4x Bespoke Floating Motifs IN FRONT OF THE GLASS (+0.024 * cw)\r
  if (u_motifKind >= 0 && u_fade > 0.1) {\r
    for (int fp = 0; fp < 4; fp++) {\r
      float ffp = float(fp);\r
      float isBubble = (u_motifKind == 0 && fp >= 2) ? 1.0 : 0.0;\r
      float dirX = u_motifKind == 2 ? -1.0 : (u_motifKind == 1 ? 1.0 : 0.0);\r
      float dirY = (u_motifKind == 0 || u_motifKind == 3) ? -1.0 : 1.0;\r
      vec2 fpUv = vec2(\r
        0.08 + 0.84 * fract(hash12(vec2(ffp, 4.1)) + tNorm * dirX + ((u_motifKind == 0 || u_motifKind == 3) ? 0.035 * sin(u_time + ffp * 1.9) : 0.0)),\r
        0.08 + 0.84 * fract(hash12(vec2(ffp, 8.9)) + tNorm * dirY)\r
      );\r
      vec2 fCen = 0.5 * (u_faceLock.xy + u_faceLock.zw);\r
      vec2 fRad = max(0.5 * (u_faceLock.zw - u_faceLock.xy), vec2(0.08));\r
      float faceSafe = mix(0.14, 1.0, smoothstep(0.85, 1.55, length((fpUv - fCen) / fRad)));\r
      float zp = 0.024 * cw;\r
      float compP = (u_dCam - zp) / u_dCam;\r
      vec3 pLoc = vec3((fpUv.x - 0.5) * cw * compP, (fpUv.y - 0.5) * ch * compP, zp);\r
      vec3 pCam = u_R * pLoc;\r
      vec2 pPx = vec2(pCam.x, pCam.y + u_hoverY) * (u_dCam / (u_dCam - pCam.z));\r
      vec2 dp = pxBase - pPx;\r
      float pSize = (isBubble > 0.5 ? 0.011 : (0.016 + 0.005 * hash12(vec2(ffp, 2.3)))) * cw;\r
      if (abs(dp.x) < pSize * 2.0 && abs(dp.y) < pSize * 2.0) {\r
        float rotA = hash12(vec2(ffp, 7.1)) * 6.283 + u_time * (mod(ffp, 2.0) < 0.5 ? 1.0 : -1.0);\r
        vec4 mRes = evalBespokeMotif(dp, pSize, rotA, u_time + ffp * 2.1, ffp + 3.0, isBubble);\r
        canvasCol = mix(canvasCol, mRes.rgb, mRes.a * faceSafe * 0.90 * u_fade);\r
      }\r
    }\r
  }\r
\r
  float dither = (hash12(gl_FragCoord.xy) - 0.5) * (1.2 / 255.0);\r
  gl_FragColor = vec4(clamp(canvasCol + dither, 0.0, 1.0), 1.0);\r
}`,ht=["u_bg","u_mid","u_fg","u_map","u_spec"];function Ra(c,n){const t=c.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});if(!t)throw new Error("WebGL unavailable");const C=(u,A)=>{const N=t.createShader(u);if(!N)throw new Error("createShader failed");if(t.shaderSource(N,A),t.compileShader(N),!t.getShaderParameter(N,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(N)||"shader compile failed");return N},l=t.createProgram();if(!l)throw new Error("createProgram failed");if(t.attachShader(l,C(t.VERTEX_SHADER,"attribute vec2 a_pos;void main(){gl_Position=vec4(a_pos,0.0,1.0);}")),t.attachShader(l,C(t.FRAGMENT_SHADER,Ea)),t.linkProgram(l),!t.getProgramParameter(l,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(l)||"link failed");t.useProgram(l);const o=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);const P=t.getAttribLocation(l,"a_pos");t.enableVertexAttribArray(P),t.vertexAttribPointer(P,2,t.FLOAT,!1,0,0);const j=new Map,i=u=>(j.has(u)||j.set(u,t.getUniformLocation(l,u)),j.get(u)??null),m=(u,A)=>t.uniform3f(i(u),A[0],A[1],A[2]);m("u_edgeBase",n.edgeBase),m("u_edgeSpec",n.edgeSpec),m("u_metalTint",n.metalTint),m("u_auraCol",n.aura),m("u_sandCol1",n.sand1),m("u_sandCol2",n.sand2),m("u_studioCol",n.studio),n.sequins.forEach((u,A)=>m("u_seqCol"+A,u)),m("u_partCol1",n.part1),m("u_partCol2",n.part2),t.uniform2f(i("u_astroCenter"),n.astro[0],n.astro[1]),t.uniform1i(i("u_motifKind"),n.motif),t.uniform1i(i("u_breakoutOn"),1),t.uniform1i(i("u_propEnabled"),0),t.uniform2f(i("u_propTip"),.5,.25),m("u_propTint",n.edgeSpec),t.uniform1f(i("u_propGain"),0);const d=new Float32Array(60);n.glints.slice(0,15).forEach((u,A)=>d.set(u,A*4)),t.uniform4fv(i("u_glints[0]"),d),t.uniform1i(i("u_glintCount"),Math.min(15,n.glints.length)),t.uniform4f(i("u_charRect"),...n.charRect);const E=new Map;ht.forEach((u,A)=>{t.uniform1i(i(u),A);const N=t.createTexture();if(!N)throw new Error("createTexture failed");E.set(u,N),t.activeTexture(t.TEXTURE0+A),t.bindTexture(t.TEXTURE_2D,N),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4))}),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);const S=new Float32Array(9),k=new Float32Array(9);function ae(u,A,N){const q=Math.PI/180,Q=Math.cos(u*q),O=Math.sin(u*q),X=Math.cos(A*q),G=Math.sin(A*q),V=Math.cos(N*q),$=Math.sin(N*q),F=V*Q-$*G*O,K=-$*X,pe=V*O+$*G*Q,re=$*Q+V*G*O,Ne=V*X,Be=$*O-V*G*Q,ve=-X*O,Z=G,Se=X*Q;S.set([F,re,ve,K,Ne,Z,pe,Be,Se]),k.set([F,K,pe,re,Ne,Be,ve,Z,Se])}return{upload(u,A){const N=ht.indexOf(u);t.activeTexture(t.TEXTURE0+N),t.bindTexture(t.TEXTURE_2D,E.get(u)??null),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,A)},draw(u){const A=c.width,N=c.height,q=A*n.cardWidth,Q=q*n.aspect,O=Math.max(-1,Math.min(1,u.yaw/24));ae(u.yaw,u.pitch,1.6*O),t.viewport(0,0,A,N),ht.forEach((G,V)=>{t.activeTexture(t.TEXTURE0+V),t.bindTexture(t.TEXTURE_2D,E.get(G)??null)}),t.uniform2f(i("u_res"),A,N),t.uniform2f(i("u_cardSize"),q,Q),t.uniform1f(i("u_dCam"),3.8*q),t.uniform1f(i("u_time"),u.time),t.uniform1f(i("u_yaw"),u.yaw),t.uniform1f(i("u_pitch"),u.pitch),t.uniform1f(i("u_hoverY"),-.011*N*O),t.uniform1f(i("u_fade"),1),t.uniform1f(i("u_popAmt"),1),t.uniform1f(i("u_popPull"),u.pull),t.uniform2f(i("u_charPull"),u.pullX,u.pullY),t.uniform1f(i("u_cardScale"),u.scale),t.uniform2f(i("u_gyroVel"),0,0),t.uniform1i(i("u_holoPattern"),u.pattern),t.uniform1i(i("u_materialPreset"),u.material),t.uniform1i(i("u_bgMode"),u.bgMode),t.uniform1f(i("u_holoGain"),u.holo),t.uniform1f(i("u_glassGain"),u.glass),t.uniform1f(i("u_sandGain"),u.sand),t.uniform1f(i("u_depthGain"),u.depth),t.uniform1f(i("u_glintGain"),u.glint),t.uniform4f(i("u_faceLock"),...u.face),t.uniform2f(i("u_arm"),...u.arm),t.uniform1i(i("u_lightingPreset"),u.lighting??n.lighting),t.uniform1i(i("u_motifKind"),u.motif??n.motif);const X=u.palette??{};m("u_metalTint",X.metalTint??n.metalTint),m("u_edgeSpec",X.edgeSpec??n.edgeSpec),m("u_edgeBase",X.edgeBase??n.edgeBase),m("u_auraCol",X.aura??n.aura),m("u_sandCol1",X.sand1??n.sand1),m("u_sandCol2",X.sand2??n.sand2),m("u_partCol1",X.part1??n.part1),m("u_partCol2",X.part2??n.part2),(X.sequins??n.sequins).forEach((G,V)=>m("u_seqCol"+V,G)),t.uniformMatrix3fv(i("u_R"),!1,S),t.uniformMatrix3fv(i("u_RT"),!1,k),t.drawArrays(t.TRIANGLE_STRIP,0,4)},dispose(){var u;E.forEach(A=>t.deleteTexture(A)),t.deleteBuffer(o),t.deleteProgram(l),(u=t.getExtension("WEBGL_lose_context"))==null||u.loseContext()}}}const Ue=88,Le=110,B=824,z=1174,Te=100,Pe=50,ke=1200,Ge=1500,ee=ke/2,te=Ge/2,It="M146 110 H854 L912 168 V1226 L854 1284 H146 L88 1226 V168Z",Ft="M158 138H842L884 180V1209L840 1254H160L116 1209V180Z",{cos:at,sin:me,PI:Ta,exp:gt,min:Me,max:Ke}=Math,Ma=Ta*2;function be(c,n,t=!1){const C=document.createElement("canvas");C.width=c,C.height=n;const l=C.getContext("2d",t?{willReadFrequently:!0}:void 0);if(!l)throw new Error("2D canvas unavailable");return[C,l]}function rt(c){const n=(j,i,m,d,E)=>{const S=c.createLinearGradient(j,i,m,d);return E.forEach((k,ae)=>S.addColorStop(ae/(E.length-1),k)),S},t=(j,i,m,d=1)=>{const E=new Path2D(j);return i&&(c.fillStyle=i,c.fill(E)),m&&(c.lineWidth=d,c.strokeStyle=m,c.stroke(E)),E},C=(j,i,m,d,E,S=800,k="Arial",ae=!1,u=1/0)=>{c.save(),c.translate(i,m),ae&&c.transform(1,0,-.15,1,0,0),c.font=`${S} ${d}px ${k}`;const A=c.measureText(j).width;A>u&&(c.font=`${S} ${Math.floor(d*u/A)}px ${k}`),c.fillStyle=E,c.fillText(j,0,0),c.restore()},l=(j,i,m,d=1,E="#eeffff")=>{c.save(),c.translate(j,i),c.scale(m,m),c.globalAlpha*=d,t("M0 -1 Q.09 -.1 .72 0 Q.09 .08 0 1 Q-.09 .08 -.72 0 Q-.09 -.1 0 -1",E),c.restore()},o=(j,i,m,d)=>n(j,i,j+m,i+d,["#7b9fff","#cefaff","#8dffee","#f7f6ff","#b5a1fd","#73dbff","#fdf1ff","#f7c9fc","#7afff3","#f6ffff","#75acff"]);return{grad:n,path:t,prism:o,plate:(j,i)=>{const m=o(-130,930,1100,430);t("M89 1082L158 1151H270L314 1107H650L688 1069H852L910 1011V1227L854 1283H146L89 1227Z",m,"#efffff",3),t("M102 1113L152 1163H275L320 1118H654L692 1080H857L898 1039V1220L848 1270H152L102 1220Z",n(230,1290,699,1079,["#122c78","#0a1840","#040f31","#1b3c95"])),t("M120 1163L164 1207H212L286 1133H627L664 1170H877V1206L832 1251H168L120 1203Z",n(200,1248,760,1150,["#073899","#102461","#0f1b47"]),"#8acffc",2),t("M644 1138L700 1089H861L799 1154H663Z",m),C(i,690,1140,49,"#102352",1e3,"Arial",!0,118),C(j,296,1228,78,"#f6fdff",900,'"Microsoft YaHei",sans-serif',!0,258),C("L A N G C O R E",565,1201,17,"#9bf6ff",800),C("Nº   0 0 1    /    0 1 2",566,1231,14,"#c5dfff",700);for(let d=0;d<3;d++)l(199+28*d,1225,14-d,1,d?"#8affff":"#edff8f");for(let d=0;d<4;d++)t("M"+(746+d*20)+" 1229l22 -39h12l-22 39Z",d===0?"#aaff45":m);l(860,1141,24,.96),l(642,1124,18,.97),c.save(),c.translate(155,211),c.scale(.66,.66),t("M0 80L46 0H69L36 55L50 80ZM70 16L83 16L121 80H99L77 42L64 61L76 80H55L43 59Z",m),t("M65 62L76 80H87L71 52Z","#c2ff44"),c.restore()}}}function ja(c){const{renderer:n,actor:t,manifest:C,city:l,body:o}=c,P=p=>Object.fromEntries(C.parts.map(x=>[x.id,{visible:x.visible&&(p?x.zIndex>=11:x.zIndex===0),opacity:x.opacity}])),j=P(!1),i=P(!0),[m,d]=be(B,z,!0),[,E]=be(ee,te,!0),[S,k]=be(B,z,!0),[ae,u]=be(B,z);let A=new Uint8ClampedArray(ee*te*4);function N(p,x,L){if(d.setTransform(1,0,0,1,0,0),d.clearRect(0,0,B,z),p)d.drawImage(p,0,0,B,z);else{const{path:_,prism:H,plate:h}=rt(d);d.translate(-Ue,-Le);const U=H(-250,0,1230,780);d.fillStyle=U,d.fillRect(Ue,Le,B,z),_(It,null,"#182757",3),_("M151 124H849L898 173V1220L849 1270H151L102 1220V173Z","#05123d","#152560",4),d.save(),d.globalCompositeOperation="destination-out",_(Ft,"#000"),d.restore(),_(Ft,null,U,5);for(let J=0;J<2;J++){d.save(),J&&(d.translate(1e3,0),d.scale(-1,1)),_("M102 376V173L151 124H337L303 158H174L134 198V339Z",U),_("M107 354V176L154 130H288L276 141H167L117 192V342Z","#143b91"),_("M117 282L129 270V211L171 170H238L227 180H176L140 216V265L117 311Z","#d4faff");for(let W=0;W<6;W++)_("M105 "+(418+W*26)+"l13 -14v16l-13 14Z",W<3?"#8efffd":"#bcd4ff");d.restore()}h(x,L),d.setTransform(1,0,0,1,0,0)}E.setTransform(1,0,0,1,0,0),E.clearRect(0,0,ee,te),E.scale(.5,.5),E.translate(Te,Pe),p?(E.beginPath(),E.rect(Ue,Le+z*.79,B,z*.21),E.clip(),E.drawImage(p,Ue,Le,B,z)):rt(E).plate(x,L),A=E.getImageData(0,0,ee,te).data;const M=_=>(k.clearRect(0,0,B,z),k.filter=`blur(${_}px)`,k.drawImage(m,0,0),k.filter="none",k.getImageData(0,0,B,z).data),ne=M(2.5),b=M(7),D=d.getImageData(0,0,B,z).data,R=new Float32Array(B*z);for(let _=0;_<R.length;_++){const H=(D[_*4]*.3+D[_*4+1]*.59+D[_*4+2]*.11)/255;R[_]=ne[_*4+3]/255*(.72+.28*H)}const Y=k.createImageData(B,z),oe=Y.data;for(let _=0;_<z;_++)for(let H=0;H<B;H++){const h=_*B+H,U=R[H>0?h-1:h],J=R[H<B-1?h+1:h],W=R[_>0?h-B:h],I=R[_<z-1?h+B:h],_e=Ke(-1,Me(1,(U-J)*5)),De=Ke(-1,Me(1,(W-I)*5));oe[h*4]=Ke(0,Me(255,(b[h*4+3]-120)*2.2)),oe[h*4+1]=128+_e*127,oe[h*4+2]=128+De*127,oe[h*4+3]=255}k.putImageData(Y,0,0)}function q(p){const x=p??l;u.clearRect(0,0,B,z);const L=Ke(B/x.width,z/x.height);u.drawImage(x,(B-x.width*L)/2,(z-x.height*L)/2,x.width*L,x.height*L),p||(u.fillStyle=rt(u).grad(0,0,0,z,["#09134b55","#08206008","#10268714","#10103b66"]),u.fillRect(0,0,B,z))}N(null,"Utopia Live2D","SSR"),q(null);const[Q,O]=be(ke,Ge),[X,G]=be(ee,te),[,V]=be(ee,te,!0),[,$]=be(ee,te,!0),[F,K]=be(800,800),pe=G.createImageData(ee,te),re={cx:501,cy:509},{grad:Ne,path:Be}=rt(O),ve=(p,x,L)=>{const M=Ke(0,Me(1,(L-p)/(x-p)));return M*M*(3-2*M)},Z={zoom:2.26,panX:0,panY:-1.31,showMeshWireframe:!1,showPivots:!1,showBounds:!1,backgroundStyle:"transparent"};function Se(p,x,L,M,ne){const b=O,D=Ma*p,R=ne/80;b.setTransform(1,0,0,1,0,0),b.clearRect(0,0,ke,Ge),b.setTransform(1,0,0,1,Te,Pe),b.imageSmoothingQuality="high";const Y=R*4*me(2*D),oe=1-gt(-(((p-.32)/.016)**2))-gt(-(((p-.885)/.015)**2)),_={...ta(),ParamAngleX:6*me(D)+x*9,ParamAngleY:3*at(2*D)-L*7,ParamAngleZ:2.8*me(D),ParamEyeBallX:x*.66+.09*me(D),ParamEyeBallY:-L*.6,ParamMouthOpenY:.57+.18*at(D*2),ParamMouthForm:1,ParamHairFront:.19*me(D),ParamHairSide1:.25*me(D-.2),ParamHairSide2:.24*me(D-.5),ParamHairBack1:.22*me(D-.3),ParamHairBack2:.32*me(D-.8)};for(const fe of Object.keys(_))/^Param(Angle|Hair|EyeBall)/.test(fe)&&(_[fe]*=R);_.ParamMouthOpenY=.56+(_.ParamMouthOpenY-.56)*R,_.ParamEyeROpen=1-(1-oe)*Me(1,R),_.ParamEyeLOpen=_.ParamEyeROpen*(1-M),n.updatePartState(i),n.render(_,Z),(F.width!==t.width||F.height!==t.height)&&(F.width=t.width,F.height=t.height),K.clearRect(0,0,t.width,t.height),K.drawImage(t,0,0);const H=n.getPartPositions("face_base");let h=0,U=0;const J=642*Z.zoom/C.canvasHeight;if(H){const{base:fe,deformed:Ye}=H;let Ce=0,Ie=1/0;for(let Re=0;Re<fe.length;Re+=2){const qe=(fe[Re]-432)**2+(fe[Re+1]-373)**2;qe<Ie&&(Ie=qe,Ce=Re)}h=(Ye[Ce]-fe[Ce])*J,U=(Ye[Ce+1]+373-fe[Ce+1]-576)*J+642*(.5-Z.panY/2)-490}const W=.245+R*.034*me(D),I=501+Math.tanh((h*at(W)-U*me(W))/15)*8,_e=509+Math.tanh((h*me(W)+U*at(W))/11)*4,De=fe=>{b.save(),b.translate(I,_e+Y),b.rotate(W),b.drawImage(fe,-321-h,-490-U,642,642),b.restore()};n.updatePartState(j),n.render(_,Z),De(t),b.save(),b.translate(0,Y);const st=I-27,Ve=I+35;Be(`M464 526 Q467 504 ${st} ${_e-39} L${Ve} ${_e-34} Q${Ve-3} 512 529 537 Q496 530 464 526Z`,Ne(I,_e-8,495,530,["#bf7372","#eda697","#ffd6c2"]),"#64394a",1.5),b.restore(),b.save(),b.beginPath(),b.rect(-40,0,1090,1166),b.clip(),b.save(),b.translate(0,Y),b.clip(new Path2D("M0 0H449V520 Q476 518 536 534 L542 520V0H1000V1400H0Z")),b.translate(0,-Y),b.save(),b.clip(new Path2D(It)),b.drawImage(o,35,442+Y,930,930),b.restore(),b.save(),b.translate(35,442+Y),b.clip(new Path2D("M10 374Q11 367 37 357Q67 346 86 332L86 264L49 220L49 31H930V930H60V505L91 480L94 440L63 479L38 460L74 409L71 368Q42 385 25 384Q10 384 10 374Z")),b.drawImage(o,0,0,930,930),b.restore(),b.restore(),b.restore(),De(F),re.cx=I,re.cy=_e+Y,Ae(!0)}function Ae(p){V.clearRect(0,0,ee,te),V.filter="blur(13px)",V.drawImage(Q,0,0,ee,te),V.filter="none",$.clearRect(0,0,ee,te),$.filter="blur(2px)",$.drawImage(Q,0,0,ee,te),$.filter="none";const x=V.getImageData(0,0,ee,te).data,L=$.getImageData(0,0,ee,te).data,M=pe.data,ne=(re.cx+Te)/2,b=(re.cy-95+Pe)/2;for(let D=0,R=3;D<te;D++)for(let Y=0;Y<ee;Y++,R+=4){const oe=x[R]/255,_=L[R]/255;if(p){const H=Y*2-Te,h=D*2-Pe,U=gt(-((Y-ne)**2+(D-b)**2)/4200),J=(1-ve(250,360,H))*ve(540,600,h)*(1-ve(880,1010,h)),W=.72+.28*(1-ve(80,330,H));M[R-3]=255*((1-J)*Me(1,oe**.7*.74+_*.16*U)+J*W)}else M[R-3]=255*Me(1,oe**.7*.8+_*.1);M[R-2]=_*(255-A[R]),M[R-1]=255,M[R]=x[R]}G.putImageData(pe,0,0)}let ce=null,we=!1;function xe(p,x){const L=O;L.setTransform(1,0,0,1,0,0),L.clearRect(0,0,ke,Ge),L.setTransform(1,0,0,1,Te,Pe),L.imageSmoothingQuality="high";const M=z*x.scale,ne=p.naturalWidth*M/p.naturalHeight;L.save(),L.beginPath(),L.rect(-Te,-Pe,ke,Le+z+Pe),L.clip(),L.drawImage(p,500-ne/2+x.x,Le+z-M+x.y,ne,M),L.restore(),Ae(!1)}function Je(p,x,L,M,ne){if(!ce)return Se(p,x,L,M,ne),{char:Q,map:X,fresh:!0};const b=we;return we&&(xe(ce.img,ce.fit),we=!1),{char:Q,map:X,fresh:b}}const Ee=(p,x)=>[(p-Ue)/B,(x-Le)/z],et=[[153,272,33,-.35],[795,364,42,-.62],[837,434,14,.25],[230,898,26,.18],[132,953,14,-.8],[786,854,22,.4],[680,1084,25,.7],[881,180,27,.85],[366,1127,19,.6],[860,1141,24,.9],[642,1124,18,.55],[300,230,16,-.5],[700,560,12,-.2]].map(([p,x,L,M])=>[...Ee(p,x),L/B*.95,M]);return{bg:ae,fg:m,spec:S,aspect:z/B,charRect:[(Ue+Te)/ke,(Le+Pe)/Ge,B/ke,z/Ge],glints:et,paintChar:Je,get isStatic(){return ce!==null},setFace(p){N(p.frame,p.title,p.rarity),q(p.background),ce=p.character?{img:p.character,fit:p.fit}:null,we=!0},setFit(p){ce&&(ce={img:ce.img,fit:p},we=!0)},faceBox(){if(ce)return[-3,-3,-2.9,-2.9];const[p,x]=Ee(re.cx-112,re.cy-215),[L,M]=Ee(re.cx+112,re.cy+15);return[p,x,L,M]}}}const za="langcore-sar-workshop",nt="items",wt="sar-workshop-change",Ct=new EventTarget;let Qe=null;function ka(){return Qe||(Qe=new Promise((c,n)=>{if(typeof indexedDB>"u")return n(new Error("IndexedDB unavailable"));const t=indexedDB.open(za,1);t.onupgradeneeded=()=>{t.result.objectStoreNames.contains(nt)||t.result.createObjectStore(nt,{keyPath:"id"})},t.onsuccess=()=>c(t.result),t.onerror=()=>n(t.error??new Error("IndexedDB open failed"))}),Qe.catch(()=>{Qe=null})),Qe}function Pt(c,n){return ka().then(t=>new Promise((C,l)=>{const o=t.transaction(nt,c),P=n(o.objectStore(nt));o.oncomplete=()=>C(P.result),o.onerror=o.onabort=()=>l(o.error??P.error??new Error("IndexedDB failed"))}))}async function Na(){return(await Pt("readonly",n=>n.getAll())).sort((n,t)=>t.createdAt-n.createdAt)}async function Ba(c){return Pt("readonly",n=>n.get(c))}async function Yt(c){await Pt("readwrite",n=>n.put(c)),Ct.dispatchEvent(new Event(wt))}function Da(c){return Ct.addEventListener(wt,c),()=>Ct.removeEventListener(wt,c)}function Ia(c,n){const t=URL.createObjectURL(new Blob([aa(c)],{type:"application/json"})),C=document.createElement("a");C.href=t,C.download=`${c.name.replace(/[\\/:*?"<>|]+/g,"_")||"sar-card"}${Vt}`,document.body.appendChild(C),C.click(),C.remove(),setTimeout(()=>URL.revokeObjectURL(t),2e3)}async function Fa(c){const n={items:[],failed:[]};for(const t of c){if(t.size>Oe.file){n.failed.push({file:t.name,reason:"big"});continue}let C;try{C=ra(JSON.parse(await t.text()))}catch(l){const o=l instanceof Error&&l.message===na;n.failed.push({file:t.name,reason:o?"newer":"bad"});continue}try{await Yt(C),n.items.push(C)}catch{n.failed.push({file:t.name,reason:"storage"})}}return n}async function Ha(c,n,t){if(!/^image\/(png|jpeg|webp)$/.test(c.type))throw new Error("PNG, JPEG or WebP only");const C=URL.createObjectURL(c);try{const l=new Image;l.src=C,await l.decode();const o=Math.min(1,n/l.naturalWidth,t/l.naturalHeight),P=document.createElement("canvas");P.width=Math.max(1,Math.round(l.naturalWidth*o)),P.height=Math.max(1,Math.round(l.naturalHeight*o));const j=P.getContext("2d");if(!j)throw new Error("2D canvas unavailable");j.imageSmoothingQuality="high",j.drawImage(l,0,0,P.width,P.height);const i=P.toDataURL("image/webp",.92);return i.startsWith("data:image/webp")?i:P.toDataURL("image/png")}finally{URL.revokeObjectURL(C)}}const{sin:Ze,cos:Ua,PI:Oa,min:je,max:ze,hypot:vt}=Math,ot=Oa*2,Ht="./sar-card/",xt={...sa,holo:100,glass:100,sand:100,depth:100},Ga=["holo","glass","sand","depth"],Va={holo:[0,200,5,"%"],glass:[0,200,5,"%"],sand:[0,200,5,"%"],depth:[0,200,5,"%"],angle:[0,30,1,"°"],motion:[0,100,1,"%"],speed:[50,200,25,"×"]},Ut=(c,n,t)=>({"--fill":`${(c-n)/(t-n)*100}%`}),_t=c=>Math.round(12e3/c)/30,Ot={yaw:0,pitch:0,pull:0,px:0,py:0,scale:1},Ya={yaw:17,pitch:-9,pull:0,px:0,py:0,scale:1};function yt(c){const n=new Image;return n.crossOrigin="anonymous",n.src=c,n.decode().then(()=>n)}function bt(c){const n=c.colors;return{edgeBase:de(n.edgeBase),edgeSpec:de(n.edgeSpec),metalTint:de(n.metalTint),aura:de(n.aura),sand1:de(n.sand1),sand2:de(n.sand2),part1:de(n.part1),part2:de(n.part2),sequins:[de(n.sequins[0]),de(n.sequins[1]),de(n.sequins[2]),de(n.sequins[3])]}}const Gt=(c,n)=>({yaw:n*.96*Ze(ot*c),pitch:-n*.54*Ua(ot*c),pull:0,px:0,py:0,scale:1});function qa(c,n,t){const C=ot*c,l=t/80;return[l*(.072*Ze(C+.6)+.018*Ze(2*C+1.9))+.05*n.pull-.0012*n.pitch,l*(.032*Ze(C-.5)+.008*Ze(2*C+1.1))+.05*n.pull]}const Xa=[];function Ka({onClose:c,openItemId:n,remoteItems:t=Xa}){const{locale:C}=oa(),l=ua[C],o=da[C],[P,j]=v.useState(xt),[i,m]=v.useState({id:"builtin:0",data:We[0]}),[d,E]=v.useState({id:"default",data:dt}),[S,k]=v.useState(null),[ae,u]=v.useState([]),[A,N]=v.useState(()=>!matchMedia("(prefers-reduced-motion: reduce)").matches),[q,Q]=v.useState(!1),[O,X]=v.useState(!1),[G,V]=v.useState(null),[$,F]=v.useState(null),[K,pe]=v.useState(null),[re,Ne]=v.useState({effects:[],face:""}),[Be,ve]=v.useState("MP4 · 1000×1400 · 30 FPS"),Z=v.useRef(null),Se=v.useRef(null),Ae=v.useRef(null),ce=v.useRef(null),we=v.useRef(null),xe=v.useRef(P);xe.current=P;const Je=v.useMemo(()=>bt(i.data),[i.data]),Ee=v.useRef({data:i.data,palette:Je});Ee.current={data:i.data,palette:Je};const et=v.useRef(A);et.current=A;const p=v.useRef(!1);p.current=G!==null||K!==null;const x=v.useRef(.046),L=v.useRef(null),M=v.useRef(null),ne=v.useRef({yaw:0,vYaw:0,pitch:0,vPitch:0,pull:0,vPull:0,px:0,vPx:0,py:0,vPy:0,scale:1,vScale:0}),b=v.useRef({...Ot}),D=v.useRef({hovering:!1,dragging:!1,down:null,pressed:-9}),R=v.useCallback((e,r,s,f=xe.current,w=Ee.current)=>{const g=L.current,y=M.current;if(!g||!y)return;const ie=y.paintChar(e,ze(-1,je(1,r.yaw/30)),ze(-1,je(1,-r.pitch/22)),s,f.motion);ie.fresh&&(g.upload("u_mid",ie.char),g.upload("u_map",ie.map));const ue=w.data;g.draw({arm:y.isStatic?[0,0]:qa(e,r,f.motion),time:ot*e,yaw:r.yaw,pitch:r.pitch,pull:r.pull,pullX:r.px,pullY:r.py,scale:r.scale,pattern:ue.pattern,material:ue.material,lighting:ue.lighting,motif:ue.motif,palette:w.palette,bgMode:f.back,holo:f.holo/100,glass:f.glass/100,sand:f.sand/100,glint:f.sand/100,depth:f.depth/100,face:y.faceBox()})},[]),Y=v.useCallback((e,r,s,f,w,g)=>{const y=document.createElement("canvas");y.width=w,y.height=g;const ie=y.getContext("2d");if(!ie||!Z.current)return"";ie.drawImage(Z.current,e,r,s,f,0,0,w,g);const ue=y.toDataURL("image/webp",.86);return ue.startsWith("data:image/webp")?ue:y.toDataURL("image/png")},[]),oe=v.useCallback(()=>(R(.13,Ot,0),Y(150,210,700,980,240,336)),[R,Y]),_=v.useCallback((e=Ee.current,r=xe.current)=>(R(.13,Ya,0,r,e),Y(190,440,170,170,160,160)),[R,Y]),H=v.useCallback(()=>{const e=_t(xe.current.speed),r=x.current;ce.current&&(ce.current.textContent=`${(e*r).toFixed(1)} / ${e.toFixed(1)} s`),Ae.current&&(Ae.current.value=String(Math.round(r*1e3)),Ae.current.style.setProperty("--fill",`${r*100}%`))},[]);v.useEffect(()=>{var g;let e=!1,r=0,s=null;const f=document.createElement("canvas");f.width=1e3,f.height=1400;const w=document.createElement("canvas");return w.className="sar-actor",w.setAttribute("aria-hidden","true"),(g=Se.current)==null||g.appendChild(f),document.body.appendChild(w),Z.current=f,(async()=>{const y=ia(ca);if(!y)throw new Error("Default character pack missing");const[ie,ue,lt]=await Promise.all([fetch(y.rigUrl).then(ge=>{if(!ge.ok)throw new Error(`HTTP ${ge.status}`);return ge.json()}),yt(Ht+"city.png"),yt(Ht+"pose.png")]);if(e)return;const ye=la(ie,y.id);if(s=new fa(w),await s.loadRig(ye,y.render),e)return;const he=ja({renderer:s,actor:w,manifest:ye,city:ue,body:lt}),ft=bt(We[0]),tt=Ra(f,{cardWidth:.66,aspect:he.aspect,charRect:he.charRect,glints:he.glints,motif:1,lighting:3,...ft,studio:[.05,.08,.17],astro:[.5,.34]});tt.upload("u_bg",he.bg),tt.upload("u_fg",he.fg),tt.upload("u_spec",he.spec),L.current=tt,M.current=he;const ea=We.map(ge=>_({data:ge,palette:bt(ge)},xt));Ne({effects:ea,face:oe()}),X(!0);let zt=performance.now();const kt=ge=>{r=requestAnimationFrame(kt);const le=je(.038,ze(.004,(ge-zt)/1e3));if(zt=ge,p.current)return;const Nt=xe.current,T=ne.current,ut=D.current;et.current&&(x.current=(x.current+le/_t(Nt.speed))%1);const He=ut.hovering||ut.dragging?b.current:Gt(x.current,Nt.angle);T.vYaw+=((He.yaw-T.yaw)*195-T.vYaw*17)*le,T.vPitch+=((He.pitch-T.pitch)*195-T.vPitch*17)*le,T.yaw+=T.vYaw*le,T.pitch+=T.vPitch*le,T.vPull+=((He.pull-T.pull)*225-T.vPull*16)*le,T.vPx+=((He.px-T.px)*225-T.vPx*16)*le,T.vPy+=((He.py-T.py)*225-T.vPy*16)*le,T.pull+=T.vPull*le,T.px+=T.vPx*le,T.py+=T.vPy*le,T.vScale+=((He.scale-T.scale)*210-T.vScale*18)*le,T.scale+=T.vScale*le,R(x.current,T,ze(0,1-Math.abs(ge/1e3-ut.pressed-.19)*4)),H()};r=requestAnimationFrame(kt)})().catch(y=>{console.error(y),e||F({text:l.initFailed(y instanceof Error?y.message:String(y))})}),()=>{var y;e=!0,cancelAnimationFrame(r),(y=L.current)==null||y.dispose(),L.current=null,M.current=null,s==null||s.dispose(),f.remove(),w.remove(),Z.current===f&&(Z.current=null)}},[R,H,oe,_]);const h=d.data;v.useEffect(()=>{if(!O)return;let e=!1;const r=s=>s?yt(s):Promise.resolve(null);return Promise.all([r(h.background),r(h.frame),r(h.character)]).then(([s,f,w])=>{const g=M.current,y=L.current;e||!g||!y||(g.setFace({title:h.title,rarity:h.rarity,background:s,frame:f,character:w,fit:h.fit}),y.upload("u_bg",g.bg),y.upload("u_fg",g.fg),y.upload("u_spec",g.spec))}).catch(s=>F({text:o.imageFailed(s instanceof Error?s.message:String(s))})),()=>{e=!0}},[O,h.background,h.frame,h.character,h.title,h.rarity]),v.useEffect(()=>{var e;return(e=M.current)==null?void 0:e.setFit(h.fit)},[h.fit]),v.useEffect(()=>{let e=!0;const r=()=>Na().then(f=>e&&u(f)).catch(()=>e&&F({text:o.storageFailed}));r();const s=Da(r);return()=>{e=!1,s()}},[]);const U=v.useCallback(e=>{const r=e.kind==="card"?`card:${e.id}`:e.id;if(e.face&&E({id:r,data:e.face}),e.effect){const s=e.effect;m({id:r,data:s}),j(f=>({...f,holo:s.holo,glass:s.glass,sand:s.sand,depth:s.depth}))}e.settings&&j(s=>({...s,...e.settings}))},[]);v.useEffect(()=>{if(!O||!n)return;const e=t.find(r=>r.id===n);if(e){U(e);return}Ba(n).then(r=>r&&U(r)).catch(()=>F({text:o.storageFailed}))},[O,n,U,t]),v.useEffect(()=>H(),[P.speed,H]),v.useEffect(()=>()=>{K&&URL.revokeObjectURL(K.url)},[K]);const J=v.useCallback(()=>{k(e=>((e==null?void 0:e.kind)==="face"&&E(e.prev),(e==null?void 0:e.kind)==="effect"&&(m(e.prev),j(e.prevCfg)),null))},[]);v.useEffect(()=>{const e=r=>{G===null&&(r.key==="Escape"?(r.stopPropagation(),K?pe(null):S?J():q?Q(!1):c()):r.code==="Space"&&r.target===document.body&&(r.preventDefault(),N(s=>!s)))};return window.addEventListener("keydown",e,!0),()=>window.removeEventListener("keydown",e,!0)},[G,q,K,S,J,c]);const W=e=>{const r=e.currentTarget.getBoundingClientRect(),s=ze(-1,je(1,(e.clientX-r.left)*2/r.width-1)),f=ze(-1,je(1,(e.clientY-r.top)*2/r.height-1)),w=ze(xe.current.angle,6)/14,g=b.current;if(g.yaw=s*30*w,g.pitch=-f*22*w,D.current.dragging){const y=je(1.2,vt(s,f));g.pull=je(1.18,.9+y*.26),g.px=s*.068,g.py=f*.052,g.scale=1.045}else g.pull=.24*vt(s,f),g.px=s*.022,g.py=f*.016,g.scale=1.015},I=D.current,_e=e=>{p.current||(e.pointerType!=="touch"||I.dragging)&&(I.hovering=!0,W(e))},De=e=>{p.current||(e.currentTarget.setPointerCapture(e.pointerId),I.dragging=I.hovering=!0,I.down=[e.clientX,e.clientY,performance.now()],W(e))},st=e=>{I.dragging&&(I.dragging=!1,I.down&&vt(e.clientX-I.down[0],e.clientY-I.down[1])<8&&performance.now()-I.down[2]<280&&(ne.current.vPull+=7.5,ne.current.vScale+=.42,I.pressed=performance.now()/1e3),I.down=null,e.pointerType==="touch"?I.hovering=!1:W(e))},Ve=()=>{I.dragging||(I.hovering=!1)},fe=async()=>{if(G!==null||!L.current||!Z.current)return;F(null),V(l.preparing);const e=xe.current,r=await ba(()=>import("./src-C5tWtKGA.js"),[],import.meta.url),s={width:1e3,height:1400,bitrate:1e7};let f=null;try{const w=await r.canEncodeVideo("avc",s).catch(()=>!1)?"avc":"vp9",g=w==="avc"?"mp4":"webm";if(!("VideoEncoder"in window)||!await r.canEncodeVideo(w,s))throw new Error(l.noEncoder);ve(`${g.toUpperCase()} · 1000×1400 · 30 FPS`),f=new r.Output({target:new r.BufferTarget,format:w==="avc"?new r.Mp4OutputFormat({fastStart:"in-memory"}):new r.WebMOutputFormat});const y=new r.CanvasSource(Z.current,{codec:w,bitrate:s.bitrate});f.addVideoTrack(y,{frameRate:30}),await f.start();const ie=Math.round(12e3/e.speed);for(let ye=0;ye<ie;ye++){const he=ye/ie;R(he,Gt(he,e.angle),0,e),await y.add(ye/30,1/30),ye%4===0&&(V(l.rendering(Math.round(ye/ie*100))),await new Promise(ft=>setTimeout(ft,0)))}V(l.muxing),await f.finalize();const ue=f.target.buffer;if(!ue)throw new Error("empty output");const lt=URL.createObjectURL(new Blob([ue],{type:`video/${g}`}));pe({url:lt,ext:g,name:`${d.data.title||"Utopia-Live2D"}-SAR.${g}`})}catch(w){console.error(w),F({text:l.failed(w instanceof Error?w.message:String(w))});try{await(f==null?void 0:f.cancel())}catch{}}finally{V(null)}},Ye=()=>({...i.data,holo:P.holo,glass:P.glass,sand:P.sand,depth:P.depth}),Ce=(e,r)=>({id:pt(),kind:"card",name:e.trim()||o.newCard,author:r.trim()||void 0,createdAt:Date.now(),cover:oe(),face:d.data,effect:Ye(),settings:{back:P.back,angle:P.angle,motion:P.motion,speed:P.speed}}),Ie=async e=>{try{return await Yt(e),F({text:o.saved(e.name),ok:!0}),!0}catch{return F({text:o.storageFailed}),!1}},Re=async()=>{if(S)if(S.kind==="face"){const e=S.editId?ae.find(s=>s.id===S.editId):void 0,r={id:(e==null?void 0:e.id)??pt(),kind:"face",name:S.name.trim()||o.newFace,createdAt:(e==null?void 0:e.createdAt)??Date.now(),cover:oe(),face:d.data};await Ie(r)&&(E({id:r.id,data:d.data}),k(null))}else if(S.kind==="effect"){const e=S.editId?ae.find(f=>f.id===S.editId):void 0,r=Ye(),s={id:(e==null?void 0:e.id)??pt(),kind:"effect",name:S.name.trim()||o.newEffect,createdAt:(e==null?void 0:e.createdAt)??Date.now(),cover:_(),effect:r};await Ie(s)&&(m({id:s.id,data:r}),k(null))}else await Ie(Ce(S.name,S.author))&&k(null)},qe=e=>{const r=e?ae.find(s=>s.id===d.id&&s.kind==="face"):void 0;F(null),k({kind:"face",prev:d,editId:r==null?void 0:r.id,name:(r==null?void 0:r.name)??o.newFace}),E({id:"draft",data:e?d.data:{...dt,title:"",rarity:"SR"}})},St=e=>{const r=e?ae.find(s=>s.id===i.id&&s.kind==="effect"):void 0;F(null),k({kind:"effect",prev:i,prevCfg:P,editId:r==null?void 0:r.id,name:(r==null?void 0:r.name)??o.newEffect}),m({id:"draft",data:i.data})},Xe=e=>E(r=>({id:r.id,data:{...r.data,...e}})),$e=e=>m(r=>({id:r.id,data:{...r.data,...e}})),qt=async(e,r)=>{if(r)try{const s=e==="character"?[1600,2e3]:e==="frame"?[1236,1761]:[1200,1700],f=await Ha(r,s[0],s[1]);Xe(e==="character"?{character:f,fit:{scale:1,x:0,y:0}}:{[e]:f})}catch(s){F({text:o.imageFailed(s instanceof Error?s.message:String(s))})}},Xt=async e=>{if(!(e!=null&&e.length))return;const r=await Fa(Array.from(e)),s=r.failed.map(f=>o.importFailed(f.file,f.reason==="big"?o.tooBig:f.reason==="newer"?o.newer:f.reason==="storage"?o.storageFailed:o.badFile));r.items.length&&s.unshift(o.imported(r.items.length)),F({text:s.join(`
`),ok:r.failed.length===0}),r.items.length===1&&U(r.items[0])},At=e=>j(r=>({...r,...e})),$t=_t(P.speed),se=G!==null||!O,Et=ae.filter(e=>e.kind==="face"),Rt=ae.filter(e=>e.kind==="effect"),Wt=Et.some(e=>e.id===d.id),Kt=Rt.some(e=>e.id===i.id),Qt=t.filter(e=>e.kind==="face"),Zt=t.filter(e=>e.kind==="effect"),Tt=e=>{const[r,s,f,w]=Va[e];return a.jsxs("label",{children:[a.jsxs("span",{className:"sar-row",children:[l.sliders[e],a.jsxs("output",{children:[e==="speed"?(P.speed/100).toFixed(2):P[e],w]})]}),a.jsx("input",{type:"range",min:r,max:s,step:f,value:P[e],style:Ut(P[e],r,s),"aria-label":l.sliders[e],disabled:se,onChange:g=>At({[e]:+g.target.value})})]},e)},it=(e,r,s,f,w,g)=>{const y=h.fit[e];return a.jsxs("label",{children:[a.jsxs("span",{className:"sar-row",children:[r,a.jsx("output",{children:g(y)})]}),a.jsx("input",{type:"range",min:s,max:f,step:w,value:y,style:Ut(y,s,f),"aria-label":r,onChange:ie=>Xe({fit:{...h.fit,[e]:+ie.target.value}})})]},e)},Fe=(e,r,s,f,w,g=!1,y)=>a.jsxs("button",{type:"button",className:`sar-swatch${g?" sar-tall":""}${y?" sar-remote":""}`,"aria-pressed":f,onClick:w,disabled:se,title:y?`${r} · ${y}`:r,children:[a.jsx("i",{style:s?{backgroundImage:`url("${s}")`}:void 0}),a.jsx("span",{children:r})]},e),Mt=(e,r,s=!1)=>a.jsxs("button",{type:"button",className:`sar-swatch sar-add${s?" sar-tall":""}`,onClick:r,disabled:se,title:e,children:[a.jsx("i",{children:a.jsx(ya,{})}),a.jsx("span",{children:e})]}),ct=(e,r,s)=>{const f=h[e];return a.jsxs("div",{className:"sar-slot",children:[a.jsx("i",{style:f?{backgroundImage:`url("${f}")`}:void 0}),a.jsxs("div",{children:[a.jsxs("div",{className:"sar-row",children:[a.jsx("strong",{children:r}),a.jsxs("span",{className:"sar-row",style:{gap:6},children:[a.jsxs("label",{className:"sar-mini",children:[o.choose,a.jsx("input",{type:"file",accept:"image/png,image/jpeg,image/webp",hidden:!0,onChange:w=>{var g;qt(e,(g=w.target.files)==null?void 0:g[0]),w.target.value=""}})]}),f&&a.jsx("button",{type:"button",className:"sar-mini",onClick:()=>Xe({[e]:void 0}),children:o.remove})]})]}),a.jsx("p",{children:s})]})]},e)},jt=(e,r,s,f)=>a.jsx("div",{className:"sar-backs",role:"group","aria-label":f,style:{gridTemplateColumns:`repeat(${e.length}, 1fr)`},children:e.map((w,g)=>a.jsx("button",{type:"button","aria-pressed":r===g,onClick:()=>s(g),children:w},w))}),Jt=S&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"sar-row",children:[a.jsx("h2",{children:S.kind==="face"?o.faces:S.kind==="effect"?o.effects:o.saveCard}),a.jsxs("button",{type:"button",onClick:J,style:{color:"#b3bbd0",fontSize:13},children:[a.jsx(mt,{}),o.cancel]})]}),S.kind==="save"?a.jsxs("section",{className:"sar-form",children:[a.jsxs("label",{children:[o.name,a.jsx("input",{type:"text",maxLength:Oe.name,value:S.name,onChange:e=>k({...S,name:e.target.value})})]}),a.jsxs("label",{children:[o.author,a.jsx("input",{type:"text",maxLength:Oe.name,value:S.author,onChange:e=>k({...S,author:e.target.value})})]})]}):a.jsx("section",{className:"sar-form",children:a.jsxs("label",{children:[o.name,a.jsx("input",{type:"text",maxLength:Oe.name,value:S.name,onChange:e=>k({...S,name:e.target.value})})]})}),S.kind==="face"&&a.jsxs(a.Fragment,{children:[a.jsxs("section",{className:"sar-form sar-two",children:[a.jsxs("label",{children:[o.titleText,a.jsx("input",{type:"text",maxLength:Oe.title,value:h.title,onChange:e=>Xe({title:e.target.value})})]}),a.jsxs("label",{children:[o.rarity,a.jsx("input",{type:"text",maxLength:Oe.rarity,value:h.rarity,onChange:e=>Xe({rarity:e.target.value})})]})]}),a.jsxs("section",{className:"sar-slots",children:[ct("background",o.background,o.bgHint),ct("frame",o.frame,o.frameHint),ct("character",o.character,o.charHint)]}),h.character&&a.jsxs("section",{className:"sar-sliders",children:[it("scale",o.size,.3,2,.01,e=>`${Math.round(e*100)}%`),it("x",o.offX,-500,500,2,e=>`${Math.round(e)}`),it("y",o.offY,-700,500,2,e=>`${Math.round(e)}`)]})]}),S.kind==="effect"&&a.jsxs(a.Fragment,{children:[a.jsxs("section",{className:"sar-form sar-two",children:[a.jsxs("label",{children:[o.pattern,a.jsx("select",{value:i.data.pattern,onChange:e=>$e({pattern:+e.target.value}),children:o.patterns.map((e,r)=>a.jsx("option",{value:r,children:e},e))})]}),a.jsxs("label",{children:[o.material,a.jsx("select",{value:i.data.material,onChange:e=>$e({material:+e.target.value}),children:o.materials.map((e,r)=>a.jsx("option",{value:r,children:e},e))})]})]}),a.jsxs("section",{className:"sar-form",children:[a.jsx("span",{children:o.lighting}),jt(o.lightings,i.data.lighting,e=>$e({lighting:e}),o.lighting),a.jsx("span",{children:o.motif}),jt(["1","2","3","4"],i.data.motif,e=>$e({motif:e}),o.motif)]}),a.jsxs("section",{children:[a.jsx("h3",{children:o.colors}),a.jsx("div",{className:"sar-colors",children:ma.map(e=>a.jsxs("label",{children:[a.jsx("input",{type:"color",value:i.data.colors[e],onChange:r=>$e({colors:{...i.data.colors,[e]:r.target.value}})}),o.colorNames[e]]},e))})]}),a.jsx("section",{className:"sar-sliders",children:Ga.map(Tt)})]}),a.jsxs("div",{className:"sar-foot",children:[a.jsxs("button",{type:"button",className:"sar-primary",onClick:()=>void Re(),disabled:se,children:[a.jsx(Dt,{}),o.save]}),$&&a.jsx("p",{className:`sar-msg${$.ok?" sar-ok":""}`,role:"status",children:$.text})]})]});return pa.createPortal(a.jsxs("div",{className:`sar-root${q?" sar-clean":""}`,role:"dialog","aria-modal":"true","aria-label":l.title,children:[a.jsxs("header",{className:"sar-head sar-row",children:[a.jsx("h1",{children:l.title}),a.jsxs("div",{className:"sar-row",style:{gap:10},children:[a.jsxs("button",{type:"button",className:"sar-chip",onClick:()=>Q(e=>!e),children:[q?a.jsx(La,{}):a.jsx(ha,{}),q?l.unsolo:l.solo]}),a.jsxs("button",{type:"button",className:"sar-chip",onClick:c,disabled:G!==null,"aria-label":l.close,children:[a.jsx(mt,{}),l.close]})]})]}),a.jsxs("main",{className:"sar-main",children:[a.jsxs("section",{className:"sar-stage","data-back":P.back,children:[a.jsxs("div",{className:"sar-space",children:[a.jsx("div",{ref:Se,className:"sar-canvas",role:"img","aria-label":l.canvasLabel,onPointerMove:_e,onPointerDown:De,onPointerUp:st,onPointerCancel:Ve,onPointerLeave:Ve}),!O&&!$&&a.jsxs("p",{className:"sar-loading",children:[l.loading,"…"]})]}),a.jsx("p",{className:"sar-hint",children:l.hint}),a.jsxs("div",{className:"sar-bar",children:[a.jsx("button",{type:"button",className:"sar-play",onClick:()=>N(e=>!e),"aria-label":A?l.pause:l.play,disabled:se,children:A?a.jsx(Sa,{}):a.jsx(ga,{})}),a.jsx("input",{ref:Ae,type:"range",min:0,max:1e3,"aria-label":l.progress,disabled:se,onChange:e=>{x.current=+e.target.value/1e3,N(!1),H()}}),a.jsx("span",{ref:ce,className:"sar-time"})]}),K&&a.jsx("div",{className:"sar-modal",onClick:e=>e.target===e.currentTarget&&pe(null),children:a.jsxs("div",{children:[a.jsxs("div",{className:"sar-row",children:[a.jsx("h2",{children:l.preview}),a.jsx("button",{type:"button",onClick:()=>pe(null),"aria-label":l.close,children:a.jsx(mt,{})})]}),a.jsx("video",{src:K.url,controls:!0,muted:!0,loop:!0,playsInline:!0,autoPlay:!0}),a.jsx("a",{className:"sar-primary",href:K.url,download:K.name,children:l.download(K.ext.toUpperCase())})]})})]}),a.jsx("aside",{className:"sar-aside",children:Jt||a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"sar-row",children:[a.jsx("h2",{children:l.controls}),a.jsxs("button",{type:"button",onClick:()=>{j(xt),m({id:"builtin:0",data:We[0]})},disabled:se,style:{color:"#b3bbd0",fontSize:13},children:[a.jsx(va,{}),l.reset]})]}),a.jsxs("section",{children:[a.jsxs("div",{className:"sar-row",children:[a.jsx("h3",{children:o.faces}),Wt&&a.jsxs("button",{type:"button",className:"sar-mini",onClick:()=>qe(!0),disabled:se,children:[a.jsx(Bt,{}),o.edit]})]}),a.jsxs("div",{className:"sar-styles",children:[Fe("default",o.defaultFace,re.face,d.id==="default",()=>E({id:"default",data:dt}),!0),Et.map(e=>Fe(e.id,e.name,e.cover,d.id===e.id,()=>U(e),!0)),Qt.map(e=>{var r;return Fe(e.id,e.name,e.cover,d.id===e.id,()=>U(e),!0,(r=e.source)==null?void 0:r.repoSpec)}),Mt(o.uploadFace,()=>qe(!1),!0)]})]}),a.jsxs("section",{children:[a.jsxs("div",{className:"sar-row",children:[a.jsx("h3",{children:o.effects}),Kt&&a.jsxs("button",{type:"button",className:"sar-mini",onClick:()=>St(!0),disabled:se,children:[a.jsx(Bt,{}),o.edit]})]}),a.jsxs("div",{className:"sar-styles",children:[l.crafts.map((e,r)=>Fe(`builtin:${r}`,e,re.effects[r],i.id===`builtin:${r}`,()=>{m({id:`builtin:${r}`,data:We[r]})})),Rt.map(e=>Fe(e.id,e.name,e.cover,i.id===e.id,()=>U(e))),Zt.map(e=>{var r;return Fe(e.id,e.name,e.cover,i.id===e.id,()=>U(e),!1,(r=e.source)==null?void 0:r.repoSpec)}),Mt(o.makeEffect,()=>St(!1))]})]}),a.jsxs("section",{className:"sar-row",children:[a.jsx("h3",{style:{margin:0},children:l.backdrop}),a.jsx("div",{className:"sar-backs",children:l.backdrops.map((e,r)=>a.jsx("button",{type:"button","aria-pressed":P.back===r,onClick:()=>At({back:r}),disabled:se,children:e},e))})]}),a.jsx("section",{className:"sar-sliders",children:["holo","glass","sand","depth","angle","motion","speed"].map(Tt)}),a.jsxs("div",{className:"sar-foot",children:[a.jsxs("div",{className:"sar-actions",children:[a.jsxs("button",{type:"button",className:"sar-chip",onClick:()=>{F(null),k({kind:"save",name:h.title||o.newCard,author:""})},disabled:se,children:[a.jsx(Dt,{}),o.saveCard]}),a.jsxs("button",{type:"button",className:"sar-chip",onClick:()=>Ia(Ce(h.title||o.newCard,"")),disabled:se,children:[a.jsx(xa,{}),o.exportFile]}),a.jsxs("button",{type:"button",className:"sar-chip",onClick:()=>{var e;return(e=we.current)==null?void 0:e.click()},disabled:se,children:[a.jsx(wa,{}),o.importFile]}),a.jsx("input",{ref:we,type:"file",accept:`${Vt},application/json,.json`,multiple:!0,hidden:!0,onChange:e=>{Xt(e.target.files),e.target.value=""}})]}),a.jsxs("div",{className:"sar-spec sar-row",children:[a.jsx("span",{children:Be}),a.jsx("span",{children:l.loop($t.toFixed(2).replace(/0+$/,"").replace(/\.$/,""))})]}),a.jsxs("button",{type:"button",className:"sar-primary",onClick:()=>void fe(),disabled:se,children:[a.jsx(_a,{}),G??(O?l.exportVideo:l.loading)]}),$&&a.jsx("p",{className:`sar-msg${$.ok?" sar-ok":""}`,role:"status",children:$.text})]})]})})]})]}),document.body)}export{Ka as SarCardStage,Ka as default};
