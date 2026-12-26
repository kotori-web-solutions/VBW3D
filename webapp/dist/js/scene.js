import * as T from '../assets/three.module.min.js';
import { outline, solids } from './footprints.js';
import { toWorld, span, mix } from './model.js';

class Batch {
  pos=[]; uv=[]; colors=[];
  add(point,y,u,v,col){
    this.pos.push(toWorld(point[0]),y,toWorld(point[1]));
    this.uv.push(u,v);
    if(col)this.colors.push(col.r,col.g,col.b);
  }
  finish(material){
    const geometry=new T.BufferGeometry();
    const attr=(name,arr,size)=>geometry.setAttribute(name,new T.Float32BufferAttribute(arr,size));
    attr('position',this.pos,3);
    attr('uv',this.uv,2);
    if(this.colors.length)attr('color',this.colors,3);
    geometry.computeVertexNormals();
    const mesh=new T.Mesh(geometry,material);
    mesh.castShadow=mesh.receiveShadow=true;
    return mesh;
  }
}

// Orthogonal projection of the SAME photograph across every horizontal face.
// Face boundaries decide depth only, never the colour or the UV coordinates.
function cap(batch,loops,h) {
  const paths=loops.map(loop=>loop.map(([x,z])=>new T.Vector2(x,z)));
  const triangles=T.ShapeUtils.triangulateShape(paths[0],paths.slice(1));
  const points=loops.flat();
  for(const [a,b,c] of triangles){
    for(const i of [a,c,b]){
      const p=points[i];
      batch.add(p,h,p[0]/1152,1-p[1]/1152);
    }
  }
}

function edge(batch,loops,h,color,base=0) {
  const tint=new T.Color().setRGB(...color.map(v=>v/255),T.SRGBColorSpace);
  const dark=tint.clone().multiplyScalar(.69);
  const light=tint.clone().multiplyScalar(1.09);
  for(const loop of loops){
    let u=0;
    for(let i=0;i<loop.length;i++){
      const a=loop[i], b=loop[(i+1)%loop.length];
      const v=u+Math.hypot(a[0]-b[0],a[1]-b[1])/12;
      batch.add(a,base,u,0,dark);batch.add(a,h,u,h/2,light);batch.add(b,h,v,h/2,light);
      batch.add(a,base,u,0,dark);batch.add(b,h,v,h/2,light);batch.add(b,base,v,0,dark);
      u=v;
    }
  }
}

// Fine-grained paper on the new vertical cuts, independent of the photograph.
function paper(){
  const data=new Uint8Array(256*256*4);
  let seed=3819;
  for(let i=0;i<data.length/4;i++){
    seed=(seed*16807)%2147483647;
    const value=245+Math.sin((i%256)*Math.PI/2)*3+Math.sin((i>>8)*Math.PI/2)*3+seed/2147483647*10;
    data.fill(Math.min(255,value),i*4,i*4+3);data[i*4+3]=255;
  }
  const texture=new T.DataTexture(data,256,256);
  texture.wrapS=texture.wrapT=T.RepeatWrapping;
  texture.magFilter=T.LinearFilter;
  texture.minFilter=T.LinearMipmapLinearFilter;
  texture.generateMipmaps=true;
  texture.needsUpdate=true;
  return texture;
}

