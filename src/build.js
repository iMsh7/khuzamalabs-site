// Builds the Khuzama Labs site into the folder above. To add an app: add it to APPS (released apps only).
const fs=require('fs'),path=require('path'),b=require('./brand.js'),S=path.join(__dirname,'../');
const svg=fs.readFileSync(S+'img/symbol.svg','utf8');
const dots=[...svg.matchAll(/cx="([-\d.]+)" cy="([-\d.]+)" r="([\d.]+)"/g)].map(m=>m.slice(1).map(Number));
if(dots.length===50)dots.push([0,0,+svg.match(/<circle r="([\d.]+)"/)?.[1]||11]);
if(dots.length!==51)throw'dots';
fs.writeFileSync(S+'site.js',fs.readFileSync(__dirname+'/site.js','utf8').replace('/*DOTS*/[]',JSON.stringify(dots)));
fs.copyFileSync(__dirname+'/style.css',S+'style.css');
const word=()=>b.caps(22,'currentColor').replace('<svg ','<svg role="img" aria-label="Khuzama Labs" class="word" ');
const MAIL='info@khuzamalabs.com',SOC=[['TikTok','https://www.tiktok.com/@khuzamalabs'],['X','https://x.com/khuzamalabs'],['Instagram','https://www.instagram.com/khuzamalabs']];
const L={
ar:{dir:'rtl',home:'index.html',sfx:'',brand:'خزامى لابز',other:'English',skip:'انتقل للمحتوى',
 desc:'خزامى لابز تصنع تطبيقات بسيطة تسهّل يومك. أول تطبيقاتنا «منتبه» متوفر الآن في App Store.',
 nav:['تطبيقاتنا','من نحن','تواصل معنا'],h1:['نصنع تطبيقات','تسهّل يومك'],lead:'وقتك أغلى من إنه يضيع على التفاصيل. خلّها علينا.',pitch:['يومك مليان أشياء صغيرة تحتاج تتذكرها وترتبها وتتابعها.','نحوّلها لتطبيقات تفتحها، تخلّص شغلك، وترجع لحياتك.'],endh:'والباقي علينا.',see:'شوف تطبيقاتنا',
 apps:'تطبيقاتنا',appsp:'كل تطبيق يبدأ من مشكلة نعرفها، ونشتغل عليه لين يصير استخدامه سهل.',know:'تعرّف عليه',get:'حمّله من App Store',
 story:['الخزامى زهرة برية تطلع في أرضنا بعد المطر. صغيرة وبسيطة، لكن أثرها يبقى.','ونبغى تطبيقاتنا كذا: خفيفة، واضحة، وتخدمك بدون ما تتعبك.'],
 why:'ليش خزامى؟',waysh:'كيف نبني',ways:[['العربية من البداية','نصمّم للعربي من أول شاشة: الاتجاه، والكلام، والتاريخ الهجري.'],['خصوصيتك لك','ما نطلب إلا اللي يحتاجه التطبيق، ونقول لك بوضوح وين تروح بياناتك.'],['شيء واحد، بإتقان','نفضّل تطبيق يسوّي شغلته صح على تطبيق فيه كل شيء.']],
 talk:'خلّنا نسمع منك',talkp:'سؤال، اقتراح، أو مشكلة تتمنى لها تطبيق؟ راسلنا.',links:'روابط خزامى لابز',tag:'تطبيقات تسهّل يومك',site:'موقعنا',mail:'راسلنا',foot:'خزامى لابز، السعودية',pr:['خصوصية منتبه','شروط منتبه']},
en:{dir:'ltr',home:'en.html',sfx:'-en',brand:'Khuzama Labs',other:'العربية',skip:'Skip to content',
 desc:'Khuzama Labs makes simple apps that ease your day. Our first app, Muntabih, is on the App Store now.',
 nav:['Products','About us','Contact'],h1:['We make apps','that ease your day'],lead:'Your time is worth more than the small stuff. Leave that to us.',pitch:['Your day is full of little things to remember, sort and keep track of.','We turn them into apps you open, finish with, and get back to your life.'],endh:'Leave the rest to us.',see:'See our apps',
 apps:'Our apps',appsp:'Every app starts with a problem we know first-hand, and we keep working until it is easy to use.',know:'Take a closer look',get:'Get it on the App Store',
 story:['Khuzama is Arabic for lavender, a wildflower that appears in our desert after the rain. Small and simple, and it stays with you.','We want our apps to feel the same: light, clear, and helpful without asking much of you.'],
 why:'Why Khuzama?',waysh:'How we build',ways:[['Arabic from the start','We design for Arabic from the first screen: direction, wording and Hijri dates.'],['Your privacy is yours','We ask only for what the app needs, and tell you plainly where your data goes.'],['One thing, done well','We would rather make an app that does its job properly than one that does everything.']],
 talk:'We would love to hear from you',talkp:'A question, an idea, or a problem you wish had an app? Write to us.',links:'Khuzama Labs links',tag:'Apps that ease your day',site:'Our website',mail:'Email us',foot:'Khuzama Labs, Saudi Arabia',pr:['Muntabih privacy','Muntabih terms']}};
