// 주소의 #사례 이름으로 들어오면 접힌 사례를 펼쳐서 보여 준다.
function openHash(){var id=decodeURIComponent(location.hash.slice(1));if(!id)return;var el=document.getElementById(id);if(!el)return;if(el.tagName==='DETAILS')el.open=true;el.scrollIntoView();}
addEventListener('hashchange',openHash);addEventListener('load',openHash);
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash)openHash();});
document.querySelectorAll('.all').forEach(function(b){b.hidden=false;b.addEventListener('click',function(){var on=b.getAttribute('aria-expanded')!=='true';document.querySelectorAll('#'+b.dataset.t+' details').forEach(function(d){d.open=on;});b.setAttribute('aria-expanded',on);b.textContent=on?'전체 접기':'전체 펼치기';});});
// 멈춰 있을 때는 조작 막대가 자막을 가리지 않게 재생 버튼만 보여 준다.
document.querySelectorAll('.vp video').forEach(function(v){v.controls=false;var b=document.createElement('button');b.type='button';b.className='vb';b.setAttribute('aria-label','영상 재생: '+v.getAttribute('aria-label'));b.innerHTML='<i></i>';b.addEventListener('click',function(){v.controls=true;v.play();b.remove();v.focus();});v.parentNode.appendChild(b);});
// 영상 하나를 틀면 다른 영상은 멈춘다.
document.addEventListener('play',function(e){document.querySelectorAll('.vp video').forEach(function(o){if(o!==e.target)o.pause();});},true);
// 인쇄할 때는 접힌 사례도 펼쳤다가 되돌린다.
var shut=[];addEventListener('beforeprint',function(){shut=[].filter.call(document.querySelectorAll('details'),function(d){return !d.open;});shut.forEach(function(d){d.open=true;});});addEventListener('afterprint',function(){shut.forEach(function(d){d.open=false;});});
var links=[].slice.call(document.querySelectorAll('nav div div a'));
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(l){var on=l.hash==='#'+e.target.id,m=l.parentNode;l.classList.toggle('on',on);if(on)m.scrollLeft=l.offsetLeft-(m.clientWidth-l.offsetWidth)/2;});});},{rootMargin:'-45% 0px -50% 0px'});
links.forEach(function(l){var t=document.querySelector(l.hash);if(t)io.observe(t);});
