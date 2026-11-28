import {createClient} from 'https://esm.sh/@supabase/supabase-js@2';
import {SUPABASE_URL,SUPABASE_ANON_KEY,EMAIL_DOMAIN} from './config.js';
const sb=createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
const $=s=>document.querySelector(s);
const h=(t,a={},...k)=>{const e=document.createElement(t);for(const[x,v]of Object.entries(a)){if(x==='on')for(const[ev,f]of Object.entries(v))e.addEventListener(ev,f);else if(x==='class')e.className=v;else e.setAttribute(x,v)}for(const c of k.flat())if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(c));return e};
const ITEMS=[['cute','','귀여워'],['care','','신경 쓰여'],['like','','니가 좋아'],['sleep','','같이 자'],['fun','','웃겨']];
const BASE='<ellipse cx="22" cy="15" rx="7" ry="13" fill="#fff" stroke="#6b3a2e" stroke-width="2.5"/><ellipse cx="22" cy="16" rx="3" ry="8" fill="#ffc9d6"/><ellipse cx="42" cy="15" rx="7" ry="13" fill="#fff" stroke="#6b3a2e" stroke-width="2.5"/><ellipse cx="42" cy="16" rx="3" ry="8" fill="#ffc9d6"/><ellipse cx="32" cy="42" rx="23" ry="18" fill="#fff" stroke="#6b3a2e" stroke-width="2.5"/><circle cx="16" cy="46" r="4" fill="#ffb5c7"/><circle cx="48" cy="46" r="4" fill="#ffb5c7"/>';
const F={
cute:'<path d="M20 40q3-4 6 0M38 40q3-4 6 0M29 47q3 3 6 0"/><path d="M55 6l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffd84d"/>',
care:'<circle cx="27" cy="40" r="2.6" fill="#6b3a2e"/><circle cx="43" cy="40" r="2.6" fill="#6b3a2e"/><path d="M29 48q3-2 6 0"/><path d="M56 12q-5 8 0 10q5-2 0-10z" fill="#bfe0ff"/>',
like:'<path d="M20 38q3-4 6 0M38 38q3-4 6 0M29 45q3 3 6 0"/><path d="M32 62l-9-9a5 5 0 0 1 9-6a5 5 0 0 1 9 6z" fill="#ff8aa5"/>',
sleep:'<path d="M20 40q3 3 6 0M38 40q3 3 6 0M30 47h4"/><path d="M55 4a7 7 0 1 0 6 11a8 8 0 0 1-6-11z" fill="#ffd84d"/><path d="M4 8h7l-7 8h7"/>',
fun:'<path d="M20 38q3-4 6 0M38 38q3-4 6 0"/><path d="M26 44q6 12 12 0z" fill="#ff8a9a"/><path d="M14 44q-3 6 0 7q3-1 0-7zM50 44q-3 6 0 7q3-1 0-7z" fill="#bfe0ff"/>'};
function ico(k,n=48){const s=document.createElement('span');s.style.cssText='display:inline-flex;flex:none';s.setAttribute('role','img');s.setAttribute('aria-label',(ITEMS.find(i=>i[0]===k)||[0,0,'아이콘'])[2]);s.innerHTML='<svg width="'+n+'" height="'+n+'" viewBox="0 0 64 64">'+BASE+'<g fill="none" stroke="#6b3a2e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'+(F[k]||F.cute)+'</g></svg>';return s}
const custImg=(u,n=56)=>{const e=h('img',{alt:'커스텀 아이템',style:'width:'+n+'px;height:'+n+'px;object-fit:cover;border-radius:14px;flex:none'});if(typeof u==='string'&&u.startsWith('data:image/'))e.src=u;return e};
const item=(t,r)=>{if(t==='custom')return ['custom',custImg(r&&r.custom_img,56),(r&&r.custom_name)||'커스텀'];const i=ITEMS.find(x=>x[0]===t)||['?','','?'];return [i[0],ico(i[0],56),i[2]]};
const PATHS={gear:'<circle cx="32" cy="32" r="10" fill="#ffe3ea"/><path d="M32 8v8M32 48v8M8 32h8M48 32h8M15 15l6 6M43 43l6 6M49 15l-6 6M21 43l-6 6"/>',eye:'<path d="M6 32q26-28 52 0q-26 28-52 0z" fill="#eadcff"/><circle cx="32" cy="32" r="8" fill="#ffc9d6"/>',x:'<path d="M18 18L46 46M46 18L18 46"/>',
pencil:'<path d="M12 52l4-12L42 14l8 8-26 26z" fill="#ffd84d"/><path d="M12 52l4-12 8 8z" fill="#ffe0c2"/><path d="M42 14l8 8 4-4q3-5-4-9q-5-2-8 5z" fill="#ff8aa5"/>',
book:'<path d="M8 12q12-4 24 2v38q-12-6-24-2z" fill="#bfe0ff"/><path d="M56 12q-12-4-24 2v38q12-6 24-2z" fill="#dcecff"/><path d="M14 22q6-2 12 1M14 30q6-2 12 1M38 23q6-3 12-1"/>',
backpack:'<path d="M20 14q0-6 12-6t12 6"/><rect x="12" y="14" width="40" height="42" rx="12" fill="#ffc9d6"/><rect x="20" y="36" width="24" height="14" rx="5" fill="#fff3bf"/><path d="M20 26h24"/>',
ruler:'<rect x="6" y="22" width="52" height="20" rx="4" fill="#ffe27a"/><path d="M14 22v8M22 22v5M30 22v8M38 22v5M46 22v8"/>',
eraser:'<path d="M14 22h22v22H14a6 6 0 0 1-6-6V28a6 6 0 0 1 6-6z" fill="#ffc9d6"/><path d="M36 22h14a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H36z" fill="#bfe0ff"/>',
schoolbell:'<path d="M32 18v-8"/><path d="M16 44q2-26 16-26t16 26z" fill="#ffd84d"/><path d="M10 44h44"/><circle cx="32" cy="51" r="4" fill="#ff8aa5"/>',
clock:'<circle cx="32" cy="32" r="24" fill="#dcecff"/><path d="M32 18v14l9 6"/>',
gradcap:'<path d="M32 12L4 26l28 14 28-14z" fill="#c9b8e8"/><path d="M16 34v12q16 10 32 0V34" fill="#eadcff"/><path d="M56 28v16"/><circle cx="56" cy="47" r="3" fill="#ffd84d"/>',
lunch:'<rect x="6" y="14" width="52" height="36" rx="8" fill="#e7e0d8"/><circle cx="22" cy="32" r="9" fill="#fff"/><rect x="36" y="22" width="16" height="12" rx="3" fill="#ffc9d6"/><rect x="36" y="38" width="16" height="6" rx="3" fill="#b5e8a6"/>',
aplus:'<rect x="8" y="10" width="48" height="44" rx="10" fill="#fff"/><path d="M14 44l8-22 8 22M17 36h10M40 28v12M34 34h12" stroke="#ff6f8f"/>',
medal:'<path d="M20 6l8 18M44 6l-8 18"/><circle cx="32" cy="40" r="16" fill="#ffd84d"/><path d="M32 32l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6-4.5-4 6-1z" fill="#fff3bf" stroke-width="2"/>',
palette:'<path d="M32 8q24 0 24 22q0 10-10 8q-8-2-6 6q2 8-8 8q-22 0-22-22q0-22 22-22z" fill="#fff3bf"/><circle cx="22" cy="26" r="4" fill="#ff8aa5" stroke="none"/><circle cx="34" cy="20" r="4" fill="#9ad98a" stroke="none"/><circle cx="44" cy="28" r="4" fill="#bfe0ff" stroke="none"/><circle cx="20" cy="38" r="4" fill="#ffd84d" stroke="none"/>',
ask:'<path d="M10 14q0-6 6-6h32q6 0 6 6v24q0 6-6 6H30l-12 10v-10h-2q-6 0-6-6z" fill="#dcecff"/><path d="M26 22q0-6 6-6t6 6q0 4-6 7v3" fill="none" stroke="#6b4f5c" stroke-width="3.5" stroke-linecap="round"/><circle cx="32" cy="38" r="2.2" fill="#6b4f5c"/>',
home:'<path d="M7 32L32 9l25 23z" fill="#ffc9d6"/><rect x="13" y="32" width="38" height="23" rx="5" fill="#fff3bf"/><rect x="26" y="40" width="12" height="15" rx="4" fill="#dcecff"/>',
chick:'<path d="M32 13q-4-7 2-9M32 13q5-6 10-3" /><circle cx="32" cy="35" r="21" fill="#fff3bf"/><path d="M27 38l5 5 5-5z" fill="#ffb35c"/><circle cx="24" cy="31" r="2.6" fill="#6b3a2e"/><circle cx="40" cy="31" r="2.6" fill="#6b3a2e"/><circle cx="17" cy="38" r="3.5" fill="#ffb5c7" stroke="none"/><circle cx="47" cy="38" r="3.5" fill="#ffb5c7" stroke="none"/>',
mail:'<rect x="6" y="14" width="52" height="38" rx="8" fill="#eadcff"/><path d="M8 18l24 18 24-18"/><path d="M32 49l-5-5a3.5 3.5 0 0 1 5-4.5a3.5 3.5 0 0 1 5 4.5z" fill="#ff8aa5"/>',
hourglass:'<path d="M16 8h32M16 56h32M18 8q0 16 14 24q-14 8-14 24M46 8q0 16-14 24q14 8 14 24" /><path d="M24 14q8 8 16 0z" fill="#ffe27a"/><path d="M22 52q10-14 20 0z" fill="#ffe27a"/>',
flask:'<path d="M25 8h14M27 8v18L13 50q-3 8 5 8h28q8 0 5-8L37 26V8" fill="#fff"/><path d="M19 42h26l5 9q2 5-4 5H18q-6 0-4-5z" fill="#c9f0d4"/><circle cx="27" cy="48" r="2" fill="#fff"/><circle cx="37" cy="51" r="1.6" fill="#fff"/>',
help:'<circle cx="32" cy="32" r="24" fill="#dcecff"/><path d="M24 26q0-9 8-9t8 8q0 5-8 9v4"/><circle cx="32" cy="46" r="1.8" fill="#6b3a2e"/>',
camera:'<path d="M20 16l4-6h16l4 6" fill="#dcecff"/><rect x="6" y="16" width="52" height="38" rx="9" fill="#dcecff"/><circle cx="32" cy="35" r="11" fill="#fff"/><circle cx="32" cy="35" r="4" fill="#ffc9d6"/>',
heart:'<path d="M32 56L11 35a13 13 0 0 1 21-15a13 13 0 0 1 21 15z" fill="#ff8aa5"/><path d="M20 28q1-5 6-6" stroke="#fff"/>',
heartO:'<path d="M32 56L11 35a13 13 0 0 1 21-15a13 13 0 0 1 21 15z" fill="#fff"/>',
comment:'<path d="M10 12h44q4 0 4 4v26q0 4-4 4H34L20 58V46h-10q-4 0-4-4V16q0-4 4-4z" fill="#eadcff"/><circle cx="22" cy="29" r="2" fill="#6b3a2e"/><circle cx="32" cy="29" r="2" fill="#6b3a2e"/><circle cx="42" cy="29" r="2" fill="#6b3a2e"/>',
bell:'<path d="M32 8q-14 0-14 16v10l-6 10h40l-6-10V24q0-16-14-16z" fill="#fff3bf"/><path d="M26 50a6 6 0 0 0 12 0z" fill="#ffc9d6"/>',play:'<path d="M20 12l32 20-32 20z" fill="#ffc9d6"/>',stop:'<rect x="14" y="14" width="36" height="36" rx="8" fill="#eadcff"/>',note:'<path d="M26 46V14l22-4v32"/><circle cx="20" cy="46" r="7" fill="#ffc9d6"/><circle cx="42" cy="42" r="7" fill="#ffc9d6"/>',pencil:'<path d="M12 52l4-14L42 12q4-4 8 0l2 2q4 4 0 8L26 48z" fill="#ffe27a"/><path d="M38 16l10 10"/><path d="M12 52l4-14 10 10z" fill="#ffd9b3"/>',back:'<path d="M40 10L18 32l22 22" /><path d="M18 32h34"/>',
bear:'<circle cx="15" cy="17" r="9" fill="#e7c3a0"/><circle cx="49" cy="17" r="9" fill="#e7c3a0"/><circle cx="32" cy="36" r="22" fill="#f3d5b5"/><ellipse cx="32" cy="44" rx="9" ry="7" fill="#fff"/><circle cx="24" cy="32" r="2.6" fill="#6b3a2e"/><circle cx="40" cy="32" r="2.6" fill="#6b3a2e"/><ellipse cx="32" cy="41" rx="3" ry="2.2" fill="#6b3a2e"/>',
berry:'<path d="M32 58C14 46 10 28 19 22q13-7 26 0c9 6 5 24-13 36z" fill="#ff8aa5"/><path d="M20 14q12 5 24 0q-5 10-12 10t-12-10z" fill="#9ad98a"/><circle cx="25" cy="34" r="1.8" fill="#fff" stroke="none"/><circle cx="37" cy="33" r="1.8" fill="#fff" stroke="none"/><circle cx="31" cy="44" r="1.8" fill="#fff" stroke="none"/>',
flower:'<circle cx="32" cy="14" r="11" fill="#ffc9d6"/><circle cx="50" cy="28" r="11" fill="#ffc9d6"/><circle cx="43" cy="50" r="11" fill="#ffc9d6"/><circle cx="21" cy="50" r="11" fill="#ffc9d6"/><circle cx="14" cy="28" r="11" fill="#ffc9d6"/><circle cx="32" cy="34" r="9" fill="#ffe27a"/>',
star:'<path d="M32 6l7.5 16.5L57 24.5 44 36.5l3.8 17.5L32 45 16.2 54 20 36.5 7 24.5l17.5-2z" fill="#ffe27a"/>',
clover:'<circle cx="23" cy="23" r="11" fill="#b5e8a6"/><circle cx="41" cy="23" r="11" fill="#b5e8a6"/><circle cx="23" cy="40" r="11" fill="#b5e8a6"/><circle cx="41" cy="40" r="11" fill="#b5e8a6"/><path d="M32 32q4 12 10 24"/>',
candy:'<path d="M30 44L18 58"/><circle cx="34" cy="26" r="19" fill="#ffc9d6"/><path d="M34 26m0 0q4-4 8 0q4 8-8 10q-12-2-10-12q4-12 18-8"/>'
};
function ic(k,n=22){const s=document.createElement('span');s.style.cssText='display:inline-flex;flex:none;vertical-align:middle';s.setAttribute('aria-hidden','true');s.innerHTML='<svg width="'+n+'" height="'+n+'" viewBox="0 0 64 64"><g stroke="#6b3a2e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none">'+(PATHS[k]||PATHS.help)+'</g></svg>';return s}
const STK=[['bunny','토끼'],['bear','곰'],['berry','딸기'],['flower','꽃'],['star','별'],['clover','클로버'],['chick','병아리'],['candy','사탕'],['pencil','연필'],['book','책'],['backpack','책가방'],['ruler','자'],['eraser','지우개'],['schoolbell','학교종'],['clock','시계'],['gradcap','졸업모'],['lunch','급식판'],['aplus','만점'],['medal','메달'],['palette','물감']];
const OLD={'🐰':'bunny','🐻':'bear','🍓':'berry','🌸':'flower','⭐':'star','🍀':'clover','🐣':'chick','🍭':'candy'};
const stkIc=(k,n=34)=>{k=OLD[k]||k;return k==='bunny'?ico('cute',n):ic(k,n)};

