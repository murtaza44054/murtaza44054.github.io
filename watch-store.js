/* Watch Store + CRM shared data layer.
   Static version: localStorage (same browser/device).
   Real multi-device live: replace these functions with backend API calls — see SETUP-GUIDE.md */
const LS_PRODUCTS='watchstore_products_v1', LS_ORDERS='watchstore_orders_v1', LS_SETTINGS='watchstore_settings_v1', LS_CART='watchstore_cart_v1';
const SAMPLE_PRODUCTS=[
 {id:'p1',name:'Aurum Chronograph Gold',brand:'Sample Brand',category:'Luxury',price:12999,oldPrice:18999,rating:4.9,reviews:214,stock:18,color:'#c9a227',dial:'#17130a',strap:'Gold stainless steel',caseSize:'42mm',movement:'Quartz chronograph',water:'5 ATM',desc:'Premium gold chronograph watch for men. Sample product — client ki real product se replace karein.',img:'',badge:'Bestseller'},
 {id:'p2',name:'Noir Minimal Black',brand:'Sample Brand',category:'Men',price:6499,oldPrice:9999,rating:4.8,reviews:167,stock:32,color:'#222',dial:'#0d0d0f',strap:'Black leather',caseSize:'40mm',movement:'Japanese quartz',water:'3 ATM',desc:'Clean minimalist black dial watch, office aur daily wear ke liye.',img:'',badge:'New'},
 {id:'p3',name:'Rose Elegance Women',brand:'Sample Brand',category:'Women',price:7999,oldPrice:11999,rating:4.9,reviews:142,stock:21,color:'#d8a7a0',dial:'#fff7f2',strap:'Rose gold mesh',caseSize:'34mm',movement:'Quartz',water:'3 ATM',desc:'Elegant rose gold women watch, gift ke liye perfect.',img:'',badge:'Gift Pick'},
 {id:'p4',name:'Velocity Sports Chrono',brand:'Sample Brand',category:'Sports',price:8999,oldPrice:13499,rating:4.7,reviews:98,stock:27,color:'#2563eb',dial:'#0b1d3a',strap:'Blue silicone',caseSize:'45mm',movement:'Quartz chronograph',water:'10 ATM',desc:'Rugged sports watch, water resistant, stopwatch dials.',img:'',badge:''},
 {id:'p5',name:'Pulse Smart Watch Pro',brand:'Sample Brand',category:'Smart',price:10999,oldPrice:16999,rating:4.8,reviews:326,stock:40,color:'#111827',dial:'#05070d',strap:'Black silicone',caseSize:'46mm',movement:'Smart / AMOLED',water:'IP68',desc:'AMOLED display, Bluetooth calling, heart-rate aur SpO2 tracking.',img:'',badge:'Trending'},
 {id:'p6',name:'Heritage Leather Classic',brand:'Sample Brand',category:'Men',price:7499,oldPrice:10999,rating:4.8,reviews:121,stock:15,color:'#8b5a2b',dial:'#f5ecd7',strap:'Brown genuine leather',caseSize:'41mm',movement:'Quartz',water:'3 ATM',desc:'Classic heritage design, brown leather strap, formal look.',img:'',badge:''},
 {id:'p7',name:'Crystal Pearl Women',brand:'Sample Brand',category:'Women',price:9499,oldPrice:14999,rating:4.9,reviews:88,stock:12,color:'#c0c7d1',dial:'#ffffff',strap:'Silver steel',caseSize:'32mm',movement:'Quartz',water:'3 ATM',desc:'Crystal bezel aur pearl dial — premium women collection.',img:'',badge:'Premium'},
 {id:'p8',name:'Royal Automatic Skeleton',brand:'Sample Brand',category:'Luxury',price:24999,oldPrice:34999,rating:5.0,reviews:64,stock:7,color:'#b08d3e',dial:'#101828',strap:'Steel bracelet',caseSize:'43mm',movement:'Automatic skeleton',water:'5 ATM',desc:'Skeleton automatic movement, see-through dial, luxury finish.',img:'',badge:'Limited'},
 {id:'p9',name:'Trail Runner Digital',brand:'Sample Brand',category:'Sports',price:4999,oldPrice:7999,rating:4.6,reviews:203,stock:55,color:'#16a34a',dial:'#07130b',strap:'Green resin',caseSize:'48mm',movement:'Digital',water:'10 ATM',desc:'Digital sports watch, alarm, stopwatch, backlight.',img:'',badge:'Value'},
 {id:'p10',name:'FitBand Smart Lite',brand:'Sample Brand',category:'Smart',price:5999,oldPrice:9499,rating:4.7,reviews:411,stock:63,color:'#7c3aed',dial:'#120826',strap:'Purple silicone',caseSize:'42mm',movement:'Smart',water:'IP67',desc:'Fitness tracking, sleep monitor, 10-day battery.',img:'',badge:''},
 {id:'p11',name:'Midnight Steel Men',brand:'Sample Brand',category:'Men',price:9999,oldPrice:14999,rating:4.8,reviews:176,stock:24,color:'#334155',dial:'#0f172a',strap:'Gunmetal steel',caseSize:'42mm',movement:'Quartz',water:'5 ATM',desc:'Midnight blue dial, gunmetal bracelet, bold modern look.',img:'',badge:''},
 {id:'p12',name:'Golden Hour Women',brand:'Sample Brand',category:'Women',price:6999,oldPrice:10499,rating:4.8,reviews:109,stock:19,color:'#e3b341',dial:'#fff8e6',strap:'Gold mesh',caseSize:'36mm',movement:'Quartz',water:'3 ATM',desc:'Warm gold mesh strap women watch, daily elegance.',img:'',badge:''}
];
function loadJSON(k,f){try{const v=localStorage.getItem(k);return v?JSON.parse(v):f}catch(e){return f}}
function saveJSON(k,v){localStorage.setItem(k,JSON.stringify(v))}
function getProducts(){let p=loadJSON(LS_PRODUCTS,null);if(!p||!p.length){p=SAMPLE_PRODUCTS;saveJSON(LS_PRODUCTS,p)}return p}
function setProducts(p){saveJSON(LS_PRODUCTS,p)}
function getOrders(){return loadJSON(LS_ORDERS,[])}
function setOrders(o){saveJSON(LS_ORDERS,o)}
const DEFAULT_SETTINGS={brand:'TIMEHAUS',logoText:'TIMEHAUS',tagline:'Premium Watches • Pakistan',
 announcementOn:true,announcementText:'FREE nationwide delivery on orders over Rs 10,000  •  Cash on Delivery across Pakistan',
 heroHeading:'Buy Watches Online in Pakistan',
 heroSub:"Men's, women's, luxury, sports and smart watches — premium quality, honest prices, and cash on delivery to your doorstep anywhere in Pakistan.",
 heroButton:'Shop Watches',bgColor:'#faf7ef',accentColor:'#c9a227',headerColor:'#0b0b0d',bgImg:'',heroImg:'',
 whatsapp:'923000000000',deliveryFee:250,freeAbove:10000,
 shopHeading:'Best-Selling Watches in Pakistan',
 whyHeading:'Why Buy Your Watch From Us?',
 whyText:'A watch is a trust purchase. We remove every doubt before you order.',
 footerText:'Premium watches online in Pakistan. Men, women, luxury, sports & smart watches with cash on delivery.',
 contactEmail:'',contactPhone:'',contactAddress:'Delivery: All Pakistan',
 categories:'Men, Women, Luxury, Sports, Smart'};
