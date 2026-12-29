export const names=["A","B","C","D","E","F","G","H"];
export const initial={n:5,k:2,index:3};
export const presets=[initial,{n:8,k:4,index:69},{n:6,k:0,index:0},{n:6,k:6,index:0}];
export function choose(n,k){
 if(!Number.isInteger(n)||!Number.isInteger(k)||n<0||k<0||k>n||n>8)
  throw new RangeError("Invalid bounded combination");
 const row=Array(k+1).fill(0);row[0]=1;
 for(let i=1;i<=n;i++)for(let j=Math.min(i,k);j>0;j--)row[j]+=row[j-1];
 return row[k];
}
export function combinations(n,k){
 choose(n,k);
 const out=[];
 function walk(prefix,start){
  if(prefix.length===k){out.push(prefix);return;}
  for(let i=start;i<=n-(k-prefix.length);i++)walk([...prefix,i],i+1);
 }
 walk([],0);
 return out;
}
export function valid(s){
 return Number.isInteger(s.n)&&s.n>=2&&s.n<=8&&Number.isInteger(s.k)&&
  s.k>=0&&s.k<=s.n&&Number.isInteger(s.index)&&s.index>=0&&s.index<choose(s.n,s.k);
}
export function clamp(s,key){
 if(!Number.isInteger(s.n)||s.n<2||s.n>8||!Number.isInteger(s.k))return s;
 let k=s.k;
 if(key==="n")k=Math.max(0,Math.min(k,s.n));
 if(k<0||k>s.n||!Number.isInteger(s.index))return {...s,k};
 return {...s,k,index:Math.max(0,Math.min(s.index,choose(s.n,k)-1))};
}
export function inspect(s){
 if(!valid(s))throw new RangeError("Use valid bounded n, k and zero-based index");
 const subsets=combinations(s.n,s.k),selected=subsets[s.index];
 const complement=Array.from({length:s.n},(_,i)=>i).filter(i=>!selected.includes(i));
 const compIndex=combinations(s.n,s.n-s.k).findIndex(a=>a.every((v,i)=>v===complement[i]));
 return {subsets,selected,complement,compIndex,count:choose(s.n,s.k)};
}
export const equal=(a,b)=>a.n===b.n&&a.k===b.k&&a.index===b.index;
export function commit(applied,draft,history){
 inspect(draft);
 return equal(applied,draft)?{applied,history}:
  {applied:{...draft},history:[...history,applied].slice(-32)};
}
export function undo(applied,history){
 return history.length?{applied:history.at(-1),history:history.slice(0,-1)}:
  {applied,history};
}
