try{
 if(!localStorage.getItem('rikugi-renumbered-202701')){
  for(const oldKey of ['rikugiA-v1','rikugiB-v1'])localStorage.removeItem(oldKey);
  localStorage.setItem('rikugi-renumbered-202701','1');
 }
}catch{}
let db=[];
const $=id=>document.getElementById(id),names=['全分野','電磁界','線状アンテナ','開口・配列','給電線・整合','導波管','自由空間・大地','大気・電離層','測定・散乱'],key='rikugiB-v2';let s={h:{}};
try{s=JSON.parse(localStorage.getItem(key))||s}catch{}
$('field').innerHTML=names.map((n,i)=>[0, 2, 3, 4, 6, 7].includes(i)?'<option value="'+i+'">'+n+'</option>':'').join('');
let ids=['freq','field','mode'];ids.forEach((id,i)=>{$(id).value=s.filters?.[i]||$(id).value;if(!$(id).value)$(id).selectedIndex=0;$(id).onchange=start})
function save(){try{localStorage.setItem(key,JSON.stringify(s));$('saved').textContent='✓ 進捗を保存済み'}catch{$('saved').textContent='保存できません';$('hint').textContent='この環境では履歴を保存できません。'}}
function pool(){let [f,g,m]=ids.map(id=>$(id).value);return db.filter(x=>(+f===0||f.includes(x.rank))&&(+g===0||x.g==g)&&(m==='all'||(m==='bad'?[0,2].includes(s.h[x.id]):m==="unknown"?s.h[x.id]===2:s.h[x.id]===undefined)))}
function info(){$('count').textContent='対象 '+pool().length+' 問';$('stats').innerHTML='<b>'+Object.keys(s.h).length+' / 20</b><br><small>要復習 '+Object.values(s.h).filter(v=>v!==1).length+' 問</small>'}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function begin(a){s={h:s.h,filters:ids.map(id=>$(id).value),a,i:0,score:0,unknown:0};render()}
function start(){begin(shuffle(pool()).sort((a,b)=>(a.id in s.h)-(b.id in s.h)).slice(0,10).map(x=>x.id))}
function jump(){let i=+$('num').value;if(db.find(x=>x.id===i))begin([i])}
function render(){info();let main=$('main');if(!s.a.length){main.innerHTML='<section>該当する問題はありません。条件を変更してください。</section>';save();return}
if(s.i>=s.a.length){main.innerHTML='<section><small>セット終了</small><h1>'+s.score+' / '+s.a.length+' 問正解</h1><p>わからない '+(s.unknown||0)+' 問</p><button class=primary onclick="start()">次のセットへ</button><button onclick="review()">要復習を解く</button></section>';save();return}
let x=db.find(x=>x.id===s.a[s.i]);if(!s.o)s.o=shuffle([...x.o]);let done=s.pick!=null;
main.innerHTML='<section><div class=row><small>No. '+String(x.id).padStart(3,'0')+'　'+names[x.g]+'</small><span class=stars>'+'重要度 '+x.rank+'</span><small>'+(s.i+1)+' / '+s.a.length+'</small></div><progress max="'+s.a.length+'" value="'+(s.i+Number(done))+'"></progress><p id=context>'+x.c+'</p><div class=given><b>条件</b><br>'+x.conditions+'</div><p id=question>'+x.q.replace('【　】','<mark>'+(done?x.w:'　　　')+'</mark>')+'</p>'+x.past+s.o.map((w,i)=>'<button class="option '+(done?(w===x.w?'yes':s.pick===i?'no':''):'')+'" '+(done?'disabled':'onclick="pick('+i+')"')+'><strong>'+(i+1)+'</strong>'+pretty(w)+'<span class=tick>'+(done?(w===x.w?'✓':s.pick===i?'×':''):'')+'</span></button>').join('')+(done?'':'<button id=unknown onclick="pick(-1)">わからない</button>')+(done?'<div id=result><b>'+(s.pick===-1?'要復習（わからない）<br>正解':s.o[s.pick]===x.w?'正解':'不正解　正解は')+'　'+(s.o.indexOf(x.w)+1)+' 番</b><div class=answerEq>'+pretty(x.w)+'</div><h3 style="font-size:15px">本試験での使い方 ・ '+x.source+'</h3><p>'+x.use+'</p><h3 style="font-size:15px">公式の考え方</h3><p>'+x.note+'</p><button class=primary onclick="next()">'+(s.i+1===s.a.length?'結果を見る':'次の問題へ')+'</button></div>':'')+'</section>';save();fitEquations()}
function review(){$('mode').value='bad';start()}
function pick(i){if(s.pick!=null||!s.o)return;let x=db.find(x=>x.id===s.a[s.i]);let opened=$('past')?.open;s.pick=i;
if(i===-1){s.h[x.id]=2;s.unknown=(s.unknown||0)+1}
else{s.h[x.id]=Number(s.o[i]===x.w);s.score+=s.h[x.id]}
render();if(opened&&$('past'))$('past').open=true;$('result').scrollIntoView({block:'nearest'})}
function next(){if(s.pick==null)return;s.i++;delete s.o;delete s.pick;render();scrollTo(0,0)}
document.onkeydown=e=>{if($('work').inert||!s.a||s.i>=s.a.length||e.target.tagName==='A'||e.repeat)return;if(['INPUT','SELECT','SUMMARY','A'].includes(e.target.tagName)||!s.a||s.i>=s.a.length)return;if(e.key==='Enter'&&e.target.tagName==='BUTTON')return;if(e.repeat)return;if(e.key==='0')pick(-1);if(/^[1-4]$/.test(e.key))pick(+e.key-1);if(e.key==='Enter')next()}

