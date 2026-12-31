/* GAB Studios: settings, pictures and behaviour for every page */
{
/* ---- Edit these: they change every page ----
   whatsapp: full number with country code, digits only, for example 233200000000.
   bookings: the web app address of booking-script.gs, for one-tap booking. While it is empty the form opens WhatsApp instead.
   phoneReady: change to true once phone is the real number, to show the Call button on phones. */
const studio={whatsapp:'233543790909',phoneReady:true,email:'gabsdesign4@gmail.com',phone:'+233 54 379 0909',instagram:'gabstudios7',tiktok:'gabs_studios7',bookings:'https://script.google.com/macros/s/AKfycbzuN_MrcViFiFG7XM5LhGoBp8EhGvmH8LTAs_snhmISOWgS2zxAMzwp1KZ4aBj9JA/exec'};

/* The studio's own photos and films, shown in groups (g). Flyers go in the flyers list below. img is a file in assets; at moves the crop on the card (0% top, 100% bottom).
   For a film, add film:"https://youtu.be/..." to its line and a Watch button appears. */
const work=[
 {t:'Over the shoulder',g:'Studio portraits',k:'Portrait',d:'A studio portrait with a turn and a smile.',img:'photo-shoulder',w:800,h:1200,at:'26%',alt:'A woman in glasses smiling back over her shoulder against a warm brown backdrop'},
 {t:'Blue and lace',g:'Studio portraits',k:'Portrait',d:'A studio portrait against a dark backdrop.',img:'photo-lace',w:800,h:1200,at:'36%',alt:'A woman in a blue beaded top with lace sleeves, one hand raised to her hair'},
 {t:'White shirt, purple tie',g:'Studio portraits',k:'Headshot',d:'A clean headshot for work and profiles.',img:'photo-tie',w:800,h:1200,at:'52%',alt:'A smiling man in a white shirt and purple tie with his arms folded'},
 {t:'Looking up',g:'Studio portraits',k:'Portrait',d:'A relaxed full-length studio portrait.',img:'photo-looking-up',w:800,h:1200,at:'52%',alt:'A woman sitting cross-legged in jeans, smiling upwards'},
 {t:'The GAB hoodie',g:'Studio portraits',k:'Portrait',d:'A portrait in our own embroidered hoodie.',img:'photo-hoodie',w:767,h:1200,at:'48%',alt:'A young man in a cream hoodie with the GAB logo stitched on the chest'},
 {t:'Take a seat',g:'Studio portraits',k:'Portrait',d:'A posed studio portrait in warm light.',img:'photo-pink',w:960,h:1200,at:'40%',alt:'A woman in a pink dress sitting sideways on a folding chair'},
 {t:'A rose for graduation',g:'Outdoors',k:'Graduation',d:'A night-time graduation portrait.',img:'photo-rose',w:800,h:1200,at:'42%',alt:'A graduate in a striped stole holding a red rose, with street lights blurred behind'},
 {t:'Garden light',g:'Outdoors',k:'Portrait',d:'An outdoor portrait under the trees.',img:'photo-garden',w:800,h:1200,at:'58%',alt:'A woman in white glasses and a cream dress standing under green trees'},
 {t:'A smile in the crowd',g:'Events',k:'GNAAS Congress 2026',d:'Faces in the hall at the 44th edition.',img:'event-congress-smile',w:1200,h:800,alt:'A woman in a white lace dress smiling at the camera from a row of seated guests at GNAAS Congress'},
 {t:'All together',g:'Events',k:'GNAAS Congress 2026',d:'A relaxed group portrait outdoors.',img:'event-congress-group',w:1200,h:800,alt:'Seven smartly dressed men smiling and making peace signs outdoors at GNAAS Congress'},
 {t:'Behind the scenes',g:'Events',k:'GNAAS Congress 2026',d:'The people who keep an event moving.',img:'event-congress-media',w:1200,h:800,alt:'Two men in GNAAS Media vests talking beside two others outside the congress hall'},
 {t:'Out with Virtus Foundation',g:'Events',k:'Event',d:'Event coverage for Virtus Foundation.',img:'photo-virtus',w:1200,h:800,alt:'A group in Virtus Foundation T-shirts standing together outdoors'},
 {t:'Start with a smile',g:'Video',k:'Short video, 37 seconds',d:'Beginning the month with a smile.',film:'https://www.tiktok.com/@gabs_studios7/video/7612449482646555924',img:'film-smile',w:900,h:1600,at:'13%',alt:'A woman in sunglasses and a blue headband laughing in the sun'},
 {t:'Filming the choir',g:'Video',k:'Video',d:'Behind the camera while a choir performs.',img:'film-choir',w:1200,h:800,alt:'A camera operator watching a choir on a phone mounted on a tripod'},
 {t:'On the tripod',g:'Video',k:'Video',d:'The same choir, framed on screen.',img:'film-tripod',w:1200,h:800,alt:'A phone on a tripod showing a choir in blue and pink dresses, the room blurred behind'},
];

/* Featured project: the title must match one in the list above */
const story={t:"A rose for graduation",who:"Night shoot",c:["Outdoors, after dark.","Soft on the face, with street lamps blurred behind.","The graduation stole and a single red rose."]};

const flyers=[
 {t:"Graduate with us",img:'flyer-graduate',w:900,h:1200,alt:'Graduation photo packages flyer by GABs and Don Cyrus Media'},
 {t:"PCM Overview",img:'flyer-pcm',w:1200,h:1200,alt:'PCM Overview flyer in pink, purple and blue with a smiling speaker'}];

const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)];
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const svg=w=>w.img?`<img src="assets/${w.img}.jpg" width="${w.w}" height="${w.h}" alt="${w.alt}" loading="lazy" style="object-position:50% ${w.at||"50%"}">`:`<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${w.art}</svg>`;

