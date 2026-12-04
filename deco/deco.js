/* Grand Parlor shared chrome: header, footer, gate, cart, product modal, checkout (demo), dust, reveals */
(function(){
const S=window.BLUEOX_STORE, M=window.BLUEOX_MENU;
const PAGE=document.body.dataset.page||'home';
const $=id=>document.getElementById(id);
const money=p=>'$'+(Math.round(p*100)%100?p.toFixed(2):Math.round(p));
const FL='<svg class="flourish" viewBox="0 0 400 42" aria-hidden="true"><use href="#fl"/></svg>';
const CORNERS='<span class="corner c-tl"></span><span class="corner c-tr"></span><span class="corner c-bl"></span><span class="corner c-br"></span>';
const CAT={flower:'Flower',preroll:'Pre-Roll',rosin:'Live Rosin',vape:'Vape',edible:'Edible',hemp:'Hemp-Derived',gear:'Accessory'};
const DARK=/nativecare-logo|classified/;
M.forEach((m,i)=>{m.id=i});
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- chrome ---------- */
const nav=[['home','index.html','Home'],['shop','shop.html','Storefront'],['about','about.html','About'],['visit','index.html#visit','Visit']];
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true">
 <defs>
  <symbol id="fl" viewBox="0 0 400 42">
   <g fill="none" stroke="currentColor" stroke-linecap="round">
    <g id="flh">
     <path class="draw" stroke-width="1.6" d="M214 21H318"/>
     <path class="draw" stroke-width="1" d="M220 15H290M220 27H290"/>
     <path class="draw" stroke-width="1" d="M290 15L298 21L290 27"/>
     <path class="draw" stroke-width="1.6" d="M318 21C340 21 352 9 344 3.5C337 -1 328 6 333 12C337 16.5 344 13 342 9"/>
     <path class="draw" stroke-width="1.2" d="M318 21C340 21 352 33 344 38.5C337 43 328 36 333 30C337 25.5 344 29 342 33"/>
     <path class="draw" stroke-width="1" d="M352 21H392"/>
     <path class="draw" stroke-width="1" d="M232 21a14 14 0 0 1 14 -14M232 21a14 14 0 0 0 14 14"/>
    </g>
    <use href="#flh" transform="matrix(-1 0 0 1 400 0)"/>
   </g>
   <g class="pop">
    <path d="M200 3L212 21L200 39L188 21Z" fill="var(--ink,#07090f)" stroke="currentColor" stroke-width="1.4"/>
    <path d="M200 10L207 21L200 32L193 21Z" fill="currentColor"/>
    <circle cx="172" cy="21" r="2.2" fill="currentColor"/><circle cx="228" cy="21" r="2.2" fill="currentColor"/>
    <circle cx="396" cy="21" r="2" fill="currentColor"/><circle cx="4" cy="21" r="2" fill="currentColor"/>
   </g>
  </symbol>
  <symbol id="crown" viewBox="0 0 70 30"><g fill="none" stroke="currentColor"><path d="M5 29a30 30 0 0 1 60 0"/><path d="M15 29a20 20 0 0 1 40 0"/><path d="M35 29V2M35 29L18 8M35 29L52 8M35 29L8 18M35 29L62 18" stroke-width=".8" opacity=".8"/></g><path d="M35 0l3 5-3 5-3-5z" fill="currentColor"/></symbol>
  <symbol id="side" viewBox="0 0 90 340"><g fill="none" stroke="currentColor"><path d="M10 0V340M18 20V320M26 60V280"/><path d="M26 170c30 0 50-20 40-40-8-14-26-6-20 6 4 8 14 6 12-2"/><path d="M26 170c30 0 50 20 40 40-8 14-26 6-20-6 4-8 14-6 12 2"/><path d="M26 140L44 170L26 200"/><circle cx="18" cy="20" r="3" fill="currentColor"/><circle cx="18" cy="320" r="3" fill="currentColor"/><path d="M10 0L26 60M10 340L26 280" opacity=".6"/></g></symbol>
 </defs>
</svg>

<canvas id="dust" aria-hidden="true"></canvas>
<div class="gate" id="gate" role="dialog" aria-modal="true" aria-labelledby="gate-title"><div class="gate-card">
 <img src="../assets/logos/blueox-store-logo.webp" alt="Blue Ox Cannabis Company">
 <h2 id="gate-title" class="foil">Members Only</h2>${FL}
 <p>The parlor is open to guests 21 and older. Valid photo ID is required at the door.</p>
 <div class="btns"><button class="btn btn-gold" id="yes" type="button">I'm 21 or older</button><a class="btn btn-line" href="https://www.google.com">I'm under 21</a></div>
</div></div>
<div class="demo-bar">Design concept · The Grand Parlor (1920s Art Deco) · checkout is a demo and sends nothing · <a href="../index.html">see all concepts</a></div>
<header class="top"><div class="wrap">
 <a href="index.html" class="brand" aria-label="Blue Ox Cannabis Company home"><img src="../assets/logos/blueox-store-logo.webp" alt=""><span class="word"><b class="foil">BLUE OX</b><span>CANNABIS COMPANY</span></span></a>
 <nav class="links" id="links">${nav.map(([k,h,t],i)=>(i?'<span class="sep"></span>':'')+`<a href="${h}"${k===PAGE?' class="cur" aria-current="page"':''}>${t}</a>`).join('')}</nav>
 <div class="hdr-r"><button class="cart-btn" id="cartBtn" type="button" aria-label="Open cart"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 8h14l-1.4 11.2a2 2 0 0 1-2 1.8H8.4a2 2 0 0 1-2-1.8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>Cart</span><b id="cartCount">0</b></button>
 <button class="menu-toggle" id="toggle" aria-label="Open menu" aria-expanded="false">☰</button></div>
</div></header>`);

document.body.insertAdjacentHTML('beforeend',`
<div class="divider" aria-hidden="true"><div class="medallion">${FL}</div></div>
<footer><div class="wrap">
 <div class="crest"><b class="foil">BLUE OX</b><span>CANNABIS COMPANY · DETROIT LAKES</span>${FL}</div>
 <div class="cols">
  <div><h4>Visit</h4>${S.street}<br>${S.city}</div>
  <div><h4>Hours</h4>Mon – Sat 11am – 7pm<br>Closed Sunday</div>
  <div><h4>Contact</h4><a href="tel:${S.tel}">${S.phone}</a><br><a href="mailto:${S.email}">${S.email}</a></div>
  <div><h4>Explore</h4><a href="shop.html">Storefront</a> · <a href="about.html">About</a><br><a href="index.html#faq">House Rules</a></div>
 </div>
 <strong>Warning:</strong> Cannabis products are not for use by anyone under the age of 21. Cannabis use may cause drowsiness, affect focus, reaction time, and decision-making. These products are not evaluated or approved by the FDA. Pregnant people should avoid cannabis due to the risk of low birth weight, premature birth, stillbirth, and harm to fetal brain development.<br>
 Keep out of reach of children and pets. Do not drive under the influence. Do not transport across state lines.<br>
 Minnesota OCM license ${S.license} · Demo concept. Ornament and skyline are original CSS/SVG art. Product and grower photos belong to their brands.
</div></footer>

<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Your cart" aria-hidden="true">
 <div class="dr-head"><h3 class="foil">Your Order</h3><button class="x" data-close aria-label="Close cart">×</button></div>
 ${FL}
 <div class="dr-body" id="cartItems"></div>
 <div class="dr-foot">
  <div class="limits" id="limits"></div>
  <div class="tot"><span>Subtotal <small>(tax included)</small></span><b id="cartTotal">$0</b></div>
  <button class="btn btn-gold wide" id="toCheckout" type="button">Reserve for Pickup</button>
  <p class="fine">Pay in store when you pick up. Bring a valid 21+ photo ID.</p>
 </div>
</aside>

<div class="modal" id="pmodal" role="dialog" aria-modal="true" aria-label="Product details"><div class="m-card frame">${CORNERS}<button class="x" data-close aria-label="Close">×</button><div id="pbody"></div></div></div>
<div class="modal" id="cmodal" role="dialog" aria-modal="true" aria-label="Checkout"><div class="m-card frame wide">${CORNERS}<button class="x" data-close aria-label="Close">×</button><div id="cbody"></div></div></div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>`);

/* ---------- nav / gate ---------- */
$('toggle').onclick=()=>{const o=$('links').classList.toggle('open');$('toggle').setAttribute('aria-expanded',o)};
document.querySelectorAll('#links a').forEach(a=>a.addEventListener('click',()=>$('links').classList.remove('open')));
const gate=$('gate');
try{if(localStorage.getItem('bo_age_ok')==='1')gate.classList.add('hidden')}catch(e){}
$('yes').onclick=()=>{try{localStorage.setItem('bo_age_ok','1')}catch(e){}gate.classList.add('hidden')};

/* ---------- cart ---------- */
let cart=store.get('bo_cart',{});
const LIM={flower:{max:56,u:'g',label:'Flower',of:'2 oz'},conc:{max:8,u:'g',label:'Concentrate',of:'8 g'},edible:{max:800,u:'mg',label:'Edible THC',of:'800 mg'}};
const grams=i=>parseFloat(i.size)||0;
function usage(){const u={flower:0,conc:0,edible:0};
 for(const [id,q] of Object.entries(cart)){const i=M[id];if(!i)continue;
  if(i.c==='flower'||i.c==='preroll')u.flower+=grams(i)*q;
  else if(i.c==='rosin'||i.c==='vape')u.conc+=(grams(i)||1)*q;
  else if(i.c==='edible')u.edible+=(parseFloat(i.thc)||0)*q;}
 return u}
function over(){const u=usage();return Object.keys(LIM).filter(k=>u[k]>LIM[k].max)}
const count=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const total=()=>Object.entries(cart).reduce((a,[id,q])=>a+(M[id]?M[id].p*q:0),0);
function thumb(i,cls=''){const k=i.kind==='logo'?' logo'+(DARK.test(i.img||'')?' dark':''):'';return i.img?`<span class="th${k} ${cls}"><img src="../${i.img}" alt=""></span>`:`<span class="th none ${cls}">BO</span>`}
function save(){store.set('bo_cart',cart);renderCart()}
function renderCart(){
 const n=count();$('cartCount').textContent=n;$('cartBtn').classList.toggle('has',n>0);
 const rows=Object.entries(cart).filter(([id])=>M[id]);
 $('cartItems').innerHTML=rows.length?rows.map(([id,q])=>{const i=M[id];return `<div class="ci">${thumb(i)}<div class="ci-t"><small>${i.b||CAT[i.c]}</small><b>${i.n}</b><span>${[i.size,i.thc].filter(Boolean).join(' · ')}</span>
  <div class="qty"><button data-dec="${id}" aria-label="Decrease">−</button><span>${q}</span><button data-inc="${id}" aria-label="Increase">+</button><button class="rm" data-rm="${id}">Remove</button></div></div><div class="ci-p">${money(i.p*q)}</div></div>`}).join('')
  :`<div class="empty">${FL}<p>Your order is empty.</p><a class="btn btn-line" href="shop.html">Browse the Storefront</a></div>`;
 const u=usage();
 $('limits').innerHTML=`<h4>Minnesota daily limits</h4>`+Object.entries(LIM).map(([k,l])=>{const pct=Math.min(100,u[k]/l.max*100),o=u[k]>l.max;return `<div class="lim${o?' over':''}"><span>${l.label}</span><i><em style="width:${pct}%"></em></i><span>${+u[k].toFixed(1)} / ${l.of}</span></div>`}).join('');
 $('cartTotal').textContent=money(total());
 const ov=over();$('toCheckout').disabled=!rows.length||ov.length>0;
 $('toCheckout').textContent=ov.length?'Over the daily limit':'Reserve for Pickup';
 badges();
}
function add(id,q=1){cart[id]=(cart[id]||0)+q;save();toast(`Added ${M[id].n}`);bump()}
function bump(){const b=$('cartBtn');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
$('cartItems').addEventListener('click',e=>{const t=e.target;
 if(t.dataset.inc){cart[t.dataset.inc]++;save()}
 if(t.dataset.dec){if(--cart[t.dataset.dec]<=0)delete cart[t.dataset.dec];save()}
 if(t.dataset.rm){delete cart[t.dataset.rm];save()}});
let tT;function toast(m){const t=$('toast');t.innerHTML=`<span class="dia"></span>${m}<a href="#" data-open-cart>View cart</a>`;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2600)}

/* ---------- overlays ---------- */
function open(el){$('toast').classList.remove('on');el.classList.add('on');el.setAttribute('aria-hidden','false');$('scrim').classList.add('on');document.body.classList.add('lock');const f=el.querySelector('button,input,select,a');f&&setTimeout(()=>f.focus(),60)}
function closeAll(){document.querySelectorAll('.drawer.on,.modal.on').forEach(el=>{el.classList.remove('on');el.setAttribute('aria-hidden','true')});$('scrim').classList.remove('on');document.body.classList.remove('lock')}
$('cartBtn').onclick=()=>{closeAll();open($('drawer'))};
$('scrim').onclick=closeAll;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
document.addEventListener('click',e=>{
 if(e.target.closest('[data-close]'))closeAll();
 if(e.target.closest('.modal')&&e.target.classList.contains('modal'))closeAll();
 if(e.target.closest('[data-open-cart]')){e.preventDefault();closeAll();open($('drawer'))}
 const a=e.target.closest('[data-add]');if(a){e.preventDefault();e.stopPropagation();add(+a.dataset.add);return}
 const v=e.target.closest('[data-view]');if(v){e.preventDefault();showProduct(+v.dataset.view)}
});

/* ---------- product card + modal ---------- */
const BLURB={
 flower:'Whole flower, packed and sealed by a licensed Minnesota grower. Ask our staff about aroma and how it smokes.',
 preroll:'A ready-to-go pre-roll filled with whole flower. Light it and enjoy, no grinding or rolling required.',
 rosin:'Solventless live rosin, pressed from fresh-frozen flower using only heat and pressure.',
 vape:'A live rosin vape. No added cutting agents. Draw-activated, so no buttons to fuss with.',
 edible:'A measured edible. Effects can take 30 minutes to 2 hours to arrive, so start with a low dose and wait before taking more.',
 hemp:'A hemp-derived product, sold under Minnesota\'s hemp rules. Check the label for the dose per serving.',
 gear:'Hardware and smoking supplies, kept behind the counter. Ask to see it in person.'};
const GROW={'Native Care':'Grown on Red Lake Nation sovereign land.','Trailhead':'Family-owned, grown and made in Brainerd, MN.','Northern Cultivators':'Craft grower and hash maker in Otter Tail County, MN.','Classified':'Licensed Minnesota producer.','Confidential':'Licensed Minnesota producer.','GRD':'Hemp-derived product.','Blue Ox':'Blue Ox house goods.'};
function card(i,idx=0){
 const ph=i.img?`<img loading="lazy" src="../${i.img}" alt="${(i.b?i.b+' ':'')+i.n}">`:`<span class="none">Blue Ox</span>`;
 const cls=i.kind==='logo'?'logo'+(DARK.test(i.img||'')?' dark':''):'';
 const meta=[i.size,i.thc].filter(Boolean).join(' · ');
 return `<article class="prod frame reveal">${CORNERS}<a href="#" class="ph ${cls}" data-view="${i.id}" aria-label="View ${i.n}">${ph}${i.s?`<span class="strain">${i.s}</span>`:''}<span class="incart" data-incart="${i.id}"></span></a><div class="body"><div class="br">${i.b||CAT[i.c]}</div><h3><a href="#" data-view="${i.id}">${i.n}</a></h3>${meta?`<div class="meta">${meta}</div>`:''}<div class="row"><span class="price">${money(i.p)}${i.size?`<small> /${i.size}</small>`:''}</span><button class="add" data-add="${i.id}" type="button">Add +</button></div></div></article>`;
}
function showProduct(id){const i=M[id];let q=1;
 const meta=[['Category',CAT[i.c]],['Strain',i.s],['Potency',i.thc],['Size',i.size],['Grower',i.b]].filter(r=>r[1]);
 const related=M.filter(x=>x.c===i.c&&x.id!==i.id&&x.img).slice(0,4);
 $('pbody').innerHTML=`<div class="pd"><div class="pd-img ${i.kind==='logo'?'logo'+(DARK.test(i.img||'')?' dark':''):''}">${i.img?`<img src="../${i.img}" alt="${i.n}">`:'<span class="none">Blue Ox</span>'}</div>
 <div class="pd-t"><span class="eyebrow">${CAT[i.c]}${i.b?' · '+i.b:''}</span><h2 class="foil">${i.n}</h2>${FL.replace('flourish','flourish in')}
 <div class="pd-price">${money(i.p)}${i.size?` <small>/ ${i.size}</small>`:''}</div>
 <p>${BLURB[i.c]}</p>${i.b&&GROW[i.b]?`<p class="grow">${GROW[i.b]}</p>`:''}
 <dl>${meta.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
 <div class="pd-buy"><div class="qty big"><button id="pq-" aria-label="Decrease">−</button><span id="pq">1</span><button id="pq+" aria-label="Increase">+</button></div><button class="btn btn-gold" id="pAdd" type="button">Add to Order</button></div>
 <p class="fine">Prices include tax. Stock is a snapshot from ${new Date(S.pulled+'T12:00').toLocaleDateString('en-US',{month:'long',day:'numeric'})}.</p></div></div>
 ${related.length?`<div class="rel"><h4>More ${CAT[i.c].toLowerCase()}</h4><div class="rel-g">${related.map(r=>`<a href="#" data-view="${r.id}">${thumb(r)}<span>${r.n}</span><b>${money(r.p)}</b></a>`).join('')}</div></div>`:''}`;
 $('pq-').onclick=()=>{q=Math.max(1,q-1);$('pq').textContent=q};
 $('pq+').onclick=()=>{q++;$('pq').textContent=q};
 $('pAdd').onclick=()=>{add(id,q);closeAll()};
 closeAll();open($('pmodal'));$('pmodal').querySelector('.m-card').scrollTop=0;
}

/* ---------- checkout (demo) ---------- */
function slots(){const out=[];const d=new Date();for(let k=0;out.length<4&&k<10;k++){const x=new Date(d);x.setDate(d.getDate()+k);if(x.getDay()===0)continue;
 const hrs=[];for(let h=11;h<19;h++)for(const m of [0,30]){const t=new Date(x);t.setHours(h,m,0,0);if(t-d>45*60e3)hrs.push(t)}
 if(hrs.length)out.push({day:x,hrs})}return out}
const fmtD=d=>d.toLocaleDateString('en-US',{weekday:'long',month:'short',day:'numeric'});
const fmtT=d=>d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
let order={};
function steps(n){return `<ol class="steps">${['Details','Review','Confirmed'].map((t,i)=>`<li class="${i<n?'done':''}${i===n?' on':''}"><span><i>${['I','II','III'][i]}</i></span>${t}</li>`).join('')}</ol>`}
function checkout1(){
 const sl=slots();
 $('cbody').innerHTML=`<span class="eyebrow">Reserve for pickup</span><h2 class="foil">Your Details</h2>${FL.replace('flourish','flourish in')}${steps(0)}
 <form id="cf" class="cform" novalidate>
  <label>First name<input name="first" required autocomplete="given-name" value="${order.first||''}"></label>
  <label>Last name<input name="last" required autocomplete="family-name" value="${order.last||''}"></label>
  <label>Mobile phone<input name="phone" type="tel" required autocomplete="tel" placeholder="(218) 555-0123" value="${order.phone||''}"></label>
  <label>Email <small>(optional)</small><input name="email" type="email" autocomplete="email" value="${order.email||''}"></label>
  <label>Pickup day<select name="day" id="cday">${sl.map((s,i)=>`<option value="${i}">${fmtD(s.day)}</option>`).join('')}</select></label>
  <label>Pickup time<select name="time" id="ctime"></select></label>
  <label class="full">Notes for the counter <small>(optional)</small><textarea name="note" rows="2" placeholder="Questions, preferences, first visit?">${order.note||''}</textarea></label>
  <label class="chk full"><input type="checkbox" name="age" required ${order.age?'checked':''}><span>I'm 21 or older and will bring a valid government photo ID.</span></label>
  <p class="err full" id="cerr" hidden></p>
  <div class="full act"><button type="button" class="btn btn-line" data-close>Keep Shopping</button><button class="btn btn-gold" type="submit">Review Order</button></div>
 </form>`;
 const fillT=()=>{const s=sl[$('cday').value];$('ctime').innerHTML=s.hrs.map((t,i)=>`<option value="${i}">${fmtT(t)}</option>`).join('')};
 $('cday').onchange=fillT;fillT();
 $('cf').onsubmit=e=>{e.preventDefault();const f=e.target,fd=Object.fromEntries(new FormData(f));
  const bad=[];if(!fd.first.trim())bad.push('first name');if(!fd.last.trim())bad.push('last name');if(fd.phone.replace(/\D/g,'').length<10)bad.push('a 10-digit phone number');if(!fd.age)bad.push('the 21+ confirmation');
  if(bad.length){$('cerr').hidden=false;$('cerr').textContent='Please add '+bad.join(', ')+'.';return}
  const s=sl[fd.day];order={...fd,age:true,when:s.hrs[fd.time]};checkout2()};
}
function checkout2(){
 const rows=Object.entries(cart).filter(([id])=>M[id]);
 $('cbody').innerHTML=`<span class="eyebrow">Reserve for pickup</span><h2 class="foil">Review</h2>${FL.replace('flourish','flourish in')}${steps(1)}
 <div class="review"><div><h4>Items</h4>${rows.map(([id,q])=>`<div class="rv">${thumb(M[id])}<span>${q} × ${M[id].n}</span><b>${money(M[id].p*q)}</b></div>`).join('')}
 <div class="rv tot"><span>Total due at pickup <small>(tax included)</small></span><b>${money(total())}</b></div></div>
 <div class="rv-side frame">${CORNERS}<h4>Pickup</h4><p><b>${fmtD(order.when)}</b><br>${fmtT(order.when)}</p><h4>Name</h4><p>${order.first} ${order.last}<br>${order.phone}${order.email?'<br>'+order.email:''}</p><h4>Where</h4><p>${S.street}<br>${S.city}</p></div></div>
 <div class="pay-note">${FL}<p><b>No payment online.</b> You'll pay at the counter when you pick up. Bring a valid 21+ photo ID. Orders are held until close on the pickup day.</p></div>
 <div class="act"><button type="button" class="btn btn-line" id="cBack">Back</button><button class="btn btn-gold" id="cPlace" type="button">Place Reservation</button></div>`;
 $('cBack').onclick=checkout1;
 $('cPlace').onclick=()=>{const b=$('cPlace');b.disabled=true;b.textContent='Placing…';setTimeout(checkout3,900)};
}
function checkout3(){
 const no='BO-'+(Date.now()%100000).toString().padStart(5,'0');const tot=money(total()),n=count();
 $('cbody').innerHTML=`<div class="confirm">${steps(2)}<div class="seal"><svg viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#d4ad5b"><circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="48" stroke-dasharray="2 5"/><path d="M38 61l15 15 30-32" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></svg></div>
 <span class="eyebrow">Reservation ${no}</span><h2 class="foil">You're on the List</h2>${FL.replace('flourish','flourish in')}
 <p class="lede">Thank you, ${order.first}. ${n} item${n>1?'s':''} will be set aside for <b>${fmtD(order.when)} at ${fmtT(order.when)}</b>.</p>
 <div class="cf-grid"><div><h4>Total at pickup</h4><p>${tot}</p></div><div><h4>Bring</h4><p>21+ photo ID</p></div><div><h4>Where</h4><p>${S.street}</p></div></div>
 <p class="fine">Demo only: no reservation was sent to Blue Ox, and nothing was charged.</p>
 <div class="act center"><a class="btn btn-line" href="${S.maps}" target="_blank" rel="noopener">Get Directions</a><button class="btn btn-gold" type="button" data-close>Done</button></div></div>`;
 cart={};save();
}
$('toCheckout').onclick=()=>{if(over().length||!count())return;closeAll();order.when=null;checkout1();open($('cmodal'))};

/* ---------- reveal + flourish draw-in ---------- */
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12}):null;
function watch(){document.querySelectorAll('.reveal:not(.in),.flourish:not(.in)').forEach((el,i)=>{if(io){if(el.classList.contains('prod'))el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)}else el.classList.add('in')})}
function badges(){document.querySelectorAll('[data-incart]').forEach(el=>{const q=cart[el.dataset.incart],t=q?`In cart · ${q}`:'';if(el.textContent!==t)el.textContent=t})}
new MutationObserver(ms=>{if(ms.some(m=>!m.target.closest||!m.target.closest('#drawer,#toast,#cartBtn,.incart,#pmodal,#cmodal'))){watch();badges()}}).observe(document.body,{childList:true,subtree:true});

/* ---------- rising gold dust ---------- */
const cv=$('dust'),cx=cv.getContext('2d');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 let W,H,P=[];const N=innerWidth<700?28:60;
 const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)};
 size();addEventListener('resize',size);
 const mk=y=>({x:Math.random()*W,y:y??Math.random()*H,r:Math.random()*1.8+.4,v:Math.random()*.35+.12,s:Math.random()*Math.PI*2,a:Math.random()*.5+.2,sp:Math.random()<.12});
 for(let i=0;i<N;i++)P.push(mk());
 (function f(t){cx.clearRect(0,0,W,H);
  for(const p of P){p.y-=p.v;p.x+=Math.sin(t/1800+p.s)*.25;if(p.y<-10)Object.assign(p,mk(H+10));
   const tw=.55+.45*Math.sin(t/600+p.s*3),al=p.a*tw;
   cx.fillStyle=`rgba(243,220,154,${al})`;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill();
   if(p.sp){cx.strokeStyle=`rgba(255,242,196,${al*.8})`;cx.lineWidth=.6;const l=p.r*4*tw;cx.beginPath();cx.moveTo(p.x-l,p.y);cx.lineTo(p.x+l,p.y);cx.moveTo(p.x,p.y-l);cx.lineTo(p.x,p.y+l);cx.stroke()}}
  requestAnimationFrame(f)})(0);
}

/* ---------- sunburst centering (home) ---------- */
const hero=document.querySelector('.hero'),medal=document.querySelector('.medal img');
if(hero&&medal){const c=()=>{const h=hero.getBoundingClientRect(),m=medal.getBoundingClientRect();hero.style.setProperty('--ry',(m.top+m.height/2-h.top)+'px')};c();addEventListener('resize',c);addEventListener('load',c)}

window.DECO={M,S,card,add,showProduct,money,CAT,FL,CORNERS,watch};
renderCart();watch();
})();
