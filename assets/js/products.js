/* LED Center catalogue: prices from the store's own site (before VAT). */
window.CATS = {
  strip:   { name: 'פסי לד',            desc: 'פסי לד בעוצמות שונות, מ-4.8 עד 28 וואט.' },
  profile: { name: 'פרופילי אלומיניום', desc: 'גלויים, שקועים, פינתיים וגמישים. כל הפרופילים מגיעים עם כיסוי פוליקרבונט.' },
  acc:     { name: 'שנאים ואביזרים',    desc: 'שנאי Mean Well, אמצעי תליה, דבקי 3M ונורות Duracell.' }
};

window.PRODUCTS = [
  // strips: w = watt, d = led density (visual), k = light colour
  { id:'strip-4-8',   cat:'strip', name:'פס לד 4.8 וואט',          price:55,     w:4.8,  d:12, k:'warm', photo:'s-48',  spec:'אור רך לתאורה סמויה ולהדגשה', use:['ארונות','מדפים','תאורה סמויה'] },
  { id:'strip-9-6',   cat:'strip', name:'פס לד 9.6 וואט',          price:70,     w:9.6,  d:16, k:'warm', photo:'s-96',  spec:'לתאורת ארונות, מדפים ונישות', use:['מטבחים','נישות','מדפים'] },
  { id:'strip-14-4',  cat:'strip', name:'פס לד 14.4 וואט',         price:86.8,   w:14.4, d:20, k:'warm', photo:'s-144', spec:'עוצמה בינונית לתאורה כללית', use:['תקרות','קורניזים','מטבחים'] },
  { id:'strip-14-4-180', cat:'strip', name:'פס לד 14.4 וואט, 180 לדים', price:125.44, w:14.4, d:30, k:'neutral', photo:'s-144b', tag:'קו אחיד', spec:'צפיפות לדים גבוהה לקו אור רציף בלי נקודות', use:['פרופילים גלויים','קווי אור'] },
  { id:'strip-19-2',  cat:'strip', name:'פס לד 19.2 וואט',         price:149,    w:19.2, d:24, k:'neutral', photo:'s-192', spec:'עוצמה גבוהה לתאורה ראשית', use:['תאורה ראשית','משרדים'] },
  { id:'strip-s-type',cat:'strip', name:'פס לד S TYPE',            price:105,    w:null, d:14, k:'warm', photo:'s-stype', s:true, spec:'פס מתכופף לצדדים, לעיקולים ולאותיות', use:['שילוט','עיקולים','אותיות'] },
  { id:'strip-28-samsung', cat:'strip', name:'פס לד 28 וואט Samsung', price:172.5, w:28, d:34, k:'cool', photo:'s-28', tag:'הכי חזק', spec:"צ'יפים של Samsung, העוצמה הגבוהה בקולקציה", use:['תאורה ראשית','חללים גבוהים'] },

  // profiles: shape drives the drawing
  { id:'profile-7',       cat:'profile', name:'פרופיל 7',            price:80,  shape:'u',      photo:'f-7',      spec:'פרופיל גלוי להרכבה על משטח' },
  { id:'profile-7-rec',   cat:'profile', name:'פרופיל 7 שקוע',       price:50,  shape:'rec',    photo:'f-7r',     spec:'פרופיל שקוע עם שוליים, לגבס ולעץ' },
  { id:'profile-11-rec',  cat:'profile', name:'פרופיל 11 שקוע',      price:50,  shape:'rec2',   photo:'f-11r',    spec:'פרופיל שקוע רחב יותר' },
  { id:'profile-15',      cat:'profile', name:'פרופיל 15',           price:50,  shape:'u2',     photo:'f-15',     spec:'פרופיל גלוי רחב' },
  { id:'profile-15-rec',  cat:'profile', name:'פרופיל 15 שקוע',      price:50,  shape:'rec3',   photo:'f-15r',    spec:'פרופיל שקוע רחב עם שוליים' },
  { id:'profile-corner',  cat:'profile', name:'פרופיל משולש / פינה', price:80,  shape:'corner', photo:'f-corner', spec:'להתקנה בפינה, מאיר באלכסון' },
  { id:'profile-3010',    cat:'profile', name:'פרופיל 3010',         price:90,  shape:'deep',   photo:'f-3010',   spec:'פרופיל עמוק לפיזור אור אחיד' },
  { id:'profile-skinny-40', cat:'profile', name:'פרופיל סקיני 40',   price:110, shape:'skinny', photo:'f-sk40',   spec:'קו אור דק ונקי' },
  { id:'profile-3939',    cat:'profile', name:'פרופיל 3939',         price:110, shape:'square', photo:'f-3939',   spec:'פרופיל מרובע לתלייה או להצמדה' },
  { id:'profile-mini-60', cat:'profile', name:'פרופיל מיני סקיני 60', price:110, shape:'skinny2', photo:'f-mini60', spec:'קו אור רחב בפרופיל נמוך' },
  { id:'profile-skinny-60', cat:'profile', name:'פרופיל סקיני 60',   price:110, shape:'skinny3', photo:'f-sk60',   spec:'קו אור רחב ואחיד' },
  { id:'profile-6070',    cat:'profile', name:'פרופיל 6070',         price:160, shape:'big',    photo:'f-6070',   spec:'פרופיל גדול לגופי תאורה תלויים' },
  { id:'profile-din',     cat:'profile', name:'פרופיל פס דין',       price:195, shape:'din',    photo:'f-din',    spec:'פרופיל מקצועי בגודל פס דין' },
  { id:'profile-flex',    cat:'profile', name:'פרופיל תאורה גמיש',   price:140, shape:'flex',   photo:'f-flex',   tag:'גמיש', spec:'מתכופף לקירות ולקורות מעוגלים' },
  { id:'profile-nero-15', cat:'profile', name:'פרופיל נרו 15',       price:110, shape:'nero',   photo:'f-nero',   spec:'פרופיל מעוצב לתאורה דקורטיבית' },

  // accessories
  { id:'clip-steel',  cat:'acc', name:'קליפס נירוסטה לפרופיל שקוע', price:25, kind:'clip',   photo:'a-clip',     spec:'לקיבוע פרופיל שקוע בלי ברגים' },
  { id:'hanging-set', cat:'acc', name:'סט תליה לגוף תאורה',        price:65, kind:'hang',   photo:'a-set',      spec:'כבלי פלדה, מחברים ותפסנים' },
  { id:'driver',      cat:'acc', name:'שנאי Mean Well',            price:null, kind:'driver', photo:'c-drivers', brand:'Mean Well', spec:'לפי ההספק של הפסים. מחשבון השנאי יעזור לבחור' },
  { id:'tape-3m',     cat:'acc', name:'דבק דו-צדדי 3M VHB',        price:null, kind:'tape',   photo:'c-adhesive', brand:'3M', spec:'להדבקה חזקה של פסים ופרופילים' },
  { id:'bulb',        cat:'acc', name:'נורות לד Duracell',         price:null, kind:'bulb',   photo:'c-bulbs',    brand:'Duracell', spec:'נורות E27 ו-GU10 במגוון עוצמות' }
];