function getSettings(){return Object.assign({},DEFAULT_SETTINGS,loadJSON(LS_SETTINGS,{}))}
function getCategories(){const c=String(getSettings().categories||'').split(',').map(x=>x.trim()).filter(Boolean);return c.length?[...new Set(c)]:['Men','Women','Luxury','Sports','Smart']}
function setSettings(s){saveJSON(LS_SETTINGS,s)}
function fmt(n){return 'Rs '+Number(n||0).toLocaleString('en-PK')}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function watchVisual(p,size){size=size||150;if(p.img)return `<img src="${esc(p.img)}" alt="${esc(p.name)} buy online in Pakistan" loading="lazy" style="width:100%;height:100%;object-fit:cover">`;
 const smart=p.category==='Smart';
 return `<svg viewBox="0 0 200 240" width="${size}" height="${size*1.2}" role="img" aria-label="${esc(p.name)}"><rect x="78" y="0" width="44" height="240" rx="14" fill="${p.color}" opacity=".9"/><rect x="78" y="0" width="44" height="240" rx="14" fill="url(#g)"/><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs>${smart?`<rect x="42" y="52" width="116" height="136" rx="30" fill="#0a0a0c" stroke="${p.color}" stroke-width="5"/><rect x="54" y="64" width="92" height="112" rx="20" fill="${p.dial}"/><text x="100" y="118" text-anchor="middle" fill="#fff" font-size="30" font-weight="700" font-family="Arial">10:10</text><text x="100" y="142" text-anchor="middle" fill="${p.color}" font-size="11" font-family="Arial">♥ 72 BPM</text>`:`<circle cx="100" cy="120" r="66" fill="${p.color}"/><circle cx="100" cy="120" r="57" fill="${p.dial}"/>${[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>{const r1=46,r2=52,x1=100+r1*Math.sin(a*Math.PI/180),y1=120-r1*Math.cos(a*Math.PI/180),x2=100+r2*Math.sin(a*Math.PI/180),y2=120-r2*Math.cos(a*Math.PI/180);return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${p.color}" stroke-width="3"/>`}).join('')}<line x1="100" y1="120" x2="100" y2="84" stroke="${p.color}" stroke-width="5" stroke-linecap="round"/><line x1="100" y1="120" x2="128" y2="132" stroke="${p.color}" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="120" r="5" fill="${p.color}"/><rect x="164" y="112" width="9" height="16" rx="3" fill="${p.color}"/>`}</svg>`}
