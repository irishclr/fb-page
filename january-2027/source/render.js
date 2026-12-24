// node render.js  ->  writes PNGs (1080x1350 @2x) to ../samples
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const NAME='Life Diaries of a Trader', HANDLE='@lifediariesofatrader';
const UP='#2f8f83', DOWN='#d9675f';
// Temporary mark. Replace this function with the real logo image.
const logo=(s=96)=>`<svg width="${s}" height="${s}" viewBox="0 0 96 96"><rect width="96" height="96" rx="22" fill="#232047"/><path d="M22 18h46a8 8 0 0 1 8 8v44a8 8 0 0 1-8 8H22z" fill="#fff6ef"/><path d="M22 18h7v60h-7z" fill="#f2a48f"/><path d="M43 34v32M60 27v32" stroke="#232047" stroke-width="3"/><rect x="38" y="42" width="10" height="17" fill="#232047"/><rect x="55" y="33" width="10" height="18" fill="#f2a48f"/></svg>`;
const ic={reply:'M4 5h16v11H11l-5 4v-4H4z',repost:'M7 7h11v8M15 12l3 3 3-3M17 18H6V10M3 13l3-3 3 3',heart:'M12 20 4.5 12.3a4.6 4.6 0 0 1 6.5-6.5l1 1 1-1a4.6 4.6 0 0 1 6.5 6.5z',save:'M6 4h12v16l-6-4.5L6 20z'};
const icon=k=>`<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="${ic[k]}"/></svg>`;
const tweet=(sky,time,body,dark='')=>`<div class="post ${sky}"><div class="grain"></div><div class="card ${dark}"><div class="who">${logo(100)}<div><b>${NAME}</b><span>${HANDLE}</span></div></div><div class="tw">${body}</div><div class="time">${time}</div><div class="acts">${Object.keys(ic).map(icon).join('')}</div></div></div>`;
const brand=(c='')=>`<div class="brand ${c}">${logo(68)}<b>${NAME}</b></div>`;
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const skyline=(()=>{let p=250,o='';for(let i=0;i<27;i++){const d=(rnd()-.4)*100,n=Math.max(150,Math.min(500,p+d)),x=i*41+8,hi=Math.max(p,n),lo=Math.min(p,n);o+=`<path d="M${x+12} ${640-hi-15-rnd()*40}V${640-hi+4}" stroke="#1b1838" stroke-width="3"/><rect x="${x}" y="${640-hi}" width="25" height="${Math.max(14,hi-lo)}" fill="${n>p?'#f7b79b':'#1b1838'}"/><rect x="${x}" y="${640-lo}" width="25" height="${lo}" fill="#1b1838" opacity=".45"/>`;p=n}return `<svg class="skyline" width="1112" height="640">${o}</svg>`})();
const chart=(()=>{const d=[[30,36,38,28],[36,33,37,31],[33,42,43,32],[42,48,51,41],[48,43,49,41],[43,39,44,37],[39,46,47,38],[46,49,51.5,45],[49,44,50,42],[44,47,48,43],[47,60,61,46],[60,66,68,59],[66,62,67,61],[62,57,63,56],[57,52.5,58,49.8],[52.5,60,61,51.5],[60,67,68,59],[67,74,76,66]];
const X=i=>30+i*51,Y=v=>690-(v-24)*12;let o=`<rect x="0" y="${Y(52)}" width="952" height="${Y(49)-Y(52)}" fill="#8f86d8" opacity=".32"/>`;
d.forEach(([a,b,h,l],i)=>{const c=b>a?UP:DOWN;o+=`<path d="M${X(i)+15} ${Y(h)}V${Y(l)}" stroke="${c}" stroke-width="4"/><rect x="${X(i)}" y="${Y(Math.max(a,b))}" width="30" height="${Math.abs(a-b)*12}" fill="${c}"/>`});
const t=(x,y,s,a='start')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="hand">${s}</text>`;
const arr=(p,q)=>`<path d="${p}" fill="none" stroke="#232047" stroke-width="3.5" stroke-linecap="round"/><path d="${q}" fill="none" stroke="#232047" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
o+=t(4,Y(54.5),'resistance');
o+=t(300,Y(70),'1. break')+arr(`M418 ${Y(69)}Q500 ${Y(69)} 538 ${Y(62.8)}`,`M521 ${Y(64)}L539 ${Y(62.5)}L540 ${Y(65)}`);
o+=t(700,Y(37),'2. retest','middle')+arr(`M705 ${Y(40.5)}Q735 ${Y(43)} 756 ${Y(48)}`,`M739 ${Y(46.8)}L757 ${Y(48.3)}L758 ${Y(45.8)}`);
o+=t(716,Y(77),'3. entry','middle')+arr(`M735 ${Y(75.5)}Q800 ${Y(72)} 808 ${Y(62.8)}`,`M794 ${Y(64.6)}L809 ${Y(62.3)}L820 ${Y(64.8)}`);
return `<svg width="952" height="690" viewBox="0 0 952 690">${o}</svg>`})();
const posts={
'01-text-kumusta-journey':tweet('dawn','7:00 AM',`<p>Kumusta ang trading journey mo ngayon?</p><p>Honest answer lang. Walang judgment dito.</p>`),
'02-text-ano-mas-mahirap':tweet('noon','12:30 PM',`<p>Ano ang pinakamahirap para sa’yo?</p><ul><li><b>A</b>Maghintay ng setup</li><li><b>B</b>Mag-hold ng winning trade</li><li><b>C</b>Tumanggap ng talo</li><li><b>D</b>Tumigil kapag pagod na</li></ul>`),
'03-text-pag-talo-ka':tweet('night','9:00 PM',`<p>Kapag talo ka ngayong araw, ano ang una mong ginagawa?</p><p>Isinasara ang chart, o hinahabol ang talo?</p>`,'dark'),
'04-inspiration-makabalik-bukas':`<div class="post dusk"><div class="grain"></div>${skyline}${brand('light')}<h1 class="quote">Hindi mo kailangang manalo araw-araw.<em>Kailangan mo lang makabalik bukas.</em></h1></div>`,
'05-education-risk-management':`<div class="post paper">${brand()}<h1>10 sunod-sunod na talo. Buhay pa ba ang account mo?</h1><p class="sub">Parehong $1,000 ang simula. Magkaiba lang ang risk per trade.</p><div class="vs"><div class="good"><span>1% risk</span><strong>$904</strong><i>ang natira</i></div><div class="bad"><span>10% risk</span><strong>$349</strong><i>ang natira</i></div></div><div class="ex"><b>Paano kunin ang 1% sa EUR/USD</b><p>$1,000 × 1% = <b>$10 max na talo</b></p><p>20 pips ang stop loss = <b>0.05 lot</b></p></div><div class="note">Para sa edukasyon lang, hindi financial advice.</div></div>`,
'06-education-break-and-retest':`<div class="post paper">${brand()}<h1>Break and retest</h1><p class="sub">Huwag habulin ang breakout. Hintaying bumalik ang presyo sa level, saka maghanap ng confirmation.</p><div class="ch">${chart}</div><div class="note">Halimbawang chart. Para sa edukasyon lang, hindi financial advice.</div></div>`,
'07-photo-layout':`<div class="post photo"><div class="slot"><div class="grain"></div><span>Dito ang picture mo</span></div><div class="entry"><div class="date">Enero 5</div><h2>Isang trade lang ngayon. Sinunod ko ang plan, at sapat na ’yon.</h2>${brand()}</div></div>`};
const F=(n,f,x='')=>`@font-face{font-family:${n};src:url(fonts/${f});${x}}`;
const css=F('Ui','Inter-Regular.otf','font-weight:400')+F('Ui','Inter-Medium.otf','font-weight:500')+F('Ui','Inter-SemiBold.otf','font-weight:600')+F('Ui','Inter-Bold.otf','font-weight:700')+F('News','newsreader-latin-opsz-normal.woff2','font-weight:200 800')+F('News','newsreader-latin-opsz-italic.woff2','font-weight:200 800;font-style:italic')+F('Hand','reenie-beanie-latin-400-normal.woff2')+`
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Ui;color:#232047}
.post{width:1080px;height:1350px;position:relative;overflow:hidden}
.grain{position:absolute;inset:0;opacity:.28;mix-blend-mode:soft-light;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.8' numOctaves='3'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")}
.dawn{background:linear-gradient(170deg,#8fa9dc,#d5bfe0 38%,#f8c6bb 68%,#fbe0b4)}
.noon{background:linear-gradient(175deg,#6fa3dd,#a9cdee 50%,#dceaf0 85%,#f4eadb)}
.night{background:linear-gradient(175deg,#12122b,#29265a 50%,#5b4a8a 82%,#a56f97)}
.dusk{background:linear-gradient(178deg,#2c2a63,#6d5597 34%,#d6809a 62%,#f9b88f 84%)}
.card{position:absolute;left:64px;right:64px;top:50%;transform:translateY(-50%);background:#fff;border-radius:44px;padding:60px 60px 48px;box-shadow:0 30px 80px #23204730}
.card.dark{background:#15152b;color:#f3f1fa}
.who{display:flex;gap:26px;align-items:center}.who b{display:block;font-size:38px;font-weight:700}.who span{font-size:31px;color:#6b6985}.dark .who span,.dark .time,.dark .acts{color:#a3a1c0}
.tw{font-size:64px;line-height:1.24;font-weight:500;letter-spacing:-.018em;margin:48px 0 44px}.tw p{text-wrap:balance}.tw p+p{margin-top:40px}
ul{list-style:none;margin-top:40px}li{font-size:43px;letter-spacing:-.01em;border:2.5px solid #d3d9e8;border-radius:22px;padding:21px 30px;margin-top:18px}li b{color:#3a6fb5;margin-right:26px}
.time{font-size:31px;color:#6b6985;padding-bottom:34px;border-bottom:2px solid #8886a740}.acts{display:flex;justify-content:space-between;padding:32px 24px 0;color:#6b6985}
.brand{display:flex;align-items:center;gap:20px;font-size:32px}.brand b{font-weight:600}.light{color:#fff}
h1,h2{font-family:News;font-weight:500;letter-spacing:-.02em;text-wrap:balance}
.dusk .brand{position:absolute;left:72px;top:72px}.skyline{position:absolute;bottom:0;left:-8px}
.quote{position:absolute;left:72px;right:72px;top:212px;color:#fff;font-size:104px;line-height:1.03}.quote em{display:block;margin-top:34px;color:#ffe3cf}
.paper{background:#eef0f8;padding:72px 64px}.paper h1{font-size:92px;line-height:1.02;margin-top:52px}.sub{font-size:37px;line-height:1.4;margin-top:24px;color:#4a4769}
.vs{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:40px}.vs div{border-radius:32px;padding:36px 40px}.vs span{font-size:38px;font-weight:600;display:block}.vs strong{font-family:News;font-weight:500;font-size:150px;line-height:1.1;margin-top:26px;letter-spacing:-.04em;display:block}.vs i{font-style:normal;font-size:34px}.good{background:#232047;color:#fff}.bad{background:#f4b5a5}
.ex{margin-top:32px;font-size:38px;line-height:1.55}.ex>b{font-weight:600}.note{position:absolute;left:64px;bottom:52px;font-size:27px;color:#5d5a7a}
.ch{margin-top:20px}.hand{font-family:Hand;font-size:62px;fill:#232047}
.photo{background:#eef0f8}.slot{height:850px;position:relative;background:linear-gradient(170deg,#8fa9dc,#d5bfe0 45%,#f8c6bb);display:grid;place-items:center;font-size:40px;font-weight:500}.entry{padding:40px 64px}.date{font-family:Hand;font-size:66px;line-height:1;color:#5b4a8a}h2{font-size:68px;line-height:1.08;margin:12px 0 0}.photo .brand{position:absolute;bottom:48px;left:64px}`;
module.exports={css,brand};
if(require.main===module)(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});const tmp=path.join(__dirname,'.tmp.html'),out=path.join(__dirname,'../samples');fs.mkdirSync(out,{recursive:true});
for(const[k,h]of Object.entries(posts)){fs.writeFileSync(tmp,`<!doctype html><meta charset=utf-8><style>${css}</style>${h}`);await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${out}/${k}.png`})}
fs.unlinkSync(tmp);await b.close()})();