/* ---------- product drawings: one studio style for the whole catalogue ---------- */
(function(){
  const BG='#f2f2f0', L='#2b3036', AL='#c9cfd5', ALD='#9aa3ac', DIF='#f6f7f8';
  const glowC={warm:'#ffc56b',neutral:'#ffe2a8',cool:'#e8f1ff'};
  const chip={warm:'#ffd88a',neutral:'#fff0c4',cool:'#f4f8ff'};
  let n=0;
  const wrap=(inner,defs='')=>`<svg viewBox="0 0 400 400" role="img" aria-hidden="true"><defs>${defs}</defs><rect width="400" height="400" fill="${BG}"/>${inner}</svg>`;
  function strip(p){
    const id='g'+(n++), k=p.k||'warm', count=p.d;
    const defs=`<radialGradient id="${id}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${glowC[k]}" stop-opacity=".75"/><stop offset="1" stop-color="${glowC[k]}" stop-opacity="0"/></radialGradient>`;
    let s=`<ellipse cx="200" cy="232" rx="185" ry="60" fill="url(#${id})"/>`;
    // reel
    s+=`<circle cx="296" cy="150" r="78" fill="#20252b"/><circle cx="296" cy="150" r="60" fill="none" stroke="#f1f3f5" stroke-width="10" opacity=".9"/><circle cx="296" cy="150" r="47" fill="none" stroke="#f1f3f5" stroke-width="7" opacity=".55"/><circle cx="296" cy="150" r="22" fill="${BG}"/><circle cx="296" cy="150" r="22" fill="none" stroke="#3a4148" stroke-width="3"/>`;
    // strip leaving the reel
    if(p.s){
      s+=`<path d="M232 196 L190 222 L150 196 L110 222 L70 196 L32 222" fill="none" stroke="#f4f6f8" stroke-width="16" stroke-linejoin="miter"/>`;
      [[190,222],[150,196],[110,222],[70,196]].forEach(([x,y])=>s+=`<rect x="${x-6}" y="${y-5}" width="12" height="10" rx="1" fill="${chip[k]}" stroke="#d9a441" stroke-width="1"/>`);
    }else{
      s+=`<rect x="24" y="214" width="282" height="20" fill="#f4f6f8" stroke="#cfd5db"/><path d="M270 214 Q300 210 296 228" fill="#f4f6f8"/>`;
      const step=270/count;
      for(let i=0;i<count;i++){const x=34+i*step; s+=`<rect x="${x.toFixed(1)}" y="218" width="${Math.max(4,step*.48).toFixed(1)}" height="12" rx="1" fill="${chip[k]}" stroke="#d9a441" stroke-width=".8"/>`}
    }
    if(p.w) s+=`<text x="40" y="320" font-family="Heebo,Arial" font-size="30" font-weight="600" fill="${L}" direction="ltr">${p.w}W</text>`;
    s+=`<text x="40" y="346" font-family="Heebo,Arial" font-size="14" fill="#6b737c" letter-spacing="2" direction="ltr">LED STRIP</text>`;
    return wrap(s,defs);
  }
  function diffuser(x,y,w,glow){return `<rect x="${x}" y="${y}" width="${w}" height="8" fill="${DIF}" stroke="#cfd5db"/>`+(glow?`<rect x="${x+4}" y="${y+1}" width="${w-8}" height="4" fill="#fff4d6"/>`:'')}
  const shapes={
    u:()=>`<path d="M150 170 V250 H250 V170" fill="none" stroke="${L}" stroke-width="6" stroke-linejoin="miter"/>`+diffuser(150,166,100,1)+`<rect x="170" y="236" width="60" height="8" fill="${L}"/>`,
    u2:()=>`<path d="M125 175 V245 H275 V175" fill="none" stroke="${L}" stroke-width="6"/>`+diffuser(125,171,150,1)+`<rect x="165" y="231" width="70" height="8" fill="${L}"/>`,
    rec:()=>`<path d="M110 170 H150 V250 H250 V170 H290" fill="none" stroke="${L}" stroke-width="6"/>`+diffuser(150,166,100,1)+`<rect x="170" y="236" width="60" height="8" fill="${L}"/>`,
    rec2:()=>`<path d="M100 165 H140 V255 H260 V165 H300" fill="none" stroke="${L}" stroke-width="6"/>`+diffuser(140,161,120,1)+`<rect x="170" y="241" width="60" height="8" fill="${L}"/>`,
    rec3:()=>`<path d="M85 170 H125 V245 H275 V170 H315" fill="none" stroke="${L}" stroke-width="6"/>`+diffuser(125,166,150,1)+`<rect x="165" y="231" width="70" height="8" fill="${L}"/>`,
    corner:()=>`<path d="M140 140 V260 H260 Z" fill="none" stroke="${L}" stroke-width="6" stroke-linejoin="miter"/><path d="M146 150 L250 254" stroke="${DIF}" stroke-width="10"/><path d="M152 162 L238 248" stroke="#fff4d6" stroke-width="4"/>`,
    deep:()=>`<path d="M160 130 V270 H240 V130" fill="none" stroke="${L}" stroke-width="6"/>`+diffuser(160,126,80,1)+`<rect x="176" y="256" width="48" height="8" fill="${L}"/><path d="M160 200 H240" stroke="${AL}" stroke-width="2" stroke-dasharray="6 6"/>`,
    skinny:()=>`<path d="M100 185 V230 H300 V185" fill="none" stroke="${L}" stroke-width="6"/>`+diffuser(100,181,200,1)+`<rect x="160" y="216" width="80" height="8" fill="${L}"/>`,
    skinny2:()=>`<path d="M80 190 V225 H320 V190" fill="none" stroke="${L}" stroke-width="6"/>`+diffuser(80,186,240,1)+`<rect x="160" y="211" width="80" height="8" fill="${L}"/>`,
    skinny3:()=>`<path d="M80 180 V235 H320 V180" fill="none" stroke="${L}" stroke-width="6"/>`+diffuser(80,176,240,1)+`<rect x="160" y="221" width="80" height="8" fill="${L}"/>`,
    square:()=>`<rect x="140" y="140" width="120" height="120" fill="none" stroke="${L}" stroke-width="6"/>`+diffuser(140,250,120,1)+`<rect x="170" y="232" width="60" height="8" fill="${L}"/><path d="M140 180 H260" stroke="${AL}" stroke-width="2"/>`,
    big:()=>`<path d="M110 140 V260 H290 V140 Z" fill="none" stroke="${L}" stroke-width="6"/>`+diffuser(110,256,180,1)+`<rect x="150" y="238" width="100" height="8" fill="${L}"/><path d="M110 175 H290" stroke="${AL}" stroke-width="2"/><path d="M200 100 V140" stroke="${ALD}" stroke-width="3"/>`,
    din:()=>`<path d="M120 150 H280 V250 H120 Z" fill="none" stroke="${L}" stroke-width="6"/><path d="M120 150 L100 150 M280 150 L300 150 M120 250 L100 250 M280 250 L300 250" stroke="${L}" stroke-width="6"/>`+diffuser(130,240,140,1)+`<path d="M140 190 H260 M140 205 H260" stroke="${AL}" stroke-width="2"/>`,
    flex:()=>`<path d="M80 250 Q200 120 320 250" fill="none" stroke="${L}" stroke-width="20"/><path d="M80 250 Q200 120 320 250" fill="none" stroke="${DIF}" stroke-width="10"/><path d="M84 249 Q200 124 316 249" fill="none" stroke="#fff4d6" stroke-width="4"/>`,
    nero:()=>`<path d="M150 160 Q150 250 200 250 Q250 250 250 160" fill="none" stroke="${L}" stroke-width="6"/>`+diffuser(150,156,100,1)+`<rect x="175" y="228" width="50" height="8" fill="${L}"/>`
  };
  function profile(p){
    const id='p'+(n++);
    const defs=`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4d6" stop-opacity=".85"/><stop offset="1" stop-color="#fff4d6" stop-opacity="0"/></linearGradient>`;
    let s=`<rect x="70" y="70" width="260" height="260" fill="none" stroke="#d6dbe0" stroke-dasharray="3 6"/>`;
    s+=(shapes[p.shape]||shapes.u)();
    s+=`<path d="M70 300 H330" stroke="#aab2ba" stroke-width="1.2"/><path d="M70 294 V306 M330 294 V306" stroke="#aab2ba" stroke-width="1.2"/>`;
    s+=`<text x="40" y="364" font-family="Heebo,Arial" font-size="14" fill="#6b737c" letter-spacing="2" direction="ltr">ALUMINIUM PROFILE</text>`;
    return wrap(s,defs);
  }
  const acc={
    clip:()=>`<path d="M150 150 H250 V170 H232 V240 L262 270 M150 150 V170 H168 V240 L138 270" fill="none" stroke="${L}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`,
    hang:()=>`<path d="M160 70 V250 M240 70 V250" stroke="${L}" stroke-width="3"/><rect x="146" y="60" width="28" height="14" fill="${L}"/><rect x="226" y="60" width="28" height="14" fill="${L}"/><rect x="150" y="244" width="20" height="26" rx="3" fill="${ALD}"/><rect x="230" y="244" width="20" height="26" rx="3" fill="${ALD}"/><rect x="110" y="270" width="180" height="22" fill="none" stroke="${L}" stroke-width="5"/><rect x="116" y="290" width="168" height="6" fill="#fff4d6"/>`,
    driver:()=>`<rect x="90" y="150" width="220" height="110" fill="#d7dce1" stroke="${L}" stroke-width="5"/>`+Array.from({length:9},(_,i)=>`<rect x="${112+i*20}" y="170" width="8" height="46" fill="${ALD}"/>`).join('')+`<rect x="110" y="228" width="80" height="18" fill="${L}"/><circle cx="270" cy="237" r="7" fill="#3dbb6c"/><text x="210" y="243" font-family="Heebo,Arial" font-size="13" fill="${L}" direction="ltr">PSU</text>`,
    tape:()=>`<circle cx="200" cy="200" r="100" fill="#d9dee3" stroke="${L}" stroke-width="5"/><circle cx="200" cy="200" r="52" fill="${BG}" stroke="${L}" stroke-width="5"/><circle cx="200" cy="200" r="78" fill="none" stroke="#c8102e" stroke-width="3" stroke-dasharray="4 8"/><path d="M290 240 L345 300" stroke="#d9dee3" stroke-width="22"/>`,
    bulb:()=>`<path d="M200 90 C140 90 120 140 140 180 C152 204 168 214 170 240 H230 C232 214 248 204 260 180 C280 140 260 90 200 90 Z" fill="#f7f8f9" stroke="${L}" stroke-width="5"/><path d="M172 252 H228 M174 268 H226 M180 284 H220" stroke="${L}" stroke-width="7" stroke-linecap="round"/><circle cx="200" cy="160" r="40" fill="#fff4d6" opacity=".8"/>`
  };
  window.drawProduct=function(p){
    if(p.cat==='strip') return strip(p);
    if(p.cat==='profile') return profile(p);
    return wrap(acc[p.kind]()+`<text x="40" y="364" font-family="Heebo,Arial" font-size="14" fill="#6b737c" letter-spacing="2" direction="ltr">ACCESSORY</text>`);
  };
})();

