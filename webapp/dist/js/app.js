import { clamp, ground, landing, mix, spawn, updatePlayer } from './model.js';
import { Gallery, between, flatView, overview, personView } from './scene.js';
import { detectLanguage, messages, readPreference, savePreference } from './languages.js';
import { createPlayer } from './music.js';
import { renderLegal } from './legal.js';

const $=s=>document.querySelector(s);
const wrapAngle=a=>Math.atan2(Math.sin(a),Math.cos(a));
const controls=[...document.querySelectorAll('[data-mode]')];
const stage=$('#stage'), photo=$('#painting'), canvas=$('#world'), body=document.body;
const range=$('#amount'), status=$('#status'), hint=$('#hint');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let mode='art', target='art', gallery, player=spawn(), gain=+range.value/100;
let orbit, flight, hintTimer, statusTimer, preparing=false, dirty=false;
let artSize=0, size=0, panX=0, panZ=0, zoom=1;
let keys=new Set(), stick={forward:0,side:0}, stickPointer, pointers=new Map();
const languageMenu=$('#language');
const music=createPlayer(clearInput);
let language, text, statusKey;

function translateButton(button,key) {
  const {tip, key:shortcut}=button.dataset;
  const caption=button.querySelector('span');
  if(caption)caption.textContent=text[key];
  button.setAttribute('aria-label',text[key]);
  button.title=text[tip||key]+(shortcut?' ('+shortcut+')':'');
}
function translate() {
  const detected=detectLanguage([...(navigator.languages||[]),navigator.language]);
  language=languageMenu.value==='auto'?detected:languageMenu.value;
  text=messages[language];
  document.documentElement.lang=language;
  document.title='Victory Boogie Woogie · '+text.artist;
  photo.alt=text.alt;
  $('#current-language').textContent=language.toUpperCase();
  languageMenu.options[0].textContent=text.auto+' ('+detected.toUpperCase()+')';
  languageMenu.querySelector('optgroup').label=text.rememberLanguage;
  languageMenu.title=text.language+' · '+languageMenu.selectedOptions[0].textContent;
  for(const el of document.querySelectorAll('[data-text]')) {
    const value=text[el.dataset.text];
    // Key names stay inline in each language, including when word order changes.
    el.replaceChildren(...value.split(/\[([A-Za-z]+)\]/).map((part,i)=>{
      if(i%2===0)return part;
      const key=document.createElement('kbd');
      key.textContent=part;
      return key;
    }));
  }
  for(const el of document.querySelectorAll('[data-label]'))el.setAttribute('aria-label',text[el.dataset.label]);
  for(const button of document.querySelectorAll('[data-button]'))translateButton(button,button.dataset.button);
  music.translate(text,language);
  $('#museum').href='https://www.kunstmuseum.nl/'+(language==='nl'?'nl/collectie':'en/collection')+'/victory-boogie-woogie';
  $('#license').href='https://creativecommons.org/licenses/by-nc/4.0/deed.'+language;
  renderLegal(language);
  if(statusKey)status.textContent=text[statusKey];
  ui(target);
  updateFullscreen();
  updatePercent();
  if(!flight){
    if(mode==='art')placePhoto();
    else showHint();
  }
}
languageMenu.addEventListener('change',()=>{
  savePreference(languageMenu.value);
  translate();
  if(!languageMenu.matches(':focus-visible'))stage.focus({preventScroll:true});
});
languageMenu.addEventListener('focus',clearInput);
addEventListener('languagechange',translate);

function notify(key){
  clearTimeout(statusTimer);
  statusKey=key;
  status.textContent=key?text[key]:'';
  if(key)statusTimer=setTimeout(()=>notify(''),5500);
}
function showHint(){
  clearTimeout(hintTimer);
  const prefix=matchMedia('(pointer:coarse)').matches?'touch_':'hint_';
  hint.textContent=mode==='art'?'':text[prefix+mode];
  hint.classList.remove('faded');
  hintTimer=setTimeout(()=>hint.classList.add('faded'),5000);
}

