// Rebuild the spatial interpretation only. The photograph is always served as-is.
// Requires sharp. Coordinates in the output are in a 1152 x 1152 reference frame.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const { createHash } = require('node:crypto');
const root = path.join(__dirname, '../dist');
const original = fs.readFileSync(path.join(root, 'assets/victory-boogie-woogie.jpg'));
if (createHash('sha256').update(original).digest('hex') !==
    '4f595ebcf5571ea68427e7945680d258373643c386b05bcb67563f3b493c5a5d') {
  throw Error('Unexpected image. Recalibrate before changing the reference.');
}

const scale = 2, resolution = 1152 * scale, stride = resolution + 1;
const outline = [[61, 566], [577.8, 39], [1098.2, 562.3], [577.2, 1083.7]];
function interior(x, z, margin) {
  return outline.every(([a,b],i) => {
    const [c,d] = outline[(i+1)%4];
    return (x-a)*(b-d) + (z-b)*(c-a) > margin * Math.hypot(c-a,d-b);
  });
}
function pigment(r, g, b) {
  if (r > g * 1.65 && r > b * 1.5 && r > 93) return 1;
  if (b > r * 1.7 && b > g * 1.32 && b > 90) return 2;
  if (g > b * 1.42 && r > b * 1.85 && r > 145 && g > 98) return 3;
  if (r+g+b < 230) return 4;
  if (r+g+b < 638 && b-r>13 && g >= r-3 && b-r < 55) return 5;
  return 0;
}
function classify(rgb) {
  let labels = new Uint8Array(resolution**2);
  for (let i=0; i<labels.length; i++) {
    const color=pigment(rgb[3*i],rgb[3*i+1],rgb[3*i+2]);
    if (color && interior((i%resolution+.5)/scale,(Math.floor(i/resolution)+.5)/scale,1.35)) {
      labels[i]=color;
    }
  }
  // Suppress cracks, stray fibers and tiny JPEG variations in the height field.
  for (const radius of [3,2]) {
    const out=labels.slice(), counts=new Uint16Array(6);
    for(let i=resolution*6; i<labels.length-resolution*6; i++){
      const n=labels[i];
      if(n===labels[i-1] && n===labels[i+1] && n===labels[i-resolution] && n===labels[i+resolution]) continue;
      counts.fill(0);
      for(let y=-radius;y<=radius;y++)
        for(let x=-radius;x<=radius;x++) counts[labels[i+y*resolution+x]]++;
      out[i]=counts.indexOf(Math.max(...counts));
    }
    labels=out;
  }
  return labels;
}

function simplify(chain) {
  const a=chain[0], b=chain[chain.length-1], dx=b[0]-a[0],dz=b[1]-a[1];
  let max=1.6**2, pivot=0;
  for(let i=1;i<chain.length-1;i++){
    const [x,z]=chain[i];
    const t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));
    const dist=(x-a[0]-dx*t)**2+(z-a[1]-dz*t)**2;
    if(dist>max){max=dist;pivot=i}
  }
  if(!pivot) return [a,b];
  return simplify(chain.slice(0,pivot+1)).slice(0,-1).concat(simplify(chain.slice(pivot)));
}

function contours(edges) {
  const result=[];
  while(edges.size){
    const first=edges.keys().next().value;
    const ring=[];
    let next=first;
    do{
      const k=next, ends=edges.get(k);
      ring.push([(k%stride)/scale,Math.floor(k/stride)/scale]);
      next=ends.pop();
      if(!ends.length)edges.delete(k);
    }while(next!==first);
    ring.push(ring[0]);
    const reduced=simplify(ring).slice(0,-1);
    const area=reduced.reduce((sum,[x,z],i)=>{
      const [u,v]=reduced[(i+1)%reduced.length];
      return sum+(x*v-u*z)/2;
    },0);
    if(Math.abs(area)>8) result.push({area,ring:reduced});
  }
  return result.sort((a,b)=>b.area-a.area).map(item=>item.ring);
}

function regions(labels,rgb) {
  const visited = new Uint8Array(labels.length), result = [];
  const steps=[-resolution,1,resolution,-1], corners=[0,1,1+stride,stride,0];
  for(let start=0;start<labels.length;start++) {
    if(!labels[start]||visited[start])continue;
    const tag=labels[start], queue=[start], edges=new Map(), total=[0,0,0];
    visited[start]=1;
    let minX=resolution,minZ=resolution,maxX=0,maxZ=0;
    for(let j=0;j<queue.length;j++){
      const i=queue[j], x=i%resolution, z=Math.floor(i/resolution), k=x+z*stride;
      minX=Math.min(minX,x); maxX=Math.max(maxX,x);
      minZ=Math.min(minZ,z); maxZ=Math.max(maxZ,z);
      for(let c=0;c<3;c++)total[c]+=rgb[3*i+c];
      for(let s=0;s<4;s++){
        const adj=i+steps[s];
        if(labels[adj]!==tag){
          const from=k+corners[s], to=k+corners[s+1];
          if(!edges.has(from)) edges.set(from,[]);
          edges.get(from).push(to);
        } else if(!visited[adj]){visited[adj]=1;queue.push(adj)}
      }
    }
    const area=queue.length/scale**2;
    if(area<(tag===5?420:28) || Math.min(maxX-minX,maxZ-minZ)<scale*3.1)continue;
    const loops=contours(edges);
    if(!loops.length) continue;
    const size=Math.sqrt(area);
    const color=total.map(value=>Math.round(value/queue.length));
    // Broad accents can rise to full height. Small tape pieces stay low enough
    // to step over where they interrupt the larger open areas.
    const gain=[0,1.06,1.36,.8,.93,.12][tag];
    const height=tag===5 ? Math.min(.60,size*.006) :
      gain * (size<15 ? .35 : Math.min(20,.27*(size-12)+.28));
    result.push({color,height:Math.round(height*100)/100,loops});
  }
  return result;
}
(async()=>{
  const rgb=await sharp(original).resize(resolution).toColourspace('srgb').removeAlpha().raw().toBuffer();
  const solids=regions(classify(rgb),rgb);
  console.log(solids.length,'solids,',solids.reduce((n,r)=>n+r.loops.flat().length,0),'corners');
  fs.writeFileSync(path.join(root,'js/footprints.js'),
    '// Generated by tools/extract.cjs from the museum photograph.\n'+
    'export const outline = '+JSON.stringify(outline)+';\nexport const solids = [\n'+
    solids.map(s=>JSON.stringify(s)).join(',\n')+'\n];\n');
})();
