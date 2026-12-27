const KEY='recycleai-history';
const seed=['plastic','paper','glass','organic','metal','plastic','cardboard','trash'].map((c,i)=>({id:'seed'+i,category:c,confidence:.72+i*.03,date:new Date(Date.now()-i*864e5).toISOString(),name:`Sample item ${i+1}`,demo:true}));
export const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))??seed}catch{return seed}};
export const save=rows=>{try{localStorage.setItem(KEY,JSON.stringify(rows))}catch{}};
