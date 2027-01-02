try{
 if(!localStorage.getItem('rikugi-renumbered-202701')){
  for(const oldKey of ['rikugiA-v1','rikugiB-v1'])localStorage.removeItem(oldKey);
  localStorage.setItem('rikugi-renumbered-202701','1');
 }
}catch{}
const subjects=[['a','A','無線工学A',14,'rikugiA-v2'],['b','B','無線工学B',20,'rikugiB-v2'],['law','法','法規',700,'rikugi700-v1']];
function refresh(){
 let count=0;
 document.getElementById('subjects').innerHTML=subjects.map(([slug,icon,name,n,key])=>{
 let s={};try{s=JSON.parse(localStorage.getItem(key))||{}}catch{}
 const h=Object.values(s.h||{}),bad=h.filter(x=>x!==1).length,id=s.a?.[s.i];
 count+=h.length;
 const label=Number.isInteger(id)&&id>0&&id<=n?(s.pick!=null?'解説 ':'続き ')+'No.'+id:s.a?.length?'結果を見る':h.length?'再開する':'始める';
 return '<a href="./'+slug+'/index.html"><div class="line"><div class="title"><span class="badge">'+icon+'</span>'+name+'</div><span class="resume">'+label+'</span></div><progress aria-label="'+name+' 回答済み" max="'+n+'" value="'+h.length+'"></progress><div class="line"><small>回答済み '+h.length+' / '+n+' 問</small><small>要復習 '+bad+' 問</small></div></a>'
 }).join('');
 document.getElementById('total').textContent=count;
}
refresh();addEventListener('pageshow',refresh);addEventListener('storage',refresh);
