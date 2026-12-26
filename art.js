const ink='#543747',milk='#fff4ce';
function hex(x,y,r,col,edge,d){
 const v=[];
 for(let i=0;i<6;i++)v.push([x+Math.sin(i*Math.PI/3)*r,y-Math.cos(i*Math.PI/3)*r*stretch]);
 poly(v,col,edge,d)
}
function pine(x,y,k=1,col='#268761'){
 at(x,y,k);
 box(-2,-9,4,10,1,'#995033',ink,1.2);
 path('M0 -29L-8 -15H-5L-11 -7Q0 -2 11 -7L5 -15H8Z',col,'#194f45',1.3);
 path('M0 -28L-7 -16Q-2 -12 5 -15L1 -17L4 -17Z','#72c949');back()
}
function flower(x,y,k,col){
 at(x,y,k);line(0,0,0,-6,'#60822d',1);
 for(let j=0;j<5;j++)circle(Math.sin(j*TAU/5)*3,Math.cos(j*TAU/5)*3-7,2.5,col);
 circle(0,-7,2.4,'#ffb638');back()
}
function home(x,y,k,bakery=false){
 at(x,y,k);
 box(-8,-25,6,12,1,'#e9b473',ink,1.5);
 path('M-14 -15L-4 -24L13 -21L14 -2L-5 2L-14 -1Z',bakery?'#ffbfa2':milk,ink,1.5);
 path('M-13 -13L-5 -22V1L-13 -1Z','#efb770');
 path('M-17 -13L-6 -26L10 -29L18 -15L-1 -11L-7 -22L-13 -11Z',bakery?'#8c4661':'#fa6535',ink,1.8);
 line(-5,-24,9,-26,'#ffa45d',2);
 box(-11,-9,4,8,1,'#733339');box(2,-9,7,5,1,'#398091',ink,1);line(5,-9,5,-4,milk,1);
 if(bakery){for(let i=0;i<6;i++)box(-2+i*3,-13,3.4,5,1,i%2?milk:'#f44d58');oval(6,-20,7,3,'#ffab38','#8c4831',1.2,-.2)}
 back()
}
function mill(t){
 path('M-11 -1L-7 -24H7L12 -1Q0 3 -11 -1Z',milk,ink,1.4);
 path('M-12 -21L0 -34L12 -21Z','#e75135',ink,1.5);
 box(-4,-9,7,10,3,'#964337');
 at(0,-20,1,t*.51+.4);
 for(let i=0;i<4;i++){c.rotate(Math.PI/2);line(0,0,17,0,ink,2);box(6,-4,12,5,1,'#fffada',ink,1.1)}
 circle(0,0,3,'#ffad39',ink,1);back()
}
function building(k,x,y,f,t=0){
 at(x,y,f);
 oval(0,-1,17,6,'#42563243');
 if(k===0||k===5)home(0,0,1,k===5);
 if(k===1){pine(-10,-3,.83);pine(4,-7,1.03);pine(10,1,.74,'#329b53');pine(-4,3,.72)}
 if(k===2){
  poly([[-18,-10],[6,-16],[18,-5],[-4,2]],'#be6b32','#8b4830',1.5);
  for(let j=0;j<3;j++)for(let i=0;i<5;i++){
   const x=-16+i*5+6*j,y=-9+j*5-i;
   line(x,y,x+2,y-9,'#864327',2.7);
   oval(x+2,y-9,2.35,5,'#ffc22d','#c47324',.8,.17);line(x+1,y-11,x+2,y-13,'#fff68c',1)
  }
 }
 if(k===3)mill(t);
 if(k===4){
  oval(0,-5,20,11,'#3ebcdd','#f8ffbe',1.8);
  line(-4,-10,5,-10,'#98ffff',1.6);line(-15,-4,-7,-4,'#98ffff',1.7);
  for(let j=0;j<3;j++)line(10+j*3,-10,11+j*2,-21+j*2,'#588533',2.1);
  oval(7,0,6,3,'#54b330');flower(7,0,.63,'#ff729a')
 }
 if(k===6){
  box(-13,-5,26,5,1,'#985431',ink,1);
  for(let i=0;i<5;i++)box(-11+i,-9-i*4,22-i*2,6,3,'#ffb934','#9a5628',1.2);
  circle(0,-10,3,ink);
  for(let i=0;i<2;i++){const a=-14+27*i+Math.sin(t*4)*3;oval(a,-21+5*i,3,2,'gold',ink,1);circle(a,-24+5*i,2,'white')}
 }
 if(k===7){
  for(let i=0;i<15;i++)flower(Math.cos(i*2)*15,-16+i*1.15,.93,['#ef5287','#fff8f7','#b863df'][i%3])
 }
 if(k===8){
  box(-9,-22,18,22,3,'#d8cdfd',ink,1.5);box(-13,-25,26,14,[13,13,1,1],'#8065c2',ink,1.5);
  at(3,-20,1,-.66);box(-5,-3,23,7,2,'#ffcd69',ink,1.4);box(13,-5,5,11,1,'#7561ae',ink,1);back();star(0,-5,5,ink)
 }
 back()
}
function thumbnail(id){
 const k=+id;
 hex(0,8,34,'#75b04e',ink,1);hex(0,4,34,'#bce973','#fff3b0',2);
 building(k,0,16,1.36)
}
function badge(){
 rect(-40,-40,80,80,grad(-40,80,'#66eddc','#0581a2'));hex(0,10,40,'#d9803b');hex(0,5,40,'#b3eb65',milk,2);
 pine(17,7,1.16);home(-4,18,1.48);flower(16,17,1.1,'white')
}
function boat(x,y,t){
 at(x,y+Math.sin(t*2)*1.5,.94);
 path('M-15 0H14L8 6H-9Z','#ad4b30','#533130',1.4);
 line(0,-20,0,0,'#553431',2);poly([[-2,-20],[-2,-3],[-12,-3]],milk);poly([[2,-16],[10,-4],[2,-4]],'#ff7846');back()
}
function render(t,grid=null){
 const g=state.isle,k=g.hand[g.selected],previewing=grid?null:preview(g,g.site);
 const terrain=grid||g.grid;
 for(let j=0;j<24;j++){
  const x=(89*j+t*5)%420-25,y=(53*j)%H;
  line(x,y,x+14,y,'#acfff849',2)
 }
 boat(48,64,t);boat(335,325,t+2);
 for(const p of cell){
  hex(p.x,p.y+13,R+2,'#a0fff0','#aaffef',6);
  hex(p.x,p.y+10,R+2,'#bf6e42','#9f6547',2)
 }
 for(const [i,p] of cell.entries()){
  const a=terrain[i],ok=!grid&&preview(g,i,k),hot=previewing&&i===g.site;
  const good=previewing?.links.includes(i),twin=previewing?.twins.includes(i);
  const bonus=good||twin;
  const grass=['#bde979','#afdf6f','#c6e679'][i%3];
  hex(p.x,p.y+3,R,'#719f41','#b9ab50',1);
  hex(p.x,p.y,R-.5,hot?'#fff4ab':bonus?'#ffe65a':a===-2?'#a6b7a5':a===-1&&!ok&&!grid?'#97c66b':grass,hot||bonus?'#fa8319':ok?'#ecffb6':'#91bf58',hot?3:1.4);
  if(a===-2){
   for(let j=0;j<3;j++)poly([[p.x-18+9*j,p.y+5],[p.x-8+9*j,p.y-15+j*5],[p.x+3+9*j,p.y+5]],'#768793','#586277',1)
  }else if(a<0){
   for(let j=0;j<3;j++)oval(p.x-11+j*11,p.y+((j*7+i*4)%18)-6,2.4,1.3,'#80b951');
   if(ok&&!hot){line(p.x-4,p.y,p.x+4,p.y,'#f8ffd7',2);line(p.x,p.y-4,p.x,p.y+4,'#f8ffd7',2)}
  }
 }
 for(const [i,p] of cell.entries()){
  const a=terrain[i];
  if(a>=0)building(a,p.x,p.y+9,.99,t);
  if(previewing&&i===g.site){c.globalAlpha=.8;building(k,p.x,p.y+6,.98,t);c.globalAlpha=1}
 }
 if(previewing){
  for(const i of [...previewing.twins,...previewing.links])label(previewing.links.includes(i)?'+6':'+3',cell[i].x,cell[i].y+11,13,milk,ink);
  const p=cell[g.site];label('+'+previewing.points,p.x,p.y-27,18,'#ffde55',ink)
 }
 if(pop&&!grid){
  const a=pop.age/.86;
  c.globalAlpha=Math.min(1,(1-a)*2);
  for(let i=0;i<9;i++)star(pop.x+Math.sin(i*5)*a*42,pop.y-18+Math.cos(i*5)*a*34,6*(1-a));
  label('+'+pop.score,pop.x,pop.y-22-22*a,22,milk,ink);c.globalAlpha=1
 }
}
