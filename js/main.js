(function(){
  // Mobile navigation
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
  if(btn&&nav){
    btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.textContent=o?'Close':'Menu';});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.textContent='Menu';btn.focus();}});
  }
  // YouTube thumbnails: maxres first, hqdefault fallback; click to play in place (privacy-friendly embed)
  document.querySelectorAll('.vid[data-id]').forEach(function(box){
    var id=box.dataset.id,label=box.dataset.label||'video';
    var img=box.querySelector('img');
    function fallback(){if(!img.dataset.fb){img.dataset.fb=1;img.src='https://img.youtube.com/vi/'+id+'/hqdefault.jpg';}}
    img.addEventListener('error',fallback);
    img.addEventListener('load',function(){if(img.naturalWidth<200)fallback();});
    box.querySelector('button').addEventListener('click',function(){
      var f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0';
      f.title=label;f.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';f.allowFullscreen=true;
      box.innerHTML='';box.appendChild(f);f.focus();
    });
  });
  // Quote form
  var form=document.getElementById('quote-form');
  if(!form)return;
  var status=document.getElementById('form-status');
  var rules={
    name:function(v){return v.trim().length>=2||'Enter your full name.';},
    email:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())||'Enter a valid email address, like name@example.com.';},
    phone:function(v){return /^\+?[0-9\s().-]{7,20}$/.test(v.trim())||'Enter a phone number with 7 or more digits.';},
    service:function(v){return v!==''||'Choose the service you need.';},
    location:function(v){return v.trim().length>=2||'Enter the project location.';},
    description:function(v){return v.trim().length>=15||'Describe your project in at least 15 characters.';}
  };
  function check(el){
    var r=rules[el.name];if(!r)return true;
    var res=r(el.value),msg=form.querySelector('[data-err="'+el.name+'"]');
    if(res!==true){el.setAttribute('aria-invalid','true');msg.textContent=res;return false;}
    el.removeAttribute('aria-invalid');msg.textContent='';return true;
  }
  form.querySelectorAll('input,select,textarea').forEach(function(el){el.addEventListener('blur',function(){check(el);});});
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var ok=true,first=null;
    form.querySelectorAll('input,select,textarea').forEach(function(el){if(!check(el)){ok=false;first=first||el;}});
    if(!ok){first.focus();status.className='status show';status.textContent='Please fix the highlighted fields.';return;}
    var d=new FormData(form),lines=[];
    [['Full name','name'],['Email','email'],['Phone','phone'],['Organisation','organisation'],['Service required','service'],['Project location','location'],['Preferred date','date'],['Project description','description'],['Additional information','extra']]
      .forEach(function(p){lines.push(p[0]+': '+(d.get(p[1])||'-'));});
    var body=lines.join('\n');
    // No backend is configured: open the visitor's email app with the enquiry pre-filled.
    window.location.href='mailto:seemotionafricafilm@gmail.com?subject='+encodeURIComponent('Quote request: '+d.get('service'))+'&body='+encodeURIComponent(body);
    status.className='status show';
    status.textContent='Your email app should open with your enquiry ready to send. Nothing has been sent yet. If it does not open, email seemotionafricafilm@gmail.com or message us on WhatsApp.';
  });
})();
