import { build } from "./geometry";
import * as T from "three";
export function start(
  canvas: HTMLCanvasElement,
  s: { p: number; x: number; y: number; still: boolean },
) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(50, 1, 0.1, 70);
  const field = new T.BufferGeometry(),
    pts = [];
  for (let i = 0; i < 2100; i++)
    pts.push(
      (Math.random() - 0.5) * 24,
      (Math.random() - 0.5) * 14,
      (Math.random() - 0.5) * 9,
    );
  field.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
  const uniforms = {
    time: { value: 0 },
    progress: { value: 0 },
    resolution: { value: 1 },
  };
  const dust = new T.Points(
    field,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms,
      vertexShader: `uniform float time,resolution,progress;
 varying float glow;
 void main(){
 vec3 p=position;
 p.y+=.14*sin(time*.32+p.x)+.2*progress*cos(p.z);
 vec4 v=modelViewMatrix*vec4(p,1.);
 glow=.52+.36*sin(time+p.z*19.);
 gl_PointSize=clamp(resolution*16./max(1.,-v.z),1.,6.);
 gl_Position=projectionMatrix*v;}`,
      fragmentShader: `varying float glow;uniform float progress;
 void main(){gl_FragColor=vec4(mix(vec3(1.,.84,.54),vec3(.43,.84,1.),smoothstep(1.,3.,progress)),glow*(1.-smoothstep(.05,.5,length(gl_PointCoord-.5))));}`,
    }),
  );
  scene.add(dust);
  const group = new T.Group(),
    geo = new T.OctahedronGeometry(0.023),
    mat = new T.MeshStandardMaterial({
      color: 0xfbd189,
      metalness: 0.54,
      roughness: 0.3,
    });
  const light = new T.PointLight(0xffdaaa, 85);
  light.position.set(1, 1, 4);
  scene.add(group, light, new T.AmbientLight(0xffeacb, 0.7));
  for (let i = 0; i < 27; i++) {
    const m = new T.Mesh(geo, mat),
      a = i * 2.4,
      r = 2.5 + i * 0.065;
    m.position.set(r * Math.cos(a), r * Math.sin(a), Math.sin(i) * 0.38);
    m.scale.set(0.35 + (i % 3) * 0.19, 1 + (i % 4) * 0.54, 0.55);
    m.rotation.z = a;
    group.add(m);
  }
  const gl = renderer.getContext();
  const debug = gl.getExtension("WEBGL_debug_renderer_info");
  const software =
    debug &&
    /swiftshader|llvmpipe|software/i.test(
      gl.getParameter(debug.UNMASKED_RENDERER_WEBGL),
    );
  let dpr = software ? 0.72 : Math.min(devicePixelRatio, 1.5),
    dirty = true;
  function size() {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(dpr);
    renderer.setSize(innerWidth, innerHeight, false);
    uniforms.resolution.value = dpr;
    field.setDrawRange(0, innerWidth < 800 || dpr < 1 ? 650 : 1800);
    dirty = true;
  }
  size();
  addEventListener("resize", size);
  let world: ReturnType<typeof build> | undefined;
  let last = 0,
    t = 0,
    prev = -1,
    slow = 0;
  renderer.setAnimationLoop((ms) => {
    if (software && ms - last < 39 && prev === s.p) return;
    if (
      document.hidden ||
      document.querySelector("dialog[open]") ||
      (s.still && !dirty && prev === s.p)
    )
      return;
    const dt = ms - last;
    last = ms;
    if (dt > 33 && dt < 350 && ++slow > 15 && dpr > 0.78) {
      dpr *= 0.8;
      slow = 0;
      size();
    }
    if (!s.still) t += Math.min(dt, 85) / 1000;
    dirty = false;
    prev = s.p;
    const p = s.p,
      k = Math.min(p, 1);
    camera.position.z = 8 - 3 * k;
    camera.position.x +=
      ((s.still ? 0 : s.x * 0.44) - camera.position.x) * 0.07;
    camera.position.y +=
      ((s.still ? 0 : -s.y * 0.35) - camera.position.y) * 0.07;
    group.position.set(
      innerWidth > 800 ? camera.aspect * 1.58 : 1,
      innerWidth > 800 ? 0 : 1.8,
      0,
    );
    group.rotation.set(1.23 - k * 0.62, 0.3 + k, 0.04 * t + k * 1.7, "ZXY");
    group.rotation.z -= 0.4;
    dust.rotation.z = t * 0.009 + p * 0.36;
    uniforms.time.value = t;
    uniforms.progress.value = p;
    group.visible = p < 1.7;
    if (p > 1.15) world ??= build(scene);
    world?.update(p, t, camera.aspect);
    renderer.render(scene, camera);
  });
  addEventListener("pagehide", (e) => {
    if (!e.persisted) {
      renderer.setAnimationLoop(null);
      world?.dispose();
      field.dispose();
      dust.material.dispose();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      removeEventListener("resize", size);
    }
  });
}
