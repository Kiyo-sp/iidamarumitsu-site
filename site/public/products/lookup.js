(()=>{
 const byId=id=>document.getElementById(id);
 const box=byId('numberLookup'),input=byId('partKey'),buttons=[...box.querySelectorAll('.filters button')],hits=byId('numHits'),more=byId('numMore');
 const normalize=s=>s.normalize('NFKC').toUpperCase().replace(/[\s‐‑‒–—―−ー-]/g,'');
 const types={'スフィアライト':'照明・関連部品',KP:'ブレーキパッド',EC:'ブレーキパッド',KD:'ディスクローター',KS:'パッド・ローターセット',SR:'エアコンフィルター',RG:'ダウンサス',SHIFT:'ワイパー替えゴム',MICRO:'オイルフィルター',MT:'ミッションオイルフィルター'};
 const items=[...document.querySelectorAll('main .partLinks a,main ul.grid li > a')].map(a=>{
   const code=a.textContent.trim(),family=a.dataset.family||code.slice(0,2);
   return {code,key:normalize(code),brand:a.dataset.family?(family==='MT'?'MICRO':family):'DIXCEL',type:types[family],url:a.pathname+a.hash,jan:a.dataset.jan};
 });
 let selected=0,shown=0,found=[];
 function append(){
   const start=shown;
   for(const entry of found.slice(shown,shown+12)){
     const link=document.createElement('a'),num=document.createElement('b'),detail=document.createElement('span');
     link.href=entry.url;num.textContent=entry.code;detail.textContent=entry.brand+'　'+entry.type;
     link.append(num,detail);hits.append(link);shown++;
   }
   more.hidden=shown===found.length;
   if(!more.hidden)more.textContent='続きを表示（残り'+(found.length-shown)+'件）';
   if(start)hits.children[start]?.focus();
 }
 function update(){
   const q=normalize(input.value);
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===selected)));
   hits.replaceChildren();shown=0;more.hidden=true;byId('numEmpty').hidden=true;
   const status=byId('numStatus');
   const ink=q.replace(/^INK/,'');
   if(!selected&&['TYP018','SZP003','DHP021','SZP0122'].includes(ink)){
     found=[];status.textContent='INK エキスパンションバルブ ／ 適合照会のみ';
     const link=document.createElement('a');link.href='/contact/';
     link.textContent=(ink==='SZP0122'?'SZP012-2':ink)+' の適合と付属品を問い合わせる →';
     link.onclick=()=>{try{sessionStorage.setItem('marumitsu-inquiry',JSON.stringify({time:Date.now(),values:{part:'INK '+(ink==='SZP0122'?'SZP012-2':ink)+' エキスパンションバルブ',message:'車両への適合と付属品を確認したいです。'}}))}catch{}};
     hits.append(link);return
   }
   if(!q&&!selected){status.textContent='掲載中の'+items.length+'品番から検索できます。';return}
   found=items.filter(x=>(!selected||x.brand===buttons[selected].textContent)&&(x.key.includes(q)||x.jan===q));
   const rank=x=>x.key===q||x.jan===q?0:x.key.startsWith(q)?1:2;
   found.sort((a,b)=>rank(a)-rank(b)||a.code.localeCompare(b.code,'en',{numeric:true}));
   status.textContent=found.length+'件'+(found.length?'　品番を選び、商品情報をご確認ください。':'');
   byId('numEmpty').hidden=!!found.length;append();
 }
 input.addEventListener('input',update);
 buttons.forEach((b,i)=>b.onclick=()=>{selected=i;update()});
 byId('numClear').onclick=()=>{selected=0;input.value='';update();input.focus()};
 more.onclick=append;
 update();box.hidden=false;
})();