function wiperCatalog(rows){
 const norm=v=>v.normalize('NFKC').toUpperCase().replace(/[ぁ-ん]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)).replace(/[\s‐－ー−-]/g,'');
 const model=v=>v.normalize('NFKC').trim().toUpperCase();
 const tokens=r=>r.f.split(' / ');
 const month=v=>(+v.slice(0,2)>=90?'19':'20')+v.replace('/','-');
 const date=d=>d.slice(0,4)+'年'+Number(d.slice(-2))+'月';
 const warn=(r,d)=>d===r.start||d===r.end?'切替月・要照会':'仕様を要確認';
 const note='純正ブレード用。今の金具を再利用します。社外ブレードは別途ご相談ください。';
 for(const r of rows){
  [r.start,r.end]=r.t.split('～').map(month);
  r.period=date(r.start)+'～'+date(r.end);
  r.anchor='gv-'+r.i;
  r.link='/products/'+r.id.toLowerCase()+'/#'+r.anchor;
 }
 function select({car='',mk='',f='',q='',sku='',pos='',d='',blade=''}){
  const byName=(r,x)=>[r.c,'トヨタ'+r.c].some(s=>norm(s)===norm(x));
  const byModel=(r,x)=>tokens(r).includes(model(x));
  const exact=(r,x)=>byName(r,x)||byModel(r,x)||norm(x)===norm(r.id)||norm(x)==='SHIFT'+norm(r.id);
  return rows.filter(r=>blade!=='other'&&(!mk||norm(mk)==='トヨタ')&&(!car||byName(r,car))&&(!f||byModel(r,f))&&(!sku||[norm(r.id),'SHIFT'+norm(r.id)].includes(norm(sku)))&&(!pos||r.pos===pos)&&(!d||d>=r.start&&d<=r.end)&&(!q||exact(r,q)||q.trim().split(/\s+/).every(x=>exact(r,x)||x==='トヨタ'||x===r.pos)));
 }
 const fields=(r,d='',blade='')=>({part:'SHIFT '+r.id+' ワイパー替えゴム（'+r.pos+'）',vehicle:'トヨタ '+r.c,message:['適合・在庫の確認をお願いします。','掲載型式群 '+r.f,r.period,d&&'指定年月 '+d,blade==='original'?'純正ブレード使用':'ブレードの種類は要確認',warn(r,d)].filter(Boolean).join(' / ')});
 function append(list,callback){
  for(const r of list){
   const a=partResult({id:r.id,brand:'SHIFT',kind:'ワイパー替えゴム',side:r.pos,car:'トヨタ '+r.c,rows:[['型式群',r.f],['年式',r.period]],note:note+' 切替月は要照会。',fragment:'#'+r.anchor,ask:()=>callback(fields(r))});
   a.classList.add('gvHit');document.getElementById('results').append(a)
  }
 }
 function mount(){
  const $=id=>document.getElementById(id),form=$('gvForm'),cards=[...document.querySelectorAll('article[data-i]')];
  function update(){
   let d=$('when').value,blade=$('blade').value;
   let kept=new Set(select({q:$('term').value.trim(),d,pos:$('side').value,blade}));
   const seen=new Set();let count=0;
   for(const el of cards){
    const r=rows[+el.dataset.i];el.hidden=!kept.has(r);
    if(el.hidden)continue;
    seen.add(r.id);count++;el.querySelector('.tag').textContent=warn(r,d)
   }
   $('srCount').textContent=blade==='other'?'社外ブレードは掲載対象外です。現品のメーカーと品番をお知らせください。':count?seen.size+'品番・'+count+'件の掲載条件':'一致する掲載条件がありません。型式を外して車名だけで再検索するか、現品の品番でご相談ください。'
  }
  form.oninput=update;form.onchange=update;form.onsubmit=e=>{e.preventDefault();update();$('srCount').scrollIntoView({block:'center'})};
  form.onreset=e=>{e.preventDefault();for(const k of ['term','side','when','blade'])$(k).value='';update()};
  document.addEventListener('click',e=>{
   const a=e.target.closest('[data-query],.gvAsk');if(!a)return;
   if(a.hasAttribute('data-query')){form.reset();$('term').value=a.dataset.query;update();form.scrollIntoView({block:'start'});return}
   const r=rows[+a.closest('article').dataset.i];
   try{sessionStorage.setItem('marumitsu-inquiry',JSON.stringify({values:fields(r,$('when').value,$('blade').value),time:Date.now()}))}catch{}
  });update()
 }
 return {select,append,rows,mount,note}
}
const WiperGV=wiperCatalog([{"i":0,"id":"GV-600J","c":"アリオン","f":"AZT240 / NZT240 / ZZT24#","t":"01/12～07/04","pos":"運転席","src":"7"},{"i":1,"id":"GV-400","c":"アリオン","f":"AZT240 / NZT240 / ZZT24#","t":"01/12～07/04","pos":"助手席","src":"7"},{"i":2,"id":"GV-600J","c":"アリスト","f":"JZS16#","t":"97/08～05/01","pos":"運転席","src":"11"},{"i":3,"id":"GV-500","c":"アリスト","f":"JZS16#","t":"97/08～05/01","pos":"助手席","src":"11"},{"i":4,"id":"GV-650J","c":"アルファード","f":"ANH1# / MNH1#","t":"02/05～08/03","pos":"運転席","src":"13"},{"i":5,"id":"GV-400","c":"アルファード","f":"ANH1# / MNH1#","t":"02/05～08/03","pos":"助手席","src":"13"},{"i":6,"id":"GV-550J","c":"イスト","f":"NCP6#","t":"02/04～07/06","pos":"運転席","src":"20"},{"i":7,"id":"GV-400","c":"イスト","f":"NCP6#","t":"02/04～07/06","pos":"助手席","src":"20"},{"i":8,"id":"GV-650J","c":"イプサム","f":"ACM2#","t":"01/05～09/12","pos":"運転席","src":"24"},{"i":9,"id":"GV-400","c":"イプサム","f":"ACM2#","t":"01/05～09/12","pos":"助手席","src":"24"},{"i":10,"id":"GV-650J","c":"ウィッシュ","f":"ANE1# / ZNE1#","t":"03/01～05/08","pos":"運転席","src":"27"},{"i":11,"id":"GV-350","c":"ウィッシュ","f":"ANE1# / ZNE1#","t":"03/01～05/08","pos":"助手席","src":"27"},{"i":12,"id":"GV-600J","c":"ウィンダム","f":"MCV30","t":"01/07～06/03","pos":"運転席","src":"32"},{"i":13,"id":"GV-500","c":"ウィンダム","f":"MCV30","t":"01/07～06/03","pos":"助手席","src":"32"},{"i":14,"id":"GV-650J","c":"ヴォクシー","f":"AZR6#","t":"01/11～07/05","pos":"運転席","src":"42"},{"i":15,"id":"GV-350","c":"ヴォクシー","f":"AZR6#","t":"01/11～07/05","pos":"助手席","src":"42"},{"i":16,"id":"GV-450","c":"エスティマ","f":"ACR30W・40W / MCR30W・40W","t":"99/12～06/01","pos":"助手席","src":"47"},{"i":17,"id":"GV-500","c":"MR-S","f":"ZZW30","t":"99/10～07/05","pos":"運転席","src":"53"},{"i":18,"id":"GV-480","c":"MR-S","f":"ZZW30","t":"99/10～07/05","pos":"助手席","src":"53"},{"i":19,"id":"GV-530","c":"カムリ","f":"MCV2# / SXV2#","t":"96/12～01/09","pos":"運転席","src":"65"},{"i":20,"id":"GV-480","c":"カムリ","f":"MCV2# / SXV2#","t":"96/12～01/09","pos":"助手席","src":"65"},{"i":21,"id":"GV-600J","c":"カムリ","f":"ACV30・35","t":"01/09～06/01","pos":"運転席","src":"66"},{"i":22,"id":"GV-480","c":"カムリ","f":"ACV30・35","t":"01/09～06/01","pos":"助手席","src":"66"},{"i":23,"id":"GV-530","c":"カルディナ","f":"AT211 / CT216 / ST21#","t":"97/08～02/09","pos":"運転席","src":"72"},{"i":24,"id":"GV-450","c":"カルディナ","f":"AT211 / CT216 / ST21#","t":"97/08～02/09","pos":"助手席","src":"72"},{"i":25,"id":"GV-600J","c":"カルディナ","f":"AZT24#W / ST246W / ZZT241W","t":"02/09～07/07","pos":"運転席","src":"73"},{"i":26,"id":"GV-400","c":"カルディナ","f":"AZT24#W / ST246W / ZZT241W","t":"02/09～07/07","pos":"助手席","src":"73"},{"i":27,"id":"GV-600J","c":"カローラスパシオ","f":"AE11#","t":"97/01～01/04","pos":"運転席","src":"89"},{"i":28,"id":"GV-450","c":"カローラスパシオ","f":"AE11#","t":"97/01～01/04","pos":"助手席","src":"89"},{"i":29,"id":"GV-500","c":"キャミ","f":"J100E","t":"99/05～00/05","pos":"運転席","src":"104"},{"i":30,"id":"GV-550J","c":"クラウンマジェスタ","f":"JZS177 / UZS17#","t":"99/09～04/06","pos":"運転席","src":"115"},{"i":31,"id":"GV-480","c":"クラウンマジェスタ","f":"JZS177 / UZS17#","t":"99/09～04/06","pos":"助手席","src":"115"},{"i":32,"id":"GV-550J","c":"クラウンアスリート","f":"GS171 / JZS17#","t":"99/09～03/11","pos":"運転席","src":"120"},{"i":33,"id":"GV-450","c":"クラウンアスリート","f":"GS171 / JZS17#","t":"99/09～03/11","pos":"助手席","src":"120"},{"i":34,"id":"GV-600J","c":"クラウンアスリート","f":"GRS18#","t":"03/12～08/01","pos":"運転席","src":"121"},{"i":35,"id":"GV-450","c":"クラウンアスリート","f":"GRS18#","t":"03/12～08/01","pos":"助手席","src":"121"},{"i":36,"id":"GV-550J","c":"クレスタ","f":"GX10# / JZX10# / LX100","t":"96/09～01/06","pos":"運転席","src":"148"},{"i":37,"id":"GV-480","c":"クレスタ","f":"GX10# / JZX10# / LX100","t":"96/09～01/06","pos":"助手席","src":"148"},{"i":38,"id":"GV-500","c":"スターレット","f":"EP9# / NP90","t":"96/01～99/07","pos":"運転席","src":"178"},{"i":39,"id":"GV-430","c":"スターレット","f":"EP9# / NP90","t":"96/01～99/07","pos":"助手席","src":"178"},{"i":40,"id":"GV-650J","c":"セリカ","f":"ZZT23#","t":"99/08～06/09","pos":"運転席","src":"192"},{"i":41,"id":"GV-400","c":"セリカ","f":"ZZT23#","t":"99/08～06/09","pos":"助手席","src":"192"},{"i":42,"id":"GV-600J","c":"セルシオ","f":"UCF3#","t":"00/08～06/08","pos":"運転席","src":"196"},{"i":43,"id":"GV-400","c":"セルシオ","f":"UCF3#","t":"00/08～06/08","pos":"助手席","src":"196"},{"i":44,"id":"GV-600J","c":"ソアラ","f":"UZZ40","t":"01/04～05/07","pos":"運転席","src":"202"},{"i":45,"id":"GV-500","c":"ソアラ","f":"UZZ40","t":"01/04～05/07","pos":"助手席","src":"202"}]);
