'use client';
import {useEffect, useRef} from 'react';

// Ashima 3D simplex noise (MIT)
const noise = `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const vertex = `${noise}
uniform float uTime; uniform vec2 uMouse;
varying vec3 vNormal; varying vec3 vView; varying float vNoise;
void main(){
  vec3 p=position;
  float n=snoise(p*.9+vec3(uTime*.18,uTime*.14,uTime*.1));
  float n2=snoise(p*2.1-vec3(uTime*.22))*.18;
  float d=(n+n2)*.16+dot(normalize(p),vec3(uMouse,0.))*.08;
  p+=normal*d; vNoise=n;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  vNormal=normalize(normalMatrix*normal); vView=normalize(-mv.xyz);
  gl_Position=projectionMatrix*mv;
}`;

const fragment = `
uniform float uTime; varying vec3 vNormal; varying vec3 vView; varying float vNoise;
vec3 holo(float t){
  t=fract(t);
  vec3 a=vec3(.55,.47,1.); vec3 b=vec3(.45,.78,1.); vec3 c=vec3(1.,.58,.82); vec3 d=vec3(1.,.8,.58);
  if(t<.25) return mix(a,b,smoothstep(0.,.25,t));
  if(t<.5) return mix(b,c,smoothstep(.25,.5,t));
  if(t<.75) return mix(c,d,smoothstep(.5,.75,t));
  return mix(d,a,smoothstep(.75,1.,t));
}
void main(){
  float f=pow(1.-max(dot(vNormal,vView),0.),1.5);
  float t=vNoise*.3+f*.45+vNormal.y*.18+vNormal.x*.08+uTime*.03;
  vec3 c=holo(t);
  vec3 L=normalize(vec3(-.35,.8,.6));
  float diff=.78+.22*max(dot(vNormal,L),0.);
  float spec=pow(max(dot(reflect(-vView,vNormal),L),0.),48.);
  vec3 col=c*diff;
  col=mix(col,vec3(.32,.26,.62),smoothstep(.2,-.9,vNormal.y)*.35);
  col+=vec3(1.)*spec*.7;
  col=mix(col,vec3(1.),f*.4);
  gl_FragColor=vec4(col,1.);
}`;

export default function HeroScene() {
  const mount = useRef(null);
  useEffect(() => {
    const el = mount.current; if (!el) return;
    let disposed = false, cleanup = () => {};
    const probe = document.createElement('canvas');
    // Phones, slow CPUs and data-saver get the static fallback; everyone else loads the
    // 3D scene only after the page has loaded and the browser is idle, so it never
    // competes with first paint or input.
    const lowEnd = navigator.connection?.saveData || (navigator.hardwareConcurrency || 8) <= 4 || window.innerWidth < 760;
    if (lowEnd || !(probe.getContext('webgl2') || probe.getContext('webgl'))) { el.dataset.fallback = '1'; return; }
    let idleId, timer;
    const whenIdle = () => { idleId = 'requestIdleCallback' in window ? requestIdleCallback(start, {timeout: 3000}) : (timer = setTimeout(start, 1500)); };
    if (document.readyState === 'complete') whenIdle(); else window.addEventListener('load', whenIdle, {once: true});
    function start() { if (disposed) return; import('three').then(THREE => {
      if (disposed) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const renderer = new THREE.WebGLRenderer({antialias: true, alpha: true, powerPreference: 'high-performance'});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      el.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, .1, 100); camera.position.set(0, 0, 7.2);
      const group = new THREE.Group(); scene.add(group);

      const uniforms = {uTime: {value: 0}, uMouse: {value: new THREE.Vector2()}};
      const blobGeo = new THREE.IcosahedronGeometry(1.15, 40);
      const blob = new THREE.Mesh(blobGeo, new THREE.ShaderMaterial({vertexShader: vertex, fragmentShader: fragment, uniforms}));
      group.add(blob);

      const shellGeo = new THREE.IcosahedronGeometry(1.9, 1);
      const shell = new THREE.LineSegments(new THREE.EdgesGeometry(shellGeo), new THREE.LineBasicMaterial({color: 0x11110f, transparent: true, opacity: .13}));
      group.add(shell);

      const count = window.innerWidth < 700 ? 1400 : 2600;
      const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
      const palette = [0x8b78ff, 0x72c6ff, 0xff94d1, 0xffcb94, 0x6b6b63, 0x11110f].map(c => new THREE.Color(c));
      for (let i = 0; i < count; i++) {
        const r = 2.35 + Math.random() * 1.3 * Math.random(), t = Math.random() * Math.PI * 2, y = (Math.random() - .5) * .5 * (r - 2.4);
        pos.set([Math.cos(t) * r, y, Math.sin(t) * r], i * 3);
        const pc = palette[Math.floor(Math.random() * palette.length)]; col.set([pc.r, pc.g, pc.b], i * 3);
      }
      const ptsGeo = new THREE.BufferGeometry();
      ptsGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      ptsGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const ring = new THREE.Points(ptsGeo, new THREE.PointsMaterial({size: .02, vertexColors: true, transparent: true, opacity: .75, blending: THREE.NormalBlending, depthWrite: false}));
      ring.rotation.x = .42; ring.rotation.z = -.18; group.add(ring);

      const resize = () => {
        const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
        renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
        group.position.x = w > 960 ? 1.85 : 0; group.position.y = w > 960 ? .1 : .9; group.scale.setScalar(w > 960 ? .92 : .72);
      };
      resize(); const ro = new ResizeObserver(resize); ro.observe(el);

      const target = {x: 0, y: 0}, mouse = {x: 0, y: 0};
      const onMove = e => { target.x = e.clientX / window.innerWidth * 2 - 1; target.y = -(e.clientY / window.innerHeight * 2 - 1); };
      window.addEventListener('pointermove', onMove, {passive: true});

      let visible = true, frame = 0; const clock = new THREE.Clock();
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !reduce) { clock.getDelta(); loop(); } });
      io.observe(el);
      const render = () => {
        const t = clock.elapsedTime, s = Math.min(window.scrollY / window.innerHeight, 1.2);
        mouse.x += (target.x - mouse.x) * .05; mouse.y += (target.y - mouse.y) * .05;
        uniforms.uTime.value = t; uniforms.uMouse.value.set(mouse.x, mouse.y);
        group.rotation.y = t * .08 + mouse.x * .35 + s * 1.1; group.rotation.x = mouse.y * .2 + s * .3;
        shell.rotation.y = -t * .12; shell.rotation.x = t * .05; ring.rotation.y = t * .05;
        camera.position.z = 7.2 + s * 2.2;
        renderer.render(scene, camera);
      };
      const loop = () => { cancelAnimationFrame(frame); if (disposed || !visible) return; clock.getDelta(); render(); frame = requestAnimationFrame(loop); };
      if (reduce) { clock.elapsedTime = 4; render(); } else loop();
      el.dataset.ready = '1';

      cleanup = () => {
        cancelAnimationFrame(frame); io.disconnect(); ro.disconnect(); window.removeEventListener('pointermove', onMove);
        [blobGeo, shellGeo, shell.geometry, ptsGeo].forEach(g => g.dispose());
        [blob.material, shell.material, ring.material].forEach(m => m.dispose());
        renderer.dispose(); renderer.domElement.remove();
      };
    }); }
    return () => { disposed = true; window.removeEventListener('load', whenIdle); if (idleId && 'cancelIdleCallback' in window) cancelIdleCallback(idleId); clearTimeout(timer); cleanup(); };
  }, []);
  return <div ref={mount} className="hero-scene" aria-hidden="true"/>;
}
