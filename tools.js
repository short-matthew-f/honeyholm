'use strict';
const $=id=>document.getElementById(id),app=$('app'),modal=$('modal');
const TAU=2*Math.PI,clamp=(v,l,h)=>Math.max(l,Math.min(h,v)),pick=(a,r=Math.random)=>a[Math.floor(r()*a.length)];
function random(seed){let s=seed;return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)}
function shuffle(list,r=Math.random){const a=list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const fmt=n=>Math.floor(n).toLocaleString('en-US');
let stored=true,page='',state,ctxAudio,c;
const slot=document.title.toLowerCase()+'-v1';
function load(base){
 try{return Object.assign(base,JSON.parse(localStorage.getItem(slot)))}catch{stored=false;return base}
}
function save(){try{localStorage.setItem(slot,JSON.stringify(state))}catch{stored=false}}
function audioOn(){
 if(state.quiet||!window.AudioContext)return;
 try{ctxAudio??=new AudioContext();if(ctxAudio.state==='suspended')ctxAudio.resume().catch(()=>{})}catch{}
}
function chirp(start=420,end=820,duration=.13,gain=.05,type='sine'){
 const a=ctxAudio;if(!a||state.quiet)return;
 const osc=a.createOscillator(),amp=a.createGain(),t=a.currentTime;
 osc.type=type;osc.frequency.value=start;osc.frequency.exponentialRampToValueAtTime(end,t+duration);
 amp.gain.setValueAtTime(.0001,t);amp.gain.linearRampToValueAtTime(gain,t+.004);amp.gain.exponentialRampToValueAtTime(.0001,t+duration);
 osc.connect(amp);amp.connect(a.destination);osc.start();osc.stop(t+duration)
}
function at(x,y,k=1,a=0){c.save();c.translate(x,y);c.scale(k,k);if(a)c.rotate(a)}
function back(){c.restore()}
function fill(col,s,w=1){
 if(col){c.fillStyle=col;c.fill()}
 if(s){c.strokeStyle=s;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke()}
}
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function box(x,y,w,h,r,col,s,d){c.beginPath();c.roundRect(x,y,w,h,r);fill(col,s,d)}
function circle(x,y,r,col,s,d){c.beginPath();c.arc(x,y,r,0,TAU);fill(col,s,d)}
function oval(x,y,w,h,col,s,d,a=0){c.beginPath();c.ellipse(x,y,w,h,a,0,TAU);fill(col,s,d)}
function line(x,y,X,Y,col,w){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);fill(null,col,w)}
function poly(points,col,s,w){c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.closePath();fill(col,s,w)}
const paths=new Map();
function path(d,col,s,w=1){
 let p=paths.get(d);if(!p){p=new Path2D(d);paths.set(d,p)}
 if(col){c.fillStyle=col;c.fill(p)}
 if(s){c.strokeStyle=s;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke(p)}
}
function grad(y,h,...colors){const g=c.createLinearGradient(0,y,0,y+h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function glow(x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');rect(x-r,y-r,r*2,r*2,g)}
function star(x,y,r,col='#fff5bb'){at(x,y,r);path('M0 -1 Q.12 -.11 .82 0 Q.1 .14 0 1 Q-.14 .1 -.82 0 Q-.14 -.13 0 -1',col);back()}
function label(txt,x,y,size,col='#fff',edge='#191728',font='Body',d=3){
 c.font='800 '+size+'px '+font+',sans-serif';c.textAlign='center';c.textBaseline='middle';
 if(edge){c.strokeStyle=edge;c.lineWidth=d;c.lineJoin='round';c.strokeText(txt,x,y)}
 c.fillStyle=col;c.fillText(txt,x,y)
}
function setup(el,w,h){
 const k=Math.min(devicePixelRatio,2.5);
 el.width=Math.round(el.clientWidth*k)||w;el.height=Math.round(el.clientHeight*k)||h;
 const context=el.getContext('2d');context.setTransform(el.width/w,0,0,el.height/h,0,0);return context
}
const symbols={
 gear:'M10 2H14L15 5 18 4 20 6 19 9 22 10V14L19 15 20 18 18 20 15 19 14 22H10L9 19 6 20 4 18 5 15 2 14V10L5 9 4 6 6 4 9 5ZM8.5 12A3.5 3.5 0 1 0 15.5 12A3.5 3.5 0 1 0 8.5 12',
 book:'M12 6Q7 2 2 4V19Q7 17 12 21Q17 17 22 19V4Q17 2 12 6V21M5 8L9 9M5 12L9 13M15 9L19 8M15 13L19 12',
 map:'M2 5L9 2 15 5 22 2V19L15 22 9 19 2 22Z M9 2V19M15 5V22',
 close:'M6 6L18 18M6 18L18 6',pause:'M7 4H10V20H7ZM15 4H18V20H15Z',
 heart:'M12 21Q0 13 2 7Q5 1 12 7Q19 1 22 7Q24 13 12 21Z',
 coin:'M12 2L21 7V17L12 22 3 17V7Z M12 6L14 10 17 12 14 14 12 18 10 14 7 12 10 10Z',
 forge:'M9 4L13 1 22 10 18 14 15 11 6 21Q4 23 2 21Q1 19 3 17L13 8Z M3 5H7M5 3V7M16 19H21M18.5 16.5V21.5',
 undo:'M9 4L2 11L9 18M3 11H15Q22 11 22 19',
 bolt:'M14 2L4 14H11L10 22L20 10H13Z',
 sword:'M5 21L10 16M4 13L11 20M7 16L18 3 22 2 21 6 10 18',
 shield:'M12 2L21 6V12Q19 19 12 22Q5 19 3 12V6Z M12 6V17',
 bag:'M9 5V3H15V5M3 19V10Q3 5 8 5H16Q21 5 21 10V19Q21 22 18 22H6Q3 22 3 19ZM3 11H21M7 15H17V21H7Z',
 shuffle:'M3 6H6C12 6 12 18 18 18H22L19 15M22 18L19 21M3 18H6L10 14M14 10L18 6H22L19 3M22 6L19 9'
};
const icon=k=>'<svg class="ic '+k+'" aria-hidden="true" viewBox="0 0 24 24"><path d="'+symbols[k]+'"/></svg>';
const btn=(id,txt,cls='',off=false,title='')=>'<button data-act="'+id+'" class="'+cls+'" '+(title?'aria-label="'+title+'" ':'')+(off?'disabled':'')+'>'+txt+'</button>';
const tool=(id,k,title)=>btn(id,icon(k),'tool',false,title);
const row=(...els)=>'<div class="row">'+els.join('')+'</div>';
const item=(a,b,action='',art='')=>'<div class="item">'+art+'<div class="desc"><strong>'+a+'</strong><p>'+b+'</p></div>'+action+'</div>';
const money=n=>'<span class="money">'+icon('coin')+fmt(n)+'</span>';
const art=(id,size=48)=>'<canvas width="160" height="160" style="width:'+size+'px;height:'+size+'px" data-art="'+id+'"></canvas>';
function thumbs(where){
 const prev=c;
 for(const el of where.querySelectorAll('[data-art]')){
  c=el.getContext('2d');c.setTransform(2,0,0,2,80,80);c.clearRect(-40,-40,80,80);thumbnail(el.dataset.art)
 }
 c=prev
}
function panel(name,title,html,exit='close',keep=false){
 const pos=keep?modal.querySelector('article')?.scrollTop||0:0;
 page=name;
 modal.dataset.exit=exit;
 modal.innerHTML='<header><h2 id="heading">'+title+'</h2>'+(exit?tool(exit,'close','Close'):'')+'</header><article><div class="stack">'+html+'</div></article>';
 if(!modal.open)modal.showModal();
 thumbs(modal);modal.querySelector('article').scrollTop=pos;save()
}
function closePanel(){modal.close();page='';save()}
function options(){
 return row(btn('sound',state.quiet?'Sound off':'Sound on'),btn('motion',state.still?'Motion low':'Motion full'))+
 '<p class="fine">'+(stored?'Saved automatically on this device.':'Storage unavailable. Saves last for this visit only.')+'</p>'
}
modal.oncancel=e=>{e.preventDefault();if(modal.dataset.exit)action(modal.dataset.exit)};
document.addEventListener('pointerdown',audioOn,{passive:true});
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
 const cmd=b.dataset.act;
 if(cmd==='sound'){state.quiet=!state.quiet;audioOn();chirp();save();b.textContent=state.quiet?'Sound off':'Sound on';return}
 if(cmd==='motion'){state.still=!state.still;save();b.textContent=state.still?'Motion low':'Motion full';return}
 audioOn();action(cmd)
});
window.addEventListener('pagehide',save);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
