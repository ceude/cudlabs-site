// Makes the SprachSnack quiz screenshot answerable: tap a meaning, get right/wrong feedback like in the app.
(function(){
  document.querySelectorAll('.live-quiz').forEach(el=>{
    const opts=[...el.querySelectorAll('.opt')],hint=el.parentElement.querySelector('.quiz-hint');
    let done=false,timer;
    opts.forEach(b=>b.addEventListener('click',()=>{
      if(done){reset();return;}
      const ok=b.hasAttribute('data-ok');
      b.classList.remove('wrong');void b.offsetWidth;
      b.classList.add(ok?'right':'wrong');
      if(navigator.vibrate)navigator.vibrate(ok?[14]:[26,60,26]);
      if(hint)hint.classList.add('gone');
      if(ok){done=true;el.classList.add('solved');opts.forEach(o=>o!==b&&o.classList.add('dim'));clearTimeout(timer);timer=setTimeout(reset,6000);}
    }));
    function reset(){done=false;el.classList.remove('solved');opts.forEach(o=>o.classList.remove('right','wrong','dim'));}
  });
})();
