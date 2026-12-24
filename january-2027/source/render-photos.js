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
['10-paghihintay',1387,'yellow',345,0,'Ang paghihintay, parte rin ng trade.']];
const css=fonts+`*{box-sizing:border-box;margin:0;padding:0}.post{width:1080px;height:1350px;position:relative;overflow:hidden}
.ph{position:absolute;width:100%;height:100%;object-fit:cover}
h2{position:absolute;left:60px;right:60px;text-align:center;font-family:Head;font-weight:400;font-size:74px;line-height:1.12;text-wrap:balance;letter-spacing:-.02em!important}
.yellow h2{color:#ffe45c;text-shadow:0 2px 5px #000b,0 0 26px #000b,0 0 60px #0008}
.pink h2{color:#e6177a;-webkit-text-stroke:12px #fff;paint-order:stroke fill}
.logo{position:absolute;width:150px;height:150px;left:48px;bottom:48px}.p2071 .logo{bottom:auto;top:48px}.p1978 .logo{left:auto;right:48px;bottom:auto;top:48px}`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2}),tmp=path.join(__dirname,'.tmp.html'),out=path.join(process.env.OUT||path.join(__dirname,'..'),'photo-posts');fs.mkdirSync(out,{recursive:true});
for(const[n,ph,c,b2,y,h]of P){fs.writeFileSync(tmp,`<!doctype html><meta charset=utf-8><style>${css}</style><div class="post ${c} p${ph}"><img class="ph" src="file://${dir}/${ph}.jpg" style="object-position:50% ${y}%"><h2 style="bottom:${1350-b2}px">${h}</h2><img class="logo" src="file://${__dirname}/logo.png"></div>`);
await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${out}/${n}.jpg`,type:'jpeg',quality:92})}
fs.unlinkSync(tmp);await b.close()})();