const APPS=[{id:'muntabih',store:'https://apps.apple.com/app/id6844005143',legal:'https://imsh7.github.io/muntabih-site/',
 ar:{name:'منتبه',line:'يذكّرك قبل ما تنتهي أوراقك وضماناتك واشتراكاتك.',h1:['لا يفوتك','موعد تجديد'],lead:'الجواز، الهوية، التأمين، الضمان، والاشتراكات. سجّل التاريخ مرة وحدة، و«منتبه» يذكّرك قبلها بوقت.',
  small:'التحميل مجاني، مع اشتراك Pro اختياري. لأجهزة iPhone بنظام iOS 26 أو أحدث. الصور من التطبيق ببيانات تجريبية.',fh:'كل مواعيدك في مكان واحد',
  f:[['item','كم باقي؟ بنظرة وحدة','عدّاد واضح لكل عنصر، ومعه التاريخ والتكرار والتذكيرات.','item'],['add','فئة لكل سيارة وكل شخص','سمّها بنفسك، واختر الأيقونة واللون.',''],['costs','اعرف مصاريفك كل شهر','المدفوع والقادم، موزّع حسب الفئة.',''],['widgets','على شاشتك الرئيسية','أقرب موعد قدامك بدون ما تفتح التطبيق. ضمن Pro.','']],
  t:[['هجري وميلادي','اعرض التواريخ بالهجري أو الميلادي أو الاثنين معًا.'],['صوّر الورقة','يقرأ «منتبه» تاريخ الانتهاء من الصورة. ضمن Pro.'],['بدون إعلانات ولا تتبّع','ما عندنا خوادم تستقبل بياناتك، ولا نجمعها ولا نبيعها.']]},
 en:{name:'Muntabih',line:'Reminds you before your documents, warranties and subscriptions expire.',h1:['Never miss','a renewal'],lead:'Passport, ID, insurance, warranties and subscriptions. Add the date once, and Muntabih reminds you in good time.',
  small:'Free to download, with an optional Pro subscription. For iPhone with iOS 26 or later. Screens show sample data.',fh:'All your dates in one place',
  f:[['item','See what is left at a glance','A clear countdown for every item, with its date, repeat and reminders.',''],['add','One for each car and person','Name your own categories and pick the icon and colour.',''],['costs','Know your monthly costs','What is paid and what is coming up, by category.',''],['widgets','Right on your Home Screen','Your next date without opening the app. Part of Pro.','']],
  t:[['Hijri and Gregorian','Show dates in the Hijri calendar, the Gregorian calendar, or both.'],['Scan the paper','Muntabih reads the expiry date from a photo. Part of Pro.'],['No ads, no tracking','We have no servers receiving your data, and we never collect or sell it.']]}}];
