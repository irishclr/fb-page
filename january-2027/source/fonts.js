// One place for the fonts. FONT=logo uses the serif from the logo for headlines.
const f=(n,file,w)=>`@font-face{font-family:${n};src:url(fonts/${file});font-weight:${w}}`;
const alt=process.env.FONT==='logo';
module.exports=f('Head',alt?'playfair-display-latin-800-normal.woff2':'Inter-ExtraBold.otf',400)+f('Body','Inter-Medium.otf',500)+f('Body','Inter-SemiBold.otf',600)+f('Body','Inter-Bold.otf',700)+`h1,h2,.vs strong,.btn{letter-spacing:${alt?'-.01em':'-.035em'}}`;
