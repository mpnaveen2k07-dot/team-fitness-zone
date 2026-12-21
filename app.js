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
var s=d===0?[0,0]:[330,1350],open=mins>=s[0]&&mins<s[1];
document.querySelectorAll('.opennow').forEach(function(e){e.classList.toggle('yes',open);e.querySelector('b').textContent=open?'Open now':'Closed now'});
var tr=document.querySelector('#hrs tr[data-d="'+d+'"]');if(tr)tr.classList.add('today');
/* counters */
var co=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;co.unobserve(x.target);var el=x.target,to=+el.dataset.count,dec=el.dataset.dec|0,t0=performance.now();(function f(t){var k=Math.min((t-t0)/1200,1);el.textContent=(to*k).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g,',');if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(function(e){co.observe(e)});
/* calculators */
var ct=$('ctabs');
if(ct){
var S={sex:'m',act:1.55,goal:-500,tab:'bmi'};
var num=function(el,v,dec){var f=+el.dataset.v||0,t0=performance.now();el.dataset.v=v;(function s(t){var k=Math.min((t-t0)/350,1),e=f+(v-f)*k;el.textContent=e.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g,',');if(k<1)requestAnimationFrame(s)})(t0)};
var val=function(i){return +$(i).value},R5=function(x){return Math.round(x*2)/2};
var lbl={age:' yrs',ht:' cm',wt:' kg',rw:' kg',rr:' reps'};
function sync(){Object.keys(lbl).forEach(function(k){var o=$('o-'+k);if(o)o.textContent=$(k).value+lbl[k]})}
function calc(){sync();var a=val('age'),h=val('ht'),w=val('wt'),m=S.sex==='m',hm=h/100;
 var bmi=w/(hm*hm),bmr=10*w+6.25*h-5*a+(m?5:-161),td=bmr*S.act,tg=td+S.goal;
 num($('bmi'),bmi,1);var c=bmi<18.5?'Underweight':bmi<25?'Healthy weight':bmi<30?'Overweight':'Obese';$('cat').textContent=c;
 $('mk').style.left='calc('+Math.max(0,Math.min(100,(bmi-12)/28*100))+'% - 2px)';
 var lo=18.5*hm*hm,hi=24.9*hm*hm;$('ideal').textContent=Math.round(lo)+' to '+Math.round(hi)+' kg';
 $('delta').textContent=w<lo?'Gain about '+(lo-w).toFixed(1)+' kg to reach the healthy range':w>hi?'Lose about '+(w-hi).toFixed(1)+' kg to reach the healthy range':'You are inside the healthy range';
 num($('bmr'),bmr,0);num($('tdee'),td,0);num($('tgt'),tg,0);
 var pr=1.8*w,fk=tg*.25,fg=fk/9,cg=Math.max(0,(tg-pr*4-fk)/4),tk=pr*4+fk+cg*4;
 $('mp').style.width=pr*4/tk*100+'%';$('mf').style.width=fk/tk*100+'%';$('mc').style.width=cg*4/tk*100+'%';
 $('gp').textContent=Math.round(pr)+' g';$('gf').textContent=Math.round(fg)+' g';$('gc').textContent=Math.round(cg)+' g';
 var L=w*.035;num($('wl'),L,1);num($('wl2'),L+.5,1);var n=Math.min(24,Math.round(L/.25)),g='';for(var i=0;i<n;i++)g+='<i style="animation-delay:'+i*25+'ms"></i>';$('gls').innerHTML=g;$('gn').textContent=n;
 var rw=val('rw'),rr=val('rr'),rm=rr===1?rw:rw*(1+rr/30);num($('rm1'),R5(rm),1);
 var T=[[100,1],[95,2],[90,4],[85,6],[80,8],[75,10],[70,12]];$('rmt').innerHTML=T.map(function(t){return '<div class="rmr"><span>'+t[0]+'%</span><div><i style="width:'+t[0]+'%"></i></div><b>'+R5(rm*t[0]/100)+' kg</b></div>'}).join('');
}
function chips(id,key,conv){$(id).querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){$(id).querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});S[key]=conv(b.dataset.v);calc()})})}
chips('csex','sex',String);chips('cact','act',Number);chips('cgoal','goal',Number);
document.querySelectorAll('.calc2 input[type=range]').forEach(function(r){r.addEventListener('input',calc)});
function tab(t){S.tab=t;ct.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.t===t)});document.querySelectorAll('.pane').forEach(function(p){p.classList.toggle('on',p.dataset.p===t)});document.querySelectorAll('.grp').forEach(function(g){g.hidden=g.dataset.f.split(' ').indexOf(t)<0})}
ct.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){tab(b.dataset.t)})});
$('send').addEventListener('click',function(){var m='Hi Team Fitness Zone, I used your calculator. ',sx=S.sex==='m'?'male':'female';
 if(S.tab==='rm')m+='My lift: '+$('rw').value+' kg for '+$('rr').value+' reps, estimated 1-rep max '+$('rm1').textContent+' kg.';
 else m+='I am '+$('age').value+' years, '+sx+', '+$('ht').value+' cm, '+$('wt').value+' kg. BMI '+$('bmi').textContent+', about '+$('tdee').textContent+' kcal/day to maintain, target '+$('tgt').textContent+' kcal/day.';
 m+=' Please suggest a plan.';window.open(wa(m),'_blank','noopener')});