const URL_='https://khuzamalabs.com/';
// The language switch: one link, the knob sits on the current language.
const swap=(l,href)=>{const o=l==='ar'?'en':'ar';return`<a class="swap" href="${href}" hreflang="${o}" lang="${o}" aria-label="${L[l].other}"><span${l==='en'?' class="on"':''} lang="en">EN</span><span${l==='ar'?' class="on"':''} lang="ar">ع</span></a>`};
const page=(l,file,twin,title,desc,cls,main,abs='')=>{const t=L[l],o=l==='ar'?'en':'ar',other=abs?(abs+twin).replace(/\/index\.html$/,'/'):twin,h=abs+t.home,u=f=>URL_+f.replace(/index\.html$/,''),ar=l==='ar'?file:twin,en=l==='ar'?twin:file;
fs.mkdirSync(path.dirname(S+file),{recursive:true});fs.writeFileSync(S+file,`<!DOCTYPE html>
<html lang="${l}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<title>${title}</title>
<meta name="claude:search" content="Website of Khuzama Labs, a maker of simple mobile apps, in Arabic and English. Visitors see its released apps, starting with the Muntabih expiry reminder, read about the brand and get in touch. Dark pages over a moving 3D field of lilac beads shaped like the logo.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${desc}">
<meta name="theme-color" content="#0B090E">
<link rel="canonical" href="${u(file)}">
<link rel="alternate" hreflang="ar" href="${u(ar)}">
<link rel="alternate" hreflang="en" href="${u(en)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${u(file)}">
<meta property="og:image" content="${URL_}img/share.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@khuzamalabs">
<link rel="icon" href="${abs}img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="${abs}img/favicon.png" type="image/png" sizes="64x64">
<link rel="apple-touch-icon" href="${abs}img/apple-touch-icon.png">
<link rel="stylesheet" href="${abs}style.css">
</head>
<body class="${cls}">
<a class="skip" href="#main">${t.skip}</a>
<img class="still" src="${abs}img/symbol.svg" alt=""><canvas id="sky" aria-hidden="true"></canvas>
${cls==='bio'?'':`<header class="bar"><a class="home" href="${h}">${word()}</a><a class="sec" href="${abs}products${t.sfx}.html"${file.startsWith('products')?' aria-current="page"':''}>${t.nav[0]}</a><a class="sec" href="${abs}about${t.sfx}.html"${file.startsWith('about')?' aria-current="page"':''}>${t.nav[1]}</a><a class="go" href="${abs}contact${t.sfx}.html">${t.nav[2]}</a>${swap(l,other)}</header>`}
<main id="main">
${main}
</main>
${cls==='bio'?'':`<footer><div class="in"><div class="big" aria-hidden="true">${word()}</div><div class="rows"><span>${t.foot}</span><a href="${abs}products${t.sfx}.html">${t.nav[0]}</a><a href="${abs}about${t.sfx}.html">${t.nav[1]}</a><a href="${abs}contact${t.sfx}.html">${t.nav[2]}</a>${SOC.map(([a,x])=>`<a href="${x}" lang="en">${a}</a>`).join('')}<a href="${other}" lang="${o}">${t.other}</a></div></div></footer>`}
<script src="${abs}site.js"></script>
</body>
</html>
`)};
for(const l of['ar','en']){const t=L[l],o=l==='ar'?'en':'ar';
const split=p=>`<p>${p.split(' ').map(w=>`<i>${w}</i>`).join(' ')}</p>`;
page(l,t.home,L[o].home,t.brand,t.desc,'home-page',`<section class="hero" data-sky=".6,-.02,1.28,-.62,0,0,1" data-sky-s=".1,-.5,1.35,-.62,0,0,1"><div class="in"><div><h1>${t.h1[0]} <span>${t.h1[1]}</span></h1><p>${t.lead}</p><div class="acts"><a class="go" href="products${t.sfx}.html">${t.see}</a></div></div></div></section>
<section class="story pad" data-sky="0,0,1.25,-.5,1,0,.9"><div class="in">${t.pitch.map(split).join('')}</div></section>
<section class="end pad" data-sky="0,-.5,1.3,-.95,0,0,.75" data-sky-s="0,-.42,1.5,-.8,0,0,.75"><div class="in rise"><h2>${t.endh}</h2></div></section>`);
const P=(id,title,desc,main)=>page(l,id+t.sfx+'.html',id+L[o].sfx+'.html',`${title} | ${t.brand}`,desc,'inner',main);
P('products',t.nav[0],t.appsp,`<section class="head" data-sky=".55,.5,1,-.7,.9,.5,.7"><div class="in"><h1>${t.apps}</h1><p>${t.appsp}</p></div></section>
<section class="list" data-sky="0,-.2,1.3,-.4,1,.9,.6"><div class="in"><div class="apps">${APPS.map(a=>{const x=a[l];return`<article class="show wait"><div class="say"><img class="icon" src="img/${a.id}-icon.png" alt="" width="240" height="240"><h3>${x.name}</h3><p>${x.line}</p><div class="acts"><a class="go mint" href="${a.store}">${t.get}</a><a class="more" href="${a.id+t.sfx}.html">${t.know}</a></div></div><div class="fan"><img src="img/${a.id}-${l}-costs.webp" alt="" width="600" height="1261"><img src="img/${a.id}-${l}-item.webp" alt="" width="600" height="1261"><img src="img/${a.id}-${l}-home.webp" alt="${x.name}" width="600" height="1261"></div></article>`}).join('')}</div></div></section>`);
P('about',t.nav[1],t.story[0],`<section class="head story" data-sky=".68,-.1,1.4,-1.0,0,0,.45" data-sky-s="0,-.4,1.5,-.9,0,0,.28"><div class="in"><h1>${t.why}</h1>${t.story.map(split).join('')}</div></section>
<section class="pad" data-sky=".62,-.1,1,-.9,.4,0,.5" data-sky-s=".6,.5,1.1,-.8,.5,0,.3"><div class="in ways"><h2 class="rise">${t.waysh}</h2><ul>${t.ways.map(([a,c])=>`<li class="rise"><h3>${a}</h3><p>${c}</p></li>`).join('')}</ul></div></section>`);
P('contact',t.nav[2],t.talkp,`<section class="talk pad" id="contact" data-sky="0,0,1.15,-.35,0,0,.3" data-sky-s="0,-.1,1.5,-.35,0,0,.24"><div class="in"><h1>${t.talk}</h1><p>${t.talkp}</p><a class="mail" href="mailto:${MAIL}">${MAIL}</a><ul class="soc">${SOC.map(([a,x])=>`<li><a href="${x}" lang="en">${a}</a></li>`).join('')}</ul></div></section>`);
// The page for the social profiles: khuzamalabs.com/links
page(l,'links'+t.sfx+'.html','links'+L[o].sfx+'.html',t.links,t.desc,'bio',`<section class="in" data-sky="0,.62,.36,-.35,0,0,1" data-sky-s="0,.62,.66,-.35,0,0,1">${swap(l,'links'+L[o].sfx+'.html')}
<h1><a href="${t.home}">${word()}</a></h1><p>${t.tag}</p>
${APPS.map(a=>`<a class="app-link" href="${a.store}"><img class="icon" src="img/${a.id}-icon.png" alt="" width="240" height="240"><span><b>${a[l].name}</b>${a[l].line}</span><span class="go mint">${t.get}</span></a>`).join('')}
<ul>${[...SOC,[t.site,t.home],[t.mail,'mailto:'+MAIL]].map(([a,x],i)=>`<li><a href="${x}"${i<3?' lang="en"':''}>${a}</a></li>`).join('')}</ul></section>`);
for(const a of APPS){const x=a[l];
page(l,a.id+t.sfx+'.html',a.id+L[o].sfx+'.html',`${x.name} | ${t.brand}`,x.line,'app',`<section class="hero" data-sky=".55,0,1.25,-.5,0,1,.7" data-sky-s="0,-.5,1.5,-.5,0,1,.3"><div class="in"><div><div class="name"><img class="icon" src="img/${a.id}-icon.png" alt="" width="240" height="240">${x.name}</div><h1>${x.h1[0]} <span>${x.h1[1]}</span></h1><p>${x.lead}</p><div class="acts"><a class="go mint" href="${a.store}">${t.get}</a></div><p class="small">${x.small}</p></div><img class="phone" src="img/${a.id}-${l}-home.webp" alt="${x.name}" width="600" height="1261"></div></section>
<section class="pad" data-sky="0,0,1.3,-.3,1,.9,.5"><div class="in"><div class="top rise"><h2>${x.fh}</h2></div><div class="feat">${x.f.map(([i,h,p])=>`<div class="rise"><h3>${h}</h3><p>${p}</p><div class="pic"><img loading="lazy" src="img/${a.id}-${l}-${i}.webp" alt="" width="600" height="1261"></div></div>`).join('')}${x.t.map(([h,p])=>`<div class="third rise"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div><div class="legal">${['privacy','terms'].map((k,i)=>`<a class="more" href="${a.legal+k}.html">${t.pr[i]}</a>`).join('')}</div></div></section>`)}}
// Khattit: support and privacy only, not linked from the menus until the app is released.
const K=require('./khattit.js')(MAIL);
for(const l of['ar','en'])for(const k of['support','privacy']){const o=l==='ar'?'en':'ar',x=K[l],d=x[k],f=(g,n)=>`khattit/${n+L[g].sfx}/index.html`;
page(l,f(l,k),f(o,k),`${d.title} | ${L[l].brand}`,d.desc,'doc',`<article class="in"><div class="name"><img class="icon" src="/img/khattit-icon.png" alt="" width="240" height="240">${x.name}</div>
<nav class="tabs">${['support','privacy'].map((n,i)=>`<a href="/khattit/${n+L[l].sfx}/"${n===k?' aria-current="page"':''}>${x.tabs[i]}</a>`).join('')}</nav>
<h1>${d.title}</h1>${d.date?`<p class="date">${d.date}</p>`:''}<p class="lead">${d.lead}</p>
${d.s.map(([h,b])=>`<section><h2>${h}</h2>${b}</section>`).join('\n')}</article>`,'/')}
page('ar','404.html','en.html','الصفحة غير موجودة','الصفحة غير موجودة','home-page',`<section class="hero" data-sky=".5,0,1.2,-.6,.6,0,.8"><div class="in"><div><h1>الصفحة غير موجودة</h1><p>يمكن الرابط تغيّر أو فيه خطأ.<br><span lang="en" dir="ltr">This page does not exist.</span></p><div class="acts"><a class="go" href="/">ارجع للرئيسية</a></div></div></div></section>`,'/');
