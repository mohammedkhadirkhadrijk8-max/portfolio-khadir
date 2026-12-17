
const $=s=>document.querySelector(s), ctx=id=>$('#'+id).getContext('2d'),C=ctx('race'),car=new Image,pi=Math.PI,tau=2*pi,{sin,cos}=Math,lime='#cdff00';
function line(c,x,y,X,Y,w,col){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function arc(c,x,y,r,col,w=0,a=0,b=tau){c.beginPath();c.arc(x,y,r,a,b);if(w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}else{c.fillStyle=col;c.fill()}}
let paused=matchMedia('(prefers-reduced-motion:reduce)').matches,t=0,travel=0,last=0,turn=0,dirty=true;
function toggle(){paused=!paused;$('#pause').textContent=paused?'▶ Play':'Ⅱ Pause';dirty=true}
if(paused){paused=false;toggle()}
$('#pause').onclick=$('.toggle').onclick=toggle;
$('#speed').oninput=e=>{$('output').textContent=e.target.value+' km/h';dirty=true}
document.querySelectorAll('[data-show]').forEach(b=>b.onclick=e=>{e.preventDefault();$('#'+b.dataset.show).showModal();dirty=true})
document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{if(e.target===d)d.close()})
document.querySelectorAll('address a').forEach(a=>a.onclick=()=>a.animate([{scale:'1'},{scale:'.86',background:lime,color:'black'},{scale:'1'}],300))
function wheel(x,y){
C.save();C.translate(x,y);C.rotate(-travel*4);arc(C,0,0,106,'#090a0b');arc(C,0,0,93,'#2d2e2e',3)
for(let i=0;i<10;i++){C.rotate(tau/10);line(C,18,0,92,9,10,'#171819');line(C,21,-3,92,6,2,'#5a5d60')}
arc(C,0,0,23,'#16191b');arc(C,0,0,14,lime,3);arc(C,0,0,101,'white',3,0,.32);arc(C,0,0,132,'#eee8',3,2,2.46);arc(C,0,0,132,lime,3,5,5.25);C.restore()}
function race(){
C.clearRect(0,0,2700,770);C.save();C.translate(264,20);C.drawImage(car,0,0);
wheel(515,440);wheel(1853,440);
for(let i=0;i<8;i++){let x=1382+i*21;let y=281+7*sin(t*8+i*2);line(C,x,y-6,x,y+6,7,'#845329');line(C,x,y-6,x,y+1,6,'#ffefbd')}
for(let i=0;i<3;i++){let g=C.createRadialGradient(1430+i*55,367,1,1430+i*55,367,52);g.addColorStop(0,'rgba(255,118,20,'+(.22+.12*sin(t*7+i))+')');g.addColorStop(1,'transparent');C.fillStyle=g;C.fillRect(1378+i*55,315,104,104)}
C.restore()
if(!+$('#speed').value)return;
for(let i=0;i<18;i++){
let low=i>12,b=i%13;
function y(x){let r=(x-264);return (low?625+13*b-32*Math.exp(-((r-900)**2)/800000):302+b*11-199/(1+Math.exp(-(r-260)/130))-93*Math.exp(-((r-1020)**2)/58000)-56*Math.exp(-((r-1970)**2)/60000))+24+sin(x*.008+i*.72-t*1.7)*5+Math.max(0,x-2360)*.065*sin(i+x*.028-t*5)}
C.beginPath();for(let x=0;x<=2700;x+=10)C.lineTo(x,y(x));C.strokeStyle=i%3?'#d0ebff21':'#bdff0033';C.lineWidth=1.3;C.stroke();
for(let j=0;j<4;j++){let x=((travel*(685+13*i)+i*379+j*719)%2900)-100;for(let k=0;k<10;k++){let u=x+k*9;line(C,u,y(u),u+9,y(u+9),1.7,'rgba('+(i%3?'211,237,255':'195,255,26')+','+k*.053+')')}}
}}
function motor(){let c=ctx('engine');c.clearRect(0,0,600,360);for(let i=0;i<3;i++){let x=110+i*190,a=t*3+i*tau/3,u=48*sin(a),v=48*cos(a),p=255-v-Math.sqrt(135**2-u*u);
let metal=c.createLinearGradient(x-50,0,x+50,0);['#454749','#fff','#888','#363636'].forEach((k,j)=>metal.addColorStop(j/3,k));c.fillStyle='rgba(255,125,20,'+Math.max(0,cos(a/2+i*pi))**10+')';c.fillRect(x-49,27,98,p-46);line(c,x-51,25,x-51,192,4,'#666');line(c,x+51,25,x+51,192,4,'#666');arc(c,x,255,51,'#35383a',9);line(c,x,255,x+u,255-v,25,'#818588');line(c,x+u,255-v,x,p,15,'#b9c2c6');arc(c,x+u,255-v,11,lime);c.fillStyle=metal;c.fillRect(x-48,p-20,96,40);line(c,x-48,p-12,x+48,p-12,4,'#272727');arc(c,x,p,7,'#303030');arc(c,x,255,11,'#eee')}}
function orb(){
const c=ctx('orb'); c.clearRect(0,0,180,180)
let g=c.createRadialGradient(90,90,0,90,90,88)
g.addColorStop(0,'#9a76ff');g.addColorStop(.56,'#422cb4');g.addColorStop(.8,'#042656');g.addColorStop(1,'transparent');arc(c,90,90,88,g)
c.globalCompositeOperation='screen'
for(let i=0;i<5;i++){
c.save();c.translate(90,90);c.rotate(t*.51+i*1.257)
let color=['#ff2684','#35dbff','#6b34ff','#ff792b','#05ffd0'][i]
let l=c.createLinearGradient(0,-74,0,28);l.addColorStop(0,color);l.addColorStop(1,'transparent')
c.beginPath();c.arc(0,0,68,pi,2*pi);c.bezierCurveTo(34,50*sin(t*2+i),-32,79*cos(t+i),-68,0);c.fillStyle=l;c.fill();c.strokeStyle=color;c.stroke();c.restore()}
c.globalCompositeOperation='source-over'
}
function clock(){let c=ctx('clock'),d=new Date(),s=+d/1000+19800;$('time').textContent=d.toLocaleTimeString('en-US',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' IST';arc(c,80,80,78,'#131618');arc(c,80,80,77,'#646768',2);for(let i=0;i<12;i++){let a=i*pi/6;line(c,80+60*sin(a),80-60*cos(a),80+69*sin(a),80-69*cos(a),3,'white')}[43200,3600,60].forEach((v,i)=>{let a=s*tau/v,r=[36,54,65][i];line(c,80,80,80+r*sin(a),80-r*cos(a),[8,5,2][i],i===2?lime:'white')});arc(c,80,80,5,lime)}
clock();setInterval(clock,1000)
async function weather(){try{let {current:w}=await(await fetch('https://api.open-meteo.com/v1/forecast?latitude=12.97&longitude=77.59&current=temperature_2m,weather_code,is_day',{signal:AbortSignal.timeout(10000)})).json(),n=w.weather_code;$('#weather b').textContent=Math.round(w.temperature_2m)+'°C';$('em').textContent=n<2?(w.is_day?'☀ Clear':'☾ Clear'):n===2?'Partly cloudy':n===3?'Cloudy':n<50?'Fog':n>=95?'Storms':'Rain'}catch{$('em').textContent='Unavailable'}}
weather();setInterval(weather,900000)
function frame(now){requestAnimationFrame(frame);if((!visible&&!document.querySelector("dialog[open]"))||now-last<22)return;let dt=Math.min(.05,(now-last)/1000);last=now;if(!paused){t+=dt;travel+=dt*$('#speed').value/180}if(!paused||dirty){race();if($('#mechanism').open)motor()}if(!paused||dirty)orb();dirty=false}

let visible=true;
new IntersectionObserver(([e])=>{visible=e.isIntersecting;dirty=true}).observe($('#home'));
car.onload=()=>requestAnimationFrame(frame);
car.src='assets/mk.png';
