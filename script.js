const drop=document.querySelector('.drop'),btn=drop.querySelector('button');
const set=o=>{drop.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)};
btn.addEventListener('click',()=>set(!drop.classList.contains('open')));
document.addEventListener('click',e=>{if(!drop.contains(e.target))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});

// Carrusel: avanza un logo, se detiene y continúa
const track=document.querySelector('.carousel ul');
if(track){
  let moving=false;
  setInterval(()=>{
    if(moving||document.hidden)return;
    moving=true;
    const w=track.firstElementChild.getBoundingClientRect().width;
    track.style.transition='transform .7s ease-in-out';
    track.style.transform=`translateX(-${w}px)`;
    setTimeout(()=>{
      track.style.transition='none';
      track.append(track.firstElementChild);
      track.style.transform='none';
      moving=false;
    },750);
  },2500);
}