function backup(){
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([JSON.stringify({format:key,history:s.h})],{type:'application/json'}));
 a.download='rikugiB-'+Date.now()+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
$('file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;e.target.value='';
 try{
 if(f.size>100000)throw Error();
 const j=JSON.parse(await f.text()),h=j.history;
 if(j.format!==key||!h||typeof h!=='object'||Array.isArray(h)||Object.entries(h).some(([k,v])=>!/^([1-9]\d{0,2})$/.test(k)||+k>20||![0,1,2].includes(v)))throw Error();
 if(confirm('現在の履歴を読み込んだ '+Object.keys(h).length+' 問分で置き換えます。進行中のセットも終了しますか？')){
 s={h};$('mode').value='all';start();$('msg').textContent='履歴を復元しました。';}
 }catch{$('msg').textContent='読み込めません。工学B公式の履歴JSONを選んでください。'}
};
function escapeText(str) {
  return str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
}
function pastPanel(items){
 if(!items?.length)return '';
 return '<details class=past id=past><summary>過去問を確認（'+items.length+'題）</summary>'+items.map(p=>{
 if(p.external)return '<article><small>計算問題 ・ 要約</small><b>'+escapeText(p.issue)+'</b><p>'+escapeText(p.summary)+'</p><a target="_blank" rel="noopener noreferrer" href="https://wavelane.benriwork.jp/exam/past/FB501-A-17">原問と解説（wavelane） ↗</a></article>';
 const url='https://www.nichimu.or.jp/vc-files/kshiken/pdf/siken/'+Number(p.slot)+'/riku-gi-1-kogaku-b.pdf#page='+Number(p.page);
 return '<article><small>'+(p.related?'関連テーマ':'関連する出題例')+' ・ 要約</small><b>'+escapeText(p.issue)+'</b><p>'+typeset(p.summary)+'</p><a target="_blank" rel="noopener noreferrer" href="'+url+'">日本無線協会 PDF ・ '+Number(p.page)+'ページ ↗</a></article>'
 }).join('')+'</details>'
}
async function loadQuestions() {
  $('work').inert=true;
  try {
    const response=await fetch('./questions.json',{cache:'no-cache'});
    if(!response.ok) throw Error('HTTP '+response.status);
    const rows=validateQuestions(await response.json());
    db=rows.map(x=>({
      id:x.id,g:x.category,rank:x.rank,past:pastPanel(x.past),c:escapeText(x.background),conditions:escapeText(x.conditions),q:typeset(x.question),o:x.choices.map(escapeText),w:escapeText(x.answer),use:escapeText(x.use),source:escapeText(x.past[0].issue),note:typeset(x.note)
    }));
 const current=db.find(x=>x.id===s.a?.[s.i]);
    if(current && s.o && (new Set(s.o).size!==4 || !s.o.every(w=>current.o.includes(w)))) {
      if(s.pick!=null && s.o[s.pick]===current.w) s.score=Math.max(0,s.score-1);
      delete s.pick;delete s.o;
    }
    if(s.a) render(); else { $('freq').value='0';start(); }
    $('work').inert=false;
  }catch(err){
    $('main').textContent='questions.json を読み込めません。通信環境とファイルを確認して再読み込みしてください。 '+err.message;
    $('work').inert=false;
    document.querySelectorAll('button,select,input').forEach(el=>el.disabled=true);
  }
}
loadQuestions();

window.addEventListener('pageshow',e=>{
 if(!e.persisted)return;
 try{if(localStorage.getItem(key)!==JSON.stringify(s))location.reload()}catch{}
});

function typeset(t){return typeof proseTable!=='undefined'&&Object.prototype.hasOwnProperty.call(proseTable,t)?proseTable[t]:escapeText(t)}
function pretty(s){return '<span class="formula">'+(typeof equationTable!=='undefined'&&Object.prototype.hasOwnProperty.call(equationTable,s)?equationTable[s]:s)+'</span>'}
function fitEquations(){
 if(!document.querySelectorAll)return;
 for(const el of document.querySelectorAll('.formula, .equation .lineEq')){
  const m=el.querySelector('math');if(!m||!el.clientWidth)continue;
  m.style.fontSize='';const ratio=(el.clientWidth-4)/m.getBoundingClientRect().width;
  if(ratio<1)m.style.fontSize=Math.max(0.72,ratio)+'em';
  if(el.classList.contains('formula'))el.style.justifyContent=m.getBoundingClientRect().width>el.clientWidth?'flex-start':'center';
 }
}
window.addEventListener('resize',fitEquations);
if(document.addEventListener)document.addEventListener('toggle',fitEquations,true);