const S={user:null,me:null,profiles:{},tab:'home',page:null,admin:false,sheet:null,sk:'item',mode:'login',ready:false,
  settings:{daily_limit:3,start_hour:21,end_hour:24},left:0,inbox:[],notes:[],sent:[],favs:new Set(),imode:false,posts:[],likes:[],cmts:[],open:null,draft:'',dimg:null,
  stk:[],gb:[],sleft:0,edit:null,eh:false,et:false,mlim:[],bgmOn:null,noti:[],nopen:false,nInit:false,asTest:false,tt:'home',tstk:[],pk:null,pend:[],alog:[],nlog:[],am:null,mv:false,ro:null,news:{},tbox:null,qs:[],qcs:[],qopen:null,qdraft:'',qtags:{},crop:null,cu:null};
const hex=n=>Array.from(new TextEncoder().encode(n.trim())).map(b=>b.toString(16).padStart(2,'0')).join('');
const emailOf=n=>'u'+hex(n)+'@'+(EMAIL_DOMAIN||'cortis.luv');
const ok=r=>{if(r.error)throw r.error;return r.data};
const msg=e=>(e&&e.code==='23505')?'이미 쓰는 닉네임이에요':(e&&e.message)||'문제가 생겼어요. 잠시 뒤 다시 시도해 주세요';
let tt;function toast(m){let e=$('#toast');if(!e){e=h('div',{id:'toast',class:'toast',role:'status'});document.body.append(e)}e.textContent=m;e.style.display='';clearTimeout(tt);tt=setTimeout(()=>{e.style.display='none'},3000)}
const when=t=>new Date(t).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'numeric',minute:'2-digit'});
const ago=t=>{const m=Math.floor((Date.now()-new Date(t))/60000);return m<1?'방금':m<60?m+'분 전':m<1440?Math.floor(m/60)+'시간 전':when(t)};
const kstHour=()=>Number(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Seoul',hour:'numeric',hour12:false}).format(new Date()))%24;
const isOpen=()=>kstHour()>=S.settings.start_hour&&kstHour()<S.settings.end_hour;
const nick=id=>(S.profiles[id]&&S.profiles[id].nickname)||'알 수 없음';
const members=()=>Object.values(S.profiles).filter(p=>p.id!==S.me.id&&p.approved).sort((a,b)=>(S.favs.has(b.id)-S.favs.has(a.id))||a.nickname.localeCompare(b.nickname,'ko'));
const toggleFav=async id=>{const on=S.favs.has(id);if(on)S.favs.delete(id);else S.favs.add(id);render();try{const r=on?await sb.from('member_fav').delete().eq('user_id',S.me.id).eq('fav_id',id):await sb.from('member_fav').insert({user_id:S.me.id,fav_id:id});if(r.error)throw r.error}catch(e){if(on)S.favs.add(id);else S.favs.delete(id);render();toast('즐겨찾기를 바꾸지 못했어요')}};
function av(p,n=44){const e=h('div',{class:'av',style:`width:${n}px;height:${n}px;font-size:${Math.round(n*.45)}px`});if(p&&typeof p.avatar==='string'&&p.avatar.startsWith('data:image/jpeg'))e.append(h('img',{src:p.avatar,alt:''}));else e.textContent=((p&&p.nickname)||'?').slice(0,1);return e}
function shrink(f,max,sq,q){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');let sw=im.width,sh=im.height,sx=0,sy=0;if(sq){const m=Math.min(sw,sh);sx=(sw-m)/2;sy=(sh-m)/2;sw=sh=m;c.width=c.height=max}else{const k=Math.min(1,max/Math.max(sw,sh));c.width=Math.round(sw*k);c.height=Math.round(sh*k)}c.getContext('2d').drawImage(im,sx,sy,sw,sh,0,0,c.width,c.height);sq?res(c.toDataURL('image/jpeg',q)):c.toBlob(b=>b?res(b):rej(new Error('사진을 불러오지 못했어요')),'image/jpeg',q)};im.onerror=()=>rej(new Error('사진을 불러오지 못했어요'));im.src=r.result};r.readAsDataURL(f)})}

/* ───── 데이터 ───── */
async function load(){
  try{
    const{data:{session}}=await sb.auth.getSession();
    S.user=session?session.user:null;
    if(S.user){
      S.me=ok(await sb.from('profiles').select('*').eq('id',S.user.id).maybeSingle());
      if(S.me&&S.me.approved)await loadView(true);
    }
  }catch(e){toast(msg(e))}
  S.ready=true;render();
}
async function loadView(first){
  const pr=ok(await sb.from('profiles').select('id,nickname,avatar,title,approved,is_test,bgm_id,bgm_title,is_admin,is_owner,status'));
  S.profiles={};pr.forEach(p=>S.profiles[p.id]=p);const mp=S.profiles[S.me.id];if(mp){S.me.is_admin=mp.is_admin;S.me.is_owner=mp.is_owner;if(!mp.is_admin)S.admin=false}
  S.settings=ok(await sb.from('settings').select('*').single());
  const[a,b,c]=await Promise.all([sb.rpc('my_inbox'),sb.rpc('my_notes'),sb.rpc('my_sent_replies')]);
  S.inbox=ok(a);S.notes=ok(b);S.sent=ok(c);try{S.favs=new Set((ok(await sb.from('member_fav').select('fav_id').eq('user_id',S.me.id))||[]).map(x=>x.fav_id))}catch(e){}{const old=new Set(S.noti.map(x=>x.id));S.noti=ok(await sb.from('notifications').select('*').eq('user_id',S.me.id).order('created_at',{ascending:false}).limit(50));if(S.nInit&&S.noti.some(x=>!x.is_read&&!old.has(x.id)))toast('새 알림이 왔어요');S.nInit=true}
  const t=S.admin?'admin':S.page?'page':S.tab;
  if(t==='feed'||t==='ask')await sb.rpc('mark_seen',{p_tab:t});
  try{S.news=ok(await sb.rpc('tab_news'))||{}}catch(e){}
  if(t==='home')S.left=ok(await sb.rpc('items_left'));
  if(t==='feed'){
    S.posts=ok(await sb.from('posts').select('*').order('created_at',{ascending:false}).limit(100));
    const ids=S.posts.map(p=>p.id);
    S.likes=ids.length?ok(await sb.from('likes').select('*').in('post_id',ids)):[];
    S.cmts=ids.length?ok(await sb.from('comments').select('*').in('post_id',ids).order('created_at')):[];
  }
  if(t==='ask'){S.qs=ok(await sb.rpc('question_list'));const qi=S.qs.map(q=>q.id);S.qcs=qi.length?ok(await sb.rpc('question_comment_list',{p_ids:qi})):[]}
  if(t==='page'){
    S.stk=ok(await sb.rpc('sticker_list',{p_board:S.page}));
    S.sleft=ok(await sb.rpc('stickers_left'));
    S.gb=ok(await sb.rpc('guest_list',{p_board:S.page}));S.gq=ok(await sb.rpc('guest_quota_today',{p_board:S.page}))||0;
  }
  if(t==='admin'){
    S.pend=ok(await sb.from('profiles').select('id,nickname,avatar,approved,is_test').eq('approved',false));
    S.alog=S.me.is_owner?ok(await sb.rpc('admin_items')):[];S.nlog=S.me.is_owner?ok(await sb.rpc('admin_notes')):[];
    S.tbox=S.me.is_owner?ok(await sb.rpc('admin_test_inbox')):null;S.mlim=ok(await sb.from('profiles').select('id,nickname,daily_limit,is_admin,is_owner').eq('approved',true).eq('is_test',false).order('nickname'));S.mlim.sort((a,b)=>a.nickname.localeCompare(b.nickname,'ko'));if(S.asTest&&S.tbox)S.tstk=ok(await sb.rpc('sticker_list',{p_board:S.tbox.id}));
  }
}
const act=async f=>{try{await f();await loadView();render()}catch(e){toast(msg(e))}};
const signOut=async()=>{await sb.auth.signOut();S.user=null;S.me=null;S.admin=false;S.mv=false;S.am=null;S.page=null;render()};
let VER=null;
async function verKey(){const g=async u=>{const r=await fetch(u,{method:'HEAD',cache:'no-store'});return r.headers.get('etag')||(r.headers.get('last-modified')||'')+(r.headers.get('content-length')||'')};return (await g('app.js'))+'|'+(await g('./'))}
function verBusy(){const a=document.activeElement;return !!(S.crop||S.sheet||S.pop||S.mp||S.pg||S.draft||S.qdraft||S.eh||S.et||S.pk||(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA')))}
async function chkVer(){try{const k=await verKey();if(VER===null){VER=k;return}if(k!==VER&&!verBusy()){toast('새 버전이 나왔어요. 새로고침할게요');setTimeout(()=>location.reload(),1200)}}catch(e){}}
chkVer();setInterval(chkVer,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)chkVer()});

/* ───── 화면 ───── */
function render(){
  if(!(S.mv&&!S.admin&&S.me&&S.me.is_admin&&S.me.approved))return render0();
  const sv={a:S.me.is_admin,o:S.me.is_owner,qs:S.qs,gb:S.gb,qcs:S.qcs};
  S.me.is_admin=false;S.me.is_owner=false;
  S.qs=(S.qs||[]).map(q=>({...q,author_nick:null}));S.qcs=(S.qcs||[]).map(q=>({...q,author_nick:null}));
  S.gb=(S.gb||[]).filter(g=>g.mine||S.page===S.me.id).map(g=>({...g,author_nick:g.anon?null:g.author_nick}));
  try{render0()}finally{S.me.is_admin=sv.a;S.me.is_owner=sv.o;S.qs=sv.qs;S.gb=sv.gb;S.qcs=sv.qcs}
  const a=$('#app');if(a.children[0])a.children[0].after(h('div',{class:'card note'},h('p',{class:'sub'},'회원 시점으로 보는 중이에요. 일반 회원에게 보이는 화면과 문구, 버튼이에요.')));
}
function render0(){
  const a=$('#app');a.replaceChildren();
  if(!S.ready){a.append(h('p',{class:'note'},'불러오는 중이에요…'));return}
  if(!S.user){a.append(authView());return}
  if(!S.me){a.append(h('p',{class:'note'},'프로필을 불러오지 못했어요.'),h('p',{class:'note'},h('button',{on:{click:signOut}},'로그아웃')));return}
  if(S.me.must_change_pw){a.append(pwView());return}
  if(!S.me.approved){a.append(h('div',{class:'card note',style:'margin-top:20vh'},ic('hourglass',64),h('h2',{},S.me.nickname+'님, 가입 신청이 완료됐어요'),h('p',{class:'sub'},'주인장이 승인하면 들어올 수 있어요.'),h('p',{},h('button',{on:{click:load}},'승인됐는지 확인'),' ',h('button',{class:'ghost',on:{click:signOut}},'로그아웃'))));return}
  a.append(head());
  const mine=S.profiles[S.me.id]||S.me;
  a.append(S.admin?(S.asTest&&S.me.is_owner?testView():adminView()):S.page?pageView():S.tab==='home'?homeView(mine):S.tab==='feed'?feedView():S.tab==='ask'?askView():inboxView());
  if(!S.admin){const cnt=S.inbox.filter(x=>!x.hidden).length+S.notes.length,pnew=!!(S.news&&(S.news.feed&&!(S.tab==='feed'&&!S.page)||S.news.ask&&!(S.tab==='ask'&&!S.page))),onP=(S.tab==='feed'||S.tab==='ask')&&!S.page;const dot=(st,txt)=>h('span',{style:'position:absolute;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;background:#ff3b3b;border:2px solid var(--line);color:#fff;font-weight:700;'+st},txt||'');a.append(h('nav',{},
  h('button',{class:S.tab==='home'&&!S.page?'':'ghost',on:{click:()=>go(()=>{S.tab='home';S.page=null})}},[ic('home'),' 홈']),
  h('button',{class:onP?'':'ghost',style:'position:relative',on:{click:()=>{S.pg=true;render()}}},[ic('star'),' 놀이터'],pnew?dot('top:2px;right:6px;width:10px;height:10px'):null),
  h('button',{class:S.tab==='inbox'&&!S.page?'':'ghost',style:'position:relative',on:{click:()=>go(()=>{S.tab='inbox';S.page=null})}},[ic('backpack'),' 꾸러미'],cnt?dot('top:-4px;right:0;min-width:18px;height:18px;padding:0 3px;font-size:10px;line-height:1;box-sizing:border-box',cnt>99?'99+':String(cnt)):null)))}
  if(S.sheet)a.append(sheetView());if(S.crop)a.append(cropView());if(S.nopen)a.append(notiSheet());if(S.pop)a.append(popView());if(S.mp)a.append(memberPop());if(S.pg)a.append(playPop());
}
async function go(f){S.et=false;S.eh=false;S.pk=null;S.sel=null;f();try{await loadView()}catch(e){toast(msg(e))}render()}
function bellBtn(){const n=S.noti.filter(x=>!x.is_read).length;return h('button',{class:'ghost','aria-label':'알림'+(n?' '+n+'개':''),style:'position:relative;padding:4px 8px',on:{click:()=>{S.nopen=true;render()}}},ic('bell',22),n?h('span',{style:'position:absolute;top:-3px;right:-3px;width:13px;height:13px;border-radius:50%;background:#ff3b3b;border:2px solid var(--line)'}):null)}function notiSheet(){const close=()=>{S.nopen=false;render()};const open=n=>{S.nopen=false;const t=n.target||'inbox';n.is_read=true;S.noti=S.noti.map(x=>x.id===n.id?n:x);sb.from('notifications').update({is_read:true}).eq('id',n.id).then(()=>{});go(()=>{S.admin=t==='admin'&&!!S.me.is_admin;S.am=S.admin?'pend':null;S.asTest=false;S.sheet=null;if(t.startsWith('page:')){S.page=t.slice(5)}else{S.page=null;S.tab=t==='feed'?'feed':t==='ask'?'ask':'inbox'}})};const isA=x=>x.target==='admin';const tab=S.me.is_admin&&S.ntab==='admin'?'admin':'member';const L=S.me.is_admin?S.noti.filter(x=>tab==='admin'?isA(x):!isA(x)):S.noti;const un=a=>S.noti.filter(x=>!x.is_read&&(a?isA(x):!isA(x))).length;const readAll=()=>{const ids=L.filter(x=>!x.is_read).map(x=>x.id);if(!ids.length)return;S.noti=S.noti.map(x=>ids.includes(x.id)?{...x,is_read:true}:x);sb.from('notifications').update({is_read:true}).in('id',ids).then(()=>{});render()};return h('div',{class:'mask',on:{click:e=>{if(e.target.classList.contains('mask'))close()}}},h('div',{class:'sheet',role:'dialog','aria-label':'알림',style:'max-height:80vh;overflow:auto'},h('div',{class:'row'},h('h2',{class:'grow',style:'margin:0'},'알림'),h('button',{class:'ghost',style:'padding:2px 10px;font-size:10.33px',on:{click:readAll}},'모두 읽음')),S.me.is_admin?h('div',{class:'row',style:'margin:8px 0;gap:6px'},...[['member','회원 알림'],['admin','관리자 알림']].map(([k,l])=>h('button',{class:tab===k?'':'ghost',style:'position:relative;padding:4px 14px;font-size:11.33px',on:{click:()=>{S.ntab=k;render()}}},l,un(k==='admin')?h('span',{'aria-label':'안 읽은 알림',style:'position:absolute;top:-2px;right:-2px;width:10px;height:10px;border-radius:50%;background:#ff3b3b;border:2px solid var(--line)'}):null))):null,L.length?L.map(n=>h('button',{class:'ghost',style:'display:flex;width:100%;margin:6px 0;text-align:left;box-shadow:none;border-radius:18px;gap:8px;align-items:center;'+(n.is_read?'color:#b9b0ab;border-color:#ddd5d0;background:transparent;font-weight:400':''),on:{click:()=>open(n)}},h('span',{class:'grow'},n.body,h('span',{style:'display:block;font-size:10.33px;font-weight:400;opacity:.8'},ago(n.created_at))))):h('p',{class:'sub',style:'margin-top:12px'},tab==='admin'?'관리자 알림이 없어요.':'아직 알림이 없어요.'),h('p',{},h('button',{class:'ghost',on:{click:close}},'닫기'))))}function head(){return h('div',{class:'row cloud'},h('button',{class:'ghost',style:'padding:0;border:none;background:none;box-shadow:none;border-radius:50%','aria-label':'새로고침',on:{click:()=>location.reload()}},ico('cute',40)),h('h1',{class:'grow'},'CorTis.luv'),S.me.is_admin&&h('button',{class:'ghost','aria-label':S.admin?'참여 화면 보기':'관리 화면 보기',title:S.admin?'참여 화면 보기':'관리 화면 보기',style:'padding:4px 8px',on:{click:()=>go(()=>{S.admin=!S.admin;S.asTest=false;S.sheet=null})}},ic(S.admin?'home':'gear',22)),S.mv&&!S.admin?h('button',{class:'ghost','aria-label':'관리자 시점으로',title:'관리자 시점으로',style:'padding:4px 8px',on:{click:()=>go(()=>{S.mv=false})}},ic('back',22)):(S.me.is_admin&&!S.admin?h('button',{class:'ghost','aria-label':'회원 시점',title:'회원 시점',style:'padding:4px 8px',on:{click:()=>go(()=>{S.mv=true;S.page=null;S.tab='home'})}},ic('eye',22)):null),bellBtn())}
function outBtn(){return h('button',{class:'ghost',style:'padding:2px 10px;font-size:10.33px',on:{click:signOut}},'로그아웃')}

function pwView(){const n1=h('input',{type:'password',placeholder:'새 비밀번호 (4자 이상)',autocomplete:'new-password'}),n2=h('input',{type:'password',placeholder:'새 비밀번호 확인',autocomplete:'new-password'});const save=async()=>{const v=n1.value;if(v.length<4)return toast('비밀번호는 4자 이상이에요');if(v==='0000')return toast('0000이 아닌 다른 비밀번호로 정해 주세요');if(v!==n2.value)return toast('비밀번호가 서로 달라요');try{const r=await sb.auth.updateUser({password:v+'~cortis'});if(r.error)throw r.error;ok(await sb.rpc('clear_must_change'));S.me.must_change_pw=false;toast('비밀번호를 바꿨어요');if(S.me.approved)await loadView(true);render()}catch(e){toast(msg(e))}};return h('div',{class:'card note',style:'margin-top:12vh'},h('h2',{},S.me.nickname+'님, 새 비밀번호를 정해 주세요'),h('p',{class:'sub'},'비밀번호가 초기화되어 임시 비밀번호(0000)로 들어왔어요.'),h('p',{},n1),h('p',{},n2),h('p',{},h('button',{on:{click:save}},'비밀번호 변경'),' ',h('button',{class:'ghost',on:{click:signOut}},'로그아웃')))}
function authView(){
  const login=S.mode==='login';
  const n=h('input',{placeholder:'닉네임 (10자 이내)',maxlength:'10',autocomplete:'username','aria-label':'닉네임'});
  const p=h('input',{type:'password',placeholder:'비밀번호 (4자 이상)',autocomplete:login?'current-password':'new-password','aria-label':'비밀번호'});
  const submit=async()=>{
    const nk=n.value.trim(),raw=p.value,pw=raw+'~cortis';
    if(!nk||raw.length<4)return toast('닉네임과 4자 이상의 비밀번호를 입력해 주세요');
    try{
      if(login){const r=await sb.auth.signInWithPassword({email:emailOf(nk),password:pw});if(r.error)throw new Error(/confirm/i.test(r.error.message)?'Supabase의 이메일 확인 설정을 꺼 주세요 (README 참고)':'닉네임 또는 비밀번호가 맞지 않아요')}
      else{
        if(ok(await sb.rpc('nick_taken',{p_nick:nk})))return toast('이미 쓰는 닉네임이에요');
        const r=await sb.auth.signUp({email:emailOf(nk),password:pw,options:{data:{nickname:nk}}});if(r.error)throw r.error;
        if(!r.data.session){S.mode='login';render();return toast('가입했어요. 로그인해 주세요')}
      }
      await load();
    }catch(e){toast(msg(e))}
  };
  p.addEventListener('keydown',e=>{if(e.key==='Enter')submit()});
  return h('div',{class:'card note',style:'margin-top:12vh'},ico('cute',84),h('h1',{},'CorTis.luv'),h('p',{class:'sub'},login?'닉네임과 비밀번호로 로그인해요.':'닉네임과 비밀번호로 가입하면 주인장이 승인해요.'),h('div',{style:'display:grid;gap:8px;margin:10px 0'},n,p),h('p',{},h('button',{on:{click:submit}},login?'로그인':'가입 신청')),h('p',{},h('button',{class:'ghost',on:{click:()=>{S.mode=login?'signup':'login';render()}}},login?'처음이에요 (가입)':'이미 계정이 있어요')));
}

function homeView(mine){
  const ni=h('input',{value:mine.nickname,maxlength:'10','aria-label':'닉네임'}),si=h('input',{value:mine.status||'',maxlength:'20',placeholder:'님은 지금… (20자 이내)','aria-label':'상태 메시지'});
  const f=h('input',{type:'file',accept:'image/*',style:'display:none',on:{change:e=>{const x=e.target.files[0];e.target.value='';if(x)startCrop(x)}}});
  const save=()=>{const n=ni.value.trim();if(!n)return;act(async()=>{ok(await sb.from('profiles').update({nickname:n,status:si.value.trim().slice(0,20)||null}).eq('id',S.me.id));S.me.nickname=n;S.eh=false;toast('저장했어요')})};
  return h('div',{},
    h('div',{class:'card'},h('div',{class:'row'},S.eh?h('button',{class:'ghost',style:'padding:0;border-radius:50%','aria-label':'프로필 사진 바꾸기',on:{click:()=>f.click()}},av(mine,64)):av(mine,64),f,S.eh?ni:h('b',{class:'grow'},mine.nickname),S.eh?h('button',{on:{click:save}},'저장'):null),S.eh?h('div',{style:'margin-top:8px'},si):(mine.status?h('div',{style:'margin-top:4px'},h('span',{style:'font-size:11.33px;color:#b9b0ab;font-weight:400'},'님은 지금 '+mine.status)):null),h('div',{class:'row',style:'margin-top:6px;gap:6px'},h('button',{class:'ghost',style:'padding:2px 10px;font-size:10.33px',on:{click:()=>{S.eh=!S.eh;render()}}},S.eh?'취소':'수정'),outBtn(),S.eh&&!S.me.is_owner?h('button',{class:'ghost',style:'padding:2px 10px;font-size:10.33px;color:#c0495f',on:{click:leaveSite}},'회원 탈퇴'):null),
      h('div',{class:'ban',style:'border-radius:22px'},'오늘 남은 아이템 '+S.left+'개',h('div',{class:'sub'},'발송 시간 '+S.settings.start_hour+':00~'+S.settings.end_hour+':00 '+(isOpen()?'(지금 보낼 수 있어요)':'(지금은 보낼 수 없어요)')))),
    h('p',{},h('button',{class:'ghost',on:{click:()=>go(()=>{S.page=S.me.id})}},[ic('home',18),' 내 페이지'])),
    h('h2',{style:'margin-top:20px'},'가입한 사람들 '+members().length),
    members().length?members().map(p=>h('div',{class:'card row',role:'button',tabindex:'0','aria-label':p.nickname+' 메뉴 열기',style:'margin:8px 0;cursor:pointer',on:{click:()=>{S.mp=p.id;render()},keydown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();S.mp=p.id;render()}}}},av(p),h('div',{class:'grow'},h('b',{},p.nickname),S.favs.has(p.id)?h('span',{style:'margin-left:4px'},ic('heart',16)):null,p.status?h('span',{style:'font-size:11.33px;color:#b9b0ab;font-weight:400'},' 님은 지금 '+p.status):null))):h('p',{class:'sub'},'아직 가입한 사람이 없어요. 승인되면 여기에 나타나요.'));
}

function startCrop(file){const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{S.crop={im,u,zoom:1,ox:0,oy:0};render()};im.onerror=()=>{URL.revokeObjectURL(u);toast('이 사진은 열 수 없어요. 다른 사진을 골라 주세요')};im.src=u}
function cropView(){const c=S.crop,im=c.im,V=240,W=im.naturalWidth,H=im.naturalHeight,base=V/Math.min(W,H);
  const sc=()=>base*c.zoom;const clamp=()=>{const mx=Math.max(0,(W*sc()-V)/2),my=Math.max(0,(H*sc()-V)/2);c.ox=Math.min(mx,Math.max(-mx,c.ox));c.oy=Math.min(my,Math.max(-my,c.oy))};
  const img=h('img',{src:c.u,alt:'자를 사진',draggable:'false',style:'position:absolute;max-width:none;user-select:none;-webkit-user-drag:none;pointer-events:none'});
  const place=()=>{clamp();img.style.width=W*sc()+'px';img.style.height=H*sc()+'px';img.style.left=(V/2-W*sc()/2+c.ox)+'px';img.style.top=(V/2-H*sc()/2+c.oy)+'px'};place();
  const vp=h('div',{style:'position:relative;width:'+V+'px;height:'+V+'px;overflow:hidden;border-radius:24px;touch-action:none;cursor:grab;margin:0 auto;background:#eee'},img,h('div',{style:'position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 400px rgba(255,255,255,.55);border:2px dashed #6b4f5c;pointer-events:none'}));
  let dr=null;vp.addEventListener('pointerdown',e=>{dr={x:e.clientX,y:e.clientY,ox:c.ox,oy:c.oy};vp.setPointerCapture(e.pointerId);e.preventDefault()});vp.addEventListener('pointermove',e=>{if(!dr)return;c.ox=dr.ox+e.clientX-dr.x;c.oy=dr.oy+e.clientY-dr.y;place()});const end=()=>{dr=null};vp.addEventListener('pointerup',end);vp.addEventListener('pointercancel',end);
  const zr=h('input',{type:'range',min:'1',max:'3',step:'0.02','aria-label':'확대','style':'width:100%',on:{input:e=>{c.zoom=Number(e.target.value);place()}}});zr.value=String(c.zoom);
  const close=()=>{URL.revokeObjectURL(c.u);S.crop=null;render()};
  const apply=()=>{clamp();const O=128,cv=document.createElement('canvas');cv.width=cv.height=O;const k=sc(),sw=V/k,sx=(W*k/2-V/2-c.ox)/k,sy=(H*k/2-V/2-c.oy)/k;cv.getContext('2d').drawImage(im,sx,sy,sw,sw,0,0,O,O);const url=cv.toDataURL('image/jpeg',.8);URL.revokeObjectURL(c.u);S.crop=null;act(async()=>{ok(await sb.from('profiles').update({avatar:url}).eq('id',S.me.id))})};
  return h('div',{class:'mask',on:{click:e=>{if(e.target.classList.contains('mask'))close()}}},h('div',{class:'sheet',role:'dialog','aria-label':'프로필 사진 자르기'},h('h2',{style:'margin:0 0 6px'},'프로필 사진 자르기'),h('p',{class:'sub'},'사진을 끌어서 위치를 맞추고, 아래 막대로 크기를 바꿔요. 점선 원 안이 보여요.'),vp,h('div',{style:'margin:12px 0 4px'},zr),h('div',{class:'row',style:'margin-top:8px'},h('button',{on:{click:apply}},'적용'),h('button',{class:'ghost',on:{click:close}},'취소'))))}
async function leaveSite(){if(!confirm('정말 탈퇴할까요? 내가 쓴 글, 보낸 아이템과 쪽지, 붙인 스티커가 모두 지워지고 되돌릴 수 없어요.'))return;const w=prompt('확인을 위해 "탈퇴"라고 입력해 주세요');if(w===null||w.trim()!=='탈퇴')return toast('탈퇴를 취소했어요');try{try{const r=await sb.storage.from('post-images').list(S.me.id);if(r.data&&r.data.length)await sb.storage.from('post-images').remove(r.data.map(f=>S.me.id+'/'+f.name))}catch(e){}ok(await sb.rpc('delete_me'));await signOut();toast('탈퇴했어요. 그동안 고마웠어요')}catch(e){toast(msg(e))}}
function customForm(to){const c=S.cu;const f=h('input',{type:'file',accept:'image/*',style:'display:none',on:{change:async e=>{const x=e.target.files[0];if(!x)return;try{c.img=await shrink(x,200,true,.75);render()}catch(er){toast(msg(er))}}}});const ni=h('input',{maxlength:'5',placeholder:'아이템 이름 (5글자 이내)','aria-label':'아이템 이름',on:{input:e=>{c.name=e.target.value}}});ni.value=c.name;
  const send=()=>{const n=c.name.trim();if(!c.img)return toast('사진을 올려 주세요');if(!n)return toast('아이템 이름을 적어 주세요');if([...n].length>5)return toast('이름은 5글자 이내로 적어 주세요');if(!confirm(n+' 아이템을 보낼까요?'))return;S.sheet=null;S.cu=null;act(async()=>{ok(await sb.rpc('send_item',{p_receiver:to,p_kind:'custom',p_name:n,p_img:c.img}));toast('보냈어요! 상대에게는 익명으로 전달돼요')})};
  return [h('p',{class:'sub'},'사진을 올리고 이름을 정해 보내요. 받는 사람에게는 보낸 사람이 보이지 않아요.'),h('div',{class:'row',style:'flex-wrap:wrap'},h('button',{class:'ghost',style:'padding:0;border-radius:18px','aria-label':'사진 고르기',on:{click:()=>f.click()}},c.img?custImg(c.img,96):h('span',{style:'display:inline-flex;width:96px;height:96px;align-items:center;justify-content:center;border:2px dashed #d9b8c4;border-radius:18px'},ic('camera',36))),f,h('div',{class:'grow'},ni)),h('div',{class:'row',style:'margin-top:10px'},h('button',{on:{click:send}},'보내기'),h('button',{class:'ghost',on:{click:()=>{S.cu=null;render()}}},'뒤로'))]}
function sheetView(){
  const to=S.sheet,close=()=>{S.sheet=null;render()};
  return h('div',{class:'mask',on:{click:e=>{if(e.target.classList.contains('mask'))close()}}},h('div',{class:'sheet',role:'dialog','aria-label':'보내기'},
    h('h2',{},nick(to)+'님에게'),
    h('div',{class:'row',style:'margin-bottom:10px'},h('button',{class:S.sk==='note'?'ghost':'',on:{click:()=>{S.sk='item';S.cu=null;render()}}},'아이템'),h('button',{class:S.sk==='note'?'':'ghost',on:{click:()=>{S.sk='note';render()}}},'쪽지')),
    S.sk==='note'?noteForm(to):S.cu?customForm(to):[h('p',{class:'sub'},'받는 사람에게는 보낸 사람이 보이지 않아요.'),h('div',{class:'grid'},ITEMS.map(([k,,n])=>h('button',{class:'it',on:{click:()=>{if(!confirm(n+' 아이템을 보낼까요?'))return;S.sheet=null;act(async()=>{ok(await sb.rpc('send_item',{p_receiver:to,p_kind:k}));toast('보냈어요! 상대에게는 익명으로 전달돼요')})}}},ico(k,56),n)),h('button',{class:'it',style:'background:#fff3bf','aria-label':'커스텀 아이템 만들기',on:{click:()=>{S.cu={name:'',img:null};render()}}},ic('camera',48),'커스텀'))],
    h('p',{},h('button',{class:'ghost',on:{click:close}},'닫기'))));
}
function noteForm(to){
  const t=h('textarea',{maxlength:'100',rows:'3',placeholder:'100자 이내','aria-label':'쪽지 내용'});
  const k=h('select',{'aria-label':'쪽지 종류'},h('option',{value:'oneway'},'일방 쪽지 (답장 없음)'),h('option',{value:'reply'},'답장 한 번 받기'));
  const an=h('input',{type:'checkbox',checked:'checked',style:'width:auto'});
  return [t,h('div',{style:'margin:8px 0'},k),h('label',{class:'row'},an,'익명으로 보내기'),h('p',{},h('button',{on:{click:()=>{const x=t.value.trim();if(!x)return toast('내용을 입력해 주세요');S.sheet=null;act(async()=>{ok(await sb.rpc('send_note',{p_receiver:to,p_kind:k.value,p_anon:an.checked,p_body:x}));toast('쪽지를 보냈어요')})}}},'쪽지 보내기'))];
}

function playPop(){const close=()=>{S.pg=false;render()};const row=(icn,label,k)=>h('button',{class:'ghost',style:'position:relative;display:flex;width:100%;align-items:center;gap:10px;margin:6px 0;text-align:left;box-shadow:none;border-radius:18px;padding:10px 14px',on:{click:()=>{S.pg=false;go(()=>{S.tab=k;S.page=null})}}},icn,h('span',{class:'grow'},label),S.news&&S.news[k]&&!(S.tab===k&&!S.page)?h('span',{'aria-label':'새 글',style:'width:10px;height:10px;border-radius:50%;background:#ff3b3b;border:2px solid var(--line)'}):null);
  return h('div',{class:'mask',style:'align-items:center',on:{click:e=>{if(e.target.classList.contains('mask'))close()}}},h('div',{class:'card',role:'dialog','aria-label':'놀이터',style:'position:relative;width:calc(100% - 32px);max-width:360px;margin:auto'},
    h('button',{class:'ghost','aria-label':'닫기',style:'position:absolute;top:8px;right:8px;padding:4px 8px',on:{click:close}},ic('x',18)),
    h('b',{style:'display:block;padding-right:36px;margin-bottom:6px'},'놀이터'),
    row(ic('chick',22),'코르위터','feed'),row(ic('ask',22),'익명질문','ask')))}
function memberPop(){const p=S.profiles[S.mp];const close=()=>{S.mp=null;render()};if(!p){S.mp=null;return h('div')}const fav=S.favs.has(p.id);
  const row=(icn,label,fn)=>h('button',{class:'ghost',style:'display:flex;width:100%;align-items:center;gap:10px;margin:6px 0;text-align:left;box-shadow:none;border-radius:18px;padding:10px 14px',on:{click:fn}},icn,h('span',{class:'grow'},label));
  return h('div',{class:'mask',style:'align-items:center',on:{click:e=>{if(e.target.classList.contains('mask'))close()}}},h('div',{class:'card',role:'dialog','aria-label':p.nickname+' 메뉴',style:'position:relative;width:calc(100% - 32px);max-width:360px;margin:auto'},
    h('button',{class:'ghost','aria-label':'닫기',style:'position:absolute;top:8px;right:8px;padding:4px 8px',on:{click:close}},ic('x',18)),
    h('div',{class:'row',style:'padding-right:36px;margin-bottom:6px'},av(p,44),h('b',{class:'grow'},p.nickname)),
    row(ic('home',22),'홈 가기',()=>{S.mp=null;go(()=>{S.page=p.id})}),
    row(ic('mail',22),'아이템/쪽지 보내기',()=>{S.mp=null;S.sheet=p.id;S.sk='item';S.cu=null;render()}),
    row(h('span',{style:'display:inline-flex;'+(fav?'':'opacity:.4')},ic('heart',22)),fav?'즐겨찾기 해제':'즐겨찾기',()=>toggleFav(p.id))))}
function noteIco(n){const s=document.createElement('span');s.style.cssText='display:inline-flex;flex:none';s.setAttribute('aria-hidden','true');s.innerHTML='<svg width="44" height="44" viewBox="0 0 64 64"><g stroke="#6b3a2e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M14 8h30l8 8v40a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z" fill="#fff3c9"/><path d="M44 8v8h8" fill="#ffe08a"/><path d="M19 26h26M19 34h26M19 42h16"/><path d="M45 50l-3-3a2.2 2.2 0 0 1 3-3a2.2 2.2 0 0 1 3 3z" fill="#ff8aa5"/></g></svg>';return s}
function noteSender(n){return n.sender_nick||'익명'}
function popView(){const n=S.notes.find(x=>x.id===S.pop);const close=()=>{S.pop=null;render()};if(!n){S.pop=null;return h('div')}
  const box=h('div',{class:'card',role:'dialog','aria-label':'쪽지',style:'position:relative;width:calc(100% - 32px);max-width:420px;max-height:80vh;overflow:auto;margin:auto'},
    h('button',{class:'ghost','aria-label':'닫기',style:'position:absolute;top:8px;right:8px;padding:4px 8px',on:{click:close}},ic('x',18)),
    h('div',{class:'sub',style:'padding-right:36px'},noteSender(n)+' · '+when(n.created_at)),
    h('div',{style:'margin-top:8px;white-space:pre-wrap;overflow-wrap:anywhere'},n.body));
  if(n.kind==='reply'){
    if(n.reply)box.append(h('div',{class:'ban'},'내 답장: '+n.reply));
    else{const i=h('input',{maxlength:'100',placeholder:'답장은 한 번만 보낼 수 있어요 (100자)','aria-label':'답장'});box.append(h('div',{class:'row',style:'margin-top:8px'},i,h('button',{on:{click:()=>{const x=i.value.trim();if(x)act(async()=>ok(await sb.rpc('reply_note',{p_id:n.id,p_body:x})))}}},'답장')))}
  }
  return h('div',{class:'mask',style:'align-items:center',on:{click:e=>{if(e.target.classList.contains('mask'))close()}}},box)}
function itemGrid(list,mode){return h('div',{style:'display:grid;grid-template-columns:repeat(4,1fr);gap:8px'},...list.map(r=>{const[,e,n]=item(r.kind,r);e.firstChild&&e.firstChild.setAttribute&&e.firstChild.setAttribute('width','44');const lab=h('div',{style:'font-size:10.33px;line-height:1.3;overflow-wrap:anywhere;margin-top:2px'},n);let t=null;const st='display:flex;flex-direction:column;align-items:center;padding:8px 2px;box-shadow:none;border-radius:18px;min-width:0';
  if(mode){const hide=mode==='hide';return h('div',{style:st+';border:2px solid var(--line);background:var(--card,#fff)'},e,lab,h('div',{style:'font-size:10px;color:#b9b0ab'},when(r.created_at)),h('button',{class:'ghost','aria-label':n+(hide?' 숨기기':' 복구하기'),style:'padding:2px 10px;font-size:10.33px;margin-top:4px',on:{click:()=>setHide(r,hide)}},hide?'숨기기':'복구'))}
  return h('button',{class:'ghost',style:st,on:{click:()=>{lab.textContent=when(r.created_at);clearTimeout(t);t=setTimeout(()=>{lab.textContent=n},1800)}}},e,lab)}))}
async function setHide(r,hide){r.hidden=hide;render();try{ok(await sb.rpc('item_hide',{p_id:r.id,p_hide:hide}))}catch(e){r.hidden=!hide;render();toast('바꾸지 못했어요')}}
function inboxView(){
  const grid=(list,cell)=>h('div',{style:'display:grid;grid-template-columns:repeat(4,1fr);gap:8px'},...list.map(cell));
  return h('div',{},h('div',{class:'row'},h('h2',{class:'grow',style:'margin:0'},'받은 아이템'),S.inbox.length?h('button',{class:S.imode?'':'ghost',style:'padding:2px 12px;font-size:10.33px',on:{click:()=>{S.imode=!S.imode;render()}}},S.imode?'관리 끝내기':'관리'):null),
    (()=>{const vis=S.inbox.filter(x=>!x.hidden),hid=S.inbox.filter(x=>x.hidden);return h('div',{},S.imode?h('div',{},h('p',{class:'sub'},'숨기면 목록에서 보이지 않아요. 아래 숨긴 아이템에서 다시 복구할 수 있어요.'),vis.length?itemGrid(vis,'hide'):h('p',{class:'sub'},'보이는 아이템이 없어요.'),h('h2',{style:'margin-top:16px'},'숨긴 아이템 '+hid.length),hid.length?itemGrid(hid,'restore'):h('p',{class:'sub'},'숨긴 아이템이 없어요.')):(vis.length?itemGrid(vis):h('p',{class:'sub'},S.inbox.length?'보이는 아이템이 없어요. 관리에서 숨긴 아이템을 복구할 수 있어요.':'아직 받은 아이템이 없어요.')))})(),
    h('h2',{style:'margin-top:20px'},'받은 쪽지'),S.notes.length?grid(S.notes,n=>h('button',{class:'ghost','aria-label':'쪽지 '+noteSender(n),style:'display:flex;flex-direction:column;align-items:center;padding:8px 2px;box-shadow:none;border-radius:18px;min-width:0',on:{click:()=>{S.pop=n.id;render()}}},noteIco(n),h('div',{style:'font-size:10.33px;line-height:1.3;overflow-wrap:anywhere;margin-top:2px'},noteSender(n)))):h('p',{class:'sub'},'아직 받은 쪽지가 없어요.'),
    S.sent.length?h('h2',{style:'margin-top:20px'},'내 쪽지의 답장'):null,
    S.sent.map(n=>h('div',{class:'card'},h('div',{class:'sub'},n.receiver_nick+'님에게 보낸 쪽지: '+n.body),h('div',{},n.reply))));
}

function feedView(){
  const cnt=h('span',{class:'sub'},S.draft.length+'/140');
  const t=h('textarea',{maxlength:'140',rows:'3',placeholder:'지금 무슨 생각을 하고 있나요?','aria-label':'한마디',on:{input:e=>{S.draft=e.target.value;cnt.textContent=S.draft.length+'/140'}}});t.value=S.draft;
  const f=h('input',{type:'file',accept:'image/*',style:'display:none',on:{change:async e=>{const x=e.target.files[0];if(!x)return;try{const b=await shrink(x,1024,false,.8);S.dimg={blob:b,url:URL.createObjectURL(b)};render()}catch(er){toast(msg(er))}}}});
  const post=()=>{const x=S.draft.trim();if(!x&&!S.dimg)return toast('한마디나 사진을 넣어 주세요');act(async()=>{let path=null;if(S.dimg){path=S.me.id+'/'+Date.now()+'.jpg';const u=await sb.storage.from('post-images').upload(path,S.dimg.blob,{contentType:'image/jpeg'});if(u.error)throw u.error}ok(await sb.from('posts').insert({author:S.me.id,body:x.slice(0,140),image_path:path}));S.draft='';S.dimg=null})};
  const ps=S.posts;
  return h('div',{},h('h2',{class:'row'},ic('chick',26),'코르위터'),
    h('div',{class:'card'},h('div',{class:'row',style:'align-items:flex-start'},av(S.profiles[S.me.id]||S.me,44),h('div',{class:'grow'},t)),
      S.dimg?h('div',{style:'margin-top:8px'},h('img',{src:S.dimg.url,alt:'첨부할 사진',class:'pimg'}),h('button',{class:'ghost',style:'margin-top:6px',on:{click:()=>{S.dimg=null;render()}}},'사진 빼기')):null,
      h('div',{class:'row',style:'margin-top:8px'},h('button',{class:'ghost','aria-label':'사진 첨부',on:{click:()=>f.click()}},[ic('camera',18),' 사진']),f,h('div',{class:'grow',style:'text-align:right'},cnt),h('button',{on:{click:post}},'올리기'))),
    ps.length?ps.map(postCard):h('div',{class:'card note',style:'margin-top:12px'},h('p',{class:'sub'},'아직 올라온 글이 없어요. 첫 한마디를 남겨 보세요.')));
}
function qbody(q){const tg=q.tags||[];const all=q.body.includes('@모두에게');if(!tg.length&&!all)return q.body;const esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const re=new RegExp('('+tg.map(t=>'@'+esc(t.nickname)).concat(all?['@모두에게']:[]).join('|')+')');return q.body.split(re).map(x=>{if(x==='@모두에게')return h('span',{style:'color:#e0709a;font-weight:700'},x);const t=tg.find(y=>'@'+y.nickname===x);return t?h('span',{style:'color:#e0709a;font-weight:700;cursor:pointer',on:{click:()=>go(()=>{S.page=t.id})}},x):x})}
function questionCard(q){const cm=S.qcs.filter(c=>c.question_id===q.id),open=S.qopen===q.id;const ci=h('input',{maxlength:'100',placeholder:'답변 (100자 이내, 익명이에요)','aria-label':'답변'});const send=()=>{const x=ci.value.trim();if(x)act(async()=>ok(await sb.rpc('question_comment_add',{p_q:q.id,p_body:x.slice(0,100)})))};ci.addEventListener('keydown',e=>{if(e.key==='Enter')send()});
  return h('div',{class:'card'},h('div',{class:'row'},h('span',{style:'display:inline-flex;width:40px;height:40px;border-radius:50%;background:#eef4ff;align-items:center;justify-content:center;flex:none'},ic('ask',28)),h('div',{class:'grow'},h('b',{},'익명'),h('div',{class:'sub'},ago(q.created_at)),q.author_nick?h('div',{class:'sub',style:'color:#e0709a'},'작성자: '+q.author_nick):null),(q.mine||S.me.is_admin)?h('button',{class:'ghost',on:{click:()=>{if(confirm('이 질문을 삭제할까요?'))act(async()=>ok(await sb.rpc('question_delete',{p_id:q.id})))}}},'삭제'):null),
    h('div',{style:'margin:8px 0;white-space:pre-wrap;overflow-wrap:anywhere'},qbody(q)),
    h('div',{class:'row',style:'margin-top:8px'},h('button',{class:'ghost',on:{click:()=>{S.qopen=open?null:q.id;render()}}},[ic('comment',18),' 답변 '+cm.length])),
    open?h('div',{style:'margin-top:10px'},cm.map(c=>{return h('div',{class:'row',style:'margin:6px 0'},h('span',{style:'display:inline-flex;width:28px;height:28px;border-radius:50%;background:#eef4ff;align-items:center;justify-content:center;flex:none'},ic('ask',20)),h('div',{class:'grow'},h('b',{},'익명'+(c.author_nick?'('+c.author_nick+')':'')+' '),c.body,h('div',{class:'sub'},ago(c.created_at))),(c.mine||S.me.is_owner)?h('button',{class:'ghost',style:'padding:2px 10px',on:{click:()=>act(async()=>ok(await sb.rpc('question_comment_delete',{p_id:c.id})))}},'삭제'):null)}),h('div',{class:'row',style:'margin-top:8px'},ci,h('button',{on:{click:send}},'등록'))):null)}
function askView(){const cnt=h('span',{class:'sub'},S.qdraft.length+'/200');const sug=h('div',{style:'display:none;margin-top:6px;flex-wrap:wrap;gap:6px'});
  const t=h('textarea',{maxlength:'200',rows:'3',placeholder:'익명으로 질문해 보세요. @를 쓰면 사람을 부를 수 있어요','aria-label':'익명질문'});t.value=S.qdraft;
  const people=()=>Object.values(S.profiles).filter(p=>p.approved&&!p.is_test&&p.id!==S.me.id).sort((a,b)=>a.nickname.localeCompare(b.nickname,'ko'));
  const upd=()=>{S.qdraft=t.value;cnt.textContent=S.qdraft.length+'/200';const pos=t.selectionStart==null?t.value.length:t.selectionStart;const m=t.value.slice(0,pos).match(/@([^\s@]*)$/);sug.replaceChildren();if(!m){sug.style.display='none';return}const q=m[1].toLowerCase();const list=[{id:'all',nickname:'모두에게'},...people()].filter(p=>p.nickname.toLowerCase().includes(q)).slice(0,8);if(!list.length){sug.style.display='none';return}sug.style.display='flex';list.forEach(p=>sug.append(h('button',{class:'ghost',style:'padding:4px 12px',on:{click:()=>{const pos2=t.selectionStart==null?t.value.length:t.selectionStart;const before=t.value.slice(0,pos2).replace(/@([^\s@]*)$/,'@'+p.nickname+' ');t.value=before+t.value.slice(pos2);if(p.id!=='all')S.qtags[p.id]=p.nickname;t.focus();t.setSelectionRange(before.length,before.length);upd()}}},'@'+p.nickname)))};
  t.addEventListener('input',upd);t.addEventListener('keyup',e=>{if(e.key.startsWith('Arrow'))upd()});t.addEventListener('click',upd);
  const post=()=>{const x=t.value.trim();if(!x)return toast('질문을 적어 주세요');const tags=Object.keys(S.qtags).filter(id=>x.includes('@'+S.qtags[id]));act(async()=>{ok(await sb.rpc('question_add',{p_body:x.slice(0,200),p_tags:tags}));S.qdraft='';S.qtags={}})};
  return h('div',{},h('h2',{class:'row'},ic('ask',26),'익명질문'),
    h('div',{class:'card'},t,sug,h('div',{class:'row',style:'margin-top:8px'},h('div',{class:'grow sub'},'올린 사람도 답변하는 사람도 익명이에요'),cnt,h('button',{on:{click:post}},'익명으로 올리기'))),
    S.qs.length?S.qs.map(questionCard):h('div',{class:'card note',style:'margin-top:12px'},h('p',{class:'sub'},'아직 질문이 없어요. 첫 질문을 남겨 보세요.')))}
function postCard(p){
  const au=S.profiles[p.author]||{nickname:'알 수 없음'};
  const lk=S.likes.filter(l=>l.post_id===p.id),liked=lk.some(l=>l.user_id===S.me.id);
  const cm=S.cmts.filter(c=>c.post_id===p.id),open=S.open===p.id;
  const canDel=p.author===S.me.id||S.me.is_owner;
  const like=()=>act(async()=>{ok(await (liked?sb.from('likes').delete().eq('post_id',p.id).eq('user_id',S.me.id):sb.from('likes').insert({post_id:p.id,user_id:S.me.id})))});
  const delPost=()=>act(async()=>{ok(await sb.from('posts').delete().eq('id',p.id));if(p.image_path&&p.author===S.me.id)await sb.storage.from('post-images').remove([p.image_path])});
  const ci=h('input',{maxlength:'100',placeholder:'댓글 (100자 이내)','aria-label':'댓글'});
  const send=()=>{const x=ci.value.trim();if(x)act(async()=>ok(await sb.from('comments').insert({post_id:p.id,author:S.me.id,body:x.slice(0,100)})))};
  ci.addEventListener('keydown',e=>{if(e.key==='Enter')send()});
  const img=typeof p.image_path==='string'&&p.image_path?sb.storage.from('post-images').getPublicUrl(p.image_path).data.publicUrl:'';
  return h('div',{class:'card'},
    h('div',{class:'row'},h('button',{class:'ghost',style:'padding:0;border-radius:50%','aria-label':au.nickname+' 페이지',on:{click:()=>go(()=>{S.page=p.author})}},av(au,40)),h('div',{class:'grow'},h('b',{},au.nickname),h('div',{class:'sub'},ago(p.created_at))),canDel?h('button',{class:'ghost',on:{click:delPost}},'삭제'):null),
    p.body?h('div',{style:'margin:8px 0;white-space:pre-wrap;overflow-wrap:anywhere'},p.body):null,
    img?h('img',{src:img,alt:'첨부 사진',class:'pimg',loading:'lazy'}):null,
    h('div',{class:'row',style:'margin-top:8px'},h('button',{class:liked?'':'ghost','aria-pressed':String(liked),on:{click:like}},[ic(liked?'heart':'heartO',18),' '+lk.length]),h('button',{class:'ghost',on:{click:()=>{S.open=open?null:p.id;render()}}},[ic('comment',18),' '+cm.length])),
    open?h('div',{style:'margin-top:10px'},cm.map(c=>{const cu=S.profiles[c.author]||{nickname:'알 수 없음'};const canR=p.author===S.me.id&&c.author!==S.me.id&&!c.reply,ri=h('input',{maxlength:'100',placeholder:'답글 (100자 이내, 하나만 달 수 있어요)','aria-label':'답글'});const sendR=()=>{const x=ri.value.trim();if(x)act(async()=>{ok(await sb.rpc('comment_reply',{p_id:c.id,p_body:x.slice(0,100)}));S.ro=null})};ri.addEventListener('keydown',e=>{if(e.key==='Enter')sendR()});return h('div',{},h('div',{class:'row',style:'margin:6px 0'},av(cu,28),h('div',{class:'grow'},h('b',{},cu.nickname+' '),c.body,h('div',{class:'sub'},ago(c.created_at))),(c.author===S.me.id||S.me.is_owner)?h('button',{class:'ghost',style:'padding:2px 10px',on:{click:()=>act(async()=>ok(await sb.from('comments').delete().eq('id',c.id)))}},'삭제'):null),c.reply?h('div',{class:'row',style:'margin:2px 0 6px 36px;padding:6px 10px;background:#fff3f7;border-radius:14px'},h('div',{class:'grow'},h('b',{},au.nickname+' '),c.reply,h('div',{class:'sub'},'글쓴이 답글')),(p.author===S.me.id||S.me.is_owner)?h('button',{class:'ghost',style:'padding:2px 10px',on:{click:()=>act(async()=>ok(await sb.rpc('comment_reply_delete',{p_id:c.id})))}},'삭제'):null):canR?(S.ro===c.id?h('div',{class:'row',style:'margin:2px 0 6px 36px'},ri,h('button',{on:{click:sendR}},'등록'),h('button',{class:'ghost',on:{click:()=>{S.ro=null;render()}}},'취소')):h('div',{style:'margin:0 0 6px 36px'},h('button',{class:'ghost',style:'padding:2px 10px',on:{click:()=>{S.ro=c.id;render()}}},'답글 달기'))):null)}),h('div',{class:'row',style:'margin-top:8px'},ci,h('button',{on:{click:send}},'등록'))):null);
}

function ytId(u){try{const x=new URL(u.startsWith('http')?u:'https://'+u);const d=x.hostname.replace(/^(www|m|music)\./,'');let id=null;if(d==='youtu.be')id=x.pathname.slice(1).split('/')[0];else if(d==='youtube.com'){if(x.pathname==='/watch')id=x.searchParams.get('v');else{const m=x.pathname.match(/^\/(shorts|embed|live|v)\/([^/?]+)/);if(m)id=m[2]}}return /^[A-Za-z0-9_-]{11}$/.test(id||'')?id:null}catch(e){return null}}function bgm(p){if(!p.bgm_id)return null;const on=S.bgmOn===p.id;return h('div',{style:'margin:6px 0'},h('div',{class:'row'},h('button',{class:on?'':'ghost',style:'padding:2px 10px','aria-label':on?'BGM 멈추기':'BGM 재생',on:{click:()=>{S.bgmOn=on?null:p.id;render()}}},ic(on?'stop':'play',18)),h('div',{class:'grow sub'},[ic('note',16),' '+(p.bgm_title||'제목 없는 노래')])),on?h('iframe',{src:'https://www.youtube.com/embed/'+p.bgm_id+'?autoplay=1&loop=1&playlist='+p.bgm_id+'&playsinline=1',allow:'autoplay; encrypted-media',title:'BGM',style:'width:100%;max-width:280px;aspect-ratio:16/9;border:2px solid var(--line);border-radius:14px;margin-top:6px'}):null)}function chalk(list,mine,board,ro){const el=h('div',{class:'chalk',style:'display:block;position:relative;height:280px;padding:0;overflow:hidden'});list.forEach(x=>el.append(h('div',{class:'st',style:'position:absolute;left:'+x.x+'%;top:'+x.y+'%;transform:translate(-50%,-50%)'+(mine&&!ro?';cursor:pointer':'')+(mine&&!ro&&S.sel===x.id?';outline:2px dashed #6b4f5c;outline-offset:3px;border-radius:10px':'')},mine&&!ro?h('span',{style:'display:inline-flex',role:'button','aria-label':'누가 붙였는지 보기',on:{click:async()=>{S.sel=S.sel===x.id?null:x.id;render();if(S.sel===x.id){try{const n=ok(await sb.rpc('sticker_sender',{p_id:x.id}));toast((n||'알 수 없는 사람')+'님이 붙인 스티커예요')}catch(er){toast(msg(er))}}}}},stkIc(x.kind,40)):stkIc(x.kind,40),mine&&!ro&&S.sel===x.id?h('button',{class:'ghost','aria-label':'스티커 삭제',style:'position:absolute;top:-6px;right:-8px;padding:0 6px;font-size:10.33px;line-height:1.3',on:{click:e=>{e.stopPropagation();act(async()=>ok(await sb.from('stickers').delete().eq('id',x.id)))}}},'×'):null)));if(!list.length)el.append(h('span',{style:'color:#fff;position:absolute;left:12px;top:12px'},'아직 스티커가 없어요'));if(!mine&&!ro&&S.pk){const pv=h('div',{'aria-label':'붙일 스티커 (끌어서 옮겨요)',style:'position:absolute;left:'+S.px+'%;top:'+S.py+'%;transform:translate(-50%,-50%);border:2px dashed #6b4f5c;border-radius:10px;padding:4px;touch-action:none;cursor:grab;background:rgba(255,255,255,.18);display:flex'},stkIc(S.pk,40));let dr=false;pv.addEventListener('pointerdown',e=>{dr=true;pv.setPointerCapture(e.pointerId);e.preventDefault()});pv.addEventListener('pointermove',e=>{if(!dr)return;const r=el.getBoundingClientRect();S.px=Math.round(Math.min(95,Math.max(5,(e.clientX-r.left)/r.width*100))*10)/10;S.py=Math.round(Math.min(92,Math.max(8,(e.clientY-r.top)/r.height*100))*10)/10;pv.style.left=S.px+'%';pv.style.top=S.py+'%'});const end=()=>{dr=false};pv.addEventListener('pointerup',end);pv.addEventListener('pointercancel',end);el.append(pv)}if(mine&&!ro)el.addEventListener('click',e=>{if(e.target===el&&S.sel){S.sel=null;render()}});return el;}function pageView(){
  const id=S.page,p=S.profiles[id]||{},mine=id===S.me.id;
  const ti=h('input',{maxlength:'20',value:p.title||'',placeholder:'페이지 이름 (20자 이내)','aria-label':'페이지 이름'});
  const yi=h('input',{placeholder:'유튜브 링크 (비우면 BGM 없음)',value:p.bgm_id?'https://youtu.be/'+p.bgm_id:'','aria-label':'유튜브 링크'}),mi=h('input',{maxlength:'40',placeholder:'노래 제목 (40자 이내)',value:p.bgm_title||'','aria-label':'노래 제목'});const t=h('input',{maxlength:'100',placeholder:'방명록 (100자 이내)','aria-label':'방명록'});const an=h('input',{type:'checkbox',style:'width:auto'});const gcnt=()=>S.gq||0;
  return h('div',{},h('p',{},h('button',{class:'ghost',on:{click:()=>go(()=>{S.page=null})}},[ic('back',16),' 돌아가기'])),
    h('div',{class:'row'},av(p,56),h('h2',{style:'margin:0'},p.title||((p.nickname||'')+'님의 페이지')),mine&&!S.et?h('button',{class:'ghost','aria-label':'페이지 이름 수정',style:'padding:2px 8px',on:{click:()=>{S.et=true;render()}}},ic('pencil',18)):null),
    bgm(p),mine&&S.et?h('div',{class:'card'},h('div',{style:'display:grid;gap:8px'},ti,yi,mi),h('div',{class:'row',style:'margin-top:8px'},h('button',{on:{click:()=>{const raw=yi.value.trim(),id=raw?ytId(raw):null;if(raw&&!id)return toast('올바른 유튜브 링크가 아니에요');act(async()=>{ok(await sb.from('profiles').update({title:ti.value.trim().slice(0,20),bgm_id:id,bgm_title:id?mi.value.trim().slice(0,40):''}).eq('id',S.me.id));S.et=false;toast('저장했어요')})}}},'저장'),h('button',{class:'ghost',on:{click:()=>{S.et=false;render()}}},'취소'))):null,
    h('h2',{style:'margin-top:16px'},'칠판'),
    chalk(S.stk,mine,id),
    mine?null:h('div',{class:'card'},h('div',{class:'sub'},'오늘 남은 스티커 '+S.sleft+'개 (매일 5개씩 채워져요)'),h('div',{class:'sub'},'스티커를 고르면 칠판 가운데에 나타나요. 끌어서 옮긴 뒤 붙이기 버튼을 눌러요'),h('div',{class:'row',style:'flex-wrap:wrap;margin-top:6px'},STK.map(([k,nm])=>{const b=h('button',{class:S.pk===k?'':'ghost','aria-pressed':String(S.pk===k),'aria-label':'스티커 '+nm,on:{click:()=>{if(S.pk===k)S.pk=null;else{S.pk=k;S.px=50;S.py=50}render()}}},stkIc(k,34));b.disabled=!S.sleft;return b}),S.pk?h('div',{class:'row',style:'width:100%;margin-top:6px'},h('button',{on:{click:()=>{if(!S.sleft)return toast('오늘 붙일 수 있는 스티커를 모두 썼어요');act(async()=>{ok(await sb.rpc('add_sticker',{p_board:id,p_kind:S.pk,p_x:S.px,p_y:S.py}));S.pk=null})}}},'붙이기'),h('button',{class:'ghost',on:{click:()=>{S.pk=null;render()}}},'취소')):null)),
    h('h2',{style:'margin-top:16px'},'방명록'),
    mine?null:h('p',{class:'sub'},'홈 주인만 볼 수 있어요'),
    mine?null:h('div',{class:'card'},t,h('div',{class:'row',style:'margin-top:8px'},h('label',{class:'row grow'},an,'익명'),h('button',{on:{click:()=>{const x=t.value.trim();if(x&&gcnt()>=5)return toast('이 홈에는 하루에 방명록을 5개까지만 남길 수 있어요');if(x)act(async()=>{ok(await sb.from('guest').insert({board:id,author:S.me.id,anon:an.checked,body:x.slice(0,100)}))})}}},'남기기 '+Math.min(gcnt(),5)+'/5'))),
    S.gb.map(g=>{const ed=S.edit===g.id,ei=h('input',{value:g.body,maxlength:'100'});
      return h('div',{class:'card'},h('div',{class:'sub'},(g.anon?'익명'+(g.author_nick?'('+g.author_nick+')':''):(g.author_nick||'알 수 없음'))+' · '+when(g.created_at)),
        ed?h('div',{class:'row'},ei,h('button',{on:{click:()=>{const x=ei.value.trim();if(x)act(async()=>{ok(await sb.from('guest').update({body:x.slice(0,100)}).eq('id',g.id));S.edit=null})}}},'저장')):h('div',{},g.body),
        h('div',{class:'row',style:'margin-top:6px'},g.mine&&!ed?h('button',{class:'ghost',on:{click:()=>{S.edit=g.id;render()}}},'수정'):null,h('button',{class:'ghost',on:{click:()=>act(async()=>ok(await sb.rpc('delete_guest',{p_id:g.id})))}},'삭제')))}));
}

function adminView(){
  const inp=v=>h('input',{type:'number',value:String(v),min:'0',max:'50'});
  const li=inp(S.settings.daily_limit),st=inp(S.settings.start_hour),en=inp(S.settings.end_hour);
  const T=Object.values(S.profiles).find(p=>p.is_test),box=S.tbox;
  const C={
    pend:()=>h('div',{class:'card'},h('h2',{},'가입 승인 대기 '+S.pend.length),S.pend.length?S.pend.map(p=>h('div',{class:'row',style:'margin:8px 0'},av(p,36),h('div',{class:'grow'},p.nickname),h('button',{on:{click:()=>act(async()=>ok(await sb.rpc('admin_approve',{p_id:p.id})))}},'승인'),h('button',{class:'ghost',on:{click:()=>{if(confirm(p.nickname+' 님의 신청을 거절할까요?'))act(async()=>ok(await sb.rpc('admin_reject',{p_id:p.id})))}}},'거절'))):h('p',{class:'sub'},'대기 중인 신청이 없어요.')),
    set:()=>h('div',{class:'card'},h('h2',{},'발송 설정'),h('div',{class:'row'},'하루 개수',li,'개'),h('div',{class:'row',style:'margin-top:8px'},'발송 시간',st,'시 ~',en,'시'),h('p',{class:'sub'},'한국 시간 기준이고, 매일 자정에 개수가 다시 채워져요.'),
      h('p',{},h('button',{on:{click:()=>act(async()=>{ok(await sb.rpc('admin_set_settings',{p_limit:Number(li.value),p_start:Number(st.value),p_end:Number(en.value)}));toast('설정을 저장했어요')})}},'설정 저장'))),
    lim:()=>h('div',{class:'card'},h('h2',{},'회원별 아이템 개수'),h('p',{class:'sub'},'비워 두면 기본값('+S.settings.daily_limit+'개)이 적용돼요.'),S.mlim.length?S.mlim.map(m=>{const i=h('input',{type:'number',min:'0',max:'50',value:m.daily_limit==null?'':String(m.daily_limit),placeholder:String(S.settings.daily_limit),'aria-label':m.nickname+' 하루 개수'});return h('div',{class:'row',style:'margin:6px 0'},h('div',{class:'grow'},m.nickname),i,h('button',{on:{click:()=>act(async()=>{ok(await sb.rpc('admin_set_member_limit',{p_id:m.id,p_limit:i.value===''?null:Number(i.value)}));toast(m.nickname+'님 개수를 저장했어요')})}},'저장'))}):h('p',{class:'sub'},'승인된 회원이 아직 없어요.')),
    sub:()=>h('div',{class:'card'},h('h2',{},'부관리자'),h('p',{class:'sub'},'부관리자는 주인장과 같은 권한을 가져요. 주인장은 바꿀 수 없어요.'),S.mlim.length?S.mlim.map(m=>h('div',{class:'row',style:'margin:6px 0'},h('div',{class:'grow'},m.nickname+(m.is_owner?' · 주인장':m.is_admin?' · 부관리자':'')),m.is_owner||m.id===S.me.id?null:h('button',{class:m.is_admin?'ghost':'',on:{click:()=>act(async()=>{ok(await sb.rpc('admin_set_sub',{p_id:m.id,p_on:!m.is_admin}));toast(m.is_admin?'부관리자를 해제했어요':'부관리자로 지정했어요')})}},m.is_admin?'해제':'지정'))):h('p',{class:'sub'},'승인된 회원이 아직 없어요.')),
    pw:()=>h('div',{class:'card'},h('h2',{},'비밀번호 초기화'),h('p',{class:'sub'},'누르면 그 회원의 비밀번호가 0000으로 바뀌고, 다음 로그인 때 새 비밀번호를 정하게 돼요.'),S.mlim.filter(m=>!m.is_owner&&m.id!==S.me.id).length?S.mlim.filter(m=>!m.is_owner&&m.id!==S.me.id).map(m=>h('div',{class:'row',style:'margin:6px 0'},h('div',{class:'grow'},m.nickname),h('button',{class:'ghost',on:{click:()=>{if(confirm(m.nickname+' 님의 비밀번호를 0000으로 초기화할까요?'))act(async()=>{ok(await sb.rpc('admin_reset_password',{p_id:m.id}));toast(m.nickname+'님 비밀번호를 0000으로 초기화했어요')})}}},'초기화'))):h('p',{class:'sub'},'초기화할 회원이 없어요.')),
    del:()=>h('div',{class:'card'},h('h2',{},'회원 탈퇴시키기'),h('p',{class:'sub'},'탈퇴시키면 그 회원의 글, 아이템, 쪽지, 스티커가 모두 지워지고 되돌릴 수 없어요.'+(S.me.is_owner?'':' 부관리자는 주인장만 탈퇴시킬 수 있어요.')),(()=>{const L=S.mlim.filter(m=>!m.is_owner&&m.id!==S.me.id&&(S.me.is_owner||!m.is_admin));return L.length?L.map(m=>h('div',{class:'row',style:'margin:6px 0'},h('div',{class:'grow'},m.nickname+(m.is_admin?' · 부관리자':'')),h('button',{class:'ghost',style:'color:#c0495f',on:{click:()=>{if(confirm(m.nickname+' 님을 탈퇴시킬까요? 모든 기록이 지워지고 되돌릴 수 없어요.'))act(async()=>{ok(await sb.rpc('admin_delete_member',{p_id:m.id}));toast(m.nickname+'님을 탈퇴시켰어요')})}}},'탈퇴시키기'))):h('p',{class:'sub'},'탈퇴시킬 회원이 없어요.')})()),
    test:()=>h('div',{class:'card'},h('h2',{class:'row'},ic('flask',22),'실험용 사람'),h('p',{class:'sub'},'주인장에게만 보이는 가짜 회원이에요. 참여 화면의 가입자 목록에서 아이템·쪽지·스티커·방명록을 보내 보고, 아래에서 받은 내용을 확인해요.'),
      T?h('div',{class:'row',style:'flex-wrap:wrap'},h('div',{class:'grow'},'실험이가 만들어져 있어요'),h('button',{on:{click:()=>go(()=>{S.asTest=true;S.tt='home'})}},'실험이 시점 보기'),h('button',{class:'ghost',on:{click:()=>act(async()=>ok(await sb.rpc('admin_remove_test')))}},'지우기')):h('button',{on:{click:()=>act(async()=>ok(await sb.rpc('admin_make_test')))}},'실험용 사람 만들기'),
      box?h('div',{style:'margin-top:10px'},h('b',{},'실험이가 받은 아이템 '+box.items.length+'개'),h('div',{class:'row',style:'flex-wrap:wrap;margin:6px 0'},box.items.map(r=>r.kind==='custom'?custImg(r.custom_img,40):ico(r.kind,40))),
        h('b',{},'받은 쪽지 '+box.notes.length+'개'),box.notes.map(n=>h('div',{class:'sub'},(n.sender_nick||'익명')+': '+n.body)),
        h('b',{},'받은 방명록 '+box.guest.length+'개'),box.guest.map(g=>h('div',{class:'sub'},(g.author_nick||'알 수 없음')+': '+g.body))):null),
    nlog:()=>h('div',{class:'card'},h('h2',{},'쪽지 발송 내역'),S.nlog.length?S.nlog.map(r=>h('div',{style:'margin:8px 0'},(r.sender_nick||'알 수 없음')+' → '+(r.receiver_nick||'알 수 없음')+(r.anon?' · 익명':''),h('div',{style:'overflow-wrap:anywhere'},r.body),r.reply?h('div',{class:'sub'},'답장: '+r.reply):null,h('div',{class:'sub'},when(r.created_at)))):h('p',{class:'sub'},'아직 보낸 쪽지가 없어요.')),
    log:()=>h('div',{class:'card'},h('h2',{},'아이템 발송 내역'),S.alog.length?S.alog.map(r=>h('div',{style:'margin:6px 0'},(r.sender_nick||'알 수 없음')+' → '+(r.receiver_nick||'알 수 없음')+' · '+item(r.kind,r)[2],h('div',{class:'sub'},when(r.created_at)))):h('p',{class:'sub'},'아직 보낸 아이템이 없어요.'))
  };
  const M=[['pend','가입 승인 대기',S.pend.length?S.pend.length+'명':''],['set','발송 설정',''],['lim','회원별 아이템 개수',''],['sub','부관리자',''],['pw','비밀번호 초기화',''],['del','회원 탈퇴시키기','']];
  if(S.me.is_owner)M.push(['test','실험용 사람',''],['log','아이템 발송 내역',''],['nlog','쪽지 발송 내역','']);
  if(!S.am||!C[S.am])return h('div',{class:'card'},h('h2',{},'관리 메뉴'),M.map(m=>h('button',{class:'ghost',style:'display:flex;width:100%;align-items:center;justify-content:space-between;text-align:left;margin:6px 0;padding:12px 14px',on:{click:()=>go(()=>{S.am=m[0]})}},h('span',{},m[1]),h('span',{class:'sub',style:'margin:0'},(m[2]?m[2]+'  ':'')+'›'))));
  return h('div',{},h('button',{class:'ghost',style:'margin-bottom:8px',on:{click:()=>go(()=>{S.am=null})}},[ic('back',16),' 관리 목록']),C[S.am]());
}

function testView(){const box=S.tbox,T=Object.values(S.profiles).find(p=>p.is_test);const back=h('button',{class:'ghost',on:{click:()=>go(()=>{S.asTest=false})}},[ic('back',16),' 관리 화면으로']);if(!box||!T)return h('div',{},h('p',{class:'sub'},'실험이가 없어요. 관리 화면에서 만들어 주세요.'),back);const top=h('div',{class:'card'},h('div',{class:'row'},av(T,40),h('div',{class:'grow'},h('b',{},'실험이 시점'),h('div',{class:'sub'},'실험이에게 보이는 화면이에요 · 보기만 할 수 있어요')),back),h('div',{class:'row',style:'margin-top:8px;flex-wrap:wrap'},...[['home','홈'],['inbox','받은함'],['page','내 페이지']].map(([k,l])=>h('button',{class:S.tt===k?'':'ghost',on:{click:()=>{S.tt=k;render()}}},l))));let body;if(S.tt==='home'){const ms=Object.values(S.profiles).filter(p=>p.id!==T.id&&p.approved);body=h('div',{},h('div',{class:'card'},h('div',{class:'row'},av(T,64),h('b',{class:'grow'},T.nickname)),h('div',{class:'ban',style:'border-radius:22px'},'오늘 남은 아이템 '+S.settings.daily_limit+'개',h('div',{class:'sub'},'발송 시간 '+S.settings.start_hour+':00~'+S.settings.end_hour+':00 '+(isOpen()?'(지금 보낼 수 있어요)':'(지금은 보낼 수 없어요)')))),h('h2',{style:'margin-top:20px'},'가입한 사람들 '+ms.length),ms.map(p=>h('div',{class:'card row',style:'margin:8px 0'},av(p),h('div',{class:'grow'},p.nickname))));}else if(S.tt==='inbox'){body=h('div',{},h('h2',{},'받은 아이템'),box.items.length?box.items.map(r=>{const[,e,n]=item(r.kind,r);return h('div',{class:'card row',style:'margin:8px 0'},e,h('div',{class:'grow'},h('b',{},n),h('div',{class:'sub'},'누군가 보냈어요 · '+when(r.created_at))))}):h('p',{class:'sub'},'아직 받은 아이템이 없어요.'),h('h2',{style:'margin-top:20px'},'받은 쪽지'),box.notes.length?box.notes.map(n=>h('div',{class:'card'},h('div',{class:'sub'},(n.sender_nick||'익명')+' · '+when(n.created_at)+(n.kind==='reply'?' · 답장 가능':'')),h('div',{},n.body))):h('p',{class:'sub'},'아직 받은 쪽지가 없어요.'));}else{body=h('div',{},h('div',{class:'row'},av(T,56),h('h2',{style:'margin:0'},T.title||(T.nickname+'님의 페이지'))),h('h2',{style:'margin-top:16px'},'칠판'),chalk(S.tstk,true,T.id,true),h('h2',{style:'margin-top:16px'},'방명록'),box.guest.length?box.guest.map(g=>h('div',{class:'card'},h('div',{class:'sub'},(g.anon?'익명':(g.author_nick||'알 수 없음'))+' · '+when(g.created_at)),h('div',{},g.body))):h('p',{class:'sub'},'아직 방명록이 없어요.'));}return h('div',{},top,body);}sb.auth.onAuthStateChange((ev)=>{if(ev==='SIGNED_OUT'){S.user=null;S.me=null;render()}});
load();
setInterval(()=>{const a=document.activeElement;if(!S.user||!S.me||!S.me.approved||S.sheet||(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'||a.tagName==='SELECT')))return;loadView().then(render).catch(()=>{})},20000);