// A normal, unfiltered image is the final frame of every return to the artwork.
// The 1:1 view snaps the image origin to the physical display pixel grid.
function fitSize(){
  if(body.classList.contains('hidden-ui')) {
    artSize=Math.floor(Math.min(innerHeight,innerWidth));
    return innerHeight/2;
  }
  const top=$('.top').getBoundingClientRect().bottom;
  const bottom=$('footer').getBoundingClientRect().top;
  const b=bottom-22;
  // Neither captions nor their shadows may overlap the reference, even in
  // the four blank corners. Put it between the tools when space permits.
  const gap=2*Math.min(innerWidth/2-$('.identity').getBoundingClientRect().right,
    $('nav').getBoundingClientRect().left-innerWidth/2)-20;
  const low=Math.min(18,innerHeight*.02);
  const below=Math.min(innerWidth,b-top-10);
  const between=Math.min(gap,b-low);
  const a=below>=between?top+10:low;
  artSize=Math.max(1,Math.floor(Math.max(below,between)));
  return (a+b)/2;
}
function placePhoto(){
  const center=fitSize();
  const dpr=window.devicePixelRatio || 1;
  const pixel=x=>Math.round(x*dpr)/dpr;
  const isActual=zoom==='native';
  size=isActual?photo.naturalWidth/dpr:pixel(artSize*zoom);
  const expanded=size>artSize+.5;
  panX=clamp(panX,-Math.max(0,(size-artSize)/2),Math.max(0,(size-artSize)/2));
  panZ=clamp(panZ,-Math.max(0,(size-artSize)/2),Math.max(0,(size-artSize)/2));
  const top=isActual?innerHeight/2:expanded?mix(center,innerHeight/2,Math.min(1,size/artSize-1)):center;
  Object.assign(photo.style,{margin:'0',inset:'auto',width:size+'px',height:size+'px',
    left:pixel((innerWidth-size)/2+panX)+'px',top:pixel(top-size/2+panZ)+'px'});
  body.classList.toggle('zoomed',expanded&&target==='art');
  $('#minus').disabled=!expanded;
  $('#plus').disabled=size>=maxWidth()-.5;
  $('#actual').setAttribute('aria-pressed',String(isActual));
}
function maxWidth(){return Math.max(artSize,photo.naturalWidth/devicePixelRatio*2)}
function changeZoom(factor,x=innerWidth/2,y=innerHeight/2){
  if(mode==='orbit'){
    orbit.zoom=clamp(orbit.zoom/factor,.34,1.9);
    dirty=true;return;
  }
  if(mode!=='art'||flight||preparing)return;
  const before=photo.getBoundingClientRect();
  const next=clamp(size*factor,artSize,maxWidth());
  const oldX=(x-before.left)/before.width-.5, oldZ=(y-before.top)/before.height-.5;
  zoom=next/artSize;
  panX=panZ=0;placePhoto();
  const bounds=photo.getBoundingClientRect();
  panX=x-bounds.left-(oldX+.5)*size;
  panZ=y-bounds.top-(oldZ+.5)*size;
  placePhoto();
}
function fit(){
  body.classList.remove('zoomed');
  zoom=1;panX=panZ=0;
  placePhoto();
}
$('#plus').onclick=()=>changeZoom(1.45);
$('#minus').onclick=()=>changeZoom(1/1.45);
$('#actual').onclick=()=>{
  if(zoom==='native')return fit();
  if(zoom===1)panX=panZ=0;
  else changeZoom(photo.naturalWidth/devicePixelRatio/size);
  zoom='native';placePhoto();
};
$('#fit').onclick=fit;

