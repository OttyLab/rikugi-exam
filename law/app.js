const articleTitles={"電波法第一条": "（目的）", "電波法第二条": "（定義）", "電波法第四条": "（無線局の開設）", "電波法第五条": "（欠格事由）", "電波法第六条": "（免許の申請）", "電波法第七条": "（申請の審査）", "電波法第八条": "（予備免許）", "電波法第九条": "（工事設計等の変更）", "電波法第十条": "（落成後の検査）", "電波法第十三条": "（免許の有効期間）", "電波法第十四条": "（免許記録）", "電波法第十四条の二": "（証明書の交付）", "電波法第十六条": "（運用開始及び休止の届出）", "電波法第十七条": "（変更等の許可等）", "電波法第十八条": "（変更検査）", "電波法第十九条": "（申請による周波数等の変更）", "電波法第二十条": "（免許の承継等）", "電波法第二十五条": "（無線局に関する情報の公表等）", "電波法第二十六条の二": "（電波の利用状況の調査）", "電波法第二十七条の二": "（特定無線局の免許の特例）", "電波法第二十七条の五": "（包括免許の付与）", "電波法第二十七条の二十一": "（登録）", "電波法第二十七条の二十二": "（登録の実施）", "電波法第二十七条の二十四": "（登録の拒否）", "電波法第二十七条の二十五": "（登録の有効期間）", "電波法第二十七条の三十四": "（無線局の開設の届出）", "電波法第二十八条": "（電波の質）", "電波法第二十九条": "（受信設備の条件）", "電波法第三十条": "（安全施設）", "電波法第三十一条": "（周波数測定装置の備えつけ）", "電波法第三十六条の二": "（人工衛星局の条件）", "電波法第三十七条": "（無線設備の機器の検定）", "電波法第三十八条の三十三": "（技術基準適合自己確認等）", "電波法第三十九条": "（無線設備の操作）", "電波法第四十条": "（無線従事者の資格）", "電波法第四十一条": "（免許）", "電波法第四十二条": "（免許を与えない場合）", "電波法第五十二条": "（目的外使用の禁止等）", "電波法第五十六条": "（混信等の防止）", "電波法第五十七条": "（擬似空中線回路の使用）", "電波法第五十八条": "（アマチュア無線局の通信）", "電波法第五十九条": "（秘密の保護）", "電波法第七十条の七": "（非常時運用人による無線局の運用）", "電波法第七十条の八": "（免許人以外の者による特定の無線局の簡易な操作による運用）", "電波法第七十一条": "（周波数等の変更）", "電波法第七十二条": "（電波の発射の停止）", "電波法第七十三条": "（検査）", "電波法第七十四条": "（非常の場合の無線通信）", "電波法第七十四条の二": "（非常の場合の通信体制の整備）", "電波法施行規則第二条": "（定義等）", "電波法施行規則第四条の二": "（電波の型式の表示）", "電波法施行規則第四条の四": "（空中線電力の表示）", "電波法施行規則第十一条の三": "（周波数測定装置の備付け）", "電波法施行規則第二十一条の四": "（電波の強度に対する安全施設）", "電波法施行規則第二十二条": "（高圧電気に対する安全施設）", "電波法施行規則第二十六条": "（空中線等の保安施設）", "電波法施行規則第三十二条": "（地球局の送信空中線の最小仰角）", "電波法施行規則第三十二条の三": "（人工衛星局の送信空中線の指向方向）", "電波法施行規則第三十二条の四": "（人工衛星局の位置の維持）", "電波法施行規則第三十四条の三": "（主任無線従事者の非適格事由）", "電波法施行規則第三十四条の五": "（主任無線従事者の職務）", "電波法施行規則第三十四条の七": "（講習の期間）", "無線設備規則第七条": "（スプリアス発射又は不要発射の強度の許容値）", "無線設備規則第八条": "（電源回路のしや断等）", "無線設備規則第十四条": "（空中線電力の許容偏差）", "無線設備規則第十四条の二": "（人体にばく露される電波の許容値）", "無線設備規則第十五条": "（周波数の安定のための条件）", "無線設備規則第十八条": "（変調）", "無線設備規則第二十条": "（送信空中線の型式及び構成等）", "無線設備規則第二十四条": "（副次的に発する電波等の限度）", "無線設備規則第三十五条": "（電波の偏波面）", "電波法第七十八条": "（電波の発射の防止）", "電波法第七十九条": "（無線従事者の免許の取消し等）", "電波法第八十条": "（報告等）", "電波法第八十二条": "（免許等を要しない無線局及び受信設備に対する監督）", "電波法第百条": "（高周波利用設備）", "電波法第百二条の二": "（伝搬障害防止区域の指定）", "電波法第百二条の三": "（伝搬障害防止区域における高層建築物等に係る届出）", "電波法第百二条の六": "（重要無線通信障害原因となる高層部分の工事の制限）", "電波法第百二条の十一": "（基準不適合設備に関する勧告等）", "電波法第百二条の十八": "（測定器等の較正）", "電波法施行規則第四十二条の五": "（報告等）", "無線局免許手続規則第十六条": "（再免許の申請）", "無線従事者規則第五十一条": "（免許証の返納）", "無線従事者規則第五十条": "（免許証の再交付）", "無線従事者規則第四十七条": "（免許証の交付）", "無線局運用規則第二百六十二条": "（混信の防止）", "無線局運用規則第十条": "（無線通信の原則）", "無線局運用規則第四条": "（周波数の測定）", "無線局運用規則第百三十九条": "（試験電波の発射）", "無線局運用規則第百三十八条": "（呼出符号等の放送）", "無線局運用規則第百二十九条": "（送信順位）", "電波法第五十三条": "（目的外使用の禁止等）", "電波法第五十四条": "（目的外使用の禁止等）", "電波法第五十五条": "（目的外使用の禁止等）", "電波法第八十一条": "（報告等）", "無線設備規則第十六条": "（周波数の安定のための条件）", "無線設備規則第二十一条": "（送信空中線の型式及び構成等）", "無線設備規則第二十二条": "（送信空中線の型式及び構成等）", "電波法第七十六条": "（無線局の免許の取消し等）"};
const sharedHints={"電波法第五十三条": "設置場所・識別信号・電波の型式・周波数", "電波法第五十四条": "空中線電力", "電波法第五十五条": "運用許容時間", "電波法第八十一条": "総務大臣による報告の求め", "電波法第七十六条": "運用停止・制限と免許取消し等", "無線設備規則第十六条": "水晶発振子の条件", "無線設備規則第二十一条": "空中線に関する資料の提出", "無線設備規則第二十二条": "空中線の指向特性"};
function articleHeading(law){
 const key=law.split(/第[0-9]/)[0],pos=key.indexOf('第'),hint=sharedHints[key];
 if(!articleTitles[key])return '<h2 class="article">'+escapeText(key)+'</h2>';
 return '<div class="lawhead"><small>'+escapeText(key.slice(0,pos))+'</small><h2 class="article">'+escapeText(key.slice(pos)+articleTitles[key])+'</h2>'+(hint?'<div class="lawhint">この条のポイント　'+escapeText(hint)+'</div>':'')+'</div>';
}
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
main.innerHTML='<section><div class=row><small>No. '+String(x.id).padStart(3,'0')+'　'+names[x.g]+'</small><span class=stars>'+'★'.repeat(Math.min(3,x.r.length))+'</span><small>'+(s.i+1)+' / '+s.a.length+'</small></div><progress max="'+s.a.length+'" value="'+(s.i+Number(done))+'"></progress>'+x.heading+'<p id=context>'+x.c+'</p><p id=question>'+x.q.replace('【　】','<mark>'+(done?x.w:'　　　')+'</mark>')+'</p>'+s.o.map((w,i)=>'<button '+(done?'disabled class="'+(w===x.w?'yes':s.pick===i?'no':'')+'"':'onclick="pick('+i+')"')+'><strong>'+(i+1)+'</strong>'+w+(done?(w===x.w?'　✓':s.pick===i?'　×':''):'')+'</button>').join('')+(done?'<div id=result><b>'+(s.o[s.pick]===x.w?'正解':'不正解')+'　'+(s.o.indexOf(x.w)+1)+'　'+x.w+'</b><br><a target=_blank href="'+x.url+'">'+x.l+' ↗</a><p>'+x.note+'</p><button class=primary onclick="next()">'+(s.i+1===s.a.length?'結果を見る':'次の問題へ')+'</button><details><summary>関連過去問 '+x.r.length+' 件（推定）</summary><small>'+x.title+'<br>'+x.r.join('<br>')+'</small></details></div>':'')+'</section>';save()}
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
      id:x.id,g:x.category,heading:articleHeading(x.law),title:escapeText(x.topic),c:escapeText(x.context),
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

if(document.documentElement){
 const toggle=$('showHeading');
 try{toggle.checked=localStorage.getItem('lawHeadingVisible')!=='off'}catch{}
 function applyHeading(){document.documentElement.classList.toggle('hideheading',!toggle.checked)}
 toggle.onchange=()=>{applyHeading();try{localStorage.setItem('lawHeadingVisible',toggle.checked?'on':'off')}catch{}};
 applyHeading()
}
