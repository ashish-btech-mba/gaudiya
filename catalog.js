const $=id=>document.getElementById(id);
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const slug=s=>plain(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const all=LIBRARY.filter(e=>e.type===document.body.dataset.type&&!e.text.startsWith('PASTE THE'))
  .sort((a,b)=>a.title.localeCompare(b.title,'en',{numeric:true}));
const add=(parent,tag,text,cls)=>{const x=document.createElement(tag);x.textContent=text||'';if(cls)x.className=cls;parent.append(x);return x};
[...new Set(all.map(e=>e.group))].sort().forEach(g=>add($('g'),'option',g).value=g);
function show(){
  const q=plain($('q').value.trim()),g=$('g').value;
  const found=all.filter(e=>(!g||e.group===g)&&plain([e.title,e.group,e.text,e.meaning].join(' ')).includes(q));
  $('list').textContent='';$('az').textContent='';
  $('n').textContent=found.length?found.length+' found':'Nothing found. Try another spelling or clear the search.';
  let letter='';
  found.forEach(e=>{
    const first=e.title[0].toUpperCase();
    if(first!==letter){letter=first;add($('list'),'h2',letter).id='l-'+letter;const a=add($('az'),'a',letter+' ');a.href='#l-'+letter}
    const d=add($('list'),'details');d.id=slug(e.title);
    add(d,'summary',e.title);add(d,'p',e.group);add(d,'p',e.text,'v');add(d,'p',e.meaning);if(e.link){const l=add(add(d,'p'),'a','Full song at kksongs.org');l.href=e.link}
  });
}
function openLink(){const x=$(location.hash.slice(1));if(x&&x.tagName==='DETAILS'){x.open=true;x.scrollIntoView()}}
$('q').oninput=show;$('g').onchange=show;window.onhashchange=openLink;show();openLink();