function defaults(){return {angle:-.46,tilt:.66,zoom:1}}
orbit=defaults();
function orbitView(o=orbit) {
  const ratio=innerHeight/innerWidth;
  const d=Math.max(245,ratio*282)*o.zoom;
  return overview(o.angle,o.tilt,d,36,1);
}
function pose(m){
  if(m==='art')return flatView(photo.getBoundingClientRect());
  if(m==='orbit')return orbitView();
  return personView(player,m==='fly');
}
function ui(m){
  body.dataset.view=m;
  translateButton($('#switchView'),m==='art'?'viewRelief':'art');
  $('#switchView use').setAttribute('href',m==='art'?'#i-deck':'#i-art');
  for(const button of controls)button.setAttribute('aria-pressed',String(m===button.dataset.mode));
  body.classList.toggle('zoomed',m==='art'&&size>artSize+.5);
}
function reset(){
  if(mode==='art')fit();
  else if(mode==='orbit')orbit=defaults();
  else {
    player=spawn();
    if(mode==='fly')Object.assign(player,{y:22,pitch:-.58});
  }
  dirty=true;
}
$('#reset').onclick=reset;
function clearInput(){
  keys.clear();pointers.clear();
  stick.forward=stick.side=0;stickPointer=null;
  $('#move div').style.transform='';
}
function finish(m){
  mode=target=m;flight=null;
  canvas.hidden=m==='art';photo.hidden=m!=='art';
  photo.style.opacity='1';
  body.classList.remove('entering');
  if(m==='art')fit();
  else dirty=true;
  showHint();
}
function fail(err){
  console.error(err);
  clearInput();
  ui('art');finish('art');
  notify(err.message.includes('WebGL')?'webgl':'failed');
}
async function setView(m){
  if(preparing||m===target)return;
  if(flight)finish(target);
  clearInput();
  stage.focus({preventScroll:true});
  if(!gallery){
    preparing=true;
    try{
      notify('loading');
      await photo.decode();
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      gallery=new Gallery(canvas,photo);
      gallery.render(pose('art'),0);
      notify('');
    }catch(err){fail(err);return}
    finally{preparing=false}
  }
  const start=pose(mode);
  if(m==='walk'){
    player=mode==='fly'?landing(player,gain):spawn();
  } else if(m==='fly'){
    if(mode!=='walk')player=spawn();
    player={...player,y:Math.max(player.y+10,22),pitch:-.61};
  }else if(m==='orbit'&&mode==='art')orbit=defaults();
  target=m;ui(m);hint.textContent='';
  if(m==='art'){photo.hidden=false;fit()}
  const end=pose(m);
  const art=mode==='art'||m==='art';
  const low=mode==='walk'||m==='walk';
  const length=art?(low?2350:1650):(mode==='orbit'||m==='orbit'?1250:780);
  flight={start,end,from:mode,to:m,time:performance.now(),length};
  canvas.hidden=false;
  if(art){photo.hidden=false;photo.style.opacity=m==='art'?'0':'1'}
  body.classList.add('entering');
  if(reduced.matches)finish(m);
}
const ease=t=>t*t*(3-2*t);
function animate(time){
  const {start,end,length,time:t0,from,to}=flight;
  const u=clamp((time-t0)/length,0,1);
  let frame,scale=gain;
  if(from==='art'||to==='art'){
    const a=from==='art'?start:end, b=from==='art'?end:start;
    const t=from==='art'?u:1-u;
    const via=to==='orbit'||from==='orbit'?b:orbitView({...defaults(),angle:wrapAngle(b.yaw)});
    const split=b===via?1:.52;
    const p=ease(Math.min(1,t/split));
    // Swing around the centre of the canvas before descending to eye level.
    const tilt=mix(Math.PI/2,-via.pitch,p);
    const fov=mix(a.fov,via.fov,p);
    const distance=mix(a.y*Math.tan(a.fov*Math.PI/360),Math.hypot(via.x,via.y,via.z)*Math.tan(via.fov*Math.PI/360),p)/Math.tan(fov*Math.PI/360);
    frame=overview(via.yaw*p,tilt,distance,fov,p);
    frame.x+=a.x*(1-p);frame.z+=a.z*(1-p);
    if(t>split)frame=approach(via,b,ease((t-split)/(1-split)));
    scale*=ease(clamp((t-.05)/.64,0,1));
    photo.style.opacity=String(1-ease(Math.min(1,t/.085)));
  }else if(from==='orbit')frame=approach(start,end,ease(u));
  else if(to==='orbit')frame=approach(end,start,ease(1-u));
  else frame=between(start,end,ease(u));
  gallery.render(frame,scale);
  if(u>=1)finish(to);
}
function approach(from,to,t){
  const view=between(from,to,t);
  view.center=1-ease(Math.min(1,t*2.7));
  const move=ease(Math.min(1,t/.91));
  view.x=mix(from.x,to.x,move);
  view.z=mix(from.z,to.z,move);
  return view;
}

