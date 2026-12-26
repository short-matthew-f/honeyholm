import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const helpers=readFileSync('tools.js','utf8').split('const TAU')[1].split('let stored')[0];
const model="let state;const TAU"+helpers+readFileSync('rules.js','utf8');
new Function('assert',model+'\n('+test.toString()+')(assert)')(assert);
function test(assert){
 state=fresh();
 assert.equal(cell.length,37);assert.equal(cell[18].near.length,6);
 for(const [i,v] of cell.entries())for(const j of v.near)assert.ok(cell[j].near.includes(i));
 start(0);let g=state.isle;
 assert.equal(preview(g,18),null);
 const before=JSON.stringify(g);
 g.site=cell[18].near.find(i=>preview(g,i));const v=preview(g,g.site);
 build();assert.equal(g.score,v.points);undo();assert.equal(JSON.stringify(state.isle),before);
 redraw();undo();assert.equal(JSON.stringify(state.isle),before);
 function simulate(n,greedy){
  start(n);let g=state.isle;
  while(!g.ended){
   const list=[];
   for(let i=0;i<3;i++)for(let j=0;j<cell.length;j++){
    const p=preview(g,j,g.hand[i]);if(p)list.push({i,j,points:p.points})
   }
   list.sort((a,b)=>b.points-a.points);
   const q=greedy?list[0]:list[Math.floor(list.length/2)];g.site=q.j;g.selected=q.i;build()
  }
  seal();return g.score
 }
 let min=2000,avg=0;
 for(let n=0;n<60;n++){
  const mid=simulate(n,false),best=simulate(n,true);
  if(n%4===0)console.log(n,target(n),mid,best);
  assert.ok(best>=target(n),'island '+n);
  min=Math.min(best/target(n),min);avg+=best/target(n);
  assert.ok(state.gallery[n]&&grade(state.isle))
 }
 console.log('Undo, previews, 60 buildable islands, album. Min/average goal ratio',min,avg/60);
}
