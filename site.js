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
  // Screenshot rows drift sideways as their section passes, so the last screens come into view on a
  // wide screen without dragging. Desktop pointer only; touch keeps native swiping, reduced motion keeps it still.
  // Runs after GSAP and ScrollTrigger, which pages that use it load with defer after this file.
  addEventListener('DOMContentLoaded',function(){
    var rows=document.querySelectorAll('[data-drift]');
    if(!rows.length||!window.gsap||!window.ScrollTrigger)return;
    gsap.registerPlugin(ScrollTrigger);
    if(window.lenis)window.lenis.on('scroll',ScrollTrigger.update);
    gsap.matchMedia().add('(min-width: 981px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',function(){
      rows.forEach(function(row){
        var box=row.parentElement,dist=function(){return Math.max(0,row.scrollWidth-box.clientWidth)};
        gsap.fromTo(row,{x:0},{x:function(){return -dist()},ease:'none',
          scrollTrigger:{trigger:box,start:'top 85%',end:'bottom 15%',scrub:.6,invalidateOnRefresh:true}});
      });
    });
  });
})();
/* on a phone, bring the current page's menu item into view */
(function(){var ul=document.querySelector('.nav ul'),cur=ul&&ul.querySelector('[aria-current]');
  if(!ul||!cur||ul.scrollWidth<=ul.clientWidth)return;
  var li=cur.parentNode,over=li.offsetLeft+li.offsetWidth-ul.clientWidth+18;if(over>0)ul.scrollLeft=over;})();
