// node render-photos.js <folder of original photos named 1055.jpg ...>  ->  ../photo-posts
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const {css,brand}=require('./render.js');const dir=path.resolve(process.argv[2]);
// [output name, photo, layout, vertical crop %, tag, headline]
const P=[
['01-panalo-wala-sa-chart',1055,'split',61,'balance','Hindi lahat ng panalo, nasa chart.'],
['02-hindi-lahat-bibilhin',1679,'split',49,'discipline','Hindi lahat ng maganda, kailangang bilhin. Ganoon din sa setups.'],
['03-isang-plan',2071,'split',49,'trading plan','Maraming direksyon. Isang plan lang ang susundin.'],
['04-ice-cream-day',1978,'sky',0,'','May mga araw na ice cream lang ang plan.'],
['05-mag-zoom-out',2145,'split',98,'higher timeframe','Mag-zoom out muna bago mag-entry.'],
['06-sumabay-sa-agos',2172,'split',88,'trend','Hindi mo kailangang labanan ang agos. Ganoon din sa trend.'],
['07-hindi-gumalaw',1305,'split',92,'patience','Minsan, ang pinakamagandang galaw ay ang hindi gumalaw.'],
['08-green-man-o-red',2748,'split',55,'support system','Piliin ang mga taong kasama mo, green man o red ang araw.'],
['09-magpahinga-muna',2830,'sky',100,'rest day','Nandiyan pa ang market bukas. Magpahinga ka muna.'],
['10-paghihintay',1387,'split',49,'patience','Ang paghihintay, parte rin ng trade.']];
const extra=`.ph{position:absolute;left:0;top:0;width:100%;object-fit:cover}.split .ph{height:880px}.split .entry{position:absolute;top:880px;left:0;right:0;bottom:0;padding:34px 64px}.split h2{font-size:70px;line-height:1.06;margin-top:4px}
.sky .ph{height:100%}.photo.sky .brand{top:56px;bottom:auto}.sky .txt{position:absolute;left:64px;right:64px;top:150px}.sky h2{font-size:100px;line-height:1.03}.photo.p1978 .brand{top:30px}.p1978 .txt{top:104px}.p1978 h2{font-size:62px;width:760px}`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2}),tmp=path.join(__dirname,'.tmp.html'),out=path.join(__dirname,'../photo-posts');fs.mkdirSync(out,{recursive:true});
for(const[n,ph,l,y,t,h]of P){const img=`<img class="ph" src="file://${dir}/${ph}.jpg" style="object-position:50% ${y}%">`,tx=`${t?`<div class="date">${t}</div>`:''}<h2>${h}</h2>`;
fs.writeFileSync(tmp,`<!doctype html><meta charset=utf-8><style>${css}${extra}</style><div class="post photo ${l} p${ph}">${img}${l=='split'?`<div class="entry">${tx}</div>`:`<div class="txt">${tx}</div>`}${brand()}</div>`);
await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${out}/${n}.jpg`,type:'jpeg',quality:92})}
fs.unlinkSync(tmp);await b.close()})();
