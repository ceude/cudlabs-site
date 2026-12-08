/* Shared feel layer for cud.labs pages: smooth wheel scrolling, a nav that comes back when you scroll up,
   and press feedback on touch screens. Loaded with defer on every page. */
(function(){
  var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Smooth wheel scrolling on desktop only; touch keeps the phone's own native scrolling.
  if(!reduced&&fine&&window.Lenis){
    window.lenis=new Lenis({autoRaf:true,lerp:.11,wheelMultiplier:.9,anchors:true});
  }

  // Nav: sits on the hero, tucks away while reading down, returns on the way up.
  var nav=document.querySelector('header.nav');
  if(nav){
    var last=scrollY,ticking=false,limit=function(){return Math.max(140,innerHeight*.5)};
    function update(){
      ticking=false;var y=Math.max(0,scrollY),dy=y-last;
      if(y<limit()){nav.classList.remove('stuck','away');}
      else{nav.classList.add('stuck');
        if(dy>6)nav.classList.add('away');else if(dy<-6)nav.classList.remove('away');}
      if(Math.abs(dy)>6||y<limit())last=y;
    }
    addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
    nav.addEventListener('focusin',function(){nav.classList.remove('away')});
    update();
  }
})();
