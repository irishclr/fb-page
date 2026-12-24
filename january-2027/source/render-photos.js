// node render-photos.js <folder of original photos named 1055.jpg ...>  ->  ../photo-posts
// Full photo, plain pink or yellow text near the subject, small logo. No panels.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const fonts=require('./fonts.js'),dir=path.resolve(process.argv[2]);
// [output name, photo, colour (pink|yellow), y of the text block's bottom edge in px, vertical crop %, text]
const P=[
['01-panalo-wala-sa-chart',1055,'yellow',435,0,'Hindi lahat ng panalo, nasa chart.'],
['02-hindi-lahat-bibilhin',1679,'pink',362,0,'Hindi lahat ng maganda, kailangang bilhin. Ganoon din sa setups.'],
['03-isang-plan',2071,'yellow',1215,50,'Maraming direksyon. Isang plan lang ang susundin.'],
['04-ice-cream-day',1978,'pink',470,0,'May mga araw na ice cream lang ang plan.'],
['05-mag-zoom-out',2145,'pink',850,100,'Mag-zoom out muna bago mag-entry.'],
['06-sumabay-sa-agos',2172,'yellow',560,50,'Hindi mo kailangang labanan ang agos. Ganoon din sa trend.'],
['07-hindi-gumalaw',1305,'yellow',655,0,'Minsan, ang pinakamagandang galaw ay ang hindi gumalaw.'],
['08-green-man-o-red',2748,'pink',432,0,'Piliin ang mga taong kasama mo, green&nbsp;man&nbsp;o&nbsp;red ang araw.'],
['09-magpahinga-muna',2830,'pink',670,100,'Nandiyan pa ang market bukas. Magpahinga ka muna.'],
['10-paghihintay',1387,'yellow',345,0,'Ang paghihintay, parte rin ng trade.'],
['11-kalmadong-isip',1375,'yellow',385,0,'Kalmadong isip, mas malinaw na desisyon.'],
['12-kumain-muna',3022,'pink',555,0,'Kumain muna bago mag-chart.'],
['13-oras-kasama-sila',3025,'pink',680,0,'Hindi lang pera ang profit. Oras din kasama sila.'],
['14-trade-you-missed',3040,'pink',525,0,'Don’t look back at the trade you missed.'],
['15-hindi-na-katulad-ng-dati',9412,'pink',480,0,'Hindi pa consistent, pero hindi na katulad ng dati.'],
['16-may-plan-dapat',3171,'yellow',900,100,'Hindi sapat ang swerte. Kailangan may plan.'],
['17-protected-account',3948,'pink',282,0,'Ganito dapat ka-protected ang account mo.'],
['18-slow-progress',4108,'pink',515,26,'Slow progress is still progress.'],
['19-not-trading',4180,'pink',595,100,'Not trading is also a position.'],
['20-check-yourself',5155,'yellow',485,53,'Check yourself before you check the chart.'],
['21-helmet-ng-trader',5193,'pink',335,0,'Stop loss ang helmet ng trader.'],
['22-enjoy-the-journey',5374,'pink',392,0,'Enjoy the journey, not just the profit.'],
['23-alamin-ang-lalim',5447,'pink',495,26,'Alamin muna ang lalim bago sumisid.'],
['24-bago-ang-summit',5626,'pink',402,58,'Bago ang summit, may mahabang lakad muna.'],
['25-enjoy-the-view',5692,'pink',385,53,'Enjoy the view. Pinaghirapan mo ’yan.'],
['26-same-rules',5777,'pink',478,53,'Bagong linggo, bagong setup. Same rules.'],
['27-step-by-step',5076,'pink',700,52.8,'Hindi escalator ang trading. Step by step talaga.'],
['28-huwag-all-in',5150,'yellow',410,66.9,'All in sa isang trade? Huwag.'],
['29-coffee-first',5151,'yellow',465,70.4,'Coffee first, confirmation next, then entry.'],
['30-small-wins',9001,'yellow',480,52.8,'Small wins count. Celebrate natin ’yan.'],
['31-start-again',5865,'pink',330,35.2,'Even after a blown account, you can start again.'],
['32-hindi-minadali',5911,'pink',480,77.5,'Nakarating din. Hindi minadali.'],
['33-huwag-ikumpara',6007,'pink',580,79.2,'Huwag ikumpara ang journey mo sa iba.'],
['34-peace-of-mind',9002,'pink',640,100,'Peace of mind is also a profit.'],
['35-preparation',6197,'pink',520,79.2,'Confidence comes from preparation.'],
['36-starts-here',9003,'pink',285,35.2,'Your trading journey starts here.'],
['37-pumili-ng-isa',6952,'yellow',495,79.2,'Maraming pairs. Pumili muna ng isa.'],
['38-know-your-exit',7915,'pink',500,75.7,'Know your exit before you enter.'],
['39-pag-aralan-ang-past',7978,'yellow',470,79.2,'Pag-aralan ang past bago ang next trade.'],
['40-let-it-cook',8675,'pink',555,61.6,'Let it cook. Huwag pakialaman ang trade.'],
['41-show-up',8771,'pink',395,75.7,'Show up for the lesson, not just the signals.'],
['42-stay-grounded',9801,'yellow',475,52.8,'Stay grounded, win or lose.']];
const css=fonts+`*{box-sizing:border-box;margin:0;padding:0}.post{width:1080px;height:1350px;position:relative;overflow:hidden}
.ph{position:absolute;width:100%;height:100%;object-fit:cover}
h2{position:absolute;left:60px;right:60px;text-align:center;font-family:Head;font-weight:400;font-size:74px;line-height:1.12;text-wrap:balance;letter-spacing:-.02em!important}
.yellow h2{color:#ffe45c;text-shadow:0 2px 5px #000b,0 0 26px #000b,0 0 60px #0008}
.pink h2{color:#e6177a;-webkit-text-stroke:12px #fff;paint-order:stroke fill}
.by{position:absolute;left:44px;bottom:44px;display:flex;align-items:center;gap:18px;font-family:Body;font-weight:700;font-size:36px}.by img{width:140px;height:140px}
.yellow .by{color:#ffe45c;text-shadow:0 2px 5px #000b,0 0 22px #000b}.pink .by span{color:#e6177a;-webkit-text-stroke:8px #fff;paint-order:stroke fill}
.p3171 .by span{color:#e6177a;text-shadow:none;-webkit-text-stroke:8px #fff;paint-order:stroke fill}
.p2071 .by,.p1978 .by,.p3171 .by{bottom:auto;top:44px}`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2}),tmp=path.join(__dirname,'.tmp.html'),out=path.join(process.env.OUT||path.join(__dirname,'..'),'photo-posts');fs.mkdirSync(out,{recursive:true});
for(const[n,ph,c,b2,y,h]of P){fs.writeFileSync(tmp,`<!doctype html><meta charset=utf-8><style>${css}</style><div class="post ${c} p${ph}"><img class="ph" src="file://${dir}/${ph}.jpg" style="object-position:50% ${y}%"><h2 style="bottom:${1350-b2}px">${h}</h2><div class="by"><img src="file://${__dirname}/logo.png"><span>Life Diaries of a Trader</span></div></div>`);
await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${out}/${n}.jpg`,type:'jpeg',quality:92})}
fs.unlinkSync(tmp);await b.close()})();
