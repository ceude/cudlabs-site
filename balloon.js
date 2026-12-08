import * as THREE from './vendor/three.module.min.js';
export { THREE };

function goreTexture(colors){
  const c=document.createElement('canvas');c.width=512;c.height=512;const g=c.getContext('2d');
  const n=colors.length*3, w=c.width/n;
  for(let i=0;i<n;i++){g.fillStyle=colors[i%colors.length];g.fillRect(i*w,0,w+1,c.height);}
  // crown band + equator band
  g.fillStyle='rgba(255,255,255,.18)';g.fillRect(0,c.height*.52,c.width,10);
  g.fillStyle='rgba(0,0,0,.10)';for(let i=0;i<n;i++)g.fillRect(i*w,0,2,c.height);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
}

const PROFILE=[[0.001,1.62],[0.30,1.58],[0.58,1.46],[0.80,1.26],[0.93,1.00],[0.97,0.72],[0.92,0.42],[0.78,0.12],[0.58,-0.16],[0.38,-0.38],[0.22,-0.52],[0.18,-0.58]];

export function createBalloon(colors=['#E0473C','#F6C343','#FBFAF4']){
  const g=new THREE.Group();
  const pts=PROFILE.map(p=>new THREE.Vector2(p[0],p[1]));
  const tex=goreTexture(colors);
  const env=new THREE.Mesh(new THREE.LatheGeometry(pts,48),
    new THREE.MeshStandardMaterial({map:tex,roughness:.62,metalness:0,side:THREE.DoubleSide,emissive:new THREE.Color('#ff7a1a'),emissiveIntensity:0}));
  g.add(env);
  // ropes
  const ropeMat=new THREE.LineBasicMaterial({color:'#5a4632'});
  for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;
    const geo=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(Math.cos(a)*.18,-.58,Math.sin(a)*.18),new THREE.Vector3(Math.cos(a)*.15,-1.02,Math.sin(a)*.15)]);
    g.add(new THREE.Line(geo,ropeMat));}
  // basket
  const basket=new THREE.Mesh(new THREE.CylinderGeometry(.17,.14,.2,8),new THREE.MeshStandardMaterial({color:'#9a6a3a',roughness:.95}));
  basket.position.y=-1.12;g.add(basket);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.17,.022,6,16),new THREE.MeshStandardMaterial({color:'#6b4423',roughness:1}));
  rim.rotation.x=Math.PI/2;rim.position.y=-1.02;g.add(rim);
  // flame
  const flameMat=new THREE.MeshBasicMaterial({color:'#ffb347',transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false});
  const flame=new THREE.Mesh(new THREE.ConeGeometry(.07,.32,12,1,true),flameMat);flame.position.y=-.82;g.add(flame);
  const core=new THREE.Mesh(new THREE.ConeGeometry(.035,.2,10,1,true),new THREE.MeshBasicMaterial({color:'#fff3c4',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
  core.position.y=-.86;g.add(core);
  const light=new THREE.PointLight('#ff8a2b',0,4,1.6);light.position.y=-.2;g.add(light);
  let burn=0;
  g.userData={
    burn:0,
    update(t){
      const target=g.userData.burn; burn+= (target-burn)*.18;
      const f=.55+.45*Math.sin(t*37)*Math.sin(t*23+1.3);
      const s=.25+burn*1.1;
      flame.scale.set(.8+burn*.6, s*(.85+.3*f), .8+burn*.6); flame.position.y=-.9+flame.scale.y*.16*.32/.32;
      core.scale.set(1,s*(.8+.4*f),1); core.position.y=-.92+core.scale.y*.1;
      flameMat.opacity=.5+burn*.5;
      light.intensity=burn*(6+3*f);
      env.material.emissiveIntensity=burn*(.16+.06*f);
    }
  };
  return g;
}

export function makeRenderer(canvas){
  const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
  r.setPixelRatio(Math.min(devicePixelRatio,2));r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
  return r;
}
export function lights(scene,warm='#ffd9b0'){
  scene.add(new THREE.HemisphereLight('#dff0ff','#d8a878',1.25));
  const sun=new THREE.DirectionalLight(warm,2.1);sun.position.set(-4,3,5);scene.add(sun);
}
export const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
