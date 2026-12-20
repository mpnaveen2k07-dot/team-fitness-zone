(function(){
var $=function(i){return document.getElementById(i)};
var WA='918438530898';
function wa(m){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(m)}
var intro=$('intro');
if(intro){var seen=false;try{seen=sessionStorage.getItem('fz')}catch(e){}
 if(seen){intro.remove()}else{var h=function(){intro.classList.add('off');try{sessionStorage.setItem('fz','1')}catch(e){}};setTimeout(h,2300);intro.addEventListener('click',h)}}
var bg=$('bg'),lk=$('links');
if(bg)bg.addEventListener('click',function(){var o=lk.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.1});
document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
var tp=$('top');
window.addEventListener('scroll',function(){tp.classList.toggle('show',scrollY>500)},{passive:true});
tp.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});
/* open now, India time */
var P=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Kolkata',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
var g=function(t){return P.filter(function(p){return p.type===t})[0].value};
var d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),mins=(+g('hour')%24)*60+(+g('minute'));
var s=d===0?[540,1020]:[330,1350],open=mins>=s[0]&&mins<s[1];
document.querySelectorAll('.opennow').forEach(function(e){e.classList.toggle('yes',open);e.querySelector('b').textContent=open?'Open now':'Closed now'});
var tr=document.querySelector('#hrs tr[data-d="'+d+'"]');if(tr)tr.classList.add('today');
/* counters */
var co=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;co.unobserve(x.target);var el=x.target,to=+el.dataset.count,dec=el.dataset.dec|0,t0=performance.now();(function f(t){var k=Math.min((t-t0)/1200,1);el.textContent=(to*k).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g,',');if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(function(e){co.observe(e)});
/* calculators */
var go=$('go');
if(go){var calc=function(){var a=+$('age').value,h=+$('ht').value,w=+$('wt').value,m=$('sex').value==='m',f=+$('act').value;if(!(a>0&&h>0&&w>0))return;
 var bmi=w/Math.pow(h/100,2),bmr=10*w+6.25*h-5*a+(m?5:-161),td=bmr*f,n=function(x){return Math.round(x).toLocaleString('en-IN')};
 $('bmi').textContent=bmi.toFixed(1);$('cat').textContent=bmi<18.5?'Underweight':bmi<25?'Healthy weight':bmi<30?'Overweight':'Obese';
 $('bmr').textContent=n(bmr);$('tdee').textContent=n(td);$('cut').textContent=n(td-500);$('gain').textContent=n(td+300);
 var lo=18.5*Math.pow(h/100,2),hi=24.9*Math.pow(h/100,2);$('ideal').textContent=lo.toFixed(0)+' to '+hi.toFixed(0)+' kg'};
 go.addEventListener('click',calc);calc();
 var rc=$('rc');if(rc)rc.addEventListener('click',function(){var m=$('sex').value==='m'?'male':'female';location.href=wa('Hi Fitness Zone, I used your calculator. I am '+$('age').value+' years, '+m+', '+$('ht').value+' cm, '+$('wt').value+' kg (BMI '+$('bmi').textContent+', about '+$('tdee').textContent+' kcal/day). Please suggest a plan.')})}
/* quiz */
var qz=$('quiz');
if(qz){var Q=[{t:'What do you want most?',o:['Lose fat','Build muscle','Get fit and healthy','Yoga and flexibility']},{t:'How is your gym experience?',o:['Never been to a gym','A few months','Over a year']},{t:'When can you train?',o:['Early morning','Daytime','Evening','Late night']}],
 R={'Lose fat':['Fat loss plan','Cardio and aerobics, with guided weight training so you keep muscle while the fat comes off.'],'Build muscle':['Muscle gain plan','A trainer-built weight training split on the imported machines, with diet guidance for your protein and calories.'],'Get fit and healthy':['General fitness plan','Full floor access with a balanced mix of weights, cardio and group sessions.'],'Yoga and flexibility':['Yoga and flexibility plan','Yoga and aerobics sessions to build mobility, balance and stamina.']},
 st=0,an=[];
 var draw=function(){if(st>=Q.length){var r=R[an[0]];qz.innerHTML='<div class="rec"><h3>'+r[0]+'</h3><p>'+r[1]+' Beginners get extra attention from the trainers.</p><div class="acts"><a class="btn" target="_blank" rel="noopener" href="'+wa('Hi Fitness Zone, I took the plan quiz. Goal: '+an[0]+'. Experience: '+an[1]+'. Time: '+an[2]+'. I want to visit and join.')+'">Ask about this plan</a><a class="btn ghost" href="plans.html">See plans</a></div><button class="link" id="rs" type="button">Start again</button></div>';$('rs').addEventListener('click',function(){st=0;an=[];draw()});return}
 var q=Q[st];qz.innerHTML='<div class="bar"><i style="width:'+(st/Q.length*100)+'%"></i></div><div class="q"><h3>'+q.t+'</h3><div class="opts">'+q.o.map(function(o){return '<button class="opt" type="button">'+o+'</button>'}).join('')+'</div></div>';
 qz.querySelectorAll('.opt').forEach(function(b){b.addEventListener('click',function(){an.push(b.textContent);st++;draw()})})};draw()}
/* join form */
var jf=$('jf');
if(jf)jf.addEventListener('submit',function(e){e.preventDefault();window.open(wa('Hi Fitness Zone, I am '+$('n').value+'. My goal is '+$('g').value+' and I prefer the '+$('t').value.toLowerCase()+' slot. I would like to book a visit.'),'_blank','noopener')});
/* tilt */
if(matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('.tile').forEach(function(t){t.addEventListener('mousemove',function(e){var r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform='perspective(600px) rotateY('+x*14+'deg) rotateX('+-y*14+'deg)'});t.addEventListener('mouseleave',function(){t.style.transform=''})});
})();
(function(){
var pd=document.getElementById('pd');if(!pd)return;
var D=JSON.parse(pd.textContent),cur='ind',L=document.getElementById('plist'),N={ind:'Individual',cou:'Couple',team:'Team of 5'};
var f=function(n){return '\u20B9'+Math.round(n).toLocaleString('en-IN')};
function wa(m){return 'https://wa.me/918438530898?text='+encodeURIComponent(m)}
function draw(){var p=D[cur].people,rs=D[cur].rows,pm=rs.map(function(r){return r[1]/p/r[2]}),mn=Math.min.apply(null,pm);
 L.innerHTML=rs.map(function(r,i){var sub=(p>1?f(r[1]/p)+' per person. ':'')+(r[2]>1?f(pm[i])+(p>1?' per person per month':' per month'):'Pay month by month');
  var tag=pm[i]===mn&&rs.length>1?'<span class="tag">Lowest per month</span>':'';
  var msg='Hi Fitness Zone, I want the '+N[cur]+' plan for '+r[0]+' ('+f(r[1])+'). Please share the joining details.';
  return '<div class="pr"><div><h3>'+r[0]+tag+'</h3><small>'+sub+'</small></div><div class="pp"><b>'+f(r[1])+'</b>'+(p>1?'<small>for '+p+' members</small>':'')+'</div><a class="btn" target="_blank" rel="noopener" href="'+wa(msg)+'">Join this plan</a></div>'}).join('')}
document.querySelectorAll('.tabs button').forEach(function(b){b.addEventListener('click',function(){cur=b.dataset.k;document.querySelectorAll('.tabs button').forEach(function(x){x.setAttribute('aria-selected',x===b)});draw()})});
draw();
})();
