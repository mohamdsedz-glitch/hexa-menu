'use strict';
{
const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const PAGE=document.body.dataset.page,API='https://iwvdqszfpbxlqfvaqfmy.supabase.co',KEY='sb_publishable_KnINfUE-87pXPsB6UN84Vg_BwBrIyXu';
const uid=()=>'x'+Math.random().toString(36).slice(2,9);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const plus=(n,from)=>{const d=from?new Date(from+'T12:00'):new Date();d.setDate(d.getDate()+n);return iso(d)};
const left=c=>Math.round((new Date(c.exp+'T12:00')-new Date(plus(0)+'T12:00'))/864e5);
const FOOD={burger:['#f3e3c3','<path d="M20 52q0-28 40-28t40 28z" fill="#c96a1e"/><path d="M34 40l5-3M52 33l6-1M72 36l5 3" stroke="#ffe6b0" stroke-width="3" stroke-linecap="round"/><path d="M16 54q8 9 15 0t15 0 15 0 15 0 15 0 13 0v7H16z" fill="#4fa33a"/><rect x="20" y="61" width="80" height="12" rx="6" fill="#5a2614"/><path d="M22 75h76v6q0 12-12 12H34q-12 0-12-12z" fill="#c96a1e"/>'],
wrap:['#f3dcd0','<path d="M40 20q20-12 40 0l-10 82H50z" fill="#efc88b"/><path d="M40 21q20 16 40 0-6-14-20-14t-20 14z" fill="#8a3d1c"/><circle cx="52" cy="17" r="5" fill="#e8402c"/><circle cx="66" cy="15" r="5" fill="#5bab3c"/><path d="M44 54l32 0-6 50H50z" fill="#fff"/><path d="M44 54h32l-1 8H45z" fill="#e8402c"/>'],
coffee:['#d5e7e3','<ellipse cx="58" cy="96" rx="42" ry="7" fill="#7fb8b1"/><path d="M26 44h62v22q0 28-31 28T26 66z" fill="#fff"/><path d="M88 52q18 0 16 14t-20 14" fill="none" stroke="#fff" stroke-width="7"/><ellipse cx="57" cy="44" rx="31" ry="9" fill="#6b3a1e"/><path d="M57 50q-12-6-6-10 4-2 6 2 2-4 6-2 6 4-6 10z" fill="#f3d9b5"/>'],
juice:['#f6e7c4','<path d="M36 30h48l-6 72H42z" fill="#fff"/><path d="M38 44h44l-5 55H43z" fill="#ff8a1f"/><path d="M62 44L72 10h12" fill="none" stroke="#d6305a" stroke-width="5"/><circle cx="86" cy="36" r="15" fill="#ffb52e"/><circle cx="86" cy="36" r="11" fill="#ffd98a"/>'],
sweet:['#f0dfdc','<ellipse cx="60" cy="84" rx="46" ry="12" fill="#fff"/><path d="M24 58l40-22 34 22v18L64 88 24 76z" fill="#e8851c"/><path d="M24 58l40-22 34 22-34 14z" fill="#ffb347"/><path d="M24 67l40 13 34-13" stroke="#fff3d6" stroke-width="6" fill="none"/><circle cx="60" cy="54" r="4" fill="#5f9a35"/><circle cx="72" cy="58" r="4" fill="#5f9a35"/>'],
salad:['#dfead2','<circle cx="42" cy="46" r="17" fill="#4c9a35"/><circle cx="78" cy="44" r="18" fill="#6fbb48"/><circle cx="60" cy="38" r="17" fill="#5aaa3d"/><circle cx="50" cy="50" r="9" fill="#e23c2e"/><circle cx="74" cy="52" r="9" fill="#e23c2e"/><path d="M18 56h84q-2 40-42 40T18 56z" fill="#fff"/>']};
const pic=k=>!k?'':FOOD[k]?`<svg viewBox="-6 -10 132 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-200" y="-200" width="600" height="600" fill="${FOOD[k][0]}"/>${FOOD[k][1]}</svg>`:`<img src="${E(k)}" alt="">`;
const TH={list:['كروت','Cairo','<path d="M8 12h14v14H8zM8 32h14v14H8zM28 16h40M28 36h40" stroke="currentColor" stroke-width="4" fill="currentColor"/>'],cards:['شبكة صور','Cairo','<path d="M8 8h27v20H8zM41 8h27v20H41zM8 34h27v18H8zM41 34h27v18H41z" fill="currentColor"/>'],wide:['صور كبيرة','Cairo','<path d="M8 8h60v30H8z" fill="currentColor"/><path d="M8 46h38" stroke="currentColor" stroke-width="5"/>'],paper:['ورقي','El Messiri','<path d="M24 12h28" stroke="currentColor" stroke-width="5"/><path d="M8 26h60M8 37h60M8 48h60" stroke="currentColor" stroke-width="3" stroke-dasharray="3 4"/>']};
const PAL=[['#0e7a6e','#ffffff','#f2b84b'],['#7a2317','#fffaf4','#f0b429'],['#0a4743','#f1f8f6','#e0b252'],['#1b2135','#ffffff','#e98a3a'],['#27528c','#f5f9fd','#f2b84b'],['#2f5d3a','#f7faf4','#e3b04b'],['#8a5a2b','#fbf8f3','#d9a066'],['#8f3d22','#1b1d20','#c89b3c']];
const ICO=['🍽️','🌯','🥙','🍔','🍕','🍗','🥩','🥗','🍟','🍝','🍰','🍦','☕','🥤','🍹','💨'];
const I=(n,e,p,img,d,de)=>({id:uid(),n,e,p,img:img||'',on:true,d:d||'',de:de||''});
const C=(n,e,items,ic)=>({id:uid(),n,e,items,ic:ic||'🍽️'});
const EMP=()=>({wa:'',ph:'',map:'',fb:'',ig:''});
// what the database gives back is checked before it reaches the page
const hex=(v,d)=>/^#[0-9a-f]{6}$/i.test(v)?v:d,str=v=>typeof v==='string'?v:'',arr=v=>Array.isArray(v)?v:[],id=v=>/^\w{1,24}$/.test(v)?v:uid();
const KEYS=['th','p','b','a','logo','lp','ban','ct','news','newse','cats'],pack=c=>Object.fromEntries(KEYS.map(k=>[k,c[k]]));
const clean=d=>{d=d||{};const ct=EMP();for(const k in ct)ct[k]=str(d.ct?.[k]);return{th:Object.hasOwn(TH,d.th)?d.th:'list',p:hex(d.p,'#0e7a6e'),b:hex(d.b,'#ffffff'),a:hex(d.a,'#f2b84b'),logo:str(d.logo),lp:d.lp!==false,ban:arr(d.ban).filter(b=>b?.img).map(b=>({id:id(b.id),img:str(b.img)})),ct,news:str(d.news),newse:str(d.newse),cats:arr(d.cats).map(k=>({id:id(k.id),n:str(k.n),e:str(k.e),ic:str(k.ic)||'🍽️',items:arr(k.items).map(i=>({id:id(i.id),n:str(i.n),e:str(i.e),p:+i.p||0,img:str(i.img),on:i.on!==false,d:str(i.d),de:str(i.de)}))}))}};
const row=x=>({...clean(x.data),id:x.id,n:x.name,e:x.name_en,user:x.slug,mail:x.email||'',on:x.active,exp:x.expires,v:[0,0,0,0,0,0,0],fb:[]});
let db=[],sb,role='',ui={view:'login',id:'',tab:'look',lang:'ar',cat:'',q:'',f:'all',dlg:null,s:''},tmpImg='',undo=null,tt;
// saving: a moment after the last change, new pictures go to storage first and the menu keeps their links
let last='',timer,busy=false,state='';
const say=t=>{state=t;const e=$('sv');if(e)e.innerHTML=t==='bad'?'<button data-a="retry">ما انحفظ، جرّب مرة ثانية</button>':t==='wait'?'جارٍ الحفظ...':t==='ok'?ic('ok',16)+'محفوظ':''};
const snap=c=>JSON.stringify([c.n,c.e,pack(c)]);
const save=()=>{if(role!=='client'||!cur()||snap(cur())===last)return;say('wait');clearTimeout(timer);timer=setTimeout(push,700)};
async function store(c,u){const b=await(await fetch(u)).blob(),f=`${c.id}/${uid()}${Date.now().toString(36)}.${b.type==='image/png'?'png':'jpg'}`,{error}=await sb.storage.from('menu').upload(f,b,{contentType:b.type,cacheControl:'31536000'});if(error)throw error;return sb.storage.from('menu').getPublicUrl(f).data.publicUrl}
async function push(){if(busy){timer=setTimeout(push,500);return}busy=true;
 try{const c=cur();for(const[o,k]of[[c,'logo'],...c.ban.map(b=>[b,'img']),...c.cats.flatMap(q=>q.items.map(i=>[i,'img']))])if(o[k].startsWith('data:')){const d=o[k],u=await store(c,d);if(o[k]===d)o[k]=u}
  const now=cur(),s=snap(now);if(s.includes('"data:image')){timer=setTimeout(push,100);return}
  const{error}=await sb.from('clients').update({name:now.n,name_en:now.e,data:pack(now)}).eq('id',now.id);if(error)throw error;last=s;say('ok');if(snap(cur())!==last)save()}
 catch(e){console.error(e);say('bad')}finally{busy=false}}
addEventListener('beforeunload',e=>{if(role==='client'&&cur()&&snap(cur())!==last)e.preventDefault()});
const cur=()=>db.find(c=>c.id===ui.id)||db[0];
const st=c=>!c.on?['bad','موقوف','off']:left(c)<0?['bad','الاشتراك منتهي','end']:left(c)<=14?['warn','قرب ينتهي','soon']:['ok','فعّال','ok'];
const lum=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const on=h=>ratio(h,'#ffffff')>=ratio(h,'#1a1216')?'#ffffff':'#1a1216';
const logo=(c,plain)=>`<span class="logo" ${plain?'':`style="background:${E(c.p)};color:${on(c.p)}"`}>${c.logo?`<img src="${E(c.logo)}" alt="">`:E(c.n.replace(/^(مطعم|قهوة|حلويات|برجر|كافيه|مقهى)\s+(ال)?/,'')[0]||c.n[0])}</span>`;
const sum=a=>a.reduce((x,y)=>x+y,0),money=(p,l)=>Number(p).toFixed(2)+(l==='en'?' JD':' د.أ');
const toast=(t,u)=>{undo=u||null;$('toast').innerHTML=`<span>${E(t)}</span>${u?'<button data-a="undo">تراجع</button>':''}`;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,6000)};

