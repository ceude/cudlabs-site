/* Page-to-page motion on cudlabs.com: the page colour flows into the next one (root crossfade in CSS),
   and the menu line slides to the new item.
   Uses cross-document View Transitions; browsers without them simply load the page as before. */
(function(){
  if(!('onpagereveal' in window)) return;
  var wash={'/':'#3a3057','/balloon-baron/':'#4a3a61','/sprachsnack/':'#2f5ee8','/ragnar/':'#0b0e13','/mini/':'#fbf9f4','/bagsmith/':'#f1ede6','/foldsmith/':'#1b5a50','/apps/':'#15131c'};
  var colour=function(){var m=document.querySelector('meta[name=theme-color]');return wash[location.pathname]||(m&&m.content)||''};

  addEventListener('pageswap',function(e){
    if(!e.viewTransition) return;
    try{sessionStorage.setItem('vt-from',colour())}catch(_){}
    /* a nav pinned to the top while scrolled fades with the page instead of morphing into the new one */
    var nav=document.querySelector('.nav.stuck');
    if(nav){nav.style.viewTransitionName='none';var nl=nav.querySelector('.navline');if(nl)nl.style.viewTransitionName='none'}
  });

  addEventListener('pagereveal',function(e){
    if(!e.viewTransition) return;
    var de=document.documentElement,from='';
    try{from=sessionStorage.getItem('vt-from')||'';sessionStorage.removeItem('vt-from')}catch(_){}
    de.style.setProperty('--vt-to',colour());de.style.setProperty('--vt-from',from||colour());
  });
})();