tab('bmi');calc()}
/* quiz */
var qz=$('quiz');
if(qz){var Q=[{t:'What do you want most?',o:['Lose fat','Build muscle','Get fit and healthy','Yoga and flexibility']},{t:'How is your gym experience?',o:['Never been to a gym','A few months','Over a year']},{t:'When can you train?',o:['Early morning','Daytime','Evening','Late night']}],
 R={'Lose fat':['Fat loss: cardio, aerobics and weights','Cardio machines, aerobics sessions and weight training on the A/C floor, with the complimentary diet plan.'],'Build muscle':['Muscle gain: weights and bodybuilding','Weight training and bodybuilding on the imported equipment, with floor trainer support and the complimentary diet plan.'],'Get fit and healthy':['General fitness: the full floor','Weight training, cardio and aerobics, all on one 6,000 sq ft air-conditioned floor.'],'Yoga and flexibility':['Yoga and aerobics','Yoga and aerobics sessions, plus full access to the A/C floor.']},
 st=0,an=[];
 var draw=function(){if(st>=Q.length){var r=R[an[0]];qz.innerHTML='<div class="rec"><h3>'+r[0]+'</h3><p>'+r[1]+'</p><div class="acts"><a class="btn" target="_blank" rel="noopener" href="'+wa('Hi Team Fitness Zone, I took the plan quiz. Goal: '+an[0]+'. Experience: '+an[1]+'. Time: '+an[2]+'. I want to visit and join.')+'">Ask about this plan</a><a class="btn ghost" href="plans.html">See plans</a></div><button class="link" id="rs" type="button">Start again</button></div>';$('rs').addEventListener('click',function(){st=0;an=[];draw()});return}
 var q=Q[st];qz.innerHTML='<div class="bar"><i style="width:'+(st/Q.length*100)+'%"></i></div><div class="q"><h3>'+q.t+'</h3><div class="opts">'+q.o.map(function(o){return '<button class="opt" type="button">'+o+'</button>'}).join('')+'</div></div>';
 qz.querySelectorAll('.opt').forEach(function(b){b.addEventListener('click',function(){an.push(b.textContent);st++;draw()})})};draw()}
/* join form */
var jf=$('jf');
if(jf)jf.addEventListener('submit',function(e){e.preventDefault();window.open(wa('Hi Team Fitness Zone, I am '+$('n').value+'. My goal is '+$('g').value+' and I prefer the '+$('t').value.toLowerCase()+' slot. I would like to book a visit.'),'_blank','noopener')});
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
  var msg='Hi Team Fitness Zone, I want the '+N[cur]+' plan for '+r[0]+' ('+f(r[1])+'). Please share the joining details.';
  return '<div class="pr"><div><h3>'+r[0]+tag+'</h3><small>'+sub+'</small></div><div class="pp"><b>'+f(r[1])+'</b>'+(p>1?'<small>for '+p+' members</small>':'')+'</div><a class="btn" target="_blank" rel="noopener" href="'+wa(msg)+'">Join this plan</a></div>'}).join('')}
document.querySelectorAll('.tabs button').forEach(function(b){b.addEventListener('click',function(){cur=b.dataset.k;document.querySelectorAll('.tabs button').forEach(function(x){x.setAttribute('aria-selected',x===b)});draw()})});
draw();
})();
