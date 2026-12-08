// Makes the Balloon Baron flight screenshot playable: the BRÜLÖR button pulses,
// pressing (or holding) it lights the burner, the envelope glows and the altimeter climbs.
(function(){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.live-flight').forEach(el=>{
    const btn=el.querySelector('.burner'),alt=el.querySelector('.alt b'),vs=el.querySelector('.vs b');
    let h=300,v=-0.2,burning=false,raf=0,last=0;
    const fmt=n=>(n<0?'↓':'↑')+Math.abs(n).toFixed(1);
    function step(t){
      const dt=Math.min(.05,(t-(last||t))/1000);last=t;
      v+= (burning? 1.6 : -0.25 - v*0.15)*dt*2.2; v=Math.max(-1.2,Math.min(2.4,v));
      h=Math.max(250,Math.min(420,h+v*dt*12));
      alt.textContent=Math.round(h)+' m';vs.textContent=fmt(v);
      if(burning||Math.abs(v+0.2)>.05)raf=requestAnimationFrame(step);else{raf=0;last=0;}
    }
    function set(on){if(on&&!burning&&navigator.vibrate)navigator.vibrate(12);burning=on;el.classList.toggle('burn',on);if(!raf&&!reduced)raf=requestAnimationFrame(step);}
    btn.addEventListener('pointerdown',e=>{e.preventDefault();set(true);});
    ['pointerup','pointerleave','pointercancel'].forEach(n=>btn.addEventListener(n,()=>burning&&set(false)));
    btn.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();set(true);}});
    btn.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')set(false);});
    btn.addEventListener('click',e=>{if(e.detail===0)return;}); // pointer handles mouse/touch
  });
})();