const SV=(p,z=26)=>`<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={wa:['واتساب','WhatsApp','<path d="M3.5 20.5l1.3-4.4a8.5 8.5 0 1 1 3.3 3.2z"/><path d="M9 8.5c-.6 2.800 3 6.500 6 6.500l1-1.700-2-1.100-1 .8c-1-.4-1.700-1.200-2.100-2.100l.8-.9-1-2z" fill="currentColor" stroke="none"/>'],ph:['الهاتف','Phone','<path d="M5 3h4l1.500 5-2.300 1.500a12 12 0 0 0 6.300 6.300L16 13.500l5 1.500v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>'],map:['الموقع','Location','<path d="M12 21.500s7-6.500 7-11.500a7 7 0 0 0-14 0c0 5 7 11.500 7 11.500z"/><circle cx="12" cy="10" r="2.500"/>'],fb:['فيسبوك','Facebook','<path d="M17 3h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"/>'],ig:['إنستغرام','Instagram','<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.300" cy="6.700" r=".6" fill="currentColor"/>']};
const dig=s=>{let d=String(s).replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/\D/g,'').replace(/^00/,'');return d.startsWith('0')?'962'+d.slice(1):d};
const url=(k,v)=>k==='wa'?'https://wa.me/'+dig(v):/^https?:\/\//i.test(v)?v:'https://'+(k==='ig'&&!v.includes('/')&&!/instagram/i.test(v)?'instagram.com/'+v.replace('@',''):v);
const bar=(c,T)=>{const h=Object.entries(IC).filter(([k])=>c.ct[k]).map(([k,i])=>{const l=T?i[1]:i[0];return k==='ph'?`<button data-a="tel" aria-label="${l}">${SV(i[2])}</button>`:`<a href="${E(url(k,c.ct[k]))}" target="_blank" rel="noopener" aria-label="${l}">${SV(i[2])}</a>`}).join('');return h?`<nav class="mb">${h}</nav>`:''};
const banner=(b,T)=>b.img?`<img src="${E(b.img)}" alt="">`:`<div class="bs"><b>${E(T&&b.e||b.t)}</b><svg viewBox="-6 -4 132 116" aria-hidden="true">${FOOD[b.k]?.[1]||''}</svg></div>`;
const vars=c=>`--p:${E(c.p)};--b:${E(c.b)};--a:${E(c.a)};--t:${on(c.b)};--pt:${on(c.p)};--at:${on(c.a)};--h:${ratio(c.p,c.b)>=4?E(c.p):on(c.b)};--f:'${TH[c.th][1]}',Tahoma,sans-serif`;
const cnt=(n,T)=>T?n+(n===1?' item':' items'):n===1?'صنف واحد':n===2?'صنفين':n+(n<11?' أصناف':' صنف');
const vis=c=>c.cats.map(k=>({...k,items:k.items.filter(i=>i.on)})).filter(k=>k.items.length);
function list(c){const T=ui.lang==='en',nm=x=>E(T&&x.e?x.e:x.n),q=ui.s.trim().toLowerCase();
 const cs=vis(c).filter(k=>q||!ui.cat||k.id===ui.cat).map(k=>({...k,items:k.items.filter(i=>!q||[i.n,i.e,i.d,i.de].join(' ').toLowerCase().includes(q))})).filter(k=>k.items.length);
 return cs.map(k=>`<section><div class="sh"><h3>${nm(k)}</h3><small>${cnt(k.items.length,T)}</small></div><div class="ls">${k.items.map(i=>{const d=T&&i.de||i.d;return`<article class="mi ${i.img?'wi':''}">${i.img?`<div class="ph">${pic(i.img)}</div>`:c.lp?`<div class="ph">${logo(c,1)}</div>`:''}<div class="n"><b>${nm(i)}</b>${d?`<small>${E(d)}</small>`:''}</div><span class="pr">${Number(i.p).toFixed(2)} <i>${T?'JD':'د.أ'}</i></span></article>`}).join('')}</div></section>`).join('')||`<div class="closed"><p>${q?(T?'No items match your search.':'ما لقينا صنف بهالاسم.'):(T?'No items yet.':'لسا ما في أصناف.')}</p></div>`}
function menu(c){
 const l=ui.lang,T=l==='en',nm=x=>E(T&&x.e?x.e:x.n),s=st(c)[2];
 if(PAGE==='menu'&&(s==='off'||s==='end'))return`<div class="menu" style="${vars(c)}"><div class="closed" style="flex:1"><h2>${nm(c)}</h2><p>${T?'This menu is not available right now.':'المنيو غير متاح حالياً.'}</p></div></div>`;
 const cs=vis(c),tot=cs.reduce((a,k)=>a+k.items.length,0);if(!cs.some(k=>k.id===ui.cat))ui.cat='';
 const cb=(id,ic,n,x)=>`<button data-a="cat" data-i="${id}" aria-pressed="${ui.cat===id}"><span aria-hidden="true">${ic}</span>${n}<small>${x}</small></button>`;
 return`<div class="menu t-${c.th}" dir="${T?'ltr':'rtl'}" lang="${l}" style="${vars(c)}"><div class="mh">${logo(c,1)}<strong>${nm(c)}</strong>${c.news?`<button class="fill bell" data-a="news" aria-label="${T?'News':'إعلانات المطعم'}">${SV('<path d="M6 10a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6zM10 20h4"/>')}</button>`:''}<button class="lg" data-a="lang" aria-label="${T?'العربية':'English'}">${T?'ع':'EN'}</button></div>
 ${c.ban.length?`<div class="bw"><div class="ban" tabindex="0" role="region" aria-label="${T?'Offers':'العروض'}">${c.ban.map(b=>banner(b,T)).join('')}</div>${c.ban.length>1?`<div class="dots">${c.ban.map((b,i)=>`<i class="${i?'':'o'}"></i>`).join('')}</div>`:''}</div>`:''}
 <div class="sb"><div class="row sp"><h2>${T?'Our menu':'قائمة الطعام'}</h2><button data-a="fb">${T?'Feedback':'رأيك يهمّنا'}</button></div><label>${SV('<circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/>')}<input id="ms" type="search" placeholder="${T?'Search for an item...':'ابحث عن صنف...'}" aria-label="${T?'Search':'بحث'}" value="${E(ui.s)}"></label></div>
 ${tot?`<div class="cats">${cb('','🍽️',T?'All':'الكل',tot)}${cs.map(k=>cb(k.id,E(k.ic),nm(k),k.items.length)).join('')}</div>`:''}<div id="ml">${list(c)}</div>${bar(c,T)}</div>`}

const G={link:'<path d="M10 14a4.500 4.500 0 0 0 6.400 0l3-3A4.500 4.500 0 0 0 13 4.600l-1.200 1.200M14 10a4.500 4.500 0 0 0-6.400 0l-3 3A4.500 4.500 0 0 0 11 19.400l1.200-1.200"/>',renew:'<path d="M20 11a8 8 0 0 0-14.500-4L4 8.500M4 4v4.500h4.500M4 13a8 8 0 0 0 14.500 4l1.500-1.500M20 20v-4.500h-4.500"/>',edit:'<path d="M4 20h4L19 9a2.800 2.800 0 0 0-4-4L4 16zM13.500 6.500l4 4"/>',key:'<circle cx="8" cy="15" r="4.500"/><path d="M11.200 11.800L20 3M16 7l3 3"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/>',out:'<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 8l-4 4 4 4M6 12h9"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',cam:'<path d="M4 8h3.500L9 5.500h6L16.500 8H20a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.500"/>',crop:'<path d="M6 2v14a2 2 0 0 0 2 2h14M2 6h14a2 2 0 0 1 2 2v14"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2.500"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',save:'<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>',ok:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',users:'<circle cx="9" cy="8.500" r="3.500"/><path d="M2.500 19.500c.6-3.300 3-5 6.500-5s5.900 1.700 6.500 5M16 5.300a3.500 3.500 0 0 1 0 6.400M18 14.800c2 .7 3.200 2.300 3.500 4.700"/>',chart:'<path d="M5 20v-7M12 20V5M19 20v-11"/>',clock:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>',eye:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',go:'<path d="M14.500 6l-6 6 6 6"/>',sort:'<path d="M8 4v16M4.500 7.500L8 4l3.500 3.500M16 20V4M12.500 16.500L16 20l3.500-3.500"/>'};
const ic=(n,z=22)=>SV(G[n],z);
const FL=[['all','الكل'],['ok','فعّال'],['soon','قرب ينتهي'],['end','منتهي'],['off','موقوف']];
const chips=()=>FL.map(o=>{const n=o[0]==='all'?db.length:db.filter(c=>st(c)[2]===o[0]).length;return`<button data-a="flt" data-v="${o[0]}" aria-pressed="${ui.f===o[0]}">${o[1]}<span>${n}</span></button>`}).join('');
const clients=()=>{const r=db.filter(c=>(ui.f==='all'||st(c)[2]===ui.f)&&(c.n+' '+c.e+' '+c.user).toLowerCase().includes(ui.q.trim().toLowerCase()));
 return r.map(c=>{const s=st(c),d=left(c),mx=Math.max(...c.v,1);return`<article class="card cc"><div class="hd">${logo(c)}<div class="tx"><h3>${E(c.n)}</h3><p><span class="pill ${s[0]}">${s[2]==='end'?'منتهي':s[1]}</span>${d<0?`انتهى قبل ${-d} يوم`:`باقي ${d} يوم`}</p></div><button class="sw" role="switch" aria-checked="${c.on}" aria-label="تفعيل ${E(c.n)}" data-a="toggle" data-i="${c.id}"></button></div>
 <div class="vs"><div><b>${sum(c.v)}</b><span>زيارة آخر 7 أيام</span></div><div class="days" aria-hidden="true">${c.v.map(v=>`<i style="height:${v/mx*100}%"></i>`).join('')}</div></div>
 <div class="a4">${[['link','الرابط'],['renew','تجديد'],['edit','البيانات'],['reset','الدخول','key']].map(b=>`<button data-a="${b[0]}" data-i="${c.id}">${ic(b[2]||b[0])}${b[1]}</button>`).join('')}</div></article>`}).join('')||`<div class="card empty">${ic('users',38)}<p>${db.length?'ما في عملاء بهاي المواصفات. غيّر البحث أو الفلتر.':'لسا ما في عملاء. اضغط «عميل جديد» لتبلّش.'}</p></div>`};
const kpi=(i,n,t)=>`<div class="card k">${ic(i,24)}<b>${n}</b><span>${t}</span></div>`;

const TABS=[['look','المظهر','<path d="M12 3a9 9 0 1 0 0 18c1.600 0 2.200-1.100 1.800-2.300-.5-1.500.4-2.700 2-2.700H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10z"/><circle cx="7.500" cy="12" r="1" fill="currentColor"/><circle cx="10" cy="7.800" r="1" fill="currentColor"/><circle cx="15" cy="7.800" r="1" fill="currentColor"/>'],
['items','المنتجات','<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21v-7M17 14c-2.500 0-3.500-2-3.500-5s1.500-6 3.500-6z"/>'],
['info','التواصل','<path d="M20 4H4a1.500 1.500 0 0 0-1.500 1.500v10A1.500 1.500 0 0 0 4 17h3v4l5-4h8a1.500 1.500 0 0 0 1.500-1.500v-10A1.500 1.500 0 0 0 20 4z"/><path d="M8 10.500h.01M12 10.500h.01M16 10.500h.01" stroke-width="2.600"/>'],
['fbk','الآراء','<path d="M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z"/>']];
const V={
master:()=>`<div class="in pg"><div class="ks">${kpi('users',db.length,'عملاء')}${kpi('ok',db.filter(c=>['ok','soon'].includes(st(c)[2])).length,'منيو شغّال')}${kpi('clock',db.filter(c=>['soon','end'].includes(st(c)[2])).length,'بحاجة تجديد')}${kpi('chart',sum(db.flatMap(c=>c.v)),'زيارة آخر 7 أيام')}</div>
 <div class="tt"><h2>العملاء</h2><button class="b go" data-a="add">${ic('plus',20)}عميل جديد</button></div>
 <label class="find">${ic('search',20)}<input id="q" type="search" placeholder="ابحث باسم العميل" aria-label="بحث" value="${E(ui.q)}"></label>
 <div class="chips" id="flt" role="group" aria-label="الحالة">${chips()}</div>
 <div id="cls" class="cg">${clients()}</div></div>`,
admin:()=>{const c=cur(),s=st(c);return`<div class="in pg tabbed"><div class="card me"><div class="hd">${logo(c)}<div class="tx"><h2>${E(c.n)}</h2><p><span class="pill ${s[0]}">${s[2]==='end'?'منتهي':s[1]}</span>لغاية <bdi>${c.exp}</bdi></p></div></div>
 <div class="b2"><a class="b go" href="${E(link(c))}" target="_blank" rel="noopener">${ic('eye',20)}افتح المنيو</a><button class="b" data-a="link" data-i="${c.id}">${ic('link',20)}الرابط و QR</button></div>${s[2]==='off'||s[2]==='end'?'<p class="note">المنيو مش ظاهر للزبائن حالياً. تواصل مع Hexa menu لتفعيل الاشتراك.</p>':''}</div>
 <nav class="tb" aria-label="أقسام اللوحة">${TABS.map(t=>`<button data-a="tab" data-v="${t[0]}" aria-pressed="${ui.tab===t[0]}">${SV(t[2])}<span>${t[1]}</span>${t[0]==='fbk'&&c.fb.length?`<em>${c.fb.length}</em>`:''}</button>`).join('')}</nav>
 <div class="ad2 ${ui.tab}"><div>${({look,items,info,fbk}[ui.tab])(c)}</div><aside><h3 class="gt">معاينة مباشرة</h3><div class="phone" id="pv">${menu(c)}</div></aside></div></div>`},
menu:()=>`<div class="cust"><div class="phone" id="pv">${menu(cur())}</div></div>`,
none:()=>`<div class="in pg"><div class="card empty">${ic('users',38)}<h2>ما في مطعم مربوط بهالحساب</h2><p>إذا إنت صاحب مطعم، تواصل مع Hexa menu.</p></div></div>`,
login:()=>`<div class="in lg1"><form id="lf"><div class="mark">${SV(TABS[1][2],38)}</div><h2>${ui.first?'أول دخول للماستر':'أهلاً فيك'}</h2><p class="sub">${ui.first?'اختار كلمة سر، وبيوصلك إيميل تأكيد. افتحه وبعدها سجّل دخول.':'سجّل دخول لتدير المنيو'}</p>
 <div class="grp"><label class="f">الإيميل<input id="lu" type="email" name="username" dir="ltr" autocomplete="username" autocapitalize="off" spellcheck="false" required></label>
 <label class="f">كلمة السر<input id="lp" name="password" type="password" dir="ltr" autocomplete="${ui.first?'new-password':'current-password'}" required ${ui.first?'minlength="10"':''}></label></div>${ui.first?'<p class="gn">10 أحرف على الأقل.</p>':''}
 <p class="err" id="le" role="alert"></p><button class="b go">${ui.first?'إنشاء الحساب':'دخول'}</button><button type="button" class="b tx1" data-a="first">${ui.first?'رجوع لتسجيل الدخول':'أول دخول للماستر'}</button></form></div>`};
const link=c=>new URL('./?'+c.user,location.href.split(/[?#]/)[0]).href;

const warn=c=>c.th!=='paper'&&ratio(c.p,c.b)<1.6?'اللون الرئيسي قريب كثير من الخلفية، والترويسة ممكن ما تبين.':'';
const mix=c=>[[c.b,60],[c.p,30],[c.a,10]].map(x=>`<i style="width:${x[1]}%;background:${E(x[0])};color:${on(x[0])}">${x[1]}%</i>`).join('');
const sec=(t,b,n)=>`<section class="gs"><h3 class="gt">${t}</h3>${b}${n?`<p class="gn">${n}</p>`:''}</section>`;
const look=c=>sec('الشعار والاسم',`<div class="card pd"><div class="lgr"><span id="lg">${logo(c)}</span><div class="lb"><button class="b" data-a="file" data-v="flogo">${ic('cam',20)}${c.logo?'تغيير الشعار':'رفع الشعار'}</button>${c.logo?`<div class="b2"><button class="b" data-a="recrop" data-i="logo">${ic('crop',20)}القص</button><button class="b red" data-a="nologo">${ic('trash',20)}حذف</button></div>`:''}</div></div><input type="file" id="flogo" accept="image/*" hidden></div>
 <div class="grp"><label class="f">الاسم بالعربي<input id="cn" value="${E(c.n)}" maxlength="50"></label><label class="f">الاسم بالإنجليزي<input id="ce" dir="ltr" value="${E(c.e)}" maxlength="50"></label></div>`)
 +sec('صور البنر',`<div class="card pd"><div class="bl2" style="${vars(c)}">${c.ban.map(b=>`<div class="bi"><div class="x">${banner(b)}</div><div class="bo"><button data-a="recrop" data-i="${b.id}" aria-label="قص الصورة">${ic('crop',18)}</button><button data-a="delban" data-i="${b.id}" aria-label="حذف الصورة">${ic('trash',18)}</button></div></div>`).join('')}${c.ban.length<6?`<button class="addb" data-a="file" data-v="fban">${ic('plus',24)}إضافة صورة</button>`:''}</div><input type="file" id="fban" accept="image/*" hidden></div>`,'بتتحرك لحالها أعلى المنيو. لغاية 6 صور بمقاس يوتيوب 16:9، مثل 1280×720.')
 +sec('الألوان',`<div class="card pd"><div class="pal">${PAL.map(p=>`<button data-a="pal" data-v="${p}" aria-pressed="${p[0]===c.p&&p[1]===c.b&&p[2]===c.a}" aria-label="لون ${p[0]} على ${p[1]}"><i style="background:${p[1]};flex:6"></i><i style="background:${p[0]};flex:3"></i><i style="background:${p[2]};flex:1.500"></i></button>`).join('')}</div>
 <div class="c3"><label>الخلفية<input type="color" id="cb" value="${E(c.b)}"><span>60%</span></label><label>الأساسي<input type="color" id="cp" value="${E(c.p)}"><span>30%</span></label><label>المميز<input type="color" id="ca" value="${E(c.a)}"><span>10%</span></label></div><div class="mix" id="mix" aria-hidden="true">${mix(c)}</div><p class="err" id="wr">${warn(c)}</p></div>`,'الخلفية للصفحة والكروت، والأساسي للترويسة والبحث والشريط السفلي، والمميز للسعر والقسم المختار. لون الكتابة بيتغير لحاله ليضل واضح.')
 +sec('شكل الأصناف',`<div class="card pd"><div class="ths2">${Object.entries(TH).map(([k,t])=>`<button data-a="th" data-v="${k}" aria-pressed="${c.th===k}"><svg viewBox="0 0 76 60" aria-hidden="true">${t[2]}</svg>${t[0]}</button>`).join('')}</div></div><div class="card ln"><span>الشعار مكان الصورة للأصناف اللي بدون صورة</span><button class="sw" role="switch" aria-checked="${c.lp}" aria-label="الشعار مكان الصورة" data-a="lp"></button></div>`);
const fld=(c,k,l,ph,t)=>`<label class="f">${l}<input id="ct_${k}" dir="ltr" ${t||''} placeholder="${ph}" value="${E(c.ct[k])}"></label>`;
const info=c=>sec('شريط التواصل',`<div class="grp">${fld(c,'wa','رقم الواتساب','07XXXXXXXX','inputmode="tel"')}${fld(c,'ph','رقم الهاتف','07XXXXXXXX','inputmode="tel"')}${fld(c,'map','رابط الموقع على الخريطة','https://maps.app.goo.gl/...')}${fld(c,'fb','رابط فيسبوك','https://facebook.com/...')}${fld(c,'ig','إنستغرام','@username')}</div>`,'كل خانة بتعبّيها بتظهر أيقونتها أسفل المنيو.')
 +sec('إعلان الجرس',`<div class="grp"><label class="f">النص بالعربي<textarea id="nw" maxlength="300">${E(c.news)}</textarea></label><label class="f">النص بالإنجليزي<textarea id="nwe" dir="ltr" maxlength="300">${E(c.newse)}</textarea></label></div>`,'الجرس بيظهر أعلى المنيو بس إذا في إعلان.');
const fbk=c=>c.fb.length?sec('آراء الزبائن',`<div class="card k avg"><b>${(c.fb.reduce((a,x)=>a+x.s,0)/c.fb.length).toFixed(1)}</b><span>المعدل من 5، حسب ${c.fb.length===1?'رأي واحد':c.fb.length+' آراء'}</span></div><div class="card ls1">${c.fb.map(x=>`<div class="op"><div><span class="s5" role="img" aria-label="${x.s} من 5">${'★'.repeat(x.s)}<i>${'★'.repeat(5-x.s)}</i></span><small><bdi>${E(x.d)}</bdi></small></div><p>${E(x.t)||'<span class="m">بدون تعليق</span>'}</p></div>`).join('')}</div>`):`<div class="card empty">${SV(TABS[3][2],38)}<p>لسا ما في آراء. الزبون بيبعت رأيه من زر «رأيك يهمّنا» في المنيو.</p></div>`;
const items=c=>`<div class="tt"><h3>${c.cats.length?cnt(sum(c.cats.map(k=>k.items.length)),false):'المنتجات'}</h3><button class="b" data-a="catg">${ic('plus',20)}قسم جديد</button></div>${c.cats.map(k=>`<section class="card ct"><div class="hd"><span class="em" aria-hidden="true">${E(k.ic)}</span><div class="tx"><h3>${E(k.n)}</h3><p>${k.items.length?cnt(k.items.length,false):'فاضي'}</p></div>${k.items.length>1?`<button class="ib" data-a="sort" data-i="${k.id}" aria-pressed="${ui.sort===k.id}" aria-label="ترتيب المنتجات">${ic(ui.sort===k.id?'ok':'sort',20)}</button>`:''}<button class="ib" data-a="catg" data-i="${k.id}" aria-label="تعديل القسم">${ic('edit',20)}</button></div>
 ${k.items.map((i,x)=>`<div class="pi ${i.on?'':'off'}"><button class="pb" data-a="item" data-i="${i.id}"><span class="th">${i.img?pic(i.img):ic('cam',20)}</span><span class="tx"><b>${E(i.n)}</b><small>${money(i.p)}${i.on?'':'، مخفي'}</small></span></button>${ui.sort===k.id?`<button class="ib" data-a="up" data-i="${i.id}" aria-label="رفع ${E(i.n)}" ${x?'':'disabled'}>${ic('up',20)}</button><button class="ib" data-a="dn" data-i="${i.id}" aria-label="تنزيل ${E(i.n)}" ${x<k.items.length-1?'':'disabled'}>${ic('down',20)}</button>`:`<button class="sw" role="switch" aria-checked="${i.on}" aria-label="إظهار ${E(i.n)}" data-a="show" data-i="${i.id}"></button><span class="ch">${ic('go',18)}</span>`}</div>`).join('')}
 <button class="addi" data-a="item" data-c="${k.id}">${ic('plus',20)}إضافة منتج</button></section>`).join('')||`<div class="card empty">${SV(TABS[1][2],38)}<p>ابدأ بإضافة قسم مثل «وجبات»، وبعدها أضف منتجاته.</p><button class="b go" data-a="catg">${ic('plus',20)}إضافة أول قسم</button></div>`}`;

function render(){
 if(PAGE==='admin'){$('acc').innerHTML=role?`<small id="sv" role="status"></small><button class="ib" data-a="acct" aria-label="الحساب">${ic('user')}</button>`:'';document.body.classList.toggle('login',ui.view==='login')}
 $('app').innerHTML=V[ui.view]();fit();if(state)say(state);save()}
const pv=()=>{const b=$('pv');if(b){const y=b.scrollTop;b.innerHTML=menu(cur());b.scrollTop=y;fit()}save()};
// restaurant name: one line on every phone, 18px, smaller only when the name is too long for the space
function fit(){const e=document.querySelector('.mh strong');if(!e)return;let z=18;e.style.fontSize=z+'px';while(e.scrollWidth>e.clientWidth&&z>12)e.style.fontSize=(z-=.5)+'px'}
addEventListener('resize',fit);document.fonts?.addEventListener?.('loadingdone',fit);
const find=id=>{for(const k of cur().cats){const x=k.items.findIndex(i=>i.id===id);if(x>=0)return[k,x]}return[null,-1]};

const DUR=`<select id="dd"><option value="30">شهر</option><option value="90">3 أشهر</option><option value="180">6 أشهر</option><option value="365" selected>سنة</option></select>`;
const LOG=(m,t)=>`<label class="f">إيميل العميل<input id="dm" type="email" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" value="${E(m)}" maxlength="200" placeholder="name@example.com"></label><label class="f">${t}<input id="dw" type="text" dir="ltr" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="72" placeholder="8 أحرف أو أكثر"></label>`;
const foot=t=>`<p class="err" id="er" role="alert"></p><button class="b go">${t}</button>`;
function open(kind,id,draft){
 $('dlg').removeAttribute('style');$('dlg').dir='rtl';const T=ui.lang==='en';
 ui.dlg={kind,id};let h='';const c=db.find(x=>x.id===id);
 if(kind==='crop')h=`<h2 id="dt">${cr.L?'قص الشعار':'قص صورة البنر'}</h2><p class="m">${cr.L?'اسحب الصورة وكبّرها لحد ما يعبّي الشعار الدائرة.':'اسحب الصورة وكبّرها. اللي داخل الإطار هو اللي بيظهر.'}</p><canvas id="cv" tabindex="0" width="${cr.W}" height="${cr.H}" style="width:${cr.L?'260px':'100%'}" role="img" aria-label="معاينة القص، حرّكها بالأسهم"></canvas><label class="f">التكبير<input type="range" id="zm" min="${cr.L?.5:1}" max="4" step="0.01" value="${cr.z}"></label>${foot('اعتماد')}`;
 if(kind==='add'||kind==='edit')h=`<h2 id="dt">${c?'بيانات العميل':'عميل جديد'}</h2><div class="grp"><label class="f">اسم المطعم أو المحل<input id="dn" value="${E(c?.n)}" maxlength="50"></label><label class="f">الاسم بالإنجليزي<input id="de" dir="ltr" value="${E(c?.e)}" maxlength="50"></label><label class="f">اسم الرابط<input id="du" ${c?'readonly':''} dir="ltr" autocapitalize="off" value="${E(c?.user)}" maxlength="30" placeholder="daria"></label>${c?'':`<label class="f">مدة الاشتراك${DUR}</label>`}</div><p class="gn">${c?'اسم الرابط ثابت، عشان ما يتعطل أي رابط أو QR مطبوع.':'اسم الرابط بالإنجليزي وبدون مسافات، وما بيتغير بعدين.'}</p>${c?'':`<div><h3 class="gt">بيانات دخول العميل</h3><div class="grp">${LOG('','كلمة السر')}</div></div>`}${foot(c?'حفظ':'إضافة العميل')}`;
 if(kind==='link'){const u=link(c),q=qrcode(0,'M');q.addData(u);q.make();h=`<h2 id="dt">رابط منيو ${E(c.n)}</h2><div id="qr">${q.createSvgTag({cellSize:4,margin:8,scalable:true})}</div><p dir="ltr" class="ur">${E(u)}</p><div class="b2"><button type="button" class="b go" data-a="copy" data-v="${E(u)}">${ic('copy',20)}نسخ الرابط</button><button type="button" class="b" data-a="qr" data-i="${c.id}">${ic('save',20)}تنزيل QR</button></div>`}
 if(kind==='creds'){const d=ui.creds,t=`${d.name}\nلوحة التحكم: ${new URL('admin.html',location.href).href}\nالإيميل: ${d.mail}${d.password?`\nكلمة السر: ${d.password}`:''}\nرابط المنيو: ${link({user:d.slug})}`;h=`<h2 id="dt">بيانات دخول العميل</h2><p>انسخها وابعتها للعميل. كلمة السر ما بتظهر مرة ثانية بعد ما تسكّر.</p><p class="card pd cr">${E(t)}</p><button type="button" class="b go" data-a="copy" data-v="${E(t)}">${ic('copy',20)}نسخ البيانات</button>`}
 if(kind==='acct')h=`<h2 id="dt">الحساب</h2><div class="card ls1"><button type="button" class="li" data-a="pw">${ic('key')}تغيير كلمة السر</button><button type="button" class="li red" data-a="out">${ic('out')}تسجيل الخروج</button></div>`;
 if(kind==='pw')h=`<h2 id="dt">تغيير كلمة السر</h2><div class="grp"><label class="f">كلمة السر الجديدة<input id="np" type="password" dir="ltr" autocomplete="new-password" minlength="10"></label></div><p class="gn">10 أحرف على الأقل.</p>${foot('حفظ')}`;
 if(kind==='reset')h=`<h2 id="dt">دخول ${E(c.n)}</h2><div class="grp">${LOG(c.mail,'كلمة سر جديدة')}</div><p class="gn">خلّي كلمة السر فاضية إذا بدك تغيّر الإيميل بس. الكلمة القديمة ما بتنعرض، بس بتقدر تحط وحدة جديدة.</p>${foot('حفظ')}`;
 if(kind==='renew')h=`<h2 id="dt">تجديد ${E(c.n)}</h2><p>ينتهي حالياً بتاريخ <bdi>${c.exp}</bdi>. المدة الجديدة بتنضاف ${left(c)<0?'من اليوم':'على التاريخ الحالي'}.</p><div class="grp"><label class="f">مدة التجديد${DUR}</label></div>${foot('تجديد')}`;
 if(['fb','news','tel'].includes(kind)){const m=cur();$('dlg').dir=T?'ltr':'rtl';$('dlg').style.cssText=`--btn:${m.p};--btnt:${on(m.p)};--bg:#fff;--ink:#1b2135;--line:#d9d9d6;--mute:#5f677a;color-scheme:light`;const x=`<button type="button" data-a="close">${T?'Close':'إغلاق'}</button>`;
  if(kind==='fb')h=`<h2 id="dt">${T?'Your feedback matters':'رأيك يهمّنا'}</h2><div class="stars">${[1,2,3,4,5].map(i=>`<button type="button" data-a="star" data-i="${i}" aria-label="${i}/5">★</button>`).join('')}</div><input type="hidden" id="fs" value="0"><label class="f">${T?'Comment (optional)':'تعليقك (اختياري)'}<textarea id="ft" maxlength="500"></textarea></label><p class="err" id="er" role="alert"></p><div class="row"><button class="go">${T?'Send':'إرسال'}</button>${x}</div>`;
  if(kind==='news')h=`<h2 id="dt">${T?'Announcement':'إعلان'}</h2><p style="white-space:pre-line">${E(T&&m.newse||m.news)}</p><div>${x}</div>`;
  if(kind==='tel')h=`<h2 id="dt">${T?'Call us':'اتصل بنا'}</h2><a dir="ltr" style="font-size:26px;color:inherit;font-weight:700" href="tel:${E(m.ct.ph.replace(/[^\d+]/g,''))}">${E(m.ct.ph)}</a><div>${x}</div>`}
 if(kind==='catg'){const k=cur().cats.find(x=>x.id===id);h=`<h2 id="dt">${k?'تعديل القسم':'قسم جديد'}</h2><div class="grp"><label class="f">الاسم بالعربي<input id="dn" value="${E(k?.n)}" maxlength="40"></label><label class="f">الاسم بالإنجليزي<input id="de" dir="ltr" value="${E(k?.e)}" maxlength="40"></label></div><div><h3 class="gt">الأيقونة</h3><div class="card pd ics">${ICO.map((x,i)=>`<label><input type="radio" name="ic" id="ic${i}" value="${x}" ${x===(k?.ic||ICO[0])?'checked':''}>${x}</label>`).join('')}</div></div>${foot('حفظ')}${k?`<button type="button" class="b red" data-a="delcat" data-i="${k.id}">${ic('trash',20)}حذف القسم ومنتجاته</button>`:''}`}
 if(kind==='item'){const[k,x]=find(id),i=k?.items[x];tmpImg=draft?draft.img:i?.img||'';const w=!i||!!i.img;
 h=`<h2 id="dt">${i?'تعديل المنتج':'منتج جديد'}</h2><div class="sg"><label><input type="radio" name="ty" id="ty1" ${w?'checked':''}>مع صورة</label><label><input type="radio" name="ty" id="ty0" ${w?'':'checked'}>اسم وسعر فقط</label></div><div id="ib"><button type="button" class="card pk" data-a="file" data-v="fitem"><span class="th" id="ip">${tmpImg?pic(tmpImg):ic('cam',28)}</span><span>${tmpImg?'تغيير الصورة':'اختيار صورة'}</span></button><input type="file" id="fitem" accept="image/*" hidden></div>
 <div class="grp"><label class="f">الاسم بالعربي<input id="dn" value="${E(i?.n)}" maxlength="60"></label><div class="hf"><label class="f">السعر (د.أ)<input id="dp" inputmode="decimal" dir="ltr" value="${E(i?.p)}" placeholder="0.00"></label><label class="f">القسم<select id="dc">${cur().cats.map(q=>`<option value="${q.id}" ${q===k||!k&&q.id===ui.to?'selected':''}>${E(q.n)}</option>`).join('')}</select></label></div><label class="f">الوصف (اختياري)<input id="dds" value="${E(i?.d)}" maxlength="120" placeholder="مثل: خبز شراك، ثومية، مخلل"></label></div>
 <div class="grp"><label class="f">الاسم بالإنجليزي<input id="de" dir="ltr" value="${E(i?.e)}" maxlength="60"></label><label class="f">الوصف بالإنجليزي<input id="dde" dir="ltr" value="${E(i?.de)}" maxlength="120"></label></div>${foot('حفظ المنتج')}${i?`<button type="button" class="b red" data-a="del" data-i="${i.id}">${ic('trash',20)}حذف المنتج</button>`:''}`}
 if(PAGE==='admin')h=h.replace(/<h2 id="dt">[^]*?<\/h2>/,m=>`<div class="shh">${m}<button type="button" class="ib" data-a="close" aria-label="إغلاق">${ic('x',18)}</button></div>`);
 $('dlg').innerHTML=`<form id="fm" novalidate>${h}</form>`;
 if(draft)for(const[i,v]of draft.v)if($(i))typeof v==='boolean'?$(i).checked=v:$(i).value=v;
 redraw();ty();if($('fs'))stars();if(!$('dlg').open){$('dlg').tabIndex=-1;$('dlg').showModal();$('dlg').focus()}$('dlg').scrollTop=0}