export class Gallery {
  constructor(canvas,photo){
    const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'});
    if(!context)throw new Error('WebGL 2 unavailable');
    const renderer=this.renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
    renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=T.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate=false;
    const scene=this.scene=new T.Scene();
    this.camera=new T.PerspectiveCamera(54,1,.045,2600);
    this.camera.rotation.order='YXZ';
    scene.fog=new T.FogExp2(0xf0f3f5,.003);
    const ambient=new T.HemisphereLight(0xfffefe,0xe6e1d8,2.1);
    const sun=this.sun=new T.DirectionalLight(0xfffaf2,1.42);
    sun.position.set(-80,142,62);
    sun.castShadow=true;
    const low=matchMedia('(pointer:coarse)').matches;
    sun.shadow.mapSize.setScalar(low?1024:2048);
    Object.assign(sun.shadow.camera,{left:-90,right:90,bottom:-90,top:90,near:50,far:325});
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.bias=-.00015;
    sun.shadow.normalBias=.027;
    scene.add(ambient,sun,sun.target);
    // Browsers manage the embedded Adobe RGB profile for the photograph.
    // On constrained GPUs only the spatial texture needs a smaller copy.
    let source=photo;
    const max=renderer.capabilities.maxTextureSize;
    if(max<photo.naturalWidth||low){
      source=document.createElement('canvas');
      source.width=source.height=Math.min(3072,max);
      const c=source.getContext('2d');
      c.imageSmoothingQuality='high';
      c.drawImage(photo,0,0,source.width,source.height);
    }
    const texture=new T.Texture(source);
    texture.colorSpace=T.SRGBColorSpace;
    texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
    texture.needsUpdate=true;
    const paint=new T.MeshLambertMaterial({map:texture});
    const paperMaterial=new T.MeshLambertMaterial({vertexColors:true,map:paper(),side:T.DoubleSide});
    const floor=new Batch(),rim=new Batch(),tops=new Batch(),walls=new Batch();
    cap(floor,[outline],0);
    edge(rim,[outline],0,[235,232,222],-.58);
    for(const {loops,color,height} of solids){
      cap(tops,loops,height);
      edge(walls,loops,height,color);
    }
    const base=floor.finish(paint);
    base.castShadow=false;
    const city=this.city=new T.Group();
    city.add(tops.finish(paint),walls.finish(paperMaterial));
    scene.add(base,rim.finish(paperMaterial),city);
    // A soft contact shadow under the perimeter of the floating support.
    const shadow=new T.Mesh(new T.PlaneGeometry(192,192),new T.ShaderMaterial({
      transparent:true,depthWrite:false,
      vertexShader:'varying vec2 v; void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'varying vec2 v; void main(){float d=abs(v.x)+abs(v.y);gl_FragColor=vec4(.18,.16,.13,.21*(1.-smoothstep(80.,90.,d)));}'
    }));
    shadow.rotation.x=-Math.PI/2;shadow.position.set(1,-1.7,-2.1);
    const sky=this.sky=new T.Mesh(new T.SphereGeometry(395,30,20),new T.ShaderMaterial({
      side:T.BackSide,depthWrite:false,uniforms:{amount:{value:0}},
      vertexShader:'varying float h;void main(){h=normal.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'uniform float amount;varying float h;void main(){vec3 c=mix(vec3(.971,.977,.983),vec3(.73,.815,.9),smoothstep(-.05,.82,h));gl_FragColor=vec4(mix(vec3(1.),c,amount),1.);}'
    }));
    sky.renderOrder=-2;
    scene.add(shadow,sky);
    this.corners=outline.map(([u,v])=>new T.Vector3(toWorld(u),0,toWorld(v)));
    this.resize();
  }

  resize(){
    const w=innerWidth,h=innerHeight;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(4e6/(w*h))));
    this.renderer.setSize(w,h,false);
    this.camera.aspect=w/h;
    this.camera.updateProjectionMatrix();
    this.renderer.shadowMap.needsUpdate=true;
  }

  render(view,gain){
    const {camera,scene,renderer,city}=this;
    camera.position.set(view.x,view.y,view.z);
    camera.rotation.set(view.pitch,-view.yaw,0,'YXZ');
    camera.fov=view.fov;
    camera.updateProjectionMatrix();
    const centering=view.center*Math.min(1,Math.max(0,(camera.position.length()-95)/55));
    if(centering){
      camera.updateMatrixWorld();
      const points=this.corners.map(p=>p.clone().project(camera));
      const middle=axis=>{
        const values=points.map(p=>p[axis]);
        return (Math.min(...values)+Math.max(...values))/2;
      };
      camera.projectionMatrix.elements[8]=centering*middle('x');
      camera.projectionMatrix.elements[9]=centering*(middle('y')-.025);
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    }
    this.sky.position.copy(camera.position);
    this.sky.material.uniforms.amount.value=view.air;
    if(this.gain!==gain){
      this.gain=gain;
      city.visible=gain>.001;
      city.scale.y=Math.max(.001,gain);
      renderer.shadowMap.needsUpdate=true;
    }
    scene.fog.density=.0043*view.air;
    renderer.render(scene,camera);
  }
}

export function overview(angle,tilt,distance,fov=50,center=0){
  return {
    x:-Math.sin(angle)*distance*Math.cos(tilt),
    y:Math.sin(tilt)*distance,
    z:Math.cos(angle)*distance*Math.cos(tilt),
    pitch:-tilt,yaw:angle,fov,air:0,center
  };
}

export function flatView(box){
  const scale=span/box.width;
  return {...overview(0,Math.PI/2,innerHeight*scale/(2*Math.tan(25*Math.PI/180))),
    x:(innerWidth/2-box.left-box.width/2)*scale,z:(innerHeight/2-box.top-box.height/2)*scale};
}

export function personView(player,flying){
  return {...player,fov:flying?66:72,air:flying?.65:1,center:0};
}

export function between(a,b,u) {
  const delta=Math.atan2(Math.sin(b.yaw-a.yaw),Math.cos(b.yaw-a.yaw));
  return {x:mix(a.x,b.x,u),z:mix(a.z,b.z,u),y:mix(a.y,b.y,u),
    yaw:a.yaw+delta*u,pitch:mix(a.pitch,b.pitch,u),fov:mix(a.fov,b.fov,u),air:mix(a.air,b.air,u),
    center:mix(a.center,b.center,u)};
}