/* pop-up, on the homepage and the work page */
let shown=work,list=work,at=0;
const view=$('view');
const show=i=>{at=(i+list.length)%list.length;const w=list[at];$("watch").hidden=!w.film;$("watch").href=w.film||"#";$("watch").textContent=/tiktok\.com/.test(w.film)?"Watch on TikTok":"Watch the video";$("shut").className=w.film?"btn line":"btn main";$('v-art').innerHTML=svg(w);$('v-title').textContent=w.t;$('v-text').textContent=w.k+'. '+w.d};
if(view){
$('prev').onclick=()=>show(at-1);$('next').onclick=()=>show(at+1);$('shut').onclick=()=>view.close();
view.onclick=e=>{if(e.target===view)view.close()};
view.onkeydown=e=>{if(e.key==='ArrowLeft')show(at-1);if(e.key==='ArrowRight')show(at+1)};
}

/* work page: pictures by group; work.html#events opens on one group */
if($('grid')){
const draw=k=>{shown=k==='All'?work:work.filter(w=>w.g===k);
  $('grid').innerHTML=[...new Set(shown.map(w=>w.g))].map(g=>`<div class="set${g==='Video'||g==='Events'?' wide':''}"><h2>${g}</h2>${shown.map((w,i)=>w.g!==g?'':`<button type="button" class="card" data-i="${i}">${w.film?`<i class="shot">${svg(w)}</i>`:svg(w)}<span><small>${w.k}</small><b>${w.t}</b><em>${w.d}</em></span></button>`).join('')}</div>`).join('')};
const filters=all('.filters button');
const slug=b=>b.textContent.toLowerCase().replace(/ /g,'-');
const pickGroup=b=>{filters.forEach(x=>x.setAttribute('aria-pressed',x===b));draw(b.textContent)};
filters.forEach(b=>b.onclick=()=>{pickGroup(b);history.replaceState(null,'','#'+slug(b))});
const fromLink=()=>pickGroup(filters.find(b=>'#'+slug(b)===location.hash)||filters[0]);
addEventListener('hashchange',fromLink);fromLink();
$('grid').onclick=e=>{const b=e.target.closest('button');if(b){list=shown;show(+b.dataset.i);view.showModal()}};

$("reel").innerHTML=flyers.map(f=>`<figure>${svg(f)}<figcaption>${f.t}</figcaption></figure>`).join("");
const slide=d=>{const r=$("reel");r.scrollBy({left:d*(r.firstChild.offsetWidth+16),behavior:still?"auto":"smooth"})};
$("back").onclick=()=>slide(-1);$("fwd").onclick=()=>slide(1);
new ResizeObserver(()=>{const r=$("reel");$("back").hidden=$("fwd").hidden=r.scrollWidth<=r.clientWidth+1}).observe($("reel"));
}