const ty=()=>{if($('ib'))$('ib').hidden=$('ty0').checked};
const num=s=>parseFloat(String(s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[,٫]/,'.'));
$('dlg').addEventListener('close',()=>ui.dlg=null);
$('dlg').addEventListener('submit',async e=>{e.preventDefault();const bt=e.target.querySelector('.go');if(bt.disabled)return;const{kind,id}=ui.dlg,g=i=>$(i)?.value.trim(),bad=t=>{$('er').textContent=t};
 if(kind==='crop'){const k=document.createElement('canvas');k.width=cr.W;k.height=cr.H;paint(k.getContext('2d'));const u=cr.L?k.toDataURL('image/png'):k.toDataURL('image/jpeg',.82);if(cr.L)cur().logo=u;else{const b=cur().ban.find(b=>b.id===cr.to);if(b)b.img=u;else cur().ban.push({id:uid(),img:u})}const m=cr.L?'انحفظ الشعار':'انحفظت صورة البنر';$('dlg').close();render();return toast(m)}
 if(kind==='fb'){const n=+$('fs').value,T=ui.lang==='en';if(!n)return bad(T?'Choose a rating from 1 to 5.':'اختار تقييم من 1 إلى 5.');if(PAGE!=='menu')return bad('هاي معاينة. الآراء بتوصل من صفحة المنيو نفسها.');bt.disabled=true;try{await rpc('add_feedback',{p_slug:cur().user,p_stars:n,p_body:g('ft')})}catch{bt.disabled=false;return bad(T?'Could not send. Try again.':'ما انبعت. جرّب مرة ثانية.')}$('dlg').close();return toast(T?'Thank you for your feedback':'شكراً، وصل رأيك')}
 const ask=async f=>{bt.disabled=true;try{return await f()}catch(x){console.error(x);bad({taken:'اسم الرابط مأخوذ، اختار غيره.',email_taken:'هالإيميل مستخدم لحساب ثاني.',weak_password:'كلمة السر ضعيفة، اختار وحدة أقوى.'}[x.message]||'ما زبط الطلب. تأكد من الإنترنت وجرّب مرة ثانية.')}finally{bt.disabled=false}};
 if(kind==='pw'){if($('np').value.length<10)return bad('كلمة السر 10 أحرف على الأقل.');return ask(async()=>{const{error}=await sb.auth.updateUser({password:$('np').value});if(error)return bad(error.code==='same_password'?'هاي نفس كلمة السر الحالية.':'ما تغيرت. سجّل خروج ودخول وجرّب مرة ثانية.');$('dlg').close();toast('تغيرت كلمة السر')})}
 const mail=g('dm')?.toLowerCase(),pw=$('dw')?.value||'',badLog=need=>!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)?'اكتب إيميل صحيح للعميل.':(need||pw)&&pw.length<8?'كلمة السر 8 أحرف على الأقل.':pw!==pw.trim()?'في فراغ بأول أو آخر كلمة السر، امسحه.':'';
 if(kind==='reset'){const e=badLog(false),c=db.find(c=>c.id===id);if(e)return bad(e);if(!pw&&mail===c.mail)return $('dlg').close();
  return ask(async()=>{await fn({action:'account',id,email:mail,password:pw});c.mail=mail;ui.creds={slug:c.user,name:c.n,mail,password:pw};open('creds')})}
 if(kind!=='renew'&&!g('dn'))return bad('اكتب الاسم بالعربي.');
 let msg='انحفظ التعديل';
 if(kind==='add'||kind==='edit'){const u=g('du').toLowerCase();if(!/^[a-z0-9][a-z0-9_-]{2,29}$/.test(u))return bad('اسم الرابط: من 3 إلى 30 حرف إنجليزي أو رقم، بدون مسافات.');if(db.some(c=>c.user===u&&c.id!==id))return bad('اسم الرابط مأخوذ، اختار غيره.');
  if(kind==='edit'){const c=db.find(c=>c.id===id);if(await ask(async()=>{await upd({...c,n:g('dn'),e:g('de')});return 1})!==1)return}
  else{const e=badLog(true);if(e)return bad(e);return ask(async()=>{const exp=plus(+g('dd')),nm=g('dn');await fn({action:'create',email:mail,password:pw,slug:u,name:g('dn'),name_en:g('de'),expires:exp,data:pack(clean({}))});await loadMaster();ui.q='';ui.f='all';render();ui.creds={slug:u,name:nm,mail,password:pw};open('creds')})}}
 if(kind==='renew'){const c=db.find(c=>c.id===id);if(await ask(async()=>{await upd({...c,exp:plus(+g('dd'),left(c)<0?null:c.exp)});return 1})!==1)return;msg='تجدد الاشتراك لغاية '+db.find(c=>c.id===id).exp}
 if(kind==='catg'){const k=cur().cats.find(x=>x.id===id);const ic=$('dlg').querySelector('[name=ic]:checked').value;if(k)Object.assign(k,{n:g('dn'),e:g('de'),ic});else cur().cats.push(C(g('dn'),g('de'),[],ic))}
 if(kind==='item'){const p=num(g('dp')),w=$('ty1').checked;if(!(p>=0))return bad('اكتب السعر كرقم، مثل 2.50');if(w&&!tmpImg)return bad('اختار صورة، أو حوّل المنتج لـ «اسم وسعر فقط».');
  const[k,x]=find(id),to=cur().cats.find(q=>q.id===g('dc')),v={n:g('dn'),e:g('de'),p,img:w?tmpImg:'',d:g('dds'),de:g('dde')};
  if(k){const o=Object.assign(k.items[x],v);if(k!==to){k.items.splice(x,1);to.items.push(o)}}else to.items.push(I(v.n,v.e,p,v.img,v.d,v.de))}
 $('dlg').close();render();toast(msg)});

