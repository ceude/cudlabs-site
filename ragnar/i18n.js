/* Ragnar pages: the HTML is written in the page's base language (<html lang>), the other language
   comes from the dictionary passed to RG.init(other, {initial}).
   data-t="key" -> innerHTML, data-tp="key" -> placeholder, data-ta="key" -> aria-label. */
(function(){
  var root=document.documentElement,BASE=(root.lang||'en').slice(0,2),base={},baseAttr={};
  window.RG={lang:BASE,base:BASE,other:{},
    t:function(k,fb){return this.lang===BASE?(base[k]||fb||k):(this.other[k]||base[k]||fb||k)},
    set:function(l){
      var useBase=l===BASE,o=this.other;
      this.lang=l;root.lang=l;
      document.querySelectorAll('[data-t]').forEach(function(el){var k=el.dataset.t;if(!(k in base))base[k]=el.innerHTML;var v=useBase?base[k]:(o[k]||base[k]);if(el.innerHTML!==v)el.innerHTML=v});
      [['tp','placeholder'],['ta','aria-label']].forEach(function(p){
        document.querySelectorAll('[data-'+p[0]+']').forEach(function(el){var k=el.dataset[p[0]];if(!(k in baseAttr))baseAttr[k]=el.getAttribute(p[1])||'';el.setAttribute(p[1],useBase?baseAttr[k]:(o[k]||baseAttr[k]))})
      });
      if(!('__title' in base))base.__title=document.title;
      document.title=useBase?base.__title:(o.__title||base.__title);
      document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===l?'true':'false')});
      root.classList.remove('i18n-wait');
      document.dispatchEvent(new CustomEvent('rg:lang',{detail:l}));
    },
    /* initial: 'tr' | 'en', or 'device' (Turkish phone -> tr, anything else -> en) */
    init:function(other,opt){
      opt=opt||{};this.other=other||{};var self=this,key=opt.store||null,l=opt.initial||BASE;
      if(l==='device'){var ls=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'en'];l=/^tr/i.test(ls[0]||'')?'tr':'en'}
      if(key){try{var s=localStorage.getItem(key);if(s==='tr'||s==='en')l=s}catch(e){}}
      var q=new URLSearchParams(location.search).get('lang');if(q==='tr'||q==='en')l=q;
      document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){if(key){try{localStorage.setItem(key,b.dataset.l)}catch(e){}}self.set(b.dataset.l)})});
      this.set(l);
    }
  };
})();