function updatePercent(){
  const label=new Intl.NumberFormat(language,{style:'percent'}).format(+range.value/100);
  $('#height output').textContent=label;
  range.setAttribute('aria-valuetext',label);
}
function height(){
  gain=+range.value/100;
  range.style.setProperty('--fill',range.value+'%');
  updatePercent();
  if(mode==='walk'||mode==='fly')player.y=Math.max(player.y,ground(player.x,player.z,gain)+1.65);
  dirty=true;
}
range.oninput=height;
range.onchange=()=>{if(!range.matches(':focus-visible'))range.blur()};
$('#enter').onclick=()=>setView('walk');
$('#switchView').onclick=()=>setView(target==='art'?'orbit':'art');
for(const button of controls)button.onclick=()=>setView(button.dataset.mode);

// Pointer capture supports both mouse dragging and simultaneous touch controls.
function look(dx,dz){
  if(mode==='art'){
    panX+=dx;panZ+=dz;placePhoto();
  }else if(mode==='orbit'){
    orbit.angle=wrapAngle(orbit.angle+dx*.007);orbit.tilt=clamp(orbit.tilt+dz*.006,.13,1.47);
  }else{
    player.yaw=wrapAngle(player.yaw+dx*.005);
    player.pitch=clamp(player.pitch-dz*.005,-1.47,1.47);
  }
  dirty=true;
}
stage.onpointerdown=e=>{
  if(flight||e.button!==0)return;
  stage.focus({preventScroll:true});
  stage.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId,[e.clientX,e.clientY]);
};
stage.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return;
  const [x,y]=pointers.get(e.pointerId), a=e.clientX,b=e.clientY;
  if(pointers.size===2){
    const [other]=[...pointers].filter(([key])=>key!==e.pointerId);
    const [ox,oy]=other[1];
    const factor=Math.hypot(a-ox,b-oy)/Math.max(1,Math.hypot(x-ox,y-oy));
    changeZoom(factor,(ox+a)/2,(oy+b)/2);
  }else look(a-x,b-y);
  pointers.set(e.pointerId,[a,b]);
};
stage.onlostpointercapture=stage.onpointerup=stage.onpointercancel=e=>pointers.delete(e.pointerId);
stage.ondblclick=e=>{
  if(mode==='art')size>artSize+1?fit():changeZoom(2.6,e.clientX,e.clientY);
  if(mode==='orbit')reset();
};
stage.addEventListener('wheel',e=>{
  e.preventDefault();
  if(flight)return;
  const delta=clamp(e.deltaY*(e.deltaMode===1?20:1),-200,200);
  if(mode==='fly'){
    player.y=clamp(player.y-delta*.032,ground(player.x,player.z,gain)+1.65,125);dirty=true;
  }else changeZoom(Math.exp(-delta*.0023),e.clientX,e.clientY);
},{passive:false});

const joystick=$('#move');
function moveStick(e){
  if(stickPointer!==e.pointerId)return;
  const box=joystick.getBoundingClientRect();
  const x=e.clientX-box.left-box.width/2, y=e.clientY-box.top-box.height/2;
  const radius=box.width*.34, d=Math.max(radius,Math.hypot(x,y));
  stick.forward=-y/d;stick.side=x/d;
  joystick.firstElementChild.style.transform='translate('+x/d*radius+'px,'+y/d*radius+'px)';
}
joystick.onpointerdown=e=>{
  joystick.setPointerCapture(e.pointerId);stickPointer=e.pointerId;
  moveStick(e);
};
joystick.onpointermove=moveStick;
joystick.onlostpointercapture=joystick.onpointerup=joystick.onpointercancel=e=>{
  if(e.pointerId!==stickPointer)return;
  stickPointer=null;stick.forward=stick.side=0;
  joystick.firstElementChild.style.transform='';
};
for(const [id,key] of [['rise','KeyE'],['sink','KeyQ']]){
  const button=$('#'+id);
  button.onpointerdown=e=>{button.setPointerCapture(e.pointerId);keys.add(key)};
  button.onlostpointercapture=button.onpointerup=button.onpointercancel=()=>keys.delete(key);
  button.onclick=e=>{
    if(!e.detail){player.y+=key==='KeyE'?2:-2;dirty=true}
  };
}

