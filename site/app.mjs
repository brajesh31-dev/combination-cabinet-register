import {names,initial,presets,choose,valid,clamp,inspect,commit,undo,equal} from "./model.mjs";
const $=id=>document.getElementById(id);
let applied={...initial},draft={...initial},history=[];
const text=(id,s)=>{$(id).textContent=s};
const format=a=>a.length?a.map(i=>names[i]).join(" "):"∅";
function drawer(id,s,selected){
 const node=$(id);node.replaceChildren();
 for(let i=0;i<s.n;i++){
  const tile=document.createElement("div"),b=document.createElement("b");
  b.textContent=names[i];tile.append(b);
  const caption=document.createElement("span");
  const chosen=selected.includes(i);
  caption.textContent=chosen?"Chosen":"Omitted";tile.append(caption);
  tile.dataset.chosen=String(chosen);
  if(chosen)tile.className="chosen";
  node.append(tile);
 }
}
function receipt(s,r){
 return "C("+s.n+", "+s.k+") = "+r.count+" · index "+s.index+" · "+format(r.selected);
}
function rows(subsets,index){
 $("rows").replaceChildren();
 subsets.forEach((subset,i)=>{
  const tr=document.createElement("tr"),a=document.createElement("td");
  const b=document.createElement("td");
  a.textContent=i;b.textContent=format(subset);
  if(i===index){tr.className="selected";tr.setAttribute("aria-current","true");}
  tr.append(a,b);$("rows").append(tr);
 });
}
function sync(){
 for(const key of ["n","k","index"])$(key).value=String(draft[key]);
}
function refresh(message){
 const a=inspect(applied);
 drawer("drawer",applied,a.selected);
 text("applied-receipt",receipt(applied,a));
 text("complement","Complement: "+format(a.complement)+" · C("+applied.n+", "+
  (applied.n-applied.k)+") index "+a.compIndex);
 rows(a.subsets,applied.index);
 if(Number.isInteger(draft.n)&&draft.n>=2&&draft.n<=8){
  $("k").max=draft.n;
  if(Number.isInteger(draft.k)&&draft.k>=0&&draft.k<=draft.n){
   const max=choose(draft.n,draft.k)-1;
   $("index").max=max;text("index-limit","(0–"+max+")");
  }
 }
 if(valid(draft)){
  const d=inspect(draft);drawer("draft-drawer",draft,d.selected);
  text("draft-receipt",receipt(draft,d));text("status",message);
  $("apply").disabled=equal(applied,draft);
 }else{
  $("draft-drawer").replaceChildren();text("draft-receipt","Invalid draft");
  $("apply").disabled=true;text("status","Use bounded whole numbers");
 }
 $("undo").disabled=history.length===0;text("history",history.length);
}
for(const key of ["n","k","index"]){
 $(key).addEventListener("input",()=>{
  draft[key]=$(key).value===""?NaN:Number($(key).value);
  if(key!=="index"){
   draft=clamp(draft,key);$("k").value=draft.k;$("index").value=draft.index;
  }
  refresh("Draft changed");
 });
}
for(const [i,p] of presets.entries()){
 const b=document.createElement("button");b.id="preset-"+i;
 b.textContent="C("+p.n+", "+p.k+")";
 b.addEventListener("click",()=>{draft={...p};sync();refresh("Preset drafted");});
 $("presets").append(b);
}
$("apply").addEventListener("click",()=>{
 ({applied,history}=commit(applied,draft,history));refresh("Applied");
});
$("undo").addEventListener("click",()=>{
 ({applied,history}=undo(applied,history));draft={...applied};sync();refresh("Undone");
});
$("reset").addEventListener("click",()=>{
 applied={...initial};draft={...initial};history=[];sync();refresh("Reset");
});
sync();refresh("Ready");
