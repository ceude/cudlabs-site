/* Ragnar pages: TR is written in the HTML, EN comes from the page's dictionary.
   data-t="key" -> innerHTML, data-tp="key" -> placeholder, data-ta="key" -> aria-label. */
(function(){
  var KEY='rg-lang',tr={},trAttr={};
  function pick(){
    try{var s=localStorage.getItem(KEY);if(s==='tr'||s==='en')return s}catch(e){}
    var q=new URLSearchParams(location.search).get('lang');if(q==='tr'||q==='en')return q;
    var ls=navigator.languages||[navigator.language||'en'];
    return ls.some(function(l){return /^tr/i.test(l)})?'tr':'en';
  }
  window.RG={lang:'tr',dict:{en:{}},t:function(k,fb){return this.lang==='tr'?(tr[k]||fb||k):(this.dict.en[k]||tr[k]||fb||k)},
    set:function(l){
      this.lang=l;document.documentElement.lang=l;
      document.querySelectorAll('[data-t]').forEach(function(el){var k=el.dataset.t;if(!(k in tr))tr[k]=el.innerHTML;el.innerHTML=l==='tr'?tr[k]:(RG.dict.en[k]||tr[k])});
      [['tp','placeholder'],['ta','aria-label']].forEach(function(p){
        document.querySelectorAll('[data-'+p[0]+']').forEach(function(el){var k=el.dataset[p[0]];if(!(k in trAttr))trAttr[k]=el.getAttribute(p[1])||'';el.setAttribute(p[1],l==='tr'?trAttr[k]:(RG.dict.en[k]||trAttr[k]))})
      });
      if(!('__title' in tr))tr.__title=document.title;
      document.title=l==='tr'?tr.__title:(this.dict.en.__title||tr.__title);
      document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===l?'true':'false')});
      document.dispatchEvent(new CustomEvent('rg:lang',{detail:l}));
    },
    init:function(en){
      this.dict.en=en||{};var self=this;
      document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){try{localStorage.setItem(KEY,b.dataset.l)}catch(e){}self.set(b.dataset.l)})});
      var l=pick();if(l!=='tr')this.set(l);else{this.lang='tr';document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l==='tr'?'true':'false')});document.dispatchEvent(new CustomEvent('rg:lang',{detail:'tr'}))}
    }
  };
})();