/* homepage: featured project */
if($('c-art')){
const si=work.findIndex(w=>w.t===story.t),sw=work[si];
$("c-art").innerHTML=svg(sw);$("c-kind").textContent=story.who+", "+sw.k.toLowerCase();$("c-title").textContent=sw.t;$("c-text").textContent=sw.d;
story.c.forEach((x,i)=>$("c-"+(i+1)).textContent=x);
$("c-open").onclick=()=>{list=work;show(si);view.showModal()};
}

/* homepage: opening banner */
if($('slides')){
const slides=all(".slide"),tabs=all("#tabs [role=tab]");let cur=0,timer=0;
const go=i=>{cur=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle("on",n===cur));tabs.forEach((b,n)=>{b.setAttribute("aria-selected",n===cur);b.tabIndex=n===cur?0:-1})};
const play=on=>{clearInterval(timer);timer=on?setInterval(()=>{if(!document.hidden&&!view.open&&!$("slides").matches(":hover,:focus-within"))go(cur+1)},7000):0;$("play").textContent=on?"Pause":"Play"};
tabs.forEach((b,i)=>b.onclick=()=>{go(i);play(false)});
$("tabs").onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&e.target.role==="tab"){go(cur+d);play(false);tabs[cur].focus()}};
$("play").onclick=()=>play(!timer);go(0);play(!still);
}

/* phone menu */
const menu=o=>{$("nav").classList.toggle("open",o);$("menu").setAttribute("aria-expanded",o);$("menu").textContent=o?"Close":"Menu"};
$("menu").onclick=()=>menu(!$("nav").classList.contains("open"));
$("nav").onclick=e=>{if(e.target.closest("a"))menu(false)};
addEventListener("keydown",e=>{if(e.key==="Escape")menu(false)});

/* contact details: any link marked data-link="wa", "tel", "mail", "ig" or "tt" */
const wa=text=>`https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(text)}`;
const links={wa:[studio.whatsapp&&wa("Hello GAB Studios, I would like to ask about a project."),"WhatsApp us"],tel:[studio.phoneReady&&'tel:'+studio.phone.replace(/\s/g,''),studio.phone],mail:['mailto:'+studio.email,studio.email],ig:['https://www.instagram.com/'+studio.instagram+'/','@'+studio.instagram],tt:['https://www.tiktok.com/@'+studio.tiktok,'@'+studio.tiktok]};
all('[data-link]').forEach(a=>{const [to,text]=links[a.dataset.link];a.hidden=!to;if(to)a.href=to;if(!a.textContent)a.textContent=text});
const now=new Date(),two=n=>String(n).padStart(2,'0'),today=`${now.getFullYear()}-${two(now.getMonth()+1)}-${two(now.getDate())}`;
$('yr').textContent=now.getFullYear();

/* the floating buttons step aside at the booking form */
let atForm=false,past=!$('quick');
const float=()=>{$("bar").classList.toggle("away",atForm);$("help").classList.toggle("away",atForm||!past)};
if($("book"))new IntersectionObserver(es=>{atForm=es[es.length-1].isIntersecting;float()},{rootMargin:"-30% 0px -20% 0px"}).observe($("book"));
if($("quick"))new IntersectionObserver(es=>{const e=es[es.length-1];past=!e.isIntersecting&&e.boundingClientRect.top<0;float()}).observe($("quick"));
float();

/* homepage: "Plan your session" opens the booking page with the answers filled in */
if($('quick')){
$('q-day').min=today;
$('quick').onsubmit=e=>{e.preventDefault();location.href='book.html#'+new URLSearchParams({service:$('q-service').value,date:$('q-day').value})};
}

