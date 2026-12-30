const $=i=>document.getElementById(i);
const el=(p,t,x,c)=>{const e=document.createElement(t);e.textContent=x||'';if(c)e.className=c;p.append(e);return e};
const L={honorific:'Title',childhoodName:'Childhood name',dates:'Dates',guru:'Guru',parivara:'Parivara or institution',samadhi:'Samadhi or seat',works:'Major works',appearance:'Appearance tithi',disappearance:'Disappearance tithi'};
fetch('data/sants.json').then(r=>r.json()).then(all=>{
  const F={era:'era',type:'lineageType',place:'places'};
  for(const[id,k]of Object.entries(F))[...new Set(all.flatMap(s=>s[k]))].forEach(v=>el($(id),'option',v).value=v);
  const ok=v=>v&&v!=='TODO: verify';
  function card(s,open,box){
    const d=el(box,'details','','sant');d.id=s.id;d.open=open;
    const h=el(d,'summary');
    if(s.image){const i=el(h,'img');i.src=s.image;i.alt=''}else el(h,'span',s.name.replace(/^(Dr\.|Siddha|A\. C\.|B\. R\.) /,'')[0],'mono');
    const n=el(h,'span');el(n,'strong',s.name);if(ok(s.dates))el(n,'small',s.dates);
    if(ok(s.bio))el(d,'p',s.bio);
    if(!s.image&&s.wiki)picture(s,h,d);
    el(d,'p',s.lineageType+(s.places.length?' · '+s.places.join(', '):''));
    const u=el(d,'ul');for(const[k,t]of Object.entries(L))if(k!=='dates'&&ok(s[k]))el(u,'li',t+': '+s[k]);
    if(s.bhajans.length){const p=el(d,'p','Songs: ');s.bhajans.forEach(b=>{const a=el(p,'a',b.replace(/-/g,' ')+' ');a.href='kirtans.html#'+b})}
  }
  const seen={};
  function picture(s,h,d){
    seen[s.wiki]=seen[s.wiki]||fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+s.wiki).then(r=>r.ok?r.json():{}).catch(()=>({}));
    seen[s.wiki].then(p=>{const u=p.thumbnail&&p.thumbnail.source;if(!u||!u.includes('/wikipedia/commons/'))return;
      const i=new Image();i.alt='';i.onload=()=>{const m=h.querySelector('.mono');if(!m)return;m.replaceWith(i);
        const a=el(el(d,'p'),'a','Picture: via Wikipedia (see image credit and licence)');a.href=p.content_urls.desktop.page};i.src=u});
  }
  function show(){
    const q=$('q').value.toLowerCase();$('list').textContent='';
    const found=all.filter(s=>s.name.toLowerCase().includes(q)&&Object.entries(F).every(([id,k])=>!$(id).value||[].concat(s[k]).includes($(id).value)));
    $('n').textContent=found.length+' found';[...new Set(found.map(s=>s.era))].forEach(e=>{el($('list'),'h2',e);const g=el($('list'),'div','','sants');found.filter(s=>s.era===e).forEach(s=>card(s,location.hash==='#'+s.id,g))});
  }
  ['q','era','type','place'].forEach(i=>$(i).oninput=show);show();
  const t=$(location.hash.slice(1));if(t)t.scrollIntoView();
}).catch(()=>$('n').textContent='The directory could not load. Please refresh.');
