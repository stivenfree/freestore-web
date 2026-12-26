"use strict";
// Assets supplied by FreeStore; illustrative references, not official game files.
const passNames = [
  ['Sakura','Sakura Blossoms'],['Hip Hop','Hip Hop'],['Destructor','Doomsday Madness'],
  ['Fiesta Real','Royal Revelry'],['Isla del Tesoro','Pirates Legend'],['Locura Gamer','Arcade Mayhem'],
  ['Steampunk','Steampunk Revolution'],['Choque Impulsivo','Impulsive Punk'],['Escuadrón Antibombas','Bomb Squad'],
  ['Leyenda de Anubis','Anubis Legends'],['Cazadores de Dragones','Dragon Slayers'],['Ira Salvaje','Wrath of the Wild'],
  ['Redención y Furia','Rampage Redemption']
];
const months=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const seasons=passNames.map(([name,original],i)=>({
  id:'p'+(i+1),season:i+1,name,original, date:months[(i+5)%12]+' '+(i<7?2018:2019),
  medal:'/assets/passes/'+String(i+1).padStart(2,'0')+'.webp',
  rewards:[]
}));
const sakuraAssets = [
  ['sakura-female','Conjunto femenino','Conjuntos','female','female-neutral'],
  ['sakura-male','Conjunto masculino','Conjuntos','male','male-neutral'],
  ['sakura-rabbit','Mochila de conejo · Nivel 3','Accesorios','rabbit'],
  ['sakura-tsunami','Chaqueta Tsunami','Accesorios','tsunami'],
  ['sakura-pink-avatar','Avatar floral rosa','Avatares','pink-avatar'],
  ['sakura-black-avatar','Avatar negro y beige','Avatares','black-avatar'],
  ['sakura-teal-avatar','Avatar turquesa y rojo','Avatares','teal-avatar'],
  ['sakura-pink-background','Fondo floral rosa','Fondos de perfil','pink-background'],
  ['sakura-black-background','Fondo negro y beige','Fondos de perfil','black-background'],
  ['sakura-teal-background','Fondo turquesa y rojo','Fondos de perfil','teal-background']
].map(([id,name,category,file,alt])=>({id,name,category,image:'/assets/sakura/'+file+'.webp',alternate:alt?'/assets/sakura/'+alt+'.webp':null}));
seasons[0].rewards=sakuraAssets;
const serverRegions=['Latinoamérica Norte','Latinoamérica Sur','Norteamérica','Brasil','Europa','India','Indonesia','Tailandia','Vietnam','Singapur','Taiwán','Oriente Medio','Pakistán','Bangladés','Turquía','CEI','Latinoamérica','Otra región'];
const seasonFor=id=>seasons.find(p=>p.id===id);
const rewardIds=(id,rewards)=>Array.isArray(rewards)?seasonFor(id)?.rewards.filter(r=>rewards.includes(r.id)).map(r=>r.id)||[]:[];
const rewardList=(id,rewards)=>seasonFor(id)?.rewards.filter(r=>rewardIds(id,rewards).includes(r.id))||[];
function assetImage(url,alt='',className=''){
  return '<img class="'+className+'" src="'+e(url)+'" alt="'+e(alt)+'" loading="lazy" decoding="async">';
}
function medalBadge(p,cls=''){
  return p?assetImage(p.medal,'','medal-image '+cls):'';
}
function rewardTiles(rewards,{compact=false}={}){
  return rewards.length?'<div class="reward-grid '+(compact?'compact-rewards':'')+'">'+rewards.map(r=>'<button type="button" class="reward-tile '+(r.category==='Fondos de perfil'?'wide-reward':'')+' '+(r.category==='Conjuntos'?'outfit-reward':'')+'" data-asset="'+e(r.id)+'" aria-label="Ampliar '+e(r.name)+'"><div class="reward-picture">'+assetImage(r.image,r.name)+'</div><div class="reward-caption"><b>'+e(r.name)+'</b><small>'+e(r.category)+'</small></div></button>').join('')+'</div>':'<p class="muted">No hay recompensas individuales registradas.</p>';
}
function archiveMarkup(){
  return '<div class="archive-intro sakura-scene"><div class="sakura-atmosphere" aria-hidden="true"><span class="sakura-moon"></span><span class="sakura-mountains"></span><span class="sakura-tree left"></span><span class="sakura-tree right"></span></div><div class="archive-copy"><span class="micro">JUNIO 2018 · TEMPORADA 01</span><h3>Sakura</h3><p>Descubre los conjuntos y accesorios de la primera temporada.</p><button class="btn" data-archive="p1">Explorar Sakura ↗</button></div><div class="archive-art" aria-hidden="true">'+assetImage(sakuraAssets[1].image,'','archive-person male')+assetImage(sakuraAssets[0].image,'','archive-person female')+'</div><div class="sakura-petals" aria-hidden="true"><i style="--i:0;--x:0%;--delay:-0.00s;--speed:7s"></i><i style="--i:1;--x:37%;--delay:-0.67s;--speed:8s"></i><i style="--i:2;--x:74%;--delay:-1.34s;--speed:9s"></i><i style="--i:3;--x:11%;--delay:-2.01s;--speed:10s"></i><i style="--i:4;--x:48%;--delay:-2.68s;--speed:11s"></i><i style="--i:5;--x:85%;--delay:-3.35s;--speed:12s"></i><i style="--i:6;--x:22%;--delay:-4.02s;--speed:13s"></i><i style="--i:7;--x:59%;--delay:-4.69s;--speed:7s"></i><i style="--i:8;--x:96%;--delay:-5.36s;--speed:8s"></i><i style="--i:9;--x:33%;--delay:-6.03s;--speed:9s"></i><i style="--i:10;--x:70%;--delay:-6.70s;--speed:10s"></i><i style="--i:11;--x:7%;--delay:-7.37s;--speed:11s"></i><i style="--i:12;--x:44%;--delay:-8.04s;--speed:12s"></i><i style="--i:13;--x:81%;--delay:-8.71s;--speed:13s"></i><i style="--i:14;--x:18%;--delay:-9.38s;--speed:7s"></i><i style="--i:15;--x:55%;--delay:-10.05s;--speed:8s"></i><i style="--i:16;--x:92%;--delay:-10.72s;--speed:9s"></i><i style="--i:17;--x:29%;--delay:-11.39s;--speed:10s"></i><i style="--i:18;--x:66%;--delay:-12.06s;--speed:11s"></i><i style="--i:19;--x:3%;--delay:-12.73s;--speed:12s"></i></div></div><div class="section-heading archive-title"><div><h3>Álbum de los primeros 13 pases</h3><p class="muted">Selecciona una medalla para explorar su temporada.</p></div></div><div class="archive-grid">'+seasons.map(p=>'<button type="button" class="archive-card '+(p.season===1?'featured':'')+'" data-archive="'+p.id+'">'+medalBadge(p)+'<div><small>Temporada '+String(p.season).padStart(2,'0')+'</small><b>'+e(p.name)+'</b><span>'+e(p.date)+'</span></div><span class="archive-arrow" aria-hidden="true">↗</span></button>').join('')+'</div><p class="archive-note">Imágenes ilustrativas aportadas por FreeStore; no son recursos oficiales ni certifican que una cuenta posea las recompensas. Los nombres pueden variar según la región.</p>';
}
function archiveDetail(p){
  const groups=['Conjuntos','Accesorios','Avatares','Fondos de perfil'];
  return '<div class="detail-body archive-detail"><div class="archive-prompt">'+medalBadge(p)+'<div><span class="micro">TEMPORADA '+String(p.season).padStart(2,'0')+' · '+e(p.date)+'</span><h2>'+e(p.name)+'</h2><p class="muted">'+e(p.original)+'</p></div></div>'+(p.rewards.length?'<p class="muted">Explora los artículos documentados. Pulsa una imagen para ampliarla.</p>'+groups.map(g=>{const items=p.rewards.filter(r=>r.category===g);return '<h3>'+e(g)+'</h3>'+rewardTiles(items)}).join('')+'<div class="notice archive-disclaimer">Recursos ilustrativos. Los paracaídas, tablas y otras recompensas aún no recopiladas se añadirán cuando tengamos referencias fiables. Los nombres de perfil son descriptivos.</div>':'<div class="empty">Tenemos la medalla de esta temporada. Las recompensas visuales se incorporarán más adelante.</div>')+'</div>';
}
function assetViewer(id){
  const r=seasons.flatMap(p=>p.rewards).find(x=>x.id===id);
  if(!r)return;
  // A separate accessible modal keeps the catalogue dialog and its scroll position intact.
  let viewer=document.getElementById('asset-viewer');
  if(!viewer){
    viewer=document.createElement('dialog');viewer.id='asset-viewer';viewer.className='asset-viewer';
    document.body.append(viewer);
    viewer.addEventListener('click',ev=>{if(ev.target===viewer||ev.target.closest('[data-close-asset]'))viewer.close();const btn=ev.target.closest('[data-asset-view]');if(btn){const img=viewer.querySelector('.asset-full');img.src=btn.dataset.assetView;viewer.querySelectorAll('[data-asset-view]').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));})}});
  }
  viewer.innerHTML='<div class="dialog-top"><span class="micro">'+e(r.category)+'</span><button type="button" class="icon-button" data-close-asset aria-label="Cerrar imagen">×</button></div><div class="asset-viewer-body"><h2>'+e(r.name)+'</h2>'+assetImage(r.image,r.name,'asset-full')+(r.alternate?'<div class="filters asset-views"><button class="chip active" data-asset-view="'+e(r.image)+'" aria-pressed="true">Exhibición</button><button class="chip" data-asset-view="'+e(r.alternate)+'" aria-pressed="false">Vista neutra</button></div>':'')+'<p class="archive-note">Imagen ilustrativa, no captura de titularidad.</p></div>';
  viewer.showModal();
}
function openArchive(id){
  const p=seasonFor(id);if(!p)return;
  content.innerHTML=archiveDetail(p);dialog.showModal();dialog.scrollTop=0;
  content.onclick=ev=>{const r=ev.target.closest('[data-asset]');if(r)assetViewer(r.dataset.asset);};
}
function passPreview(p){
  const season=seasonFor(p.id);const rewards=rewardList(p.id,p.rewards);
  return '<div class="pass-item pass-preview"><div class="pass-info">'+medalBadge(season)+'<div><small>TEMPORADA '+e(p.id.slice(1))+'</small><strong>'+e(passName(p.id))+'</strong><div class="medal">'+e(medalText(p.medals))+'</div><small>'+(rewards.length?rewards.length+' artículo'+(rewards.length===1?'':'s')+' registrado'+(rewards.length===1?'':'s'):p.verified?'Conjuntos comprobados (registro general)':'Recompensas sin comprobar')+'</small></div></div>'+(rewards.length?rewardTiles(rewards,{compact:true}):'')+'</div>';
}
function passRewardSelector(draftPass,season){
  if(!season.rewards.length)return '';
  return '<div class="reward-selector"><p class="label"><b>Recompensas registradas</b> · '+rewardIds(season.id,draftPass.rewards).length+'/'+season.rewards.length+'</p>'+season.rewards.map(r=>'<label class="reward-check"><input type="checkbox" data-pass-reward="'+e(r.id)+'" data-reward-season="'+season.id+'" '+(rewardIds(season.id,draftPass.rewards).includes(r.id)?'checked':'')+'>'+assetImage(r.image,'')+'<span>'+e(r.name)+'<small>'+e(r.category)+'</small></span></label>').join('')+'</div>';
}
