(()=>{
const groups=[
["ブレーキ","パッド・ローター・シュー",[["DIXCEL","パッド EC","/products/#EC"],["DIXCEL","パッド KP","/products/#KP"],["DIXCEL","ローター KD","/products/#KD"],["DIXCEL","セット KS","/products/#KS"],["MKカシヤマ","ブレーキシュー","",""]]],
["足回り","車高調・サスペンション",[["RG","車高調（HS含む）","",""],["RG","アップサス","",""],["RG","ダウンサス","",""]]],
["駆動・操舵","ドライブシャフト・ラック",[["TOKICO","ドライブシャフトブーツ","",""],["ミヤコ","ドライブシャフトブーツ","",""],["大野ゴム","ドライブシャフトブーツ","",""],["日立","ドライブシャフトブーツ","",""],["大野ゴム","ステアリングラックブーツ","","ラックエンドブーツ"]]],
["フィルター","オイル・エアコン",[["MICRO","オイルフィルター","/products/micro/","オイルエレメント"],["MICRO","T501","/products/t501/"],["HAMP","オイルフィルター","","オイルエレメント"],["MICRO","エアコンフィルター","","クリーンフィルター"]]],
["空調","ブロア・エバポレーター",[["NAP","ブロアモーター","",""],["INK","エバポレーター","",""],["INK","エキスパンションバルブ","",""]]],
["消耗品","ベルト・ワイパー",[["スズキ純正","ベルト"],["SHIFT","ワイパー替えゴム","",""]]]
];
const normal=s=>s.normalize('NFKC').toUpperCase().replace(/[\s‐‑−ー–—-]/g,'');
function mount(){
 const nav=document.querySelector('.pick64')||document.querySelector('main');
 if(!nav||document.querySelector('.partCats'))return;
 const box=document.createElement('section');
 box.className='partCats';
 box.id='categoryList';
 box.tabIndex=-1;
 box.setAttribute('aria-label','商品カテゴリーから探す');
 const jump=nav.querySelector('.categoryJump');
 if(jump)jump.onclick=()=>{
   const details=box.closest('details');
   if(details)details.open=true;
   box.focus({preventScroll:true});
   box.scrollIntoView({block:'start',behavior:'instant'});
 };
 box.innerHTML='<div class="pcTop"><strong>商品カテゴリーから探す</strong><input type="search" aria-label="カテゴリーを絞り込む" placeholder="部品名・メーカー名で絞り込み"></div><div class="pcGrid"></div><div class="pcRows"></div><a class="pcOld" href="/parts/vintage/">旧車のホイールシリンダーなどのご相談 →</a>';
 const slot=document.getElementById('browse17') || nav.closest('.finder64');
 if(slot)slot.append(box);else if(nav.matches('main'))nav.prepend(box);else nav.after(box);
 const grid=box.children[1],rows=box.children[2],input=box.querySelector('input');
 let active=-1;
 const buttons=groups.map(([name,sub],i)=>{
 const b=document.createElement('button');b.type='button';
 b.innerHTML=name+'<small>'+sub+'</small>';
 b.onclick=()=>{input.value='';active=active===i?-1:i;show()};
 grid.append(b);return b});
 rows.setAttribute('aria-live','polite');
 function show(){
 rows.replaceChildren();
 const q=normal(input.value);
 groups.forEach(([name,sub,items],i)=>{
 buttons[i].setAttribute('aria-expanded',String(active===i));
 if(!q&&i!==active)return;
 for(const [brand,title,url,alias=''] of items){
 if(q&&![name,brand,title,alias,brand+title].some(v=>normal(v).includes(q)))continue;
 const a=document.createElement('a');a.href=url||'/contact/';
 a.innerHTML='<b>'+brand+'</b><span>'+title+'</span><em>'+(url?'見る':'相談')+' →</em>';
 if(!url)a.onclick=()=>{try{sessionStorage.setItem('marumitsu-inquiry',JSON.stringify({values:{part:brand+' '+title,message:'適合・在庫を確認したいです。'},time:Date.now()}))}catch{}};
 rows.append(a);
 }
 });
 if(q&&!rows.children.length)rows.innerHTML='<a href="/contact/">見つからない部品を相談する →</a>';
 }
 input.oninput=()=>{active=-1;show()};input.onkeydown=e=>{if(e.key==='Enter')e.preventDefault()};show();
}
mount();window.addEventListener('hashchange',()=>requestAnimationFrame(mount));
})();
