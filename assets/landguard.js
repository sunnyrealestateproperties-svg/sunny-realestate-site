(function(){
  var WA_NO="917666369251";
  var q=new URLSearchParams(location.search);
  var src=q.get('utm_source')||q.get('src')||'';
  var camp=q.get('utm_campaign')||'';
  function via(){return src?"\n(Source: "+src+(camp?" / "+camp:"")+")":"";}
  function waURL(msg){return "https://wa.me/"+WA_NO+"?text="+encodeURIComponent(msg+via());}
  document.querySelectorAll('.js-wa').forEach(function(a){a.href=waURL(a.dataset.msg||"Hi Sunny, I want to know about LandGuard.");});
  var f=document.getElementById('lgForm');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var n=document.getElementById('lgName'),p=document.getElementById('lgPhone'),c=document.getElementById('lgCity'),l=document.getElementById('lgLoc'),ok=true;
    [n,p,c,l].forEach(function(el){el.classList.remove('err');});
    [n,c].forEach(function(el){if(!el.value.trim()){el.classList.add('err');ok=false;}});
    if(l.value.trim().length<4){l.classList.add('err');ok=false;}
    if(p.value.replace(/\D/g,'').length<8){p.classList.add('err');ok=false;}
    if(!ok)return;
    var v=function(id){return document.getElementById(id).value.trim()||'-';};
    var msg="Hi Sunny, I want the FREE 7/12 check for my land.\n\nName: "+v('lgName')+"\nWhatsApp: "+v('lgPhone')+"\nLives in: "+v('lgCity')+"\nVillage / taluka / gat: "+v('lgLoc')+"\nSize: "+v('lgSize')+"\nPlan: "+v('lgPlan');
    if(window.fbq)fbq('track','Lead',{content_name:'LandGuard form',plan:v('lgPlan')});
    window.open(waURL(msg),'_blank','noopener');
  });
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="wa.me"]');
    if(a&&window.fbq)fbq('track','Contact',{content_name:(a.textContent||'').trim().slice(0,60)});
  });
  var st=document.getElementById('lgSticky'),hero=document.querySelector('.lg-hero'),fin=document.getElementById('start');
  function tog(){var y=window.scrollY,h=hero.offsetHeight,ft=fin.getBoundingClientRect().top;st.classList.toggle('show',y>h-80&&ft>window.innerHeight*.6);}
  window.addEventListener('scroll',tog,{passive:true});tog();
})();