/* booking page */
if($('form')){
$('day').min=today;
/* booking form: the kinds match the services list; questions change with the job */
const kinds={Photography:["Portraits and headshots","Weddings and events","Products and campaigns"],Video:["Company and promo videos","Music videos","Editing and colour"],Design:["Flyers and posters","Logos and brand identity","Social and web graphics"]};
const on=n=>(document.querySelector(`[name=${n}]:checked`)||{}).value||"";
let drawn="",events=[],priced="[]";
/* one tappable choice; the text comes from the sheet, so it is only ever added as text */
const chip=(box,name,id,value,text,more)=>{const label=document.createElement('label'),input=Object.assign(document.createElement('input'),{type:'radio',name,id,value,...more}),span=document.createElement('span');span.textContent=text;label.append(input,span);box.append(label)};
const event=()=>events[on("event")];
/* 14 January 2027, 14 to 16 January 2027 or 30 January to 2 February 2027 */
const days=({from,to})=>{const [a,b]=[from,to].map(x=>new Date(x+'T12:00:00')),say=(d,o)=>d.toLocaleDateString('en-GB',o),full={day:'numeric',month:'long',year:'numeric'};
  if(from===to)return say(b,full);
  return say(a,from.slice(0,7)===to.slice(0,7)?{day:'numeric'}:from.slice(0,4)===to.slice(0,4)?{day:'numeric',month:'long'}:full)+' to '+say(b,full)};
const use=(box,yes)=>{box.hidden=!yes;box.disabled=!yes};
/* a flyer added from the sheet comes from Google when its event is first picked */
const loadFlyer=async ev=>{if(ev.loading)return;ev.loading=true;
  try{const r=await(await fetch(studio.bookings+'?flyer='+ev.flyer,{credentials:'omit',signal:AbortSignal.timeout(20000)})).json();
    ev.flyer=URL.createObjectURL(new Blob([Uint8Array.from(atob(r.image.split(',')[1]),c=>c.charCodeAt(0))],{type:'image/jpeg'}))}catch{ev.flyer=''}
  shape()};
const shape=()=>{const s=on("service"),ev=event();
  if(s!==drawn){drawn=s;$("kinds").innerHTML=(kinds[s]?[...kinds[s],"Something else"]:[]).map((k,i)=>`<label><input type="radio" name="kind" id="k-${i}" value="${k}" required><span>${k}</span></label>`).join("")}
  use($("kind-box"),!!kinds[s]&&!ev);
  const shoot=s!=="Design"&&(!!ev||on("kind")!=="Editing and colour");
  use($("time-box"),shoot);use($("where-box"),shoot&&!ev);
  /* a shoot at an event has to fall on the event's days; a flyer for it can be needed sooner */
  const day=$("day"),first=ev&&shoot&&ev.from>today?ev.from:today;day.min=first;day.max=ev&&shoot?ev.to:"";
  if(ev&&shoot&&(day.value<first||day.value>ev.to))day.value=first===ev.to?first:"";
  $("event-note").hidden=!ev;$("event-note").textContent=ev?[days(ev)+(ev.place?", "+ev.place:""),ev.note].filter(Boolean).map(x=>/[.!?]$/.test(x)?x:x+".").join(" "):"";
  const flyer=ev&&ev.flyer,link=$("event-flyer"),pic=link.firstChild;stored=/^flyer-/.test(flyer);link.hidden=!flyer||stored;
  if(stored)loadFlyer(ev);else if(flyer&&link.getAttribute("href")!==flyer){link.href=flyer;pic.alt=`Flyer for ${ev.name}`;pic.onerror=()=>{link.hidden=true;ev.flyer=""};pic.src=flyer}
  const packs=ev&&shoot?ev.prices:[],key=JSON.stringify([ev&&ev.name,packs]);
  if(key!==priced){priced=key;$("prices").textContent="";packs.forEach((p,i)=>chip($("prices"),"price","p-"+i,p,p,{required:true}));chip($("prices"),"price","p-unsure","package not decided","Not sure yet",{required:true})}
  use($("price-box"),packs.length>0);
  const loc=shoot&&!ev&&$("w-loc").checked;$("area-box").hidden=!loc;$("area").disabled=!loc;
  $("day-label").textContent=shoot?"Preferred date":"When do you need it?"};
$("form").addEventListener("change",shape);shape();
/* Ghana numbers: 10 digits starting 02, 03 or 05, or the same with 233 in front. Other countries: + or 00, then 8 to 15 digits */
const isPhone=s=>{const n=s.replace(/\D/g,"");if(!/^\+?[\d\s().-]+$/.test(s))return false;if(/^(0|(00)?2330?)[235]\d{8}$/.test(n))return true;const x=s[0]==="+"?n:n.startsWith("00")?n.slice(2):"";return /^[1-9]\d{7,14}$/.test(x)&&!x.startsWith("233")};
const check=()=>{const who=$('who').value.trim(),r=$('reach').value.trim();
  $('who').setCustomValidity(/\p{L}/u.test(who)?'':'Please enter your name.');
  $('reach').setCustomValidity(!r?'Please enter your phone number.':isPhone(r)?'':'Please check your phone number. Use 054 123 4567, or start with + and the country code if it is not a Ghana number.')};
for(const i of ['who','reach'])$(i).addEventListener('change',check);
$('form').addEventListener('input',check);for(const b of all('#form .btn'))b.addEventListener('click',check);check();
/* one-tap booking when studio.bookings is set; WhatsApp and email stay as the backup */
const oneTap=!!studio.bookings;
if(oneTap){$('go-book').hidden=$('go-book').disabled=false;$('go-wa').className='btn line';$('go-wa').textContent='Use WhatsApp instead';$('go-mail').hidden=$('go-mail').disabled=true;
  $('b-intro').textContent="Tell us what you need and when, then tap Book now. We'll reply to confirm your date."}
const fresh=()=>{$('form').hidden=false;$('done').hidden=true};
let sent='',ticket='';
/* head, text, then what to show: the message, the send buttons, another request */
const say=(head,text,send)=>{$('done-head').textContent=head;$('hint').textContent=text;
  $('msg').hidden=$('mail').hidden=$('copy').hidden=!send;$('wa').hidden=!studio.whatsapp||!send;$('again').hidden=send;
  $('done').hidden=false;$('done').focus({preventScroll:true});$('done').scrollIntoView({block:'center'})};
$('form').onsubmit=async e=>{e.preventDefault();
  const by=e.submitter?e.submitter.value:oneTap?'book':'wa';
  const f=Object.fromEntries(new FormData(e.target)),[y,m,d]=f.day.split('-').map(Number);
  const date=new Date(y,m-1,d).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const ev=event(),kind=ev?ev.name+(f.price?', '+f.price:''):f.kind&&f.kind!=='Something else'?f.kind:'',shoot=!$('time-box').hidden,name=f.who.trim(),reach=f.reach.trim();
  const where=ev?ev.place:f.where?f.where+(f.area&&f.area.trim()?', '+f.area.trim():''):'';
  const text=['Hi GAB Studios,','',
    `I need: ${f.service}${ev?' for '+ev.name:kind?', '+kind.toLowerCase():f.kind?', something else':''}`,
    `${shoot?'Preferred date':'Needed by'}: ${date}${f.time?', '+f.time.toLowerCase():''}`,
    ...(f.price?[`Package: ${f.price}`]:[]),...(where?[`Where: ${where}`]:[]),`Name: ${name}`,`Contact: ${reach}`,
    ...(f.brief.trim()?['',f.brief.trim()]:[])].join('\n');
  $('msg').textContent=text;
  $('mail').href=`mailto:${studio.email}?subject=${encodeURIComponent('Booking request: '+(kind||f.service))}&body=${encodeURIComponent(text)}`;
  if(studio.whatsapp)$('wa').href=wa(text);
  if(by==='book'&&oneTap){
    const go=$('go-book');if(go.disabled)return;go.disabled=true;go.textContent='Sending...';
    /* the same request keeps its ticket, so trying again cannot save it twice */
    if(text!==sent){sent=text;ticket=Date.now().toString(36)+Math.random().toString(36).slice(2)}
    let ok=false;
    try{const r=await fetch(studio.bookings,{method:'POST',body:JSON.stringify({id:ticket,service:f.service,kind:ev?kind:f.kind||'',date:f.day,time:f.time||'',where,name,contact:reach,details:f.brief.trim(),website:f.website}),signal:AbortSignal.timeout(25000)});ok=(await r.json()).ok===true}catch{}
    go.disabled=false;go.textContent='Book now';
    if(ok){$('form').reset();auto='';history.replaceState(null,'',location.pathname+location.search);drawn='';sent='';shape();check();$('more').open=false;$('picked').hidden=true;$('form').hidden=true;
      say('Request received',`Thank you, ${name}. We'll reply on ${reach} to confirm your date. If that isn't right, please make another request.`,false)}
    else say("We couldn't confirm your booking",'Please try Book now again, or send it to us with a button below.',true);
    return}
  const viaMail=!studio.whatsapp||by==='mail';
  say(viaMail?'Now press send in your email':'Now press send in WhatsApp',`Your request reaches us once you press send. If ${viaMail?'your email':'WhatsApp'} didn't open, use a button below.`,true);
  $(viaMail?'mail':'wa').click()};
$('form').oninput=()=>{$('done').hidden=true};
$('again').onclick=()=>{fresh();$('form').scrollIntoView();$('s-photo').focus({preventScroll:true})};$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('msg').textContent);$('hint').textContent=`Copied. Paste it into a message to ${studio.email}.`}catch{$('hint').textContent='Copying was blocked. Select the text above and copy it.'}};

