// node render-text.js  ->  ../text-posts
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const NAME='Life Diaries of a Trader',HANDLE='@lifediariesofatrader';
const logo=w=>`<img class="logo" src="file://${__dirname}/logo.png" width="${w}" height="${w}">`;
const quote=(t,label,h)=>`<div class="post ${t} q"><div class="top">${logo(150)}<b>${NAME}</b></div><h1>${h}</h1><div class="foot"><i></i><span>${label}</span></div></div>`;
const tip=(t,k,x,y)=>`<div class="post ${t} t"><div class="who">${logo(230)}<div><b>${NAME}</b><span>${HANDLE}</span></div></div><h2>${k}</h2><p>${x}</p><p>${y}</p></div>`;
const c=[[20,34],[34,28],[28,44],[44,39],[39,30],[30,40],[40,56],[56,50],[50,43],[43,58],[58,70],[70,63],[63,76],[76,88]];
const chart=`<svg width="860" height="370" viewBox="0 25 860 370">${c.map(([o,k],i)=>{const u=k>o,x=28+i*59,Y=v=>430-v*4.3+10;return `<path d="M${x+18} ${Y(Math.max(o,k)+5)}V${Y(Math.min(o,k)-5)}" stroke="#b3155a" stroke-width="4"/><rect x="${x}" y="${Y(Math.max(o,k))}" width="36" height="${Math.abs(k-o)*4.3}" rx="9" fill="${u?'#ff5c9f':'#ffe169'}" stroke="#b3155a" stroke-width="4"/>`}).join('')}</svg>`;
const posts={
'01-quote-patience':quote('hot','mindset','You don’t need more trades. You need more <em>patience.</em>'),
'02-quote-peace':quote('yel','risk management','Protect your account like you protect your <em>peace.</em>'),
'03-quote-soft-heart':quote('pal','discipline','Soft heart, <em>strict</em> stop loss.'),
'04-tip-stop-loss':tip('pal','Tip:','Huwag ilayo ang <b>stop loss</b> kapag palugi na ang trade.','Nilagay mo ’yan para protektahan ka.'),
'05-question-journey':tip('yel','Question:','Kumusta ang <b>trading journey</b> mo ngayon?','Nagsisimula pa lang, bumabawi, o consistent na?'),
'06-honest-revenge-trade':tip('hot','Be honest:','Ilang beses ka nang nag-<b>revenge trade</b> this month?','Walang judgment dito.'),
'07-comment-check-in':`<div class="post pal c"><div class="top">${logo(150)}<b>${NAME}</b></div><h1>Trading journey check-in</h1><div class="frame">${chart}</div><p>Nasaan ka na sa journey mo?</p><div class="btn">Comment “DAY 1” o “LABAN PA”</div></div>`};
const F=(n,f,w)=>`@font-face{font-family:${n};src:url(fonts/${f});font-weight:${w}}`;
const css=F('Pop','cherry-bomb-one-latin-400-normal.woff2',400)+[500,600,700].map(w=>F('Mali',`mali-latin-${w}-normal.woff2`,w)).join('')+`
*{box-sizing:border-box;margin:0;padding:0}.post{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:Mali;font-weight:500;padding:80px 100px}
.hot{background:#ef3f88;color:#fff}.yel{background:#ffe27d;color:#b3155a}.pal{background:#ffcfe2;color:#b3155a}
h1,h2{font-family:Pop;font-weight:400;text-wrap:balance}em{font-style:normal}
.logo{flex:none;display:block}.top{display:flex;align-items:center;gap:24px;font-size:36px}.top b{font-weight:700}
.q h1{position:absolute;left:100px;right:80px;top:52%;transform:translateY(-50%);font-size:142px;line-height:1.06}
.hot em{color:#ffe169}.yel em{color:#ef3f88}.pal em{background:linear-gradient(transparent 58%,#ffe169 58% 86%,transparent 86%)}
.foot{position:absolute;left:100px;bottom:100px;display:flex;align-items:center;gap:28px;font-size:36px;font-weight:600}.foot i{width:120px;height:12px;border-radius:6px;background:#ef3f88}.hot .foot i{background:#ffe169}
.t{display:flex;flex-direction:column;justify-content:center}.who{display:flex;align-items:center;gap:36px}.who b{display:block;font-size:46px;font-weight:700;line-height:1.2}.who span{font-size:34px}

.t h2{font-size:104px;line-height:1;margin:72px 0 40px}.hot h2,.hot p b{color:#ffe169}.yel h2{color:#ef3f88}.t p{font-size:62px;line-height:1.36;text-wrap:balance}.t p+p{margin-top:44px}.t p b{font-weight:700}
.c{text-align:center;padding-top:56px}.c .top{justify-content:center}.c h1{font-size:112px;line-height:1.02;margin-top:30px}.frame{margin:34px -10px 0;background:#fff;border:7px solid #ef3f88;border-radius:48px;padding:26px 13px}.frame svg{display:block}.c p{font-size:50px;font-weight:600;margin-top:36px}.btn{display:inline-block;margin-top:22px;background:#ffe169;border-radius:34px;font-family:Pop;font-size:50px;padding:20px 40px}`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2}),tmp=path.join(__dirname,'.tmp.html'),out=path.join(__dirname,'../text-posts');fs.mkdirSync(out,{recursive:true});
for(const[n,h]of Object.entries(posts)){fs.writeFileSync(tmp,`<!doctype html><meta charset=utf-8><style>${css}</style>${h}`);await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${out}/${n}.png`})}
fs.unlinkSync(tmp);await b.close()})();