function shrink(f,cb,mx=500){const r=new FileReader();r.onload=()=>{const m=new Image();m.onload=()=>{const s=Math.min(1,mx/Math.max(m.width,m.height)),k=document.createElement('canvas');k.width=Math.max(1,m.width*s);k.height=Math.max(1,m.height*s);k.getContext('2d').drawImage(m,0,0,k.width,k.height);const q=k.getContext('2d');q.globalCompositeOperation='destination-over';q.fillStyle='#fff';q.fillRect(0,0,k.width,k.height);cb(k.toDataURL('image/jpeg',.82))};m.onerror=()=>toast('ما قدرت أقرأ الصورة. جرّب JPG أو PNG.');m.src=r.result};r.readAsDataURL(f)}
// crop: the logo opens already trimmed of its empty margins, the banner fills 16:9; drag and zoom adjust both
let cr=null;
function trim(m){const s=Math.min(1,240/Math.max(m.width,m.height)),k=document.createElement('canvas'),w=k.width=Math.max(1,Math.round(m.width*s)),h=k.height=Math.max(1,Math.round(m.height*s)),x=k.getContext('2d');x.drawImage(m,0,0,w,h);const d=x.getImageData(0,0,w,h).data,z=[d[0],d[1],d[2],d[3]];let a=w,b=h,c=-1,e=-1;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const o=(j*w+i)*4;if(z[3]<40?d[o+3]>40:Math.abs(d[o]-z[0])+Math.abs(d[o+1]-z[1])+Math.abs(d[o+2]-z[2])>60){a=Math.min(a,i);c=Math.max(c,i);b=Math.min(b,j);e=Math.max(e,j)}}
 const bg=z[3]<40?null:`rgb(${z[0]},${z[1]},${z[2]})`;return c<0?{x:0,y:0,w:m.width,h:m.height,bg}:{x:a/s,y:b/s,w:(c-a+1)/s,h:(e-b+1)/s,bg}}