/* a link such as book.html#service=Video&kind=Music+videos fills in the form */
let auto='';
const fill=()=>{const q=new URLSearchParams(location.hash.slice(1)),service=all('[name=service]').find(r=>r.value===q.get('service'));if(!service)return;
  const kind=q.get('kind')||'',name=(q.get('need')||'').slice(0,60),date=q.get('date')||'',br=$('brief');
  fresh();service.checked=true;shape();
  const pick=all('[name=kind]').find(r=>r.value===kind);if(pick){pick.checked=true;shape()}
  if(date>=today)$('day').value=date;
  if(!br.value.trim()||br.value===auto){br.value=auto=name&&!pick?`I need: ${name}.`:'';if(auto)$('more').open=true}
  $('picked').textContent=`Your request: ${name||(pick?kind:service.value)}. Now fill in the rest.`;$('picked').hidden=false;check()};
addEventListener('hashchange',fill);fill();

/* events come from the Events tab of the bookings sheet; book.html#event=Name opens the form on one of them */
let ready=!studio.bookings;
const openEvent=()=>{const name=new URLSearchParams(location.hash.slice(1)).get('event');if(!name)return;
  const i=events.findIndex(e=>e.name.toLowerCase()===name.trim().toLowerCase());
  fresh();$('picked').hidden=false;
  if(i<0){$('picked').textContent=ready?"We couldn't find that event. You can still book a session below.":'Finding your event...';return}
  $('ev-'+i).checked=true;shape();check();
  $('picked').textContent=`Your request: ${events[i].name}. Now fill in the rest.`};
const drawEvents=()=>{if(!events.length)return;
  chip($('events'),'event','ev-none','','Regular booking',{defaultChecked:true});
  events.forEach((e,i)=>chip($('events'),'event','ev-'+i,i,`${e.name}, ${days(e)}`));
  use($('event-box'),true)};
addEventListener('hashchange',openEvent);openEvent();
if(studio.bookings)(async()=>{
  try{const r=await(await fetch(studio.bookings,{credentials:'omit',signal:AbortSignal.timeout(15000)})).json();
    events=(Array.isArray(r.events)?r.events:[]).filter(e=>e&&e.name&&/^\d{4}-\d\d-\d\d$/.test(e.from)&&/^\d{4}-\d\d-\d\d$/.test(e.to)&&e.to>=today).map(e=>({...e,prices:(Array.isArray(e.prices)?e.prices:[]).map(String),flyer:/^[\w-]+\.(jpe?g|png|webp)$/i.test(e.flyer)?'assets/'+e.flyer:/^flyer-[0-9a-f]{8}$/.test(e.flyer)?e.flyer:''}))}catch{}
  ready=true;drawEvents();openEvent()})();
}
}
