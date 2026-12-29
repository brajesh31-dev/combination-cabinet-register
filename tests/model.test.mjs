import test from "node:test";
import assert from "node:assert/strict";
import {initial,choose,combinations,valid,clamp,inspect,commit,undo} from "../site/model.mjs";
function oracle(n,k){
 const out=[];
 for(let mask=0;mask<(1<<n);mask++){
  const list=[];
  for(let i=0;i<n;i++)if(mask&(1<<i))list.push(i);
  if(list.length===k)out.push(list);
 }
 return out.sort((a,b)=>{
  for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]-b[i];
  return 0;
 });
}
test("All n,k and lexicographic indices against independent bitmasks",()=>{
 let total=0;
 for(let n=2;n<=8;n++)for(let k=0;k<=n;k++){
  const list=oracle(n,k),comp=oracle(n,n-k);
  assert.equal(choose(n,k),list.length);
  assert.deepEqual(combinations(n,k),list);
  for(let index=0;index<list.length;index++){
   const r=inspect({n,k,index});
   assert.equal(valid({n,k,index}),true);
   assert.deepEqual(r.selected,list[index]);
   const expected=Array.from({length:n},(_,i)=>i).filter(i=>!list[index].includes(i));
   assert.deepEqual(r.complement,expected);
   assert.deepEqual(comp[r.compIndex],expected);
   assert.equal(r.compIndex,list.length-1-index);
   assert.deepEqual(inspect({n,k:n-k,index:r.compIndex}).complement,list[index]);
   total++;
  }
 }
 assert.equal(total,508);
});
test("Bounds, clamp, empty and full",()=>{
 assert.equal(choose(8,4),70);
 assert.deepEqual(inspect({n:8,k:4,index:69}).selected,[4,5,6,7]);
 assert.deepEqual(inspect({n:6,k:0,index:0}).selected,[]);
 assert.deepEqual(inspect({n:6,k:6,index:0}).selected,[0,1,2,3,4,5]);
 assert.deepEqual(clamp({n:3,k:4,index:69},"n"),{n:3,k:3,index:0});
 for(const bad of [{n:1,k:0,index:0},{n:9,k:2,index:0},{n:5,k:6,index:0},
  {n:5,k:2,index:10},{n:5,k:2,index:-1},{n:5,k:2.5,index:0}])
  assert.throws(()=>inspect(bad),RangeError);
});
test("Distinct applied state, undo and bounded history",()=>{
 let applied={...initial},history=[],draft={n:8,k:4,index:69};
 ({applied,history}=commit(applied,draft,history));assert.equal(history.length,1);
 ({applied,history}=commit(applied,draft,history));assert.equal(history.length,1);
 ({applied,history}=undo(applied,history));assert.deepEqual(applied,initial);
 for(let i=0;i<40;i++)({applied,history}=commit(applied,{n:5,k:2,index:i%10},history));
 assert.equal(history.length,32);
});
