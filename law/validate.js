// アプリと Service Worker で同じ検証を行う。
function validateQuestions(rows) {
  if (!Array.isArray(rows) || rows.length !== 700) throw Error('問題数は700問にしてください');
  rows.sort((a,b) => a.id - b.id);
  rows.forEach((x,i) => {
    const text = v => typeof v === 'string' && v.trim() !== '';
    if (x.id !== i+1 || !Number.isInteger(x.category) || x.category < 1 || x.category > 6 ||
        ![x.question,x.answer,x.law,x.topic,x.note,x.url].every(text) ||
        typeof x.context !== 'string' || x.question.split('【　】').length !== 2 ||
        !Array.isArray(x.choices) || x.choices.length !== 4 || new Set(x.choices).size !== 4 ||
        !x.choices.every(text) || !x.choices.includes(x.answer) ||
        !Array.isArray(x.references) || !x.references.length || !x.references.every(text) ||
        !x.url.startsWith('https://laws.e-gov.go.jp/law/')) throw Error('問題番号 '+(i+1)+' のデータを確認してください');
  });
  return rows;
}
