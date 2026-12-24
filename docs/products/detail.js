(()=>{
 const part=document.querySelector('h1').textContent;
 function prepare(message){
   try{sessionStorage.setItem('marumitsu-inquiry',JSON.stringify({time:Date.now(),values:{part,message}}))}catch{}
 }
 document.querySelector('#ask').onclick=()=>prepare('適合と在庫の確認をお願いします。');
 function addGuide(){
   const heading=Array.from(document.querySelectorAll('main h2')).find(h=>h.textContent==='適合候補と取付位置');
   if(!heading)return;
   const list=Array.from(document.querySelectorAll('main ul.grid')).find(ul=>heading.compareDocumentPosition(ul)&Node.DOCUMENT_POSITION_FOLLOWING);
   if(!list)return;
   const rows=Array.from(list.children).filter(li=>li.querySelector('strong'));
   if(!rows.length)return;
   const intro=document.createElement('section');
   intro.setAttribute('aria-label','適合確認のご案内');
   const series=part.split(' ')[1].slice(0,2);
   const tip={
     KS:'パッドとローターの両方を交換する予定か、見積書のそれぞれの品番も分かればお知らせください。',
     KD:'見積書にディスクの外径や形状の記載があれば、その内容もお知らせください。',
     EC:'見積書の交換位置と、候補にあるフロント・リアの表示を見比べてください。',
     KP:'同じ車名でも仕様で候補が分かれます。ターボの有無やグレードが分かればお知らせください。'
   };
   const title=document.createElement('strong');
   title.textContent='掲載条件は'+rows.length+'件です';
   const guide=document.createElement('p');
   guide.textContent=(tip[series]||'')+'「この条件を添えて相談する」を選ぶと、品番とその行の内容が問い合わせ欄に入ります。候補が分からない場合は、上の「この品番の適合・在庫を問い合わせる」からご相談ください。';
   intro.append(title,guide);
   const links=[['/column/dixcel-kp-ec-kd-ks/','KP・EC・KD・KSの違いを確認する'],['/column/brake-pad-and-disc-rotor/','パッドとローターの違いを図で見る']];
   for(const [href,text] of links){
     const a=document.createElement('a');a.href=href;a.textContent=text+' →';a.style.cssText='display:block;padding:8px 0;min-height:44px';intro.append(a);
   }
   heading.after(intro);
   for(const [i,row] of rows.entries()){
     const note=row.innerText.trim().replace(/\n+/g,' ／ ');
     const message='こちらの掲載条件が車に該当するか、適合と在庫の確認をお願いします。\n'+note;
     if(message.length>500)continue;
     const link=document.createElement('a');link.href='/contact/';link.textContent='この条件を添えて相談する →';
     link.setAttribute('aria-label',link.textContent+'（'+(i+1)+'件目 '+row.querySelector('strong').textContent+'）');
     link.style.cssText='display:block;font-size:15px;line-height:1.5;min-height:44px;padding:12px 0 6px;margin-top:10px;border-top:1px solid #d7e6df;font-weight:600';
     link.onclick=()=>prepare(message);
     row.append(link);
   }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addGuide,{once:true});else addGuide();
})();