const FRAMES = 0; // set to the number of frames you put in images/frames/
const box=document.getElementById('story'),shila=box.querySelector('.shila'),glow=box.querySelector('.glow'),
 img=box.querySelector('img'),cap=box.querySelector('p');
let hasPhoto=true; img.onerror=()=>{hasPhoto=false;draw()};
img.src='images/radharaman.jpg';
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function draw(){
  const r=box.getBoundingClientRect();
  const t=still?1:Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));
  cap.textContent=t<.33?'Gopal Bhatt Goswami worships the shaligram shila':t<.7?'He longs to adorn and serve his Lord':'Shri Radharaman Lal appears';
  if(FRAMES){shila.style.display=glow.style.display='none';img.style.opacity=1;
    const s='images/frames/'+String(1+Math.round(t*(FRAMES-1))).padStart(3,'0')+'.jpg';
    if(img.getAttribute('src')!==s)img.src=s;return}
  const show=Math.min(1,Math.max(0,(t-.45)/.3));
  img.style.opacity=hasPhoto?show:0;
  shila.style.opacity=hasPhoto?1-show:1;
  shila.style.transform=`scale(${1+t*.08})`;
  glow.style.transform=`scale(${.3+t*1.3})`; glow.style.opacity=Math.max(0,Math.sin(Math.PI*Math.min(1,t/.7)));
}
addEventListener('scroll',draw,{passive:true});addEventListener('resize',draw);draw();
