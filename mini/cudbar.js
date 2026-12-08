/* cud.labs top bar for the mini apps. Inserted right after <body> at build time. */
(function(){
  var me=document.currentScript;if(!me||document.getElementById('cudbar'))return;
  var f=document.createElement('link');f.rel='stylesheet';
  f.href='https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,800,100&family=Geist:wght@500&display=swap';
  document.head.appendChild(f);
  var host=document.createElement('div');host.id='cudbar';
  host.style.cssText='display:block;position:relative;z-index:2147483000;margin:0;padding:0';
  var r=host.attachShadow({mode:'open'});
  r.innerHTML='<style>'+
    ':host{all:initial;display:block}'+
    'nav{box-sizing:border-box;height:64px;background:#FBF9F4;border-bottom:1px solid rgba(23,22,28,.07);color:#17161C;display:flex;align-items:center}'+
    '.w{box-sizing:border-box;width:100%;max-width:1256px;margin:0 auto;padding:0 28px;display:flex;align-items:center;justify-content:space-between;gap:20px}'+
    'a{color:inherit;text-decoration:none}'+
    '.logo{display:flex;align-items:center;gap:10px;font:800 24px/1 Fraunces,Georgia,serif;letter-spacing:-.03em;font-variation-settings:"SOFT" 100,"opsz" 48}'+
    '.logo img{width:36px;height:36px;display:block}.logo i{font-style:normal;color:#E3A1B3}'+
    'ul{display:flex;gap:30px;list-style:none;margin:0;padding:0;font:500 15px/1 Geist,system-ui,sans-serif}'+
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
