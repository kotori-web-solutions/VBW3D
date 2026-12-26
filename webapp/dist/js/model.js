import { outline, solids } from './footprints.js';

export const unit = .16;
export const span = unit * 1152;
export const toWorld = n => (n - 576) * unit;
export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const mix = (a,b,t) => a+(b-a)*t;
export const eye = 1.65;
export const radius = .28;
export const maxStep = .53;
export const spawn = () => ({ x:toWorld(550), z:toWorld(735), yaw:-.155, pitch:.055, y:eye });

function inside(poly,x,z) {
  let hit=false;
  for(let i=0, j=poly.length-1; i<poly.length; j=i++) {
    const [xa,za]=poly[j], [xb,zb]=poly[i];
    if ((za>z)!==(zb>z) && x < (xb-xa)*(z-za)/(zb-za)+xa) hit=!hit;
  }
  return hit;
}

// A uniform index limits collision queries to nearby outlines. The coordinates
// are the very same polygon vertices used to draw the roofs, including holes.
const cells=new Map();
for(const solid of solids){
  const u=solid.loops[0].map(p=>p[0]), v=solid.loops[0].map(p=>p[1]);
  for(let j=Math.floor(Math.min(...v)/24);j<=Math.floor(Math.max(...v)/24);j++){
    for(let i=Math.floor(Math.min(...u)/24);i<=Math.floor(Math.max(...u)/24);i++){
      const key=j*48+i;
      if(!cells.has(key)) cells.set(key,[]);
      cells.get(key).push(solid);
    }
  }
}

export function sample(x,z) {
  const u=x/unit+576, v=z/unit+576;
  if(!inside(outline,u,v)) return -1;
  let height=0;
  const items=cells.get(Math.floor(v/24)*48+Math.floor(u/24));
  if(items) for(const {loops,height:h} of items) {
    if(h>height && loops.reduce((on,loop)=>on!==inside(loop,u,v),false)) height=h;
  }
  return height;
}

const offsets=[[0,0],...Array.from({length:8},(_,i)=>[Math.cos(i*Math.PI/4)*radius,Math.sin(i*Math.PI/4)*radius])];
export function ground(x,z,gain) {
  let h=0;
  for(const [dx,dz] of offsets) {
    const val=sample(x+dx,z+dz);
    if(val<0)return Infinity;
    h=Math.max(h,val);
  }
  return h*gain;
}

export function travel(player,dx,dz,gain,flying) {
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.12));
  for(let i=0;i<n;i++){
    for(const axis of ['x','z']){
      const delta=(axis==='x'?dx:dz)/n;
      if(!delta)continue;
      const limit=flying?player.y-.65:ground(player.x,player.z,gain)+maxStep;
      player[axis]+=delta;
      if(ground(player.x,player.z,gain)>limit)player[axis]-=delta;
    }
  }
}

export function updatePlayer(player,controls,dt,gain,flying) {
  const {forward,side,up,fast}=controls;
  const len=Math.max(1,Math.hypot(forward,side));
  const d=dt*(flying?11:4.6)*(fast?2.1:1)/len;
  const s=Math.sin(player.yaw), c=Math.cos(player.yaw);
  if(flying) player.y=clamp(player.y+up*d,eye,125);
  if(forward||side)travel(player,(s*forward+c*side)*d,(-c*forward+s*side)*d,gain,flying);
  const surface=ground(player.x,player.z,gain);
  if(flying)player.y=Math.max(surface+eye,player.y);
  else player.y=Math.max(surface+.65,mix(player.y,surface+eye,1-Math.exp(-14*dt)));
}

export function landing(player,gain) {
  // Prefer a nearby open space to landing on top of a tall, isolated tower.
  for(let d=0;d<25;d+=.6) {
    for(let i=0;i<32;i++) {
      const t=player.yaw+i*Math.PI/16;
      const x=player.x+d*Math.sin(t), z=player.z-d*Math.cos(t);
      const h=ground(x,z,gain);
      if(h<=maxStep)return {...player,x,z,y:h+eye,pitch:clamp(player.pitch,-.2,.18)};
    }
  }
  return spawn();
}
