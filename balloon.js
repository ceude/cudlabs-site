import * as THREE from './vendor/three.module.min.js';
export { THREE };
export const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

// Refined envelope designs: mostly ivory fabric with a few precise accent gores and bands.
export const DESIGNS={
  baron:{base:'#F3ECDF',accent:'#7A2E3A',second:'#C9A15B',pattern:'alternate'},
  ivory:{base:'#F1EBE0',accent:'#C9A15B',second:'#2C2A4A',pattern:'band'},
  dusk:{base:'#2C2A4A',accent:'#C9A15B',second:'#E9DDCB',pattern:'crown'},
  rose:{base:'#F1E6E2',accent:'#C98493',second:'#7A2E3A',pattern:'pair'},
  sage:{base:'#E9E8DC',accent:'#5E7A5A',second:'#C9A15B',pattern:'alternate'},
};
const GORES=16;
function envelopeTexture(d){
  const c=document.createElement('canvas');c.width=2048;c.height=1024;const g=c.getContext('2d');
  const w=c.width/GORES,H=c.height;
  g.fillStyle=d.base;g.fillRect(0,0,c.width,H);
  for(let i=0;i<GORES;i++){
    const x=i*w;
    if(d.pattern==='alternate'&&i%2===0){g.fillStyle=d.accent;g.fillRect(x,0,w,H);}
    if(d.pattern==='pair'&&(i%4===0||i%4===1)){g.fillStyle=d.accent;g.fillRect(x,H*.18,w,H*.64);}
    if(d.pattern==='crown'){g.fillStyle=i%2?d.second:d.base;g.fillRect(x,H*.72,w,H*.28);}
  }
  // v is 0 at mouth, 1 at crown
  const band=(v0,v1,col)=>{g.fillStyle=col;g.fillRect(0,H*(1-v1),c.width,H*(v1-v0));};
  if(d.pattern==='band'){band(.46,.56,d.accent);band(.42,.44,d.second);band(.58,.60,d.second);}
  if(d.pattern==='alternate'){band(.52,.545,d.second);}
  if(d.pattern==='crown'){band(.86,1,d.accent);}
  band(0,.07,d.pattern==='crown'?d.accent:d.second);
  // seams + load tapes
  g.globalAlpha=.22;g.fillStyle='#3a2a20';
  for(let i=0;i<GORES;i++)g.fillRect(i*w-1.5,0,3,H);
  for(let k=1;k<9;k++)g.fillRect(0,H*k/9,c.width,1.5);
  g.globalAlpha=1;
  // soft fabric grain
  const img=g.getImageData(0,0,c.width,H),p=img.data;
  for(let i=0;i<p.length;i+=4){const n=(Math.random()-.5)*7;p[i]+=n;p[i+1]+=n;p[i+2]+=n;}
  g.putImageData(img,0,0);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;
}
function glowMap(){ // emissive: strongest at the mouth, fading upward
  const c=document.createElement('canvas');c.width=4;c.height=256;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,256,0,0);gr.addColorStop(0,'#fff');gr.addColorStop(.35,'#a85a20');gr.addColorStop(.8,'#200800');gr.addColorStop(1,'#000');
  g.fillStyle=gr;g.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
function wicker(){
  const c=document.createElement('canvas');c.width=128;c.height=128;const g=c.getContext('2d');
  g.fillStyle='#8a5a32';g.fillRect(0,0,128,128);
  for(let y=0;y<128;y+=8)for(let x=0;x<128;x+=16){g.fillStyle=((x+y)/8)%2?'#a87444':'#734726';g.fillRect(x+(y%16?8:0),y,12,6);}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;
}
function flameSprite(){
  const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
  const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,240,200,1)');gr.addColorStop(.25,'rgba(255,170,70,.85)');gr.addColorStop(.6,'rgba(255,100,30,.25)');gr.addColorStop(1,'rgba(255,80,20,0)');
  g.fillStyle=gr;g.fillRect(0,0,128,128);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
let SHARED;
function shared(){return SHARED||(SHARED={glow:glowMap(),wicker:wicker(),flame:flameSprite()});}

