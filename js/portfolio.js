(function(){
  var items=Array.prototype.slice.call(document.querySelectorAll('.gitem')),lb=document.getElementById('lightbox');
  if(!lb||!items.length)return;
  var img=lb.querySelector('img'),count=lb.querySelector('.count'),i=0,opener=null;
  function show(n){i=(n+items.length)%items.length;var s=items[i].querySelector('img');img.src=s.dataset.full||s.src;img.alt=s.alt;count.textContent=(i+1)+' / '+items.length;}
  function open(n){opener=document.activeElement;show(n);lb.classList.add('open');document.body.style.overflow='hidden';lb.querySelector('.x').focus();}
  function close(){lb.classList.remove('open');document.body.style.overflow='';if(opener)opener.focus();}
  items.forEach(function(b,n){b.addEventListener('click',function(){open(n);});});
  lb.querySelector('.x').addEventListener('click',close);
  lb.querySelector('.pv').addEventListener('click',function(){show(i-1);});
  lb.querySelector('.nx').addEventListener('click',function(){show(i+1);});
  lb.addEventListener('click',function(e){if(e.target===lb)close();});
  document.addEventListener('keydown',function(e){
    if(!lb.classList.contains('open'))return;
    if(e.key==='Escape')close();
    else if(e.key==='ArrowLeft')show(i-1);
    else if(e.key==='ArrowRight')show(i+1);
    else if(e.key==='Tab'){var f=lb.querySelectorAll('button'),a=f[0],z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}
      else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}
  });
})();