function crop(src,to){const m=new Image();m.crossOrigin='anonymous';m.onerror=()=>toast('ما قدرت أقرأ الصورة. جرّب JPG أو PNG.');m.onload=()=>{const L=to==='logo',W=L?400:1280,H=L?400:720,t=L?trim(m):{x:0,y:0,w:m.width,h:m.height,bg:null};
 cr={m,to,L,W,H,bg:t.bg,s0:L?Math.min(W/t.w,H/t.h)*.97:Math.max(W/m.width,H/m.height),z:1,x:t.x+t.w/2,y:t.y+t.h/2};open('crop',to)};m.src=src}
const paint=(x,g)=>{const c=cr,k=c.s0*c.z;if(!c.L){const a=c.W/k/2,b=c.H/k/2;c.x=Math.min(Math.max(c.x,a),c.m.width-a);c.y=Math.min(Math.max(c.y,b),c.m.height-b)}
 x.clearRect(0,0,c.W,c.H);if(c.bg){x.fillStyle=c.bg;x.fillRect(0,0,c.W,c.H)}x.drawImage(c.m,c.W/2-c.x*k,c.H/2-c.y*k,c.m.width*k,c.m.height*k);
 if(g&&c.L){x.fillStyle='#12161ca8';x.beginPath();x.rect(0,0,c.W,c.H);x.moveTo(c.W,c.H/2);x.arc(c.W/2,c.H/2,c.W/2,0,Math.PI*2);x.fill('evenodd')}};
