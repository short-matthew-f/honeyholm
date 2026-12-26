// A pointy-top axial grid. Hexes are stored by index so boards and history serialize cleanly.
const W=388,H=377,R=30.1,stretch=.86;
const cell=[],byCoord=new Map();
for(let r=-3;r<=3;r++)for(let q=-3;q<=3;q++){
 if(Math.abs(q+r)>3)continue;
 byCoord.set(q+','+r,cell.length);
 cell.push({q,r,x:W/2+Math.sqrt(3)*R*(q+r/2),y:186+r*R*1.5*stretch})
}
cell.forEach(p=>p.near=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]].map(([q,r])=>byCoord.get([q+p.q,r+p.r].join(','))).filter(i=>i!==undefined));
const tiles=[
 ['Cottage','#ff8157'],['Grove','#2bb483'],['Wheat','#ffbb20'],['Mill','#f78b8d'],['Pond','#5ecaf4'],
 ['Bakery','#fe9777'],['Apiary','#ffc756'],['Garden','#f982b4'],['Observatory','#a387ea']
];
const bonds=[[0,1],[0,4],[2,3],[1,4],[2,4],[0,5],[3,5],[1,6],[2,6],[6,7],[0,7],[4,7],[8,7],[8,1],[8,3]];
const linked=(a,b)=>bonds.some(([x,y])=>a===x&&b===y||a===y&&b===x);
const favorites=k=>tiles.map((v,i)=>i).filter(i=>linked(i,k)&&i<available(state.isle.n));
const places=['Daisy Dock','Pinecone Key','Honey Beach','Sprig Bay','Butter Hill','Bluebell Bluff','Cherry Point','Orchard Isle','Pearl Inlet','Willow Reach','Plum Harbor','Sunflower Shoal'];
const prefixes=['','Little ','New ','Upper '];
const nameOf=n=>prefixes[Math.floor(n/12)%4]+places[n%12]+(n>=48?' '+(Math.floor(n/48)+1):'');
const fresh=()=>({high:0,records:{},isle:null,history:[],gallery:{},designs:{},garden:null});
const available=n=>Math.min(9,5+Math.floor(n/3));
const featured=n=>n%available(n);
const countStars=()=>Object.values(state.records).reduce((s,v)=>s+v.stars,0);
const limitTurns=n=>16+2*(n%4)+Math.min(5,Math.floor(n/5));
const target=n=>Math.round(limitTurns(n)*(10.7+Math.min(4.4,n*.22)));

function drawTile(g){
 g.seed=(Math.imul(g.seed,1664525)+1013904223)>>>0;
 return Math.floor(g.seed/4294967296*available(g.n))
}
function start(n){
 const seed=1317+n*239,r=random(seed),grid=cell.map(()=>-1);
 const sites=shuffle(cell.map((_,i)=>i).filter(i=>i!==18),r);
 grid[18]=0;
 for(let j=0;j<4;j++)grid[sites.pop()]=1+Math.floor(r()*4);
 for(let j=0;j<Math.min(4,Math.floor(n/3));j++)grid[sites.pop()]=-2;
 const g={n,seed,grid,turn:0,score:0,hand:[],selected:0,site:-1,rerolls:2+Math.min(3,Math.floor(countStars()/10)),districts:0,best:0,ended:false};
 g.hand=n===0?[1,4,2]:[drawTile(g),drawTile(g),drawTile(g)];
 state.isle=g;state.history=[]
}
function district(g,i,k){
 const match=new Set([i]);
 for(const idx of match)for(const j of cell[idx].near)if(g.grid[j]===k)match.add(j);
 return [...match]
}
function preview(g,i,k=g.hand[g.selected]){
 if(!cell[i]||g.grid[i]!==-1||!cell[i].near.some(j=>g.grid[j]>=0))return null;
 const links=cell[i].near.filter(j=>linked(g.grid[j],k));
 const twins=cell[i].near.filter(j=>g.grid[j]===k);
 const size=district(g,i,k).length,bonus=size>=3?(size===3?15:8):0;
 const combo=links.length>=3?10:0,festival=featured(g.n)===k?3:0;
 return {links,twins,size,bonus,combo,festival,points:3+links.length*6+twins.length*3+bonus+combo+festival}
}
function remember(){
 const g=state.isle;
 state.history.push({...g,grid:g.grid.slice(),hand:g.hand.slice(),site:-1})
}
function undo(){
 if(!state.history.length||state.isle.ended)return false;
 state.isle=state.history.pop();return true
}
function redraw(){
 const g=state.isle;if(!g.rerolls||g.ended)return false;
 remember();g.rerolls--;g.hand=g.hand.map(()=>drawTile(g));g.site=-1;return true
}
function build(){
 const g=state.isle,i=g.site,k=g.hand[g.selected],p=preview(g,i,k);
 if(!p||g.ended)return;
 remember();g.grid[i]=k;g.score+=p.points;g.turn++;
 if(p.bonus)g.districts++;
 g.best=Math.max(g.best,p.points);
 g.hand[g.selected]=drawTile(g);g.site=-1;
 if(g.turn>=limitTurns(g.n)||!cell.some((_,j)=>preview(g,j)))g.ended=true;
 return p
}
function grade(g){
 const n=g.n;
 return g.score<target(n)?0:1+Number(g.score>=Math.ceil(target(n)*1.3))+Number(g.districts>=2&&g.best>=30)
}
function seal(){
 const g=state.isle,n=g.n;if(!g.ended)return;
 const stars=grade(g),old=state.records[n];
 if(stars){
  state.high=Math.max(n+1,state.high);
  if(!old||old.score<g.score)state.gallery[n]=g.grid.slice();
  state.records[n]={score:Math.max(g.score,old?.score||0),stars:Math.max(stars,old?.stars||0)}
 }
}
