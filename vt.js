/* Page-to-page motion on cudlabs.com: the page colour flows into the next one (root crossfade in CSS),
   the menu line slides to the new item, and from the homepage the app's icon grows into the new page.
   Uses cross-document View Transitions; browsers without them simply load the page as before. */
(function(){
  if(!('onpagereveal' in window)) return;
  var icons={'/balloon-baron/':'/img/bb-icon.webp','/sprachsnack/':'/img/ss-icon.webp','/ragnar/':'/ragnar/helmet.svg'};
  var home=function(p){return p==='/'||p==='/index.html'};
  var wash={'/':'#3a3057','/balloon-baron/':'#4a3a61','/sprachsnack/':'#2f5ee8','/ragnar/':'#0b0e13','/mini/':'#fbf9f4'};
  var colour=function(){var m=document.querySelector('meta[name=theme-color]');return wash[location.pathname]||(m&&m.content)||''};
  var last=null;
  addEventListener('click',function(e){last=e.target.closest?e.target.closest('a[href]'):null},true);

  addEventListener('pageswap',function(e){
    if(!e.viewTransition) return;
    try{sessionStorage.setItem('vt-from',colour())}catch(_){}
    /* a nav pinned to the top while scrolled fades with the page instead of morphing into the new one */
    var nav=document.querySelector('.nav.stuck');
    if(nav){nav.style.viewTransitionName='none';var nl=nav.querySelector('.navline');if(nl)nl.style.viewTransitionName='none'}
    if(!last||!home(location.pathname)) return;
    var u=new URL(last.href,location.href);
    if(u.origin!==location.origin||!icons[u.pathname]) return;
    var sec=last.closest('section'),ic=sec&&sec.querySelector('.appicon');
    if(ic){var r=ic.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){ic.style.viewTransitionName='app-icon';return}}
    var lr=last.getBoundingClientRect(),s=Math.round(lr.height+10),im=new Image();
    im.src=icons[u.pathname];im.alt='';
    im.style.cssText='position:fixed;z-index:99;pointer-events:none;border-radius:24%;object-fit:contain;width:'+s+'px;height:'+s+'px;left:'+Math.round(lr.left+lr.width/2-s/2)+'px;top:'+Math.round(lr.top+lr.height/2-s/2)+'px;view-transition-name:app-icon';
    document.body.appendChild(im);
  });

  addEventListener('pagereveal',function(e){
    if(!e.viewTransition) return;
    var de=document.documentElement,from='';
    try{from=sessionStorage.getItem('vt-from')||'';sessionStorage.removeItem('vt-from')}catch(_){}
    de.style.setProperty('--vt-to',colour());de.style.setProperty('--vt-from',from||colour());
    if(!document.referrer) return;
    var r;try{r=new URL(document.referrer)}catch(_){return}
    if(r.origin!==location.origin||!home(r.pathname)) return;
    var t=document.getElementById('vt-icon');
    if(!t) return;
    t.style.viewTransitionName='app-icon';
    e.viewTransition.finished.finally(function(){t.style.viewTransitionName=''});
  });
})();
