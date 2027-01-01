let db=[];
const $=id=>document.getElementById(id),names=['全分野','定義','無線局','無線設備','無線従事者','運用','監督ほか'],key='rikugi700-v1';let s={h:{}};
try{s=JSON.parse(localStorage.getItem(key))||s}catch{}
$('field').innerHTML=names.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('');
let ids=['freq','field','mode'];ids.forEach((id,i)=>{$(id).value=s.filters?.[i]||$(id).value;$(id).onchange=info})
function save(){try{localStorage.setItem(key,JSON.stringify(s));$('saved').textContent='✓ 進捗を保存済み'}catch{$('saved').textContent='保存できません';$('hint').textContent='この環境では履歴を保存できません。'}}
function pool(){let [f,g,m]=ids.map(id=>$(id).value);return db.filter(x=>(+f===0||Math.min(x.r.length,3)==f)&&(+g===0||x.g==g)&&(m==='all'||(m==='bad'?s.h[x.id]===0:s.h[x.id]===undefined)))}
function info(){$('count').textContent='対象 '+pool().length+' 問';$('stats').innerHTML='<b>'+Object.keys(s.h).length+' / 700</b><br><small>要復習 '+Object.values(s.h).filter(v=>!v).length+' 問</small>'}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function begin(a){s={h:s.h,filters:ids.map(id=>$(id).value),a,i:0,score:0};render()}
function start(){begin(shuffle(pool()).sort((a,b)=>(a.id in s.h)-(b.id in s.h)).slice(0,10).map(x=>x.id))}
function jump(){let i=+$('num').value;if(db[i-1])begin([i])}
function render(){info();let main=$('main');if(!s.a.length){main.innerHTML='<section>該当する問題はありません。条件を変更してください。</section>';save();return}
if(s.i>=s.a.length){main.innerHTML='<section><small>セット終了</small><h1>'+s.score+' / '+s.a.length+' 問正解</h1><button class=primary onclick="start()">次のセットへ</button><button onclick="review()">誤答を復習する</button></section>';save();return}
let x=db[s.a[s.i]-1];if(!s.o)s.o=shuffle([...x.o]);let done=s.pick!=null;
main.innerHTML='<section><div class=row><small>No. '+String(x.id).padStart(3,'0')+'　'+names[x.g]+'</small><span class=stars>'+'★'.repeat(Math.min(3,x.r.length))+'</span><small>'+(s.i+1)+' / '+s.a.length+'</small></div><progress max="'+s.a.length+'" value="'+(s.i+Number(done))+'"></progress><p id=context>'+x.c+'</p><p id=question>'+x.q.replace('【　】','<mark>'+(done?x.w:'　　　')+'</mark>')+'</p>'+s.o.map((w,i)=>'<button '+(done?'disabled class="'+(w===x.w?'yes':s.pick===i?'no':'')+'"':'onclick="pick('+i+')"')+'><strong>'+(i+1)+'</strong>'+w+(done?(w===x.w?'　✓':s.pick===i?'　×':''):'')+'</button>').join('')+(done?'<div id=result><b>'+(s.o[s.pick]===x.w?'正解':'不正解')+'　'+(s.o.indexOf(x.w)+1)+'　'+x.w+'</b><br><a target=_blank href="'+x.url+'">'+x.l+' ↗</a><p>'+x.note+'</p><button class=primary onclick="next()">'+(s.i+1===s.a.length?'結果を見る':'次の問題へ')+'</button><details><summary>関連過去問 '+x.r.length+' 件（推定）</summary><small>'+x.title+'<br>'+x.r.join('<br>')+'</small></details></div>':'')+'</section>';save()}
function review(){$('freq').value='0';$('field').value='0';$('mode').value='bad';start()}
function pick(i){if(s.pick!=null||!s.o)return;let x=db[s.a[s.i]-1];s.pick=i;s.h[x.id]=Number(s.o[i]===x.w);s.score+=s.h[x.id];render();$('result').scrollIntoView({block:'nearest'})}
function next(){if(s.pick==null)return;s.i++;delete s.o;delete s.pick;render();scrollTo(0,0)}
document.onkeydown=e=>{if($('work').inert||!s.a||s.i>=s.a.length||e.target.tagName==='A'||e.repeat)return;if(['INPUT','SELECT','BUTTON'].includes(e.target.tagName))return;if(/^[1-4]$/.test(e.key))pick(+e.key-1);if(e.key==='Enter')next()}

function backup(){
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([JSON.stringify({format:key,history:s.h})],{type:'application/json'}));
 a.download='rikugi700-'+Date.now()+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
$('file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;e.target.value='';
 try{
 if(f.size>100000)throw Error();
 const j=JSON.parse(await f.text()),h=j.history;
 if(j.format!==key||!h||typeof h!=='object'||Array.isArray(h)||Object.entries(h).some(([k,v])=>!/^([1-9]\d{0,2})$/.test(k)||+k>700||![0,1].includes(v)))throw Error();
 if(confirm('現在の履歴を読み込んだ '+Object.keys(h).length+' 問分で置き換えます。進行中のセットも終了しますか？')){
 s={h};$('mode').value='all';start();$('msg').textContent='履歴を復元しました。';}
 }catch{$('msg').textContent='読み込めません。法規700の履歴JSONを選んでください。'}
};
function escapeText(str) {
  return str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
}
async function loadQuestions() {
  $('work').inert=true;
  try {
    const response=await fetch('./questions.json',{cache:'no-cache'});
    if(!response.ok) throw Error('HTTP '+response.status);
    const rows=validateQuestions(await response.json());
    db=rows.map(x=>({
      id:x.id,g:x.category,title:escapeText(x.topic),c:escapeText(x.context),
      q:escapeText(x.question),o:x.choices.map(escapeText),w:escapeText(x.answer),
      l:escapeText(x.law),url:escapeText(x.url),r:x.references.map(escapeText),note:escapeText(x.note)
    }));
    const current=db[s.a?.[s.i]-1];
    if(current && s.o && (new Set(s.o).size!==4 || !s.o.every(w=>current.o.includes(w)))) {
      if(s.pick!=null && s.o[s.pick]===current.w) s.score=Math.max(0,s.score-1);
      delete s.pick;delete s.o;
    }
    if(s.a) render(); else { $('freq').value='3';start(); }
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
