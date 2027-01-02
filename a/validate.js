function validateQuestions(a){
if(!Array.isArray(a)||a.length!==14||!a.every((x,i)=>x.id===i+1&&/^[SABC]$/.test(x.rank)&&x.category>=1&&x.category<=8&&x.conditions&&x.background&&x.question&&x.note&&x.choices.length===4&&new Set(x.choices).size===4&&x.choices.includes(x.answer)))throw Error('問題データが不正です');
return a}