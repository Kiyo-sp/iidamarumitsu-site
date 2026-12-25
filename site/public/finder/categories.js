(()=>{
const sphereItems=[
 ["car","SRACH4045-02","4562480905160","RIZINGアルファ H4 Hi/Lo 4500K"],
 ["car","SRACH4060-02","4562480905177","RIZINGアルファ H4 Hi/Lo 6000K"],
 ["car","SRACH19060-02","4562480905153","RIZINGアルファ H19 6000K"],
 ["car","SRACH11060-02","4562480905146","RIZINGアルファ H8/H9/H11/H16 6000K"],
 ["car","SRACHB060-02","4562480905191","RIZINGアルファ HB3/HB4/HIR2 6000K"],
 ["car","SRACH11028-02","4562480905139","RIZINGアルファ H8/H9/H11/H16 2800K"],
 ["car","SRACHB028-02","4562480905184","RIZINGアルファ HB3/HB4/HIR2 2800K"],
 ["car","SRACH11D","4562480907379","RIZINGアルファ LEDフォグライト H8/H11/H16 デュアルカラー"],
 ["car","SRACHB4D","4562480907386","RIZINGアルファ LEDフォグライト HB4 デュアルカラー"],
 ["car","SLRPH4A060","4562480907607","RIZINGアルファ Pro H4 Hi/Lo 6000K"],
 ["car","SLRPH4A060-TX","4562480907652","RIZINGアルファ Pro H4 Hi/Lo 6000K for TAXI"],
 ["car","SLRPH7A060","4562480890169","RIZINGアルファ Pro H7 6000K"],
 ["car","SLRPH11060","4562480890992","RIZINGアルファ Pro H8/H9/H11/H16 6000K"],
 ["car","SLRZH4A045","4562480906358","RIZING3 H4 Hi/Lo 4500K"],
 ["car","SLRZH4A060","4562480906365","RIZING3 H4 Hi/Lo 6000K"],
 ["car","SLRZH11060","4562480906389","RIZING3 H8/H9/H11/H16 6000K"],
 ["car","SLRZH11028","4562480906372","RIZING3 H8/H9/H11/H16 2800K"],
 ["car","SLRZHB060","4562480906402","RIZING3 HB3/HB4/HIR2 6000K"],
 ["car","SLRZHB028","4562480906396","RIZING3 HB3/HB4/HIR2 2800K"],
 ["bike","SRAMH4045-02","4562480905214","バイク用 RIZINGアルファ H4 Hi/Lo 4500K"],
 ["bike","SRAMH4060-02","4562480905221","バイク用 RIZINGアルファ H4 Hi/Lo 6000K"],
 ["bike","SLRPBH4045","4562480907621","バイク用 RIZINGアルファ Pro H4 Hi/Lo 4500K"],
 ["bike","SLRPBH4060","4562480907614","バイク用 RIZINGアルファ Pro H4 Hi/Lo 6000K"],
 ["bike","SLRPBH7060","4562480890176","バイク用 RIZINGアルファ Pro H7 6000K"],
 ["bike","SLRZBH4045","4562480907218","バイク用 RIZING3 H4 Hi/Lo 4500K"],
 ["bike","SLRZBH4060","4562480907201","バイク用 RIZING3 H4 Hi/Lo 6000K"],
 ["bike","SLRZBH7060","4562480907225","バイク用 RIZING3 H7 6000K"],
 ["bike","SLRZBH9060","4562480907232","バイク用 RIZING3 H9/H11 6000K"],
 ["bike","SLRZBHB060","4562480907263","バイク用 RIZING3 HB3/HB4 6000K"],
 ["truck","SVTL500-L","4562480890183","バリアブルトラックテール 3連サイズ L"],
 ["truck","SVTL500-R","4562480890190","バリアブルトラックテール 3連サイズ R"],
 ["truck","SVOP-LR","4562480890312","バリアブルトラックテール L/R連結ケーブル"],
 ["truck","SVTL500-LR","4562480890329","バリアブルトラックテール 3連サイズ L/Rセット"],
 ["truck","SVCHL","4562480890206","テールランプ変換ハーネス 日野 大型/中型車用"],
 ["truck","SVCML","4562480890213","テールランプ変換ハーネス 三菱ふそう大型車用"],
 ["truck","SVCMM","4562480890220","テールランプ変換ハーネス 三菱ふそう中型車用"],
 ["truck","SVCULM","4562480890237","テールランプ変換ハーネス 日産UDトラックス 大型/中型用"],
 ["truck","SVCUT","4562480890244","テールランプ変換ハーネス 日産UDトラックス トラクター用"],
 ["truck","SVCHM","4562480890251","テールランプ変換ハーネス トヨタ/ダイナ、日野/デュトロ用"],
 ["truck","SVCIM","4562480890268","テールランプ変換ハーネス いすゞ/エルフ、マツダ/タイタン用"],
 ["truck","SVBHMM","4562480890275","バックランプ分岐ハーネス 標準サイズ 日野、三菱ふそう用"],
 ["truck","SVBIUM","4562480890282","バックランプ分岐ハーネス 標準サイズ いすゞ、UD用"],
 ["truck","SVBHML","4562480890299","バックランプ分岐ハーネス ロングサイズ 日野、三菱ふそう用"],
 ["truck","SVBIUL","4562480890305","バックランプ分岐ハーネス ロングサイズ いすゞ、UD用"],
 ["truck","SVBHM2","4562480890145","バックランプ2個付き車用変換ハーネス 日野、三菱ふそう用"],
 ["truck","SVBIU2","4562480890152","バックランプ2個付き車用変換ハーネス いすゞ、UD用"]
];
window.sphereLightItem=function(s){
 const key=normal(s).replace(/^(SPHERELIGHT|スフィアライト)/,'');
 return sphereItems.find(([,code,jan])=>normal(code)===key||key===jan);
};
const sphereGroups=[["car","RIZING 四輪用","四輪 車用 ヘッドライト フォグランプ ライジング ライジングアルファ LED"],["bike","RIZING バイク用","バイク 二輪 オートバイ ヘッドライト ライジング ライジングアルファ LED"],["truck","トラックテール・配線","トラック テールランプ LED バリアブルトラックテール ハーネス"]].map(([key,title,alias])=>[
 'スフィアライト',title,'/products/sphere-light/#'+key,
 'SPHERE LIGHT '+alias+' '+sphereItems.filter(([g])=>g===key).map(([,c,j,n])=>c+' '+j+' '+n).join(' ')
]);
const groups=[["照明","LEDバルブ・テール・室内灯",[...sphereGroups,["スフィアライト","バックランプ","/search/?light=back#q3=back","後退灯 LED SPHERELIGHT バックライト"],["スフィアライト","室内灯","/search/?light=room#q3=room","ルームランプ LED SPHERELIGHT ルームライト"]]],["ブレーキ","パッド・ローター・シュー",[["DIXCEL","パッド EC","/products/#EC","ブレーキパッド EC ディクセル"],["DIXCEL","パッド KP","/products/#KP","ブレーキパッド KP ディクセル"],["DIXCEL","ローター KD","/products/#KD","ディスクローター ブレーキローター KD ディクセル"],["DIXCEL","セット KS","/products/#KS","パッド ローター ブレーキパッド セット KS ディクセル"],["MKカシヤマ","ブレーキシュー","","ライニング ブレーキライニング MK樫山 エムケーカシヤマ"]]],["足回り","車高調・サスペンション",[["RG","車高調","","ストリートライド STREET RIDE レーシングギア RACING GEAR"],["RG","HS 車高調","","HS DAMPER ダンパー レーシングギア RACING GEAR"],["RG","アップサス","","アップスプリング レーシングギア RACING GEAR"],["RG","ダウンサス","/products/rg/","SD003A SD008A SD008B SD009A SD011A SD012A SD013A SD014A SD015A SD016A SD017A SD018A SD019A SD020A SD021A SD024A SD027A SD030A SD031A SD032A SD033A SD035A SD036A SD037A SD038A SD047A SF011B SF026A SF028A SF029A SF030A SF032A SF033A SF036A SH010A SH014A SH018A SH031A SH034A SH035A SH036A SH038A SH042A SH043A SH044A SH050A SH056A SH058A SH059A SH060A SH061A SH062A SH065A SH066A SH067A SH070A SH071A SH075A SH077A SH078A SH079A SH080A SH081A SH121A SL101A SL102A SL104A SM013A SM018A SM019A SN020A SN020C SN022A SN025A SN028A SN029A SN030A SN031A SN032A SN034A SN035A SN037A SN038A SN041A SN043A SN044A SN045A SN048A SN125A SN127A SN132A SS008A SS011A SS016A SS017A SS019A SS019B SS020A SS021A SS023A SS025A SS026A SS027A SS028A SS029A SS030A SS031A SS035A SS036A SS037A SS038A SS039A SS040A SS041A SS043A SS044A SS047A SS048A ST034A ST035A ST035B ST042A ST045B ST045C ST046A ST049A ST050A ST052A ST054A ST055A ST061A ST062A ST066A ST067A ST069A ST070A ST071A ST076A ST077A ST079A ST082A ST083A ST085A ST086A ST098A ST100A ST101A ST105A ST109B ST109C ST115A ST124A ST127A ST127B ST130A ST134A ST138A ST139A ST141A ST142A ST143A ST144A ST147A ST149A ST151A ST152A ST153A ST155A ST156A ST157A ST158A ST159A ST165A ST168A ST170A ST171A ST172A ST176A ST181A ST185A SZ012A SZ019A SZ021A SZ022A SZ023A SZ024A SZ025A ダウンスプリング レーシングギア RACING GEAR"],["RG","リフトアップキット","","リフトアップ キット レーシングギア RACING GEAR"],["RG","調整式ラテラルロッド","","ラテラル ロッド レーシングギア RACING GEAR"]]],["駆動・操舵","ドライブシャフト・ラック・タイロッド",[["TOKICO","ドライブシャフトブーツ","","ドラシャブーツ ドライブシャフト ブーツ トキコ"],["ミヤコ","ドライブシャフトブーツ","","ドラシャブーツ ドライブシャフト ブーツ"],["大野ゴム","ドライブシャフトブーツ","","ドラシャブーツ ドライブシャフト ブーツ"],["日立","ドライブシャフトブーツ","","ドラシャブーツ ドライブシャフト ブーツ"],["大野ゴム","ステアリングラックブーツ","","ラックエンドブーツ ラックブーツ"],["操舵部品","タイロッドエンドブーツ","","タイロットエンドブーツ タイロッド エンドブーツ ダストブーツ"]]],["フィルター","オイル・吸気・エアコン",[["MICRO","オイルフィルター","/products/micro/","オイルエレメント マイクロ"],["MICRO","T501","/products/t501/","マイクロ"],["HAMP","オイルフィルター","","オイルエレメント ハンプ H1540-RTA-003"],["SR","エアコンフィルター","/products/sr/","辰巳屋興業 エアコン 車内用 クリーンフィルター SR1801 SR1802 SR1811 SR1812 SR1825 SR3833 SR7836 SR8827 SR8856 SR8858 SR8869 SR9814 SR9828 SRH809 SRH810 SRH835 SRH846 SRH875 SRS822 SRS826 SRS839 SRS848 SRS855 SRS862 SRS867"],["MICRO","エアコンフィルター","","クリーンフィルター 花粉 クリーンエアフィルター マイクロ"],["吸気用","エンジン用エアフィルター","","エアクリーナー エアエレメント エアクリーナーエレメント エアーフィルター 吸気フィルター"]]],["空調","ブロア・エバポレーター",[["NAP","ブロアモーター","","ブロワモーター ブロアファン ナップ"],["INK","エバポレーター","",""],["INK","エキスパンションバルブ","","エキパン"]]],["消耗品","ベルト・ワイパー",[["スズキ純正","ベルト","",""],["SHIFT","ワイパー替えゴム","/products/shift/","ワイパーゴム 替ゴム シフト GV-350 GV-400 GV-430 GV-450 GV-480 GV-500 GV-530 GV-550J GV-600J GV-650J"]]],["バッテリー","始動用・補機用",[["自動車用","バッテリー","","バッテリ 蓄電池 始動用 補機用 アイドリングストップ ISS AGM EFB"]]],["窓まわり","ガラスラン・レギュレーター",[["窓枠","ガラスラン","","窓ゴム ガラス ランチャンネル ガラスランチャンネル 窓が戻る パワーウィンドウ パワーウインドウ パワーウィンドー"],["ドア内部","ウィンドーレギュレーター","","レギュレータ ウインドウレギュレーター ウィンドウレギュレーター ウインドーレギュレーター 窓が動かない パワーウィンドウ パワーウインドウ パワーウィンドー"]]]];
function normal(s){return s.normalize('NFKC').toUpperCase().replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)).replace(/パット/g,'パッド').replace(/フィルタ(?!ー)/g,'フィルター').replace(/[\s‐‑−ー–—・\-]/g,'')}
function inquiryLink(a,part,light){
 a.onclick=()=>{
 const val=id=>document.getElementById(id)?.value?.trim()||''
 const vehicle=[val('brand')||val('make'),val('model')||val('brand')||document.getElementById('brand')?val('q'):val('car')].filter(Boolean).join(' ')
 const model=val('model')||val('code')
 if(light){
 const p=new URL(a.href),hash=new URLSearchParams(p.hash.slice(1))
 hash.set('q0',val('brand')||val('make'));hash.set('q1',document.getElementById('brand')?val('q'):val('car'));hash.set('q2',model);p.hash=hash.toString();a.href=p.href;return
 }
 const values={vehicle,model,part,message:'適合・在庫を確認したいです。'}
 try{sessionStorage.setItem('marumitsu-inquiry',JSON.stringify({values,time:Date.now()}))}catch{}
 }
}
const guides={"スフィアライト RIZING 四輪用":["RIZINGアルファ、アルファ Pro、RIZING3の取扱一覧です。","ヘッドライト、フォグライトの取り付け位置とバルブ形状をご確認ください。",""],"スフィアライト RIZING バイク用":["RIZINGアルファ、アルファ Pro、RIZING3の取扱一覧です。","バイクの車名・年式と現在のバルブ形状をお知らせください。",""],"スフィアライト トラックテール・配線":["バリアブルトラックテール、接続ケーブル、各種ハーネスの取扱一覧です。","左右の別、車名・年式、コネクター形状やバックランプの数をご確認ください。",""],"SR エアコンフィルター":["車内に取り込む空気のフィルターです。車名、型式群、年式で候補を絞れます。","現在のフィルターの有無、純正オプション、製造年月",""],"タイロッドエンドブーツ":["タイロッドエンドの継ぎ目を覆うゴム製のカバーです。ブーツ単体の供給可否をお調べします。","車名・型式・年式、左右、見積書にある部品名。交換範囲は整備工場でご確認ください。",""],"バックランプ":["後退時に白く光るランプです。ヘッドライトがLEDでも、後退灯の形状は別に確認します。","現在の球の刻印、交換式か純正LEDか、必要な個数","室内灯"],"室内灯":["前席・中央・荷室など、交換したい場所を選びます。車種別セットでも装備によって使う箇所が変わります。","交換したい場所、純正LEDの有無、グレード","バックランプ"],"パッド EC":["街乗りや車検時の交換を想定した国産車向けのパッドです。ブレーキの効きやホイールの汚れが気になる方もご相談ください。","交換する前輪・後輪の別と、今お使いのパッド品番","パッド KP"],"パッド KP":["軽自動車向けの交換用パッドです。ローターも交換する場合はセットの設定を確認します。","交換位置、年式、ターボの有無","セット KS"],"ローター KD":["軽自動車向けのディスクローターです。パッドが当たる円盤部分を交換するときの候補です。","交換位置と現品番号。整備工場で確認済みなら外径や形状も","セット KS"],"セット KS":["軽自動車用のKPパッドとKDローターを組み合わせた商品です。両方の品番が車に合うか確認します。","パッドとローターそれぞれの番号、交換位置、年式","ローター KD"],"ブレーキシュー":["ドラムブレーキの内側で使う部品です。同じ車でも取り付け位置によって形状が違う場合があります。","前輪・後輪の別、現品の刻印と形状、必要な本数。枝番だけで左右を決めずにご相談ください","パッド EC"],"車高調":["車高を調整したい方向けです。キット一式をお探しの場合と、装着済みの製品の補修では確認する内容が変わります。","希望の車高、駆動方式、装着中の製品名と末尾までの品番","HS 車高調"],"HS 車高調":["RGのHS DAMPERシリーズです。装着中のキットに合わせて探す場合は、製品ラベルをご確認ください。","現品の品番、駆動方式、前後のどちらを交換するか","ダウンサス"],"アップサス":["ばねを交換して車高を上げたい方向けです。現在の足回りや常時積んでいる荷物も選定の参考になります。","希望の上げ幅、駆動方式、現在の足回りの変更点","リフトアップキット"],"ダウンサス":["ばねを交換して車高を下げたい方向けです。車高を後から調整したい場合は車高調もご覧ください。","希望の下げ幅、型式、エンジン、駆動方式","車高調"],"リフトアップキット":["車高を上げるためのキットです。取り付け後に高さを調整できない製品もあります。","希望の上げ幅、調整機能の要否、現在の足回り","アップサス"],"調整式ラテラルロッド":["車軸の左右方向の位置を調整するための部品です。車高変更に合わせて検討する際は、変更内容もご相談ください。","型式、駆動方式、車高の変更量、現品番号","アップサス"],"ドライブシャフトブーツ":["駆動軸の継ぎ目を覆うゴム部品です。タイヤに近い外側と、車体中央に近い内側で使い分けます。","前後・左右・内外、分割式の希望、グリスやバンドが必要か","ステアリングラックブーツ"],"ステアリングラックブーツ":["ハンドル操作を車輪へ伝える機構の蛇腹状のカバーです。見積書に「ラックブーツ」と書かれている場合はこちらです。","左右、必要な個数、現品や見積書に記載された番号","ドライブシャフトブーツ"],"MICRO オイルフィルター":["エンジンオイルの汚れを取り除く部品です。オイルエレメントと呼ばれることもあります。","エンジン型式、現在のフィルター品番または純正番号","HAMP オイルフィルター"],"T501":["箱や現品にMICRO T501と記載がある方は、詳細ページで寸法や販売形態をご覧いただけます。","現在の品番と必要個数。別メーカーからの変更なら元の番号も","MICRO オイルフィルター"],"HAMP オイルフィルター":["Hondaの交換部品ブランド、HAMPのエンジンオイル用フィルターです。","車名、型式、純正番号または現品のHAMP品番","MICRO オイルフィルター"],"エアコンフィルター":["車内に入る空気をろ過するフィルターです。エンジン吸気用のエアフィルターとは取り付け場所が異なります。","車名、年式、装着中の品番、脱臭機能の希望","ブロアモーター"],"ブロアモーター":["車内に風を送るモーターです。風が出ないときは、風量を変えたときの様子もお知らせください。","現品番号、電圧、コネクターの形状、ファン付きかどうか","エアコンフィルター"],"エバポレーター":["カーエアコンで空気を冷やす熱交換器です。前後にエアコンがある車は交換場所をご確認ください。","前席用・後席用の別、純正番号、整備工場の見積書にある名称","エキスパンションバルブ"],"エキスパンションバルブ":["エアコンの冷媒の流れを調整する部品で、エキパンとも呼ばれます。","純正番号、取り付け位置、同時交換を予定している部品","エバポレーター"],"ベルト":["ベルトの種類を確認してからお探しします。見積書にある名称や、分かる範囲で印字をお知らせください。","使用箇所、エンジン型式、ベルトの印字、必要本数","オイルフィルター"],"ワイパー替えゴム":["今のブレードを使い、ゴムだけを交換したい方向けです。長さが同じでも幅や断面形状が異なる場合があります。","運転席・助手席・リアの別、長さ、現在のブレードが純正か社外か","エアコンフィルター"],"エンジン用エアフィルター":["エンジンが取り込む空気の汚れを取り除く部品です。車内の空気をきれいにするフィルターは「エアコンフィルター」からご相談ください。","車名・型式・年式、エンジン型式、今お使いの品番","エアコンフィルター"],"バッテリー":["始動用・補機用バッテリーのご相談を承ります。駆動用バッテリーはこの項目の対象外です。","車名・型式・年式、現在のバッテリーの表示、アイドリングストップの有無",""],"ガラスラン":["窓枠に沿ってガラスを案内するゴム部品です。","車名・型式・年式、前後左右どの窓か、引っ掛かる位置","レギュレーター"],"ウィンドーレギュレーター":["ドアの中でガラスを上下させる部品です。症状だけで交換部品を特定できない場合があります。","車名・型式・年式、前後左右どの窓か、操作時の音や動き","ガラスラン"]};
function appendGuide(rows,a,brand,title,input,show){
 const [body,check,rel]=guides[brand+' '+title]||guides[title]
 const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p'),c=document.createElement('p')
 d.className='help06';d.style.cssText='border-left:3px solid #168578;background:#fff;padding:0 14px;margin:0 0 12px;line-height:1.75;font-size:15px;color:#15334c;overflow-wrap:anywhere'
 s.textContent='選び方・お問い合わせの前に';s.setAttribute('aria-label',brand+' '+title+'の選び方・お問い合わせの前に');s.style.cssText='cursor:pointer;font-size:14px;font-weight:700;color:#00675d;min-height:44px;padding:10px 0'
 p.textContent=body;p.style.margin='0 0 8px'
 const label=document.createElement('strong');label.textContent='分かる範囲でお知らせください';label.style.color='#115e59';c.textContent=check;c.style.cssText='margin:2px 0 0;padding-bottom:12px'
 d.append(s,p,label,c)
 if(rel&&!['ベルト','ワイパー替えゴム','ブレーキシュー'].includes(title)){
 const b=document.createElement('button');b.type='button';b.textContent='関連商品　'+rel+' →';b.style.cssText='display:inline-block;padding:9px 12px;margin:0 0 14px;background:#e5f4f2;border:1px solid #b5dcd6;color:#075955;font-size:14px;border-radius:7px;white-space:normal;max-width:100%;height:auto;cursor:pointer'
 b.onclick=()=>{input.value=rel;input.dispatchEvent(new Event('input',{bubbles:false}));input.focus();input.select();input.scrollIntoView({block:'center'})};d.append(b)
 }
 rows.append(a,d)
}
// 商品候補とは別に、公開コラムの説明を案内する。入力語はブラウザー内だけで照合する。
const topics={
 '照明':['turn-signal-side-mirror-fender','fog-lamp-and-headlight','headlight-d4s-d4r','tail-lamp-stop-lamp'],
 'ブレーキ':['brake-shoe-lining-set','brake-pad-and-disc-rotor','dixcel-kp-ec-kd-ks'],
 '足回り':['upper-mount-order-check','lower-arm-part-names','honda-nbox-jf1-stabilizer-link'],
 '駆動・操舵':['tie-rod-end-and-boot','drive-shaft-outer-boot'],
 'フィルター':['engine-air-filter-and-cabin-filter','oil-filter-pleats','oil-filter-element-order'],
 '空調':['blower-motor-with-or-without-fan','air-conditioning-evaporator-condensation','air-conditioning-expansion-valve'],
 '消耗品':['wiper-rubber-blade-arm','toyota-aqua-nhp10-wiper','suzuki-wagonr-mh23s-belt'],
 'バッテリー':['car-battery-type-check','starter-alternator-isg'],
 '窓まわり':['power-window-closes-then-reopens']
};
let indexRequest;
function loadReadings(){
 if(!indexRequest){
   indexRequest=fetch('/finder/columns.json',{referrerPolicy:'no-referrer'}).then(r=>{
     if(!r.ok)throw Error(r.status);
     return r.json();
   }).then(items=>items.filter(item=>/^[a-z0-9-]+$/.test(item.id)).map(item=>({...item,key:normal(item.text),heading:normal(item.title)})))
   .catch(()=>{indexRequest=null;return []});
 }
 return indexRequest;
}
function readingPanel(box){
 const panel=document.createElement('div');panel.className='pcReadings';panel.setAttribute('role','region');
 panel.hidden=true;
 panel.setAttribute('aria-label','関連コラム');
 panel.setAttribute('aria-live','polite');
 panel.style.cssText='background:white;border-left:4px solid #08776d;padding:12px 14px;margin:12px 0;overflow-wrap:anywhere';
 box.querySelector('.pcRows').after(panel);
 let revision=0;
 return async (terms,group)=>{
   const current=++revision;
   panel.hidden=true;
   panel.replaceChildren();
   if(!group&&!terms.some(t=>t.length>=2))return;
   const items=await loadReadings();
   if(current!==revision||!box.isConnected)return;
   const matches=group?(topics[group]||[]).map(id=>items.find(x=>x.id===id)).filter(Boolean):
     items.filter(x=>terms.every(term=>x.key.includes(term))).sort((a,b)=>Number(terms.every(t=>b.heading.includes(t)))-Number(terms.every(t=>a.heading.includes(t))));
   if(!matches.length)return;
   const label=document.createElement('strong');
   label.textContent='関連コラムで部品の違いを読む';
   label.style.cssText='font:700 15px/1.6 system-ui;color:#14334e';
   panel.append(label);
   for(const item of group ? matches : matches.slice(0,3)){
     const link=document.createElement('a');
     link.textContent=item.title;
     link.href='/column/'+item.id+'/';
     link.style.cssText='display:flex;align-items:center;min-height:44px;padding:8px 0;white-space:normal;text-align:left;font:15px/1.6 system-ui;color:#00655b;text-decoration:underline;text-underline-offset:3px';
     panel.append(link);
   }
   panel.hidden=false;
 };
}
// 外箱の実写例。車両別の適合結果・在庫には加えない。
function hampExample(rows){
 const section=document.createElement('section')
 section.className='hampExample'
 section.setAttribute('aria-label','HAMP オイルフィルターの外箱写真')
 section.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:16px;align-items:center;background:#fff;padding:14px;border-radius:10px;margin:8px 0 12px;text-align:left;color:#13344b'
 section.innerHTML='<div style="position:relative;overflow:hidden;aspect-ratio:1.32;border-radius:8px;background:#edf3f4"><img loading="lazy" width="1536" height="2048" style="display:block;width:100%;height:100%;object-fit:cover"></div><div><div style="font-size:14px;color:#046456;font-weight:700">HAMP　オイルフィルターの外箱</div><strong style="display:block;font:700 22px/1.5 system-ui;letter-spacing:.02em">H1540-RTA-003</strong><div style="margin:8px 0 6px;font-size:14px">写真と見積もりの希望数量</div><div role="group" aria-label="希望数量" style="display:flex;gap:6px"></div><p style="font:14px/1.65 system-ui;margin:10px 0">外箱の「QTY 1」は1箱に1個入りの意味です。車両への適合と在庫はお問い合わせください。</p><a href="/contact/" style="display:block;text-align:center;background:#075e55;color:white;border:0;border-radius:7px;padding:12px 4px;font-weight:700"></a></div>'
 const photo=section.querySelector('img'),options=section.querySelector('[role="group"]'),link=section.querySelector('a')
 function choose(n){
  for(const btn of options.children){
   const selected=btn.value===String(n)
   btn.setAttribute('aria-pressed',String(selected))
   btn.style.cssText='width:100%;min-width:0;min-height:44px;padding:6px 0;margin:0;border-radius:7px;cursor:pointer;font:700 16px system-ui;box-shadow:none;'+(selected?'background:#e1f3ed;color:#00554b;border:2px solid #087268':'background:white;color:#18384c;border:1px solid #aebfc9')
  }
  photo.style.opacity='0'
  photo.onload=photo.onerror=()=>photo.style.opacity='1'
  photo.alt='HAMP H1540-RTA-003 の外箱 '+n+'個'+(n===5?'（奥3箱・手前2箱）':n===10?'（5箱ずつ2列）':'')
  photo.style.objectPosition=({1:'46% 35%',5:'52% 62%',10:'50% 83%'})[n]
  photo.style.transform=n===1?'scale(1.36)':'none'
  photo.style.transformOrigin='39% 50%'
  photo.src='/finder/hamp/H1540-RTA-003'+(n===1?'':'-'+n)+'.webp'
  link.textContent=n+'個の適合・見積もりを相談する →'
  inquiryLink(link,'HAMP H1540-RTA-003 オイルフィルター（'+n+'個）',false)
 }
 for(const n of [1,5,10]){
  const btn=document.createElement('button')
  btn.type='button';btn.value=String(n);btn.textContent=n+'個'
  btn.onclick=()=>{if(btn.getAttribute('aria-pressed')!=='true')choose(n)}
  options.append(btn)
 }
 rows.append(section);choose(1)
}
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
 box.innerHTML='<div class="pcTop"><strong>商品カテゴリーから探す</strong><input type="search" aria-label="カテゴリーを絞り込む" placeholder="例　RG 車高調、ファン付き"></div><div class="pcGrid"></div><div class="pcRows"></div><a class="pcOld" href="/parts/vintage/">旧車のホイールシリンダーなどのご相談 →</a>';
 const slot=document.getElementById('browse17') || nav.closest('.finder64');
 if(slot)slot.append(box);else if(nav.matches('main'))nav.prepend(box);else nav.after(box);
 const renderReadings=readingPanel(box);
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
 const terms=input.value.trim().split(/[\s　]+/).map(normal).filter(Boolean),q=terms.length;
 renderReadings(terms,active<0?'':groups[active][0]);
 groups.forEach(([name,sub,items],i)=>{
 buttons[i].setAttribute('aria-expanded',String(active===i));
 if(!q&&i!==active)return;
 for(const [brand,title,url,alias=''] of items){
 if(q&&!terms.every(word=>[name,brand,title,alias,brand+title].some(v=>normal(v).includes(word))))continue;
 const a=document.createElement('a');a.href=url||'/contact/';
 a.innerHTML='<b>'+brand+'</b><span>'+title+'</span><em>'+(url&&!url.includes('?light=')?'見る':'相談')+' →</em>';
 if(!url||url.includes("?light="))inquiryLink(a,brand+" "+title,!!url);
 appendGuide(rows,a,brand,title,input,show);
 if(brand==='HAMP'&&title==='オイルフィルター')hampExample(rows);
 }
 });
 if(q&&!rows.children.length){const a=document.createElement('a');a.href='/contact/';a.textContent='「'+input.value.trim().slice(0,60)+'」を相談する →';inquiryLink(a,input.value.trim().slice(0,100),false);rows.append(a)}
 }
 input.oninput=()=>{active=-1;show()};input.onkeydown=e=>{if(e.key==='Enter')e.preventDefault()};show();
 if(location.pathname==='/search/'){
   function openPart(){
     const part=new Map([['#hamp','HAMP'],['#shaft-boot','ドライブシャフトブーツ'],['#window-parts','窓まわり'],['#tie-rod-boot','タイロッドエンドブーツ']]).get(location.hash);
     if(!part)return;
     const panel=box.closest('details');
     if(panel)panel.open=true;
     input.value=part;active=-1;show();
     requestAnimationFrame(()=>input.scrollIntoView({block:'start'}));
   }
   if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',openPart,{once:true});
   else openPart();
   window.addEventListener('hashchange',openPart);
 }
}
mount();window.addEventListener('hashchange',()=>requestAnimationFrame(mount));
})();

