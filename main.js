(function(){
  var root=document.documentElement;
  var q=new URLSearchParams(location.search).get('theme');
  document.querySelectorAll('.y').forEach(function(el){el.textContent=new Date().getFullYear()});
  // carry an explicit ?theme= across internal links so previews stay in one theme
  if(q){document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href');
    if(/^(https?:|mailto:|#)/.test(h))return;var p=h.split('#');a.setAttribute('href',p[0]+(p[0].indexOf('?')>-1?'&':'?')+'theme='+q+(p[1]?'#'+p[1]:''));});}
  var tt=document.querySelector('.theme-toggle');
  if(tt)tt.addEventListener('click',function(){var t=root.getAttribute('data-theme')==='light'?'red':'light';
    root.setAttribute('data-theme',t);try{localStorage.setItem('aa-theme',t)}catch(e){}
    var u=new URL(location.href);u.searchParams.set('theme',t);history.replaceState(null,'',u);
    document.querySelectorAll('a[href*="theme="]').forEach(function(a){a.setAttribute('href',a.getAttribute('href').replace(/theme=\w+/,'theme='+t))});});
  var mt=document.querySelector('.menu-toggle'),nav=document.getElementById('menu');
  if(mt)mt.addEventListener('click',function(){var o=document.body.classList.toggle('menu-open');mt.setAttribute('aria-expanded',o);mt.setAttribute('aria-label',o?'Close menu':'Open menu')});
  var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting)x.target.classList.add('in')})},{threshold:.08});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  document.querySelectorAll('form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault()})});
})();
