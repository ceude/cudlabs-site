// Two crossing marquee ribbons; scrolling speeds them up.
(function(){
  const items=['Balloon Baron: Cappadocia','<img src="/logo.svg" alt="">','SprachSnack','<span class="dot"></span>','Apps worth chewing on','<img src="/logo.svg" alt="">','Out now on the App Store','<span class="dot"></span>','3,500+ TELC German words','<img src="/logo.svg" alt="">','Made with care','<span class="dot"></span>'];
  const tracks=[...document.querySelectorAll('.band .track')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  tracks.forEach((t,i)=>{const seq=(i?items.slice(6).concat(items.slice(0,6)):items).map(s=>s.startsWith('<')?s:`<span>${s}</span>`).join('');t.innerHTML=seq+seq+seq;});
  if(reduced)return;
  let off=0,lastY=scrollY,boost=0;
  function tick(){
    const dy=scrollY-lastY;lastY=scrollY;boost+= (Math.abs(dy)*.5-boost)*.1;
    off+=0.6+boost;
    tracks.forEach(t=>{const w=t.scrollWidth/3;const d=+t.dataset.dir;let x=(off%w);t.style.transform=`translate3d(${d<0?-x:x-w}px,0,0)`;});
    requestAnimationFrame(tick);
  }
  tick();
})();
