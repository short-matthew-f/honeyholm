state=load(fresh());
if(!state.isle)start(0);
let pop=null,last=0,clock=0,album=null,dest=0;
const busy=()=>!!pop||!!state.garden||state.isle.site>=0;
app.innerHTML='<div id="sea"><canvas id="island" aria-label="Island. Choose a tile and tap a lit hex to preview."></canvas></div><div id="intro"><header>'+tool('map','map','Islands')+'<h1>Honeyholm</h1>'+tool('rules','book','Guide')+'</header><div id="status"></div></div><section><div id="hand"></div><div id="tip"></div><div id="controls"></div></section>';
const field=$('island');
function decorate(n){
 const grid=state.designs[n]||state.gallery[n];
 if(!grid)return;
 state.garden={n,grid:grid.slice(),brush:0,history:[]};
 pop=null;closePanel();hud()
}
function studio(cmd){
 const g=state.garden,count=available(state.high);
 if(cmd==='left'||cmd==='right')g.brush=(g.brush+count+1+(cmd==='left'?-1:1))%(count+1);
 if(cmd==='brush')g.brush=g.brush===count?0:count;
 if(cmd==='undo'&&g.history.length)g.grid=g.history.pop();
 if(cmd==='keep'){
  state.designs[g.n]=g.grid;album=g.n;state.garden=null;hud();menu('album');return
 }
 hud()
}
function hud(){
 if(state.garden){
  const {n,brush,history}=state.garden,erase=brush===available(state.high);
  $('status').innerHTML='<div class="center"><small>Free build · Scores are saved separately</small>'+nameOf(n)+'</div>';
  $('hand').innerHTML=btn('left','‹','tool')+btn('brush',erase?'Eraser':art(brush,50)+tiles[brush][0])+btn('right','›','tool');
  thumbs($('hand'));
  $('tip').textContent='Use arrows to pick a tile. Tap the island to paint.';
  $('controls').innerHTML=row(btn('undo',icon('undo'),'tool',!history.length,'Undo'),btn('brush',erase?'Build':'Erase'),btn('keep','Save town','primary'));
  save();return
 }
 const g=state.isle,n=g.n,k=g.hand[g.selected],p=preview(g,g.site),goal=target(n);
 $('status').innerHTML='<div class="bar"><div><small>Island '+(n+1)+' · '+(limitTurns(n)-g.turn)+' left</small>'+nameOf(n)+'</div><div class="points">★ '+g.score+' / '+goal+'</div></div><div class="track"><i style="width:'+clamp(g.score/goal*100,0,100)+'%"></i></div>';
 $('hand').innerHTML=g.hand.map((v,i)=>btn('card-'+i,art(v,55)+tiles[v][0]+(v===featured(n)?'<i>+3</i>':''),i===g.selected?'sel':'')).join('');
 thumbs($('hand'));
 $('tip').innerHTML=p?'<strong>+'+p.points+' points</strong> · '+(p.bonus?'District +'+p.bonus:p.combo?'Triple link +10':p.links.length+' links · '+p.twins.length+' matches'):'<strong>'+tiles[k][0]+'</strong> likes '+favorites(k).map(j=>tiles[j][0]).join(', ');
 $('controls').innerHTML=row(btn('undo',icon('undo'),'tool',!state.history.length,'Undo placement'),btn('build',p?'Build · +'+p.points:'Tap a lit hex','primary',!p),btn('redraw',icon('shuffle')+g.rerolls,'',!g.rerolls,'Refresh tiles'));
 save()
}
function menu(id){
 const g=state.isle,n=g.n;
 if(id==='rules')panel(id,'How to build',
  '<p>Choose one of three tiles, then tap a hex marked + beside a building. Tap it again or press Build to place it. You can undo moves until the island is finished.</p>'+
  '<p>Each tile earns 3. A favorite neighbor adds 6, a match adds 3. Link to three favorites at once for 10 extra. Today’s festival tile, '+tiles[featured(n)][0]+', earns 3 extra here.</p>'+
  '<p>Form a connected group of three matching tiles for 15 more. Extend it for 8. Reach the goal to move on. Beat it by 30% for a second star. Earn a third with two district bonuses and a 30-point move.</p>'+
  '<p>Use the crossed arrows to refresh your hand. You earn an extra refresh every ten stars, up to three extra. New tiles arrive every third island until island 13.</p>'+options()+
  '<h3>Favorite neighbors</h3>'+tiles.slice(0,available(n)).map(([name],i)=>item(name,favorites(i).map(v=>tiles[v][0]).join(', '),'',art(i))).join(''))
 if(id==='map'){
  const top=Math.max(12,state.high+1);
  panel(id,'Islands','<p>★ '+countStars()+' earned · View your best town with the book beside a completed island.</p>'+
   Array.from({length:top},(_,i)=>{
    const rec=state.records[i];
    return row(btn('visit-'+i,(i+1)+'. '+nameOf(i)+(rec?' '+'★'.repeat(rec.stars):''),i===n?'primary':'',i>state.high),rec?tool('album-'+i,'book','View '+nameOf(i)):'')
   }).join(''))
 }
 if(id==='visit')panel(id,'Set sail?', '<p>Start '+nameOf(dest)+'? This replaces the unfinished island. Your records stay in the album.</p>'+row(btn('close','Stay'),btn('go','Set sail','primary')));
 if(id==='album'){
  panel(id,nameOf(album),'<canvas id="memory"></canvas>'+row('<span>★ '+state.records[album].stars+'</span>','<span>Best '+state.records[album].score+' points</span>')+btn('paint-'+album,'Free build','primary')+btn('map','Back to islands'),'map');
  const old=c;c=setup($('memory'),W,H);render(0,state.designs[album]||state.gallery[album]);c=old
 }
 if(id==='end'){
  const stars=grade(g),newTile=available(n+1)>available(n);
  panel(id,stars?'Town complete!':'One more try', '<div class="center stars">'+('★'.repeat(stars)+'☆'.repeat(3))+'</div><h3 class="center">'+nameOf(n)+' · '+g.score+' points</h3>'+
   item('Town charter',g.score+' / '+target(n),stars?'★':'☆')+item('Flourishing',g.score+' / '+Math.ceil(target(n)*1.3),stars&&g.score>=Math.ceil(target(n)*1.3)?'★':'☆')+
   item('Master builder',g.districts+'/2 district bonuses · Best move '+g.best+'/30',stars&&g.districts>=2&&g.best>=30?'★':'☆')+
   (stars&&newTile?item(tiles[available(n)][0]+' unlocked','Available on the next island.','',art(available(n))):'')+
   (stars?btn('next','Next · '+nameOf(n+1),'primary'):'<p>Try building around the festival tile. Three matching tiles score a district bonus.</p>')+row(btn('retry','Replay'),btn('map','Islands'))+(stars?btn('paint-'+n,'Free build · Decorate this town'):''),'')
 }
}
function action(cmd){
 const [id,s]=cmd.split('-'),i=Number(s),g=state.isle;
 chirp(492,683,.09);
 if(id==='paint'){decorate(i);return}
 if(state.garden){
  if(id==='map'||id==='rules'){
   panel('brush','Free build','<p>Pick a tile with the arrows, then tap anywhere on the island. Tap Erase to clear a spot. Save town keeps your design in the island album without changing your score.</p>'+btn('keep','Save town','primary')+btn('close','Keep building'));return
  }
  if(id==='close'){closePanel();return}
  if(modal.open)closePanel();
  studio(id);return
 }
 if(id==='close'){if(g.ended)menu('end');else closePanel();return}
 if(id==='card'){g.selected=i;hud();return}
 if(id==='undo'){undo();pop=null;hud();return}
 if(id==='redraw'){redraw();hud();return}
 if(id==='build'){
  const p=cell[g.site],score=build();if(!score)return;
  if(!state.still)pop={x:p.x,y:p.y,score:score.points,age:0};
  chirp(363,765+score.points*19,.26,.065,'triangle');
  if(g.ended)seal();
  hud();return
 }
 if(id==='visit'){
  if(i>state.high)return;dest=i;
  if(!g.ended&&g.turn>0){menu('visit');return}
  if(i===g.n&&!g.ended){closePanel();return}
 }
 if(['visit','go','next','retry'].includes(id)){
  start(id==='retry'?g.n:id==='next'?g.n+1:dest);
  closePanel();pop=null;hud();return
 }
 if(id==='album')album=i;
 menu(id)
}
let contact=null;
field.onpointerdown=e=>{
 if((state.isle.ended&&!state.garden)||contact)return;
 contact={id:e.pointerId,x:e.clientX,y:e.clientY};field.setPointerCapture(e.pointerId)
};
field.onpointerup=e=>{
 const p=contact;if(!p||p.id!==e.pointerId)return;contact=null;
 if(Math.hypot(e.clientX-p.x,e.clientY-p.y)>18)return;
 const a=field.getBoundingClientRect(),x=(e.clientX-a.x)*W/a.width,y=(e.clientY-a.y)*H/a.height;
 let i=-1,d=R;
 cell.forEach((v,j)=>{const delta=Math.hypot(x-v.x,(y-v.y)/stretch);if(delta<d){d=delta;i=j}});
 const g=state.isle;
 if(state.garden){
  const v=state.garden;if(i<0)return;
  const k=v.brush===available(state.high)?-1:v.brush;
  if(v.grid[i]===k)return;
  v.history.push(v.grid.slice());if(v.history.length>60)v.history.shift();
  v.grid[i]=k;chirp(456,880);hud();return
 }
 if(!preview(g,i)){g.site=-1;hud();return}
 if(g.site===i){action('build');return}
 pop=null;g.site=i;chirp(420,850);hud()
};
field.onpointercancel=field.onlostpointercapture=()=>contact=null;
function frame(t){
 requestAnimationFrame(frame);if(document.hidden||modal.open){last=t;return}
 if(t-last<32)return;
 const dt=clamp((t-last)/1000,0,.07);clock+=dt;last=t;
 if(pop&&(pop.age+=dt)>.86)pop=null;
 render(state.still?0:clock,state.garden?.grid);
 if(state.isle.ended&&!state.garden&&!pop)menu('end')
}
function resize(){c=setup(field,W,H);render(clock,state.garden?.grid)}
hud();resize();new ResizeObserver(resize).observe(field);requestAnimationFrame(frame)