function showDialog(id){
  clearInput();$(id).showModal();
}
$('#info').onclick=()=>showDialog('#about');
$('#help').onclick=()=>showDialog('#controls');
for(const box of document.querySelectorAll('dialog')){
  box.querySelector('.close').onclick=()=>box.close();
  box.onclick=e=>{
    if(e.target!==box)return;
    const rect=box.getBoundingClientRect();
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)box.close();
  };
}
// Only the two public fragments can open a dialog, including on a fresh page.
const legalDialogs=[...document.querySelectorAll('dialog.legal')];
function syncLegalDialog(){
  const active=legalDialogs.find(box=>location.hash==='#'+box.id);
  for(const box of legalDialogs)if(box.open&&box!==active)box.close();
  if(active&&!active.open){
    showDialog('#'+active.id);
    active.querySelector('.legal-body').scrollTop=0;
  }
}
for(const box of legalDialogs){
  box.addEventListener('close',()=>{
    if(!box.open&&location.hash==='#'+box.id){
      history.replaceState(history.state,'',location.href.split('#')[0]);
    }
  });
}
addEventListener('hashchange',syncLegalDialog);
async function fullscreen(){
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch{notify('noFull')}
}
$('#fullscreen').onclick=fullscreen;
if(!document.fullscreenEnabled)$('#fullscreen').hidden=true;
function updateFullscreen(){
  const active=!!document.fullscreenElement;
  $('#fullscreen use').setAttribute('href',active?'#i-small':'#i-full');
  const label=active?text.exitFull:text.full;
  $('#fullscreen').title=label+' (V)';
  $('#fullscreen').setAttribute('aria-label',label);
}
document.onfullscreenchange=updateFullscreen;
const down=(...codes)=>Number(codes.some(code=>keys.has(code)));
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.target===languageMenu||$('dialog[open]'))return;
  if(music.handleKey(e))return;
  const key=e.code;
  if(e.target===range&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(key))return;
  if(key==='Space'&&e.target.closest('button'))return;
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(key))e.preventDefault();
  if(key.startsWith('Arrow')||/^Key[WASDEQ]$/.test(key)||key.startsWith('Shift'))keys.add(key);
  if(e.repeat)return;
  if(/^Digit[1-4]$/.test(key))setView(['art','orbit','walk','fly'][+key.at(-1)-1]);
  if(key==='KeyR')reset();
  if(key==='KeyV'&&document.fullscreenEnabled)fullscreen();
  if(key==='KeyH'){clearInput();body.classList.toggle('hidden-ui');if(mode==='art')placePhoto()}
  if(key==='Space')setView(target==='fly'?'walk':'fly');
  if(key==='Escape'){
    if(body.classList.contains('hidden-ui')){body.classList.remove('hidden-ui');if(mode==='art')placePhoto()}
    else if(target==='art')fit();
    else setView('art');
  }
  if(e.key==='?')showDialog('#controls');
  if(e.key==='+'||e.key==='-')changeZoom(e.key==='+'?1.4:1/1.4);
});
addEventListener('keyup',e=>keys.delete(e.code));
addEventListener('blur',clearInput);
addEventListener('resize',()=>{
  if(flight)finish(target);
  if(mode==='art')placePhoto();
  if(gallery)gallery.resize();
  dirty=true;
});
canvas.addEventListener('webglcontextlost',e=>{
  e.preventDefault();finish('art');ui('art');notify('lost');
});
let previous=performance.now();
function loop(now){
  const dt=clamp((now-previous)/1000,0,.06);
  previous=now;
  try{
    if(flight)animate(now);
    else if(mode!=='art'){
      const forward=down('KeyW','ArrowUp')-down('KeyS','ArrowDown')+stick.forward;
      const side=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft')+stick.side;
      const up=down('KeyE')-down('KeyQ');
      if(mode==='orbit'){
        if(forward||side)look(side*dt*173,forward*dt*142);
      }else if(forward||side||up||dirty||(mode==='walk'&&Math.abs(player.y-ground(player.x,player.z,gain)-1.65)>.001)){
        updatePlayer(player,{forward,side,up,fast:down('ShiftLeft','ShiftRight')},dt,gain,mode==='fly');
        dirty=true;
      }
      if(dirty){gallery.render(pose(mode),gain);dirty=false}
    }
  }catch(err){fail(err)}
  requestAnimationFrame(loop);
}
photo.onerror=()=>notify('noImage');
photo.onload=placePhoto;
languageMenu.value=readPreference();
translate();
syncLegalDialog();
if(photo.complete&&!photo.naturalWidth)notify('noImage');
document.fonts.ready.then(()=>{if(mode==='art'&&!flight)placePhoto()});
requestAnimationFrame(loop);
