(function(){
  var menu=document.getElementById('menu');
  if(menu)menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open')})});
  var lb=document.getElementById('lb');
  if(lb){
    var im=lb.querySelector('img'),cap=lb.querySelector('p');
    document.querySelectorAll('.gal figure').forEach(function(f){
      f.addEventListener('click',function(){
        var i=f.querySelector('img');im.src=i.dataset.full||i.src;im.alt=i.alt;
        var c=f.querySelector('figcaption');cap.textContent=c?c.textContent.replace(/\s+/g,' ').trim():'';
        lb.hidden=false;document.body.style.overflow='hidden';
      });
    });
    function close(){lb.hidden=true;im.src='';document.body.style.overflow=''}
    lb.addEventListener('click',function(e){if(e.target!==im)close()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)close()});
  }
  if('IntersectionObserver' in window){
    var els=document.querySelectorAll('.sec-head,.card,.fstep,.bands,.case,.works figure,.strip figure,.steps li,.grade');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){el.classList.add('rv');io.observe(el)});
  }
})();