function profile(){
  const ctrl=[[0,1.62],[.42,1.56],[.78,1.36],[.96,1.04],[1.0,.70],[.93,.36],[.76,.02],[.52,-.32],[.30,-.56],[.20,-.66]];
  const curve=new THREE.SplineCurve(ctrl.map(p=>new THREE.Vector2(p[0],p[1])));
  const pts=curve.getPoints(72);pts[0].x=0.0001;return pts;
}

export function createBalloon(design=DESIGNS.baron){
  const S=shared(),g=new THREE.Group();
  const geo=new THREE.LatheGeometry(profile(),GORES*8);
  // scallop each gore slightly so the envelope reads as sewn panels
  const pos=geo.attributes.position,v=new THREE.Vector3();
  for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i);const a=Math.atan2(v.z,v.x),r=Math.hypot(v.x,v.z);
    const k=1+.022*Math.abs(Math.sin(a*GORES/2));pos.setXYZ(i,Math.cos(a)*r*k,v.y,Math.sin(a)*r*k);}
  geo.computeVertexNormals();
  const env=new THREE.Mesh(geo,new THREE.MeshPhysicalMaterial({map:envelopeTexture(design),roughness:.78,sheen:.6,sheenRoughness:.5,sheenColor:new THREE.Color('#fff3e0'),side:THREE.DoubleSide,
    emissive:new THREE.Color('#ff9a4a'),emissiveMap:S.glow,emissiveIntensity:0}));
  g.add(env);
  const ropeMat=new THREE.MeshStandardMaterial({color:'#4a3a2c',roughness:1});
  for(let i=0;i<8;i++){const a=i*Math.PI/4;const top=new THREE.Vector3(Math.cos(a)*.2,-.66,Math.sin(a)*.2),bot=new THREE.Vector3(Math.cos(a)*.13,-1.0,Math.sin(a)*.13);
    const len=top.distanceTo(bot);const m=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,len,4),ropeMat);m.position.copy(top).add(bot).multiplyScalar(.5);m.lookAt(bot);m.rotateX(Math.PI/2);g.add(m);}
  const frame=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.05,12),new THREE.MeshStandardMaterial({color:'#2a2a2e',metalness:.8,roughness:.35}));frame.position.y=-.9;g.add(frame);
  const basket=new THREE.Mesh(new THREE.BoxGeometry(.28,.2,.28),new THREE.MeshStandardMaterial({map:S.wicker,roughness:1}));basket.position.y=-1.1;g.add(basket);
  const rim=new THREE.Mesh(new THREE.BoxGeometry(.3,.025,.3),new THREE.MeshStandardMaterial({color:'#5b3a22',roughness:.9}));rim.position.y=-1.0;g.add(rim);
  const flame=new THREE.Sprite(new THREE.SpriteMaterial({map:S.flame,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));flame.position.y=-.8;g.add(flame);
  const light=new THREE.PointLight('#ff9040',0,3,1.5);light.position.y=-.35;g.add(light);
  let burn=0;
  g.userData={burn:0,update(t){
    burn+=(g.userData.burn-burn)*.12;
    const f=.75+.25*Math.sin(t*31)*Math.sin(t*19+1.1);
    const s=.07+burn*.32*f;flame.scale.set(s*.8,s*1.5,1);flame.position.y=-.86+s*.45;flame.material.opacity=.35+burn*.65;
    light.intensity=burn*5*f;env.material.emissiveIntensity=burn*.55*f;
  }};
  return g;
}

export function makeRenderer(canvas){
  const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
  r.setPixelRatio(Math.min(devicePixelRatio,2));r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.0;
  return r;
}
// Golden-hour rig: low warm sun behind the balloons gives a rim of light, cool sky fill from the front.
export function lights(scene,{fog='#E9C9B0',sun='#FFC58A'}={}){
  scene.fog=new THREE.Fog(fog,14,42);
  scene.add(new THREE.HemisphereLight('#CFD8F0','#C08A66',.9));
  const key=new THREE.DirectionalLight(sun,2.6);key.position.set(5,2,-4);scene.add(key);
  const fill=new THREE.DirectionalLight('#FFE6CF',1.1);fill.position.set(-3,1,6);scene.add(fill);
}
