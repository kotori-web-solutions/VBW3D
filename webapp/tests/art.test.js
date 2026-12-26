import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { outline, solids } from '../dist/js/footprints.js';
import { spawn, updatePlayer, sample, ground, toWorld, landing, travel, eye } from '../dist/js/model.js';
import { flatView, between, personView, overview } from '../dist/js/scene.js';
import { detectLanguage, languages, messages } from '../dist/js/languages.js';

test('Browser language preferences and regional variants',()=>{
  assert.equal(detectLanguage(['fr-CA','nl-BE','en-US']),'nl');
  assert.equal(detectLanguage(['DE-AT','nl']),'de');
  assert.equal(detectLanguage(['en-GB','de-DE']),'en');
  assert.equal(detectLanguage(['ja-JP','es']),'en');
  assert.equal(detectLanguage([]),'en');
});

test('All interface languages cover the same labels and keyboard shortcuts',()=>{
  const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
  const labels=[...html.matchAll(/data-(?:label|button|text|tip)="([^"]+)"/g)].map(m=>m[1]);
  const keys=Object.keys(messages.de).sort();
  for(const lang of languages){
    const dict=messages[lang];
    assert.deepEqual(Object.keys(dict).sort(),keys);
    for(const key of [...keys,...labels]){
      assert.ok(dict[key]?.trim(),lang+' '+key);
      assert.deepEqual(dict[key].match(/\[[A-Za-z]+\]/g),messages.de[key].match(/\[[A-Za-z]+\]/g));
    }
  }
});

test('Museumsdatei mit eingebettetem Farbprofil',()=>{
  const data=readFileSync(new URL('../dist/assets/victory-boogie-woogie.jpg',import.meta.url));
  assert.equal(createHash('sha256').update(data).digest('hex'),
    '4f595ebcf5571ea68427e7945680d258373643c386b05bcb67563f3b493c5a5d');
  assert.ok(data.includes(Buffer.from('Adobe RGB (1998)')));
  const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
  assert.match(html,/<img id="painting"[^>]+src="assets\/victory-boogie-woogie.jpg"/);
});
test('Raumkoordinaten, Grundrisse und offene Bereiche',()=>{
  assert.equal(solids.length,384);
  assert.equal(sample(toWorld(540),toWorld(728)),0);
  assert.ok(sample(toWorld(600),toWorld(620))>14);
  assert.equal(sample(toWorld(500),toWorld(70)),-1);
  assert.ok(Math.abs((outline[0][0]-576)*.16-toWorld(61))<.0001);
  for(const s of solids){
    assert.ok(s.height>0);
    for(const points of s.loops) {
      assert.ok(points.length>=3);
      for(const [x,z] of points)assert.ok(x>0 && z>0 && x<1152 && z<1152);
    }
  }
});
test('Freier Start, feste Wand, sichere Landung und Bildrand',()=>{
  const p=spawn();
  for(let i=0;i<60;i++)updatePlayer(p,{forward:1,side:0,up:0},1/60,.6,false);
  assert.ok(spawn().z-p.z>4);
  const a={x:toWorld(560),z:toWorld(625),y:eye};
  travel(a,16,0,1,false);
  assert.ok(a.x<toWorld(580));
  a.y=40;travel(a,7,0,1,true);
  assert.ok(a.x>toWorld(600));
  const l=landing({...a,yaw:0,pitch:-.5},1);
  assert.ok(ground(l.x,l.z,1)<.54);
  travel(a,200,0,1,true);
  assert.ok(Number.isFinite(ground(a.x,a.z,1)));
  assert.ok(!Number.isFinite(ground(a.x+1,a.z,1)));
});
test('Kamerafahrt und korrekte Bildmitte',()=>{
  globalThis.innerWidth=1300;globalThis.innerHeight=820;
  const top=flatView({width:800,height:800,left:250,top:10});
  assert.equal(top.x,0);assert.equal(top.z,0);
  assert.ok(Math.abs(top.y*2*Math.tan(25*Math.PI/180)*800/820-1152*.16)<.00001);
  const orbit=overview(0,.66,245,36,1), walk=personView(spawn(),false);
  for(let k=0;k<=100;k++)assert.ok(Object.values(between(orbit,walk,k/100)).every(Number.isFinite));
});