const redraw=()=>$('cv')&&paint($('cv').getContext('2d'),1);
const move=(dx,dy)=>{const k=cr.s0*cr.z;cr.x-=dx/k;cr.y-=dy/k;redraw()};
let dr=null;
$('dlg').addEventListener('pointerdown',e=>{if(e.target.id==='cv'){dr=[e.clientX,e.clientY];e.target.setPointerCapture(e.pointerId)}});
$('dlg').addEventListener('pointermove',e=>{if(dr&&e.target.id==='cv'){const q=cr.W/e.target.clientWidth;move((e.clientX-dr[0])*q,(e.clientY-dr[1])*q);dr=[e.clientX,e.clientY]}});
for(const x of['pointerup','pointercancel'])$('dlg').addEventListener(x,()=>dr=null);
$('dlg').addEventListener('keydown',e=>{const v={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];if(v&&e.target.id==='cv'){e.preventDefault();move(...v)}});
const readf=(f,cb)=>{const q=new FileReader();q.onload=()=>cb(q.result);q.readAsDataURL(f)};
const back=()=>{const s=JSON.stringify(db);return()=>{db=JSON.parse(s);render()}};
const stars=()=>document.querySelectorAll('.stars button').forEach((b,i)=>b.classList.toggle('o',i<+$('fs').value));
const api=(p,b,o)=>fetch(API+p,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(b),...o}).then(async x=>{if(!x.ok)throw Error(x.status);const t=await x.text();return t?JSON.parse(t):null});
const rpc=(n,b,o)=>api('/rest/v1/rpc/'+n,b,o);
const fn=async b=>{const{data,error}=await sb.functions.invoke('manage-client',{body:b});if(error){let m='';try{m=(await error.context.json()).error}catch{}throw Error(m||error.message)}return data};
const upd=async c=>{const{error}=await sb.rpc('master_update',{cid:c.id,p_name:c.n,p_name_en:c.e,p_active:c.on,p_expires:c.exp});if(error)throw error;Object.assign(db.find(x=>x.id===c.id),c)};
const copy=async t=>{try{await navigator.clipboard.writeText(t);toast('انتسخ')}catch{toast('ما زبط النسخ. اضغط مطوّل على النص وانسخه.')}};
function qrpng(c){const q=qrcode(0,'M');q.addData(link(c));q.make();const n=q.getModuleCount(),z=Math.floor(1000/(n+8)),k=document.createElement('canvas');k.width=k.height=z*(n+8);const x=k.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,k.width,k.width);x.fillStyle='#000';for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q.isDark(i,j))x.fillRect((j+4)*z,(i+4)*z,z,z);const a=document.createElement('a');a.href=k.toDataURL('image/png');a.download='qr-'+c.user+'.png';a.click()}
const A={link:d=>open('link',d.i),reset:d=>open('reset',d.i),pw:()=>open('pw'),copy:d=>copy(d.v),qr:d=>qrpng(db.find(c=>c.id===d.i)),retry:()=>push(),first:()=>{ui.first=!ui.first;render()},
 out:async()=>{$('dlg').close();if(role==='client'&&snap(cur())!==last){clearTimeout(timer);await push();if(snap(cur())!==last)return toast('في تعديل ما انحفظ. جرّب مرة ثانية قبل الخروج.')}await sb.auth.signOut();role='';db=[];last=state='';ui.view='login';render()},tab:d=>{ui.tab=d.v;ui.sort='';render();scrollTo(0,0)},add:()=>open('add'),edit:d=>open('edit',d.i),renew:d=>open('renew',d.i),catg:d=>open('catg',d.i),
 acct:()=>open('acct'),flt:d=>{ui.f=d.v;$('flt').innerHTML=chips();$('cls').innerHTML=clients()},sort:d=>{ui.sort=ui.sort===d.i?'':d.i;render()},dn:d=>{const[k,x]=find(d.i);k.items.splice(x+1,0,k.items.splice(x,1)[0]);render()},
 item:d=>cur().cats.length?(ui.to=d.c||'',open('item',d.i)):toast('أضف قسم أول، وبعدها المنتجات.'),close:()=>$('dlg').close(),
 toggle:async d=>{const c=db.find(c=>c.id===d.i);try{await upd({...c,on:!c.on});render();toast(c.on?'تفعّل '+c.n:'توقف '+c.n+'، والمنيو صار غير متاح')}catch(e){console.error(e);toast('ما زبط التغيير. جرّب مرة ثانية.')}},
 lang:()=>{ui.lang=ui.lang==='ar'?'en':'ar';pv()},cat:d=>{ui.cat=d.i;ui.s='';if($('ms'))$('ms').value='';document.querySelectorAll('.cats button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i===d.i));$('ml').innerHTML=list(cur())},fb:()=>open('fb'),news:()=>open('news'),tel:()=>open('tel'),
 star:d=>{$('fs').value=d.i;stars()},recrop:d=>crop(d.i==='logo'?cur().logo:cur().ban.find(b=>b.id===d.i).img,d.i),lp:()=>{cur().lp=!cur().lp;render()},delban:d=>{const u=back();cur().ban=cur().ban.filter(b=>b.id!==d.i);render();toast('انحذفت صورة البنر',u)},file:d=>$(d.v).click(),
 nologo:()=>{const u=back();cur().logo='';render();toast('انحذف الشعار',u)},
 th:d=>{cur().th=d.v;render()},pal:d=>{[cur().p,cur().b,cur().a]=d.v.split(',');render()},
 show:d=>{const[k,x]=find(d.i);k.items[x].on=!k.items[x].on;render()},
 up:d=>{const[k,x]=find(d.i);k.items.splice(x-1,0,k.items.splice(x,1)[0]);render()},
 del:d=>{const u=back(),[k,x]=find(d.i);k.items.splice(x,1);$('dlg').close();render();toast('انحذف المنتج',u)},
 delcat:d=>{const u=back();cur().cats=cur().cats.filter(k=>k.id!==d.i);$('dlg').close();render();toast('انحذف القسم ومنتجاته',u)},
 undo:()=>{const f=undo;$('toast').hidden=true;f?.()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b.dataset)});
document.addEventListener('input',e=>{const t=e.target,c=cur(),k={cn:'n',ce:'e',cp:'p',cb:'b',ca:'a',nw:'news',nwe:'newse'}[t.id];
 if(k){if(k==='n'&&!t.value.trim())return;c[k]=t.value;if($('lg')){$('lg').innerHTML=logo(c);$('wr').textContent=warn(c);$('mix').innerHTML=mix(c)}pv()}
 if(t.id.startsWith('ct_')){c.ct[t.id.slice(3)]=t.value.trim();pv()}
 if(t.id==='zm'){cr.z=+t.value;redraw()}
 if(t.id==='ms'){ui.s=t.value;$('ml').innerHTML=list(c)}
 if(t.id==='q'){ui.q=t.value;$('cls').innerHTML=clients()}});
document.addEventListener('change',e=>{const t=e.target;
 if(t.name==='ty')ty();
 if(t.type==='file'&&t.files[0]){const f=t.files[0],i=t.id;t.value='';if(i==='fitem')shrink(f,u=>{if($('ip')){tmpImg=u;$('ip').innerHTML=pic(u)}});else readf(f,u=>crop(u,i==='flogo'?'logo':'new'))}});
// banner: dots follow the swipe, and it moves on by itself until touched
let held=0;for(const x of['pointerdown','keydown','touchstart'])document.addEventListener(x,e=>{if(e.target.closest?.('.ban'))held=Date.now()},{passive:true});
document.addEventListener('scroll',e=>{const b=e.target;if(b.classList?.contains('ban')){const i=Math.round(Math.abs(b.scrollLeft)/b.clientWidth);b.parentNode.querySelectorAll('.dots i').forEach((d,x)=>d.classList.toggle('o',x===i))}},true);
setInterval(()=>{const b=document.querySelector('#pv .ban');if(!b||b.children.length<2||document.hidden||Date.now()-held<12000||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const n=b.children.length,i=(Math.round(Math.abs(b.scrollLeft)/b.clientWidth)+1)%n;b.scrollTo({left:i*b.clientWidth*(getComputedStyle(b).direction==='rtl'?-1:1),behavior:'smooth'})},4500);

async function loadMaster(){const from=plus(-6),[a,b]=await Promise.all([sb.from('clients').select('*').order('created_at',{ascending:false}),sb.from('visits').select('*').gte('day',from)]);if(a.error||b.error)throw a.error||b.error;
 db=a.data.map(row);for(const x of b.data){const c=db.find(c=>c.id===x.client_id),i=Math.round((new Date(x.day+'T12:00')-new Date(from+'T12:00'))/864e5);if(c&&i>=0&&i<7)c.v[i]=x.n}}
async function enter(){$('app').innerHTML='<p class="in pg m" style="text-align:center">جارٍ التحميل...</p>';
 try{const m=await sb.rpc('am_i_master');if(m.error)throw m.error;
  if(m.data){await loadMaster();role='master';ui.view='master'}
  else{const{data,error}=await sb.from('clients').select('*');if(error)throw error;role='client';
   if(!data[0]){role='none';ui.view='none'}else{const f=await sb.from('feedback').select('*').order('created_at',{ascending:false}).limit(200);const c=row(data[0]);c.fb=(f.data||[]).map(x=>({s:x.stars,t:x.body,d:iso(new Date(x.created_at))}));db=[c];ui.id=c.id;ui.view='admin';last=snap(c)}}
  render()}
 catch(e){console.error(e);$('app').innerHTML='<div class="in" style="padding-block:50px"><p style="margin-bottom:12px">ما قدرت أحمّل البيانات. تأكد من الإنترنت.</p><button class="go" onclick="location.reload()">جرّب مرة ثانية</button></div>'}}
document.addEventListener('submit',async e=>{if(e.target.id!=='lf')return;e.preventDefault();const b=e.target.querySelector('.go'),u=$('lu').value.trim().toLowerCase(),password=$('lp').value,bad=t=>$('le').textContent=t;b.disabled=true;bad('');
 try{if(ui.first){const{error}=await sb.auth.signUp({email:u,password,options:{emailRedirectTo:location.href.split(/[?#]/)[0]}});if(error)bad(error.code==='weak_password'?'كلمة السر ضعيفة، اختار وحدة أطول.':'ما زبط إنشاء الحساب. تأكد من الإيميل وجرّب بعد شوي.');else{ui.first=false;render();toast('وصلك إيميل تأكيد. افتحه، وبعدها سجّل دخول.')}}
  else{const{error}=await sb.auth.signInWithPassword({email:u,password});if(error)bad(error.code==='email_not_confirmed'?'افتح إيميل التأكيد أول، وبعدها سجّل دخول.':error.code==='invalid_credentials'?'الإيميل أو كلمة السر غلط.':'ما زبط الدخول. تأكد من الإنترنت وجرّب مرة ثانية.');else await enter()}}
 finally{b.disabled=false}});
async function customer(){const slug=decodeURIComponent(location.search.slice(1).split('&')[0].replace(/=$/,'')).toLowerCase(),msg=(a,b='')=>$('app').innerHTML=`<div class="closed" style="min-height:90vh"><h2>${a}</h2><p>${b}</p></div>`;
 if(!/^[a-z0-9][a-z0-9_-]{2,29}$/.test(slug))return msg('Hexa menu','افتح المنيو من رابط المطعم أو من رمز QR.');
 try{const d=await rpc('get_menu',{p_slug:slug});if(!d)return msg('هالمنيو مش موجود','تأكد من الرابط.');
  db=[{...clean(d),id:'m',n:str(d.n),e:str(d.e),user:slug,on:!d.closed,exp:'2999-01-01',v:[],fb:[]}];ui.view='menu';document.title=db[0].n;document.body.style.background=db[0].b;render();
  let seen;try{seen=sessionStorage.getItem('v_'+slug);sessionStorage.setItem('v_'+slug,1)}catch{}if(!d.closed&&!seen)rpc('add_visit',{p_slug:slug},{keepalive:true}).catch(()=>{})}
 catch(e){console.error(e);msg('ما قدرت أفتح المنيو','تأكد من الإنترنت.');$('app').querySelector('p').insertAdjacentHTML('afterend','<button class="go" onclick="location.reload()">جرّب مرة ثانية</button>')}}
if(PAGE==='menu')customer();
else{sb=supabase.createClient(API,KEY);sb.auth.getSession().then(({data})=>data.session?enter():render())}

}
