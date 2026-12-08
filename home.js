/* Homepage motion that answers the reader: the phone fans open as their section scrolls in
   (and close again on the way back), and lean a little toward the pointer on desktop. */
(function(){
  var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=matchMedia('(hover: hover) and (pointer: fine)').matches;
  var fans=[].slice.call(document.querySelectorAll('[data-fan]'));
  if(!fans.length)return;
  if(reduced){fans.forEach(function(f){f.style.setProperty('--p',1)});return;}
  var ease=function(x){return x<=0?0:x>=1?1:1-Math.pow(1-x,3)};
  var state=fans.map(function(){return {p:-1,mx:0,my:0,tx:0,ty:0}});
  function frame(){
    var vh=innerHeight,busy=false;
    fans.forEach(function(f,i){
      var r=f.getBoundingClientRect(),s=state[i];
      if(r.bottom<-200||r.top>vh+200)return;
      var p=ease((vh*.98-r.top)/(vh*.62));
      if(Math.abs(p-s.p)>.001){s.p=p;f.style.setProperty('--p',p.toFixed(4));}
      s.mx+=(s.tx-s.mx)*.08;s.my+=(s.ty-s.my)*.08;
      if(Math.abs(s.tx-s.mx)>.001||Math.abs(s.ty-s.my)>.001)busy=true;
      f.style.setProperty('--mx',s.mx.toFixed(4));f.style.setProperty('--my',s.my.toFixed(4));
    });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  if(fine)fans.forEach(function(f,i){
    var sec=f.closest('section')||f;
    sec.addEventListener('pointermove',function(e){var r=f.getBoundingClientRect();
      state[i].tx=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/(r.width*.8)));
      state[i].ty=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height/2)/(r.height*.8)));});
    sec.addEventListener('pointerleave',function(){state[i].tx=state[i].ty=0});
  });
})();
