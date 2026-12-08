/* cud.labs top bar for the mini apps. Inserted right after <body> at build time. */
(function(){
  var me=document.currentScript;if(!me||document.getElementById('cudbar'))return;
  var f=document.createElement('style');
  f.textContent='@font-face { font-family: "cudFraunces"; font-style: normal; font-weight: 300 900; font-display: swap; src: url(/fonts/fraunces-latin.woff2) format("woff2"); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }@font-face { font-family: "cudFraunces"; font-style: normal; font-weight: 300 900; font-display: swap; src: url(/fonts/fraunces-latin-ext.woff2) format("woff2"); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF; }@font-face { font-family: "cudFigtree"; font-style: normal; font-weight: 300 900; font-display: swap; src: url(/fonts/figtree-latin.woff2) format("woff2"); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }@font-face { font-family: "cudFigtree"; font-style: normal; font-weight: 300 900; font-display: swap; src: url(/fonts/figtree-latin-ext.woff2) format("woff2"); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF; }';
  document.head.appendChild(f);
  var host=document.createElement('div');host.id='cudbar';
  host.style.cssText='display:block;position:relative;z-index:2147483000;margin:0;padding:0';
  var r=host.attachShadow({mode:'open'});
  r.innerHTML='<style>'+
    ':host{all:initial;display:block}'+
    'nav{box-sizing:border-box;height:64px;background:#FBF9F4;border-bottom:1px solid rgba(23,22,28,.07);color:#17161C;display:flex;align-items:center}'+
    '.w{box-sizing:border-box;width:100%;max-width:1256px;margin:0 auto;padding:0 28px;display:flex;align-items:center;justify-content:space-between;gap:20px}'+
    'a{color:inherit;text-decoration:none}'+
    '.logo{display:flex;align-items:center;gap:10px;font:800 24px/1 cudFraunces,Georgia,serif;letter-spacing:-.03em;font-variation-settings:"SOFT" 100,"opsz" 48}'+
    '.logo img{width:36px;height:36px;display:block}.logo i{font-style:normal;color:#E3A1B3}'+
    'ul{display:flex;gap:30px;list-style:none;margin:0;padding:0;font:500 15px/1 cudFigtree,system-ui,sans-serif}'+
    'ul a{opacity:.8}ul a:hover{opacity:1}'+
    '@media (max-width:600px){nav{height:56px}.w{padding:0 18px}.logo{font-size:20px}.logo img{width:30px;height:30px}ul{gap:16px;font-size:14px;white-space:nowrap}}'+
    '@media (max-width:380px){.logo span{display:none}}'+
    '</style><nav><div class="w"><a class="logo" href="/" aria-label="cud.labs home"><img src="/logo.svg" alt=""><span>cud<i>.</i>labs</span></a>'+
    '<ul><li><a href="/balloon-baron/">Balloon Baron</a></li><li><a href="/sprachsnack/">SprachSnack</a></li></ul></div></nav>';
  me.parentNode.insertBefore(host,me);
  // stretch over any body margin/padding so the bar always spans the window at the very top
  function fit(){host.style.marginLeft=host.style.marginTop='0';host.style.width='';
    var b=host.getBoundingClientRect();
    host.style.marginLeft=(-b.left-scrollX)+'px';host.style.marginTop=(-b.top-scrollY)+'px';
    host.style.width=document.documentElement.clientWidth+'px';}
  fit();addEventListener('resize',fit);addEventListener('load',fit);
})();
