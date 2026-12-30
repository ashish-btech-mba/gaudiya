const $=i=>document.getElementById(i);
const el=(p,t,x,c)=>{const e=document.createElement(t);e.textContent=x||'';if(c)e.className=c;p.append(e);return e};
const L={honorific:'Title',childhoodName:'Childhood name',dates:'Dates',guru:'Guru',parivara:'Parivara or institution',samadhi:'Samadhi or seat',works:'Major works',appearance:'Appearance tithi',disappearance:'Disappearance tithi'};
fetch('data/sants.json').then(r=>r.json()).then(all=>{
  const F={era:'era',type:'lineageType',place:'places'};
  for(const[id,k]of Object.entries(F))[...new Set(all.flatMap(s=>s[k]))].forEach(v=>el($(id),'option',v).value=v);
  function card(s,open){
    const d=el($('list'),'details');d.id=s.id;d.open=open;el(d,'summary',s.name);
    if(s.image){const i=el(d,'img');i.src=s.image;i.alt=s.name;i.style.maxWidth='12rem'}
    el(d,'p',s.bio);el(d,'p',s.era+' · '+s.lineageType+(s.places.length?' · '+s.places.join(', '):''));
    const u=el(d,'ul');for(const[k,t]of Object.entries(L))el(u,'li',t+': '+s[k]);
    s.bhajans.forEach(b=>{const a=el(el(d,'p'),'a',b);a.href='kirtans.html#'+b});
  }
  function show(){
    const q=$('q').value.toLowerCase();$('list').textContent='';
    const found=all.filter(s=>s.name.toLowerCase().includes(q)&&Object.entries(F).every(([id,k])=>!$(id).value||[].concat(s[k]).includes($(id).value)));
    $('n').textContent=found.length+' found';found.forEach(s=>card(s,location.hash==='#'+s.id));
  }
  ['q','era','type','place'].forEach(i=>$(i).oninput=show);show();
  const t=$(location.hash.slice(1));if(t)t.scrollIntoView();
}).catch(()=>$('n').textContent='The directory could not load. Please refresh.');
