// 収録済みの年月だけを整形。月の欠落・未知の書式は推定しない。
function displayPeriod(value) {
  function month(input) {
    const m = /^((?:19|20)?\d{2})(?:\/(\d{1,2})|年(\d{1,2})月)$/.exec(input);
    if(!m) return null;
    const mon = Number(m[2] || m[3]);
    if(mon < 1 || mon > 12) return null;
    let year = Number(m[1]);
    if(m[1].length===2) {
      if(year>=78) year+=1900;
      else if(year<=26) year+=2000;
      else return null;
    }
    return year+'年'+mon+'月';
  }
  const range = value.split(/[～-]/);
  if(range.length!==2) return value;
  const start = month(range[0]), end = range[1] ? month(range[1]) : '';
  if(!start || end===null) return value;
  return start+'～'+end;
}
// 検索結果の共通表示。候補の抽出・条件の判定は各検索画面で行う。
function partResult({brand, id, kind, side, car, rows = [], note, fragment = '', ask}) {
  const element = (tag, cls, text) => {
    const node = document.createElement(tag);
    node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const card = element('article', 'partResult');
  const title = element('div', 'resultTop');
  const name = brand + ' ' + id;
  title.append(element('h2', 'resultNumber', name));
  if (side) title.append(element('span', 'resultSide', side));
  card.append(title, element('div', 'resultKind', kind));
  if (car) card.append(element('h3', 'resultCar', car));
  const details = element('dl', 'resultInfo');
  for (const [label, value] of rows) {
    if (value) details.append(element('dt', '', label), element('dd', '', label==='年式' ? displayPeriod(value) : value));
  }
  if (details.childElementCount) card.append(details);
  if (note) card.append(element('p', 'resultNote', note));
  const actions = element('div', 'resultActions');
  const link = element('a', '', '商品詳細を見る');
  link.href = '/products/' + id.toLowerCase() + '/' + fragment;
  link.setAttribute('aria-label', name + 'の商品詳細を見る');
  const button = element('button', '', '適合を問い合わせる');
  button.type = 'button';
  button.setAttribute('aria-label', name + (car ? ' ' + car : '') + 'の適合を問い合わせる');
  button.onclick = ask;
  actions.append(link, button);
  card.append(actions);
  return card;
}
function brakeResult([id,car,code,year,cond,side],words,normalize,submit) {
  const kind = {EC:'ブレーキパッド',KP:'ブレーキパッド',KD:'ブレーキローター',KS:'パッド・ローターセット'}[id.slice(0,2)];
  return partResult({
    brand:'DIXCEL', id, kind, car, side,
    note:year==='96/2～97'?'終了月は要確認':'',
    rows:[['型式',code],['年式',year],['条件',cond]],
    ask:()=>submit({
      part:'DIXCEL '+id+' '+side+' '+kind, vehicle:car,
      model:code.trim().split(/[ ／・]/).find(v=>words.includes(normalize(v)))||(/^[A-Z0-9]+$/.test(code)?code:''),
      message:'適合と在庫の確認をお願いします。候補の型式・年式・条件：'+[code,year,cond].filter(Boolean).join(' / ')
    })
  });
}