/* lookup, including drivers sized by the calculator (id "driver-150"), only in the sizes the calculator offers */
window.DRIVER_SIZES=[35,50,75,100,150,200,350];
window.findProduct=function(id){
  const p=PRODUCTS.find(x=>x.id===id); if(p) return p;
  const m=/^driver-(\d+)$/.exec(id);
  if(m&&DRIVER_SIZES.includes(+m[1])){const b=PRODUCTS.find(x=>x.id==='driver');return Object.assign({},b,{id,name:'שנאי Mean Well '+m[1]+'W',spec:'הספק '+m[1]+' וואט'})}
};

/* consumer price: Israeli law requires showing the total including VAT */
window.gross=n=>Math.round(n*118)/100;
window.fmt=n=>(Math.round(n*100)/100).toLocaleString('he-IL',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+' ₪';
/* how each price is counted: strips and profiles by the metre, accessories by the unit (as on the store's old site) */
window.unitOf=p=>p.unit||(p.cat==='acc'?'ליחידה':'למטר');

/* addresses, as the live host serves them (no ".html"): one page per product and per category.
   The pages themselves are written by tools/build-pages.mjs from this catalogue. */
window.SITE_URL='https://www.ledcenter.co.il/';
window.CAT_PAGES={strip:'led-strips',profile:'aluminum-profiles',acc:'drivers-accessories'};
window.productPath=p=>PRODUCTS.some(x=>x.id===p.id)?'product-'+p.id:'product?id='+encodeURIComponent(p.id);
/* the page a product belongs to: drivers sized by the calculator ("driver-150") share the driver's page */
window.productHome=p=>PRODUCTS.find(x=>x.id===p.id)||PRODUCTS.find(x=>x.id===p.id.replace(/-\d+$/,''))||p;

/* product card, shared by home, shop, category and product pages: text only, no picture */
/* the price list: each product is one row (name and line on one side, price and a round add button on the other),
   in two columns that read down, under a category heading. VAT is said once per list, beside the item count.
   The add button's last child is the hidden word that site.js swaps for "נוסף" while the button turns red. */
const PLUS='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>';
window.rowHTML=p=>`<li class="pl-row"><div><p class="pl-name"><a href="${productPath(p)}">${p.name}</a>${p.tag?`<span class="pl-tag">${p.tag}</span>`:''}</p><p class="pl-spec">${p.spec}</p></div>${p.price!=null?`<span class="pl-pr"><b class="num">${fmt(gross(p.price))}</b><small>${unitOf(p)}</small></span>`:`<span class="pl-pr pl-pr--ask"><b>מחיר לפי דגם</b><small>נשלח הצעה</small></span>`}<button class="add add--o" type="button" data-add="${p.id}" aria-label="הוספה לסל: ${p.name}">${PLUS}<span class="sr">הוספה</span></button></li>`;
window.rowsHTML=list=>`<ul class="pl-rows" role="list" style="--rows:${Math.ceil(list.length/2)}">${list.map(rowHTML).join('')}</ul>`;
window.groupHTML=(k,list,title)=>`<section class="pl-grp rv" aria-labelledby="g-${k}"><div class="pl-head"><div><h2 id="g-${k}">${title||CATS[k].name}</h2><p>${CATS[k].desc}</p></div><span class="pl-n">${list.length} פריטים · כולל מע״מ</span></div>${rowsHTML(list)}</section>`;

/* the product page, written the same way in the browser and by the build script */
window.productMeta=p=>{
  const home=productHome(p),url=SITE_URL+productPath(home);
  const desc=p.name+': '+p.spec+'. '+(p.price!=null?'מחיר '+fmt(gross(p.price))+' '+unitOf(p)+', כולל מע״מ. ':'')+'הזמנה בוואטסאפ ואיסוף מתלפיות, ירושלים.';
  /* structured data: the brand only where it is known (Mean Well, 3M, Duracell), not "LED Center" on everything */
  const ld={"@context":"https://schema.org","@type":"Product","name":p.name,"description":p.spec,"url":url,"sku":home.id,"image":SITE_URL+"assets/img/products/"+p.photo+".jpg"};
  if(p.brand) ld.brand={"@type":"Brand","name":p.brand};
  if(p.price!=null){
    ld.offers={"@type":"Offer","priceCurrency":"ILS","price":gross(p.price).toFixed(2),"availability":"https://schema.org/InStoreOnly","itemCondition":"https://schema.org/NewCondition","url":url,"seller":{"@type":"Organization","name":"לד סנטר"}};
    ld.offers.priceSpecification={"@type":"UnitPriceSpecification","price":gross(p.price).toFixed(2),"priceCurrency":"ILS","valueAddedTaxIncluded":true};
    if(unitOf(p)==='למטר') ld.offers.priceSpecification.referenceQuantity={"@type":"QuantitativeValue","value":1,"unitCode":"MTR"};
  }
  const crumbs={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
    {"@type":"ListItem","position":1,"name":"דף הבית","item":SITE_URL},
    {"@type":"ListItem","position":2,"name":CATS[p.cat].name,"item":SITE_URL+CAT_PAGES[p.cat]},
    {"@type":"ListItem","position":3,"name":p.name,"item":url}]};
  return {title:p.name+' | לד סנטר, ירושלים',desc,url,ld,crumbs};
};
window.pdHeadHTML=p=>`<p class="eyebrow">${CATS[p.cat].name}${p.tag?` · ${p.tag}`:''}</p><h1>${p.name}</h1><p class="lead">${p.spec}.</p>`;
window.pdBodyHTML=(p,wa,waIcon)=>{
  const specs=[['קטגוריה',CATS[p.cat].name]];
  if(p.brand) specs.push(['יצרן',p.brand]);
  if(p.w) specs.push(['הספק',p.w+' וואט למטר']);
  if(p.cat==='profile') specs.push(['חומר','אלומיניום'],['כיסוי','פוליקרבונט, כקליפס']);
  if(p.use) specs.push(['מתאים ל',p.use.join(', ')]);
  specs.push(['מחיר',p.price!=null?fmt(gross(p.price))+' '+unitOf(p)+', כולל מע״מ':'לפי דגם, נשלח הצעה'],['זמינות','איסוף מהחנות בתלפיות, בתיאום']);
  const tip=p.cat==='strip'?'כל פס צריך שנאי בהספק ובמתח מתאימים. <a href="calculator">המחשבון</a> יחשב בשבילך כמה וואט צריך.':p.cat==='profile'?'הפרופיל מגיע עם כיסוי פוליקרבונט. לפרופיל שקוע כדאי להוסיף <a href="product-clip-steel">קליפס נירוסטה</a>.':'לא בטוחים איזה דגם מתאים? <a href="contact">שאלו אותנו</a> ונחזור אליכם.';
  return `
  <div class="buybox">
    ${p.price!=null?`<div class="price"><b class="num">${fmt(gross(p.price))}</b><small>${unitOf(p)}, כולל מע״מ</small></div>`:`<div class="price price--ask"><b style="font-size:1.75rem">מחיר לפי דגם</b><small>נשלח הצעת מחיר בוואטסאפ</small></div>`}
    <div class="buy">
      <div class="qty"><button type="button" id="dec" aria-label="הפחתת כמות">−</button><span id="q" aria-live="polite" aria-label="כמות">1</span><button type="button" id="inc" aria-label="הוספת כמות">+</button></div>
      <button class="btn" type="button" id="buy">הוספה לסל</button>
      <a class="btn btn--wa" href="https://wa.me/${wa}?text=${encodeURIComponent('שלום, יש לי שאלה על '+p.name)}" target="_blank" rel="noopener">${waIcon}שאלה בוואטסאפ</a>
    </div>
    <p class="buybox__note">ההזמנה נשלחת ליהודה לאישור מלאי ומחיר. התשלום והאיסוף בחנות או במשלוח בתיאום.</p>
    <p class="tip">${tip}</p>
  </div>
  <dl class="specs">${specs.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
};
/* products that go together: a strip with a driver and profiles, a profile with strips (and the clip for a recessed one),
   an accessory with what it serves */
const PAIRS={
  driver:['strip-14-4','strip-9-6','strip-19-2','strip-28-samsung'],
  'clip-steel':['profile-7-rec','profile-11-rec','profile-15-rec','driver'],
  'tape-3m':['strip-9-6','strip-14-4','profile-7','profile-15'],
  'hanging-set':['profile-3939','profile-6070','profile-3010','driver'],
  bulb:['driver','tape-3m','hanging-set','clip-steel']
};
window.relatedHTML=p=>{
  const home=productHome(p);
  const ids=PAIRS[home.id]||(home.cat==='strip'?['driver','profile-7','profile-15',...PRODUCTS.filter(x=>x.cat==='strip').map(x=>x.id)]
    :home.cat==='profile'?['strip-14-4-180','strip-9-6',/-rec$/.test(home.id)?'clip-steel':'driver','driver',...PRODUCTS.filter(x=>x.cat==='profile').map(x=>x.id)]
    :PRODUCTS.filter(x=>x.cat==='acc').map(x=>x.id));
  return rowsHTML([...new Set(ids)].filter(id=>id!==home.id).map(id=>PRODUCTS.find(x=>x.id===id)).filter(Boolean).slice(0,4));
};

/* real Google reviews (5.0 from 7 reviews), word for word as on Google; only the spacing before punctuation is tidied.
   Checked against the Google listing on 29.11.2026. Do not edit the wording (Consumer Protection Authority, online reviews). */
window.REVIEWS=[
  {n:'שני פ.',  t:'שרות אדיב, מקצועי ומסור! מצאנו בחנות שנאי עבור מנורה שלא היה קיים בשום חנות חשמל, מומלץ בחום!!!'},
  {n:'אורלי א.',t:'שירות מקצועי ביותר. צוות יסודי ומקצועי. נתנו לנו הרבה טיפים חשובים. ממליצים בחום'},
  {n:'גל ב.',   t:'מוצרים איכותיים. שירות אדיב ומתחשב.'}
];
window.STARS='<span class="stars" role="img" aria-label="דירוג 5 מתוך 5">'+'<svg viewBox="0 0 20 20"><path d="M10 1.5l2.6 5.6 6 .7-4.5 4.1 1.2 6L10 15l-5.3 2.9 1.2-6L1.4 7.8l6-.7z"/></svg>'.repeat(5)+'</span>';
window.reviewHTML=r=>`<figure class="review rv">${STARS}<p>${r.t}</p><footer><span>${r.n}</span><span>ביקורת בגוגל</span></footer></figure>`;
/* clients (home and about). To show a logo, put the file in assets/img/clients/ and set logo:'name.png'. */
window.CLIENTS=[
  {n:'ארכה',logo:'erco.png'},{n:'בלורן',logo:'bluran.png'},{n:'מגדל המוזיאון'},{n:'קונלוג',logo:'conlog.svg',fx:'invert'},
  {n:'חשמל ישיר',logo:'yashir.png'},{n:'Great Shape',logo:'great-shape.png'},{n:'Global'},{n:'מעבדות רפא',logo:'rafa.jpg'},
  {n:'משף',logo:'mashaf.png'},{n:'שיא רהיט'},{n:'New Deli',logo:'newdeli.png'},{n:"IWO'S",logo:'iwos.png'}
];
/* the drifting clients row: the list twice, so the loop has no seam; the copy is hidden from screen readers */
window.clientsRow=el=>{
  const tile=(c,hide)=>`<div class="cl"${hide?' aria-hidden="true"':' role="listitem"'}>${c.logo?`<img class="${c.fx||''}" src="assets/img/clients/${c.logo}" alt="${hide?'':c.n}" loading="lazy" decoding="async">`:`<b class="${/[a-z]/i.test(c.n)?'lat':''}"><bdi>${c.n}</bdi></b><i></i>`}</div>`;
  el.innerHTML=`<div class="mrow" role="list" aria-label="רשימת לקוחות">${CLIENTS.map(c=>tile(c)).join('')}${CLIENTS.map(c=>tile(c,1)).join('')}</div>`;
};
/* the drifting reviews row (home and about): the reviews three times over, so the loop has no seam;
   the two copies are hidden from screen readers */
window.reviewsRow=el=>{
  const card=(r,hide)=>`<figure class="rcard"${hide?' aria-hidden="true"':''}>${STARS}<blockquote><p>${r.t}</p></blockquote><figcaption><span class="rcard__av" aria-hidden="true">${r.n.trim().charAt(0)}</span><span class="rcard__n">${r.n}</span><span class="rcard__g">ביקורת בגוגל</span></figcaption></figure>`;
  const set=hide=>REVIEWS.map(r=>card(r,hide)).join('');
  el.innerHTML=`<div class="rrow">${set(false)}${set(true)}${set(true)}</div>`;
};
