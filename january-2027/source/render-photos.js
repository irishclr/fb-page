// node render-photos.js <folder of original photos named 1055.jpg ...>  ->  ../photo-posts
// Full photo, plain text on top, small logo. No panels.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const fonts=require('./fonts.js'),dir=path.resolve(process.argv[2]);
// [output name, photo, text position (top|bottom), text colour (light|dark), vertical crop %, text]
const P=[
['01-panalo-wala-sa-chart',1055,'top','light',0,'Hindi lahat ng panalo, nasa chart.'],
['02-hindi-lahat-bibilhin',1679,'top','light',0,'Hindi lahat ng maganda, kailangang bilhin. Ganoon din sa setups.'],
['03-isang-plan',2071,'bottom','light',50,'Maraming direksyon. Isang plan lang ang susundin.'],
['04-ice-cream-day',1978,'top','dark',0,'May mga araw na ice cream lang ang plan.'],
['05-mag-zoom-out',2145,'top','light',100,'Mag-zoom out muna bago mag-entry.'],
['06-sumabay-sa-agos',2172,'top','light',50,'Hindi mo kailangang labanan ang agos. Ganoon din sa trend.'],
['07-hindi-gumalaw',1305,'top','light',0,'Minsan, ang pinakamagandang galaw ay ang hindi gumalaw.'],
['08-green-man-o-red',2748,'top','light',0,'Piliin ang mga taong kasama mo, green&nbsp;man&nbsp;o&nbsp;red ang araw.'],
['09-magpahinga-muna',2830,'top','dark',100,'Nandiyan pa ang market bukas. Magpahinga ka muna.'],
['10-paghihintay',1387,'top','light',0,'Ang paghihintay, parte rin ng trade.']];
const css=fonts+`*{box-sizing:border-box;margin:0;padding:0}.post{width:1080px;height:1350px;position:relative;overflow:hidden}
.ph{position:absolute;width:100%;height:100%;object-fit:cover}.shade{position:absolute;left:0;right:0;height:620px}
.top .shade{top:0;background:linear-gradient(#000a,#0007 45%,#0000)}.bottom .shade{bottom:0;height:400px;background:linear-gradient(#0000,#0008 50%,#000b)}.dark .shade{display:none}
h2{position:absolute;left:64px;right:64px;font-family:Head;font-weight:400;font-size:72px;line-height:1.12;text-wrap:balance}
.top h2{top:64px}.bottom h2{bottom:64px}.light h2{color:#fff}.dark h2{color:#b3155a}
.logo{position:absolute;width:150px;height:150px;left:48px;bottom:48px}.bottom .logo{bottom:auto;top:48px}
.p1978 .logo{left:auto;right:48px;top:48px}.p1978 h2{top:56px;font-size:66px;width:700px}`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2}),tmp=path.join(__dirname,'.tmp.html'),out=path.join(process.env.OUT||path.join(__dirname,'..'),'photo-posts');fs.mkdirSync(out,{recursive:true});
for(const[n,ph,pos,c,y,h]of P){fs.writeFileSync(tmp,`<!doctype html><meta charset=utf-8><style>${css}</style><div class="post ${pos} ${c} p${ph}"><img class="ph" src="file://${dir}/${ph}.jpg" style="object-position:50% ${y}%"><div class="shade"></div><h2>${h}</h2><img class="logo" src="file://${__dirname}/logo.png"></div>`);
await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${out}/${n}.jpg`,type:'jpeg',quality:92})}
fs.unlinkSync(tmp);await b.close()})();
