/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Updates the page in place, so typing, focus and scrolling are kept. */
/* Browser tools like Grammarly add their own elements next to a field. Only elements marked as ours are updated, so the field keeps its focus. */
const own = n => { n.own = true; n.childNodes.forEach(own); return n; };
function morph(el, html){ const t = el.cloneNode(false); t.innerHTML = html; walk(el, t); }
function walk(a, b){
  const x = [...a.childNodes].filter(n => n.own), y = [...b.childNodes];
  y.forEach((n, i) => {
    const o = x[i];
    if(!o) return a.appendChild(own(n));
    if(o.nodeType !== n.nodeType || o.nodeName !== n.nodeName || (o.dataset && o.dataset.k !== n.dataset.k)) return o.replaceWith(own(n));
    if(n.nodeType === 3){ if(o.data !== n.data) o.data = n.data; return; }
    if(n.nodeType !== 1) return;
    [...o.attributes].forEach(t => { if(!n.hasAttribute(t.name)) o.removeAttribute(t.name); });
    [...n.attributes].forEach(t => { if(o.getAttribute(t.name) !== t.value) o.setAttribute(t.name, t.value); });
    if(n.nodeName === 'TEXTAREA'){ if(o.value !== n.value) o.value = n.value; return; }
    if(n.nodeName === 'INPUT'){ if(n.type === 'radio') o.checked = n.hasAttribute('checked'); else if(o.value !== n.value) o.value = n.value; return; }
    walk(o, n);
    if(n.nodeName === 'SELECT') o.value = n.value;
  });
  x.slice(y.length).forEach(n => n.remove());
}
/* Icons come from Figma. These ones aren't on any Admin Portal screen yet, so they use the same icon set. */
const P = {tick:'<path d="M20 6 9 17l-5-5"/>', up:'<path d="M21 15v2.800c0 1.120 0 1.680-.218 2.108a2 2 0 0 1-.874.874C19.480 21 18.920 21 17.800 21H6.200c-1.120 0-1.680 0-2.108-.218a2 2 0 0 1-.874-.874C3 19.480 3 18.920 3 17.800V15m14-7-5-5m0 0L7 8m5-5v12"/>', back:'<path d="M19 12H5m0 0 7 7m-7-7 7-7"/>', refresh:'<path d="M23 4v6h-6M1 20v-6h6M3.500 9a9 9 0 0 1 14.850-3.360L23 10M1 14l4.640 4.360A9 9 0 0 0 20.490 15"/>', slash:'<circle cx="12" cy="12" r="10"/><path d="m4.930 4.930 14.140 14.140"/>', eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z"/><circle cx="12" cy="12" r="3"/>', edit:'<path d="M17 3a2.830 2.830 0 1 1 4 4L7.500 20.500 2 22l1.500-5.500L17 3Z"/>', trash:'<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m5 5v6m4-6v6"/>', info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4m0-4h.01"/>', err:'<circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/>', plus:'<path d="M12 5v14m-7-7h14"/>', dots:'<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>', lock:'<path d="M17 10V8A5 5 0 0 0 7 8v2m5 4.500v2M8.800 21h6.400c1.680 0 2.520 0 3.162-.327a3 3 0 0 0 1.311-1.311C20 18.720 20 17.880 20 16.200v-1.400c0-1.680 0-2.520-.327-3.162a3 3 0 0 0-1.311-1.311C17.720 10 16.880 10 15.200 10H8.800c-1.680 0-2.520 0-3.162.327a3 3 0 0 0-1.311 1.311C4 12.280 4 13.120 4 14.800v1.400c0 1.680 0 2.520.327 3.162a3 3 0 0 0 1.311 1.311C6.280 21 7.120 21 8.800 21"/>'};
const im = (n, w=20, c='') => `<img src="assets/icons/${n}.svg" width="${w}" height="${w}" alt=""${c?` class="${c}"`:''}>`;
const LOGO = (l='') => `<div class="logo ${l}" role="img" aria-label="Agents Only"><img src="assets/icons/logo-dots${l?'-l':''}.svg" alt=""><img src="assets/icons/logo-text${l?'-l':''}.svg" alt=""></div>`;
const ic = (n, c='') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const LOCK = t => `<span class="lock" tabindex="0" role="img" aria-label="${esc(t)}">${ic('lock')}<span class="tt" role="tooltip">${esc(t)}</span></span>`;
const TIPB = (label, t, c='') => `<span class="lock" tabindex="0"><span class="bdg ${c}">${label}</span><span class="tt" role="tooltip">${esc(t)}</span></span>`;

/* ---------- data (people are made up) ---------- */
const MODS = ['Agents','AI Assistants','Country Admin','Deposits','Platform Rates','Projects','Referrals','Training','View as User','Wallet'];
const LV = ['No access','View','Edit'], SA = 'Super Admin', DAY = 864e5, days = n => Date.now() + n*DAY;
const NAV = [['Agents','users','g'],['Projects','file','b'],['Training','layers','y'],['Wallet','building','g'],['Deposits','file-download','b'],['Referrals','user-plus','y'],['Platform Rates','file-search','g'],['Country Admin','globe','b'],['View as User','eye','y'],['AI Assistants','star','g']];
const KEY = 'admin-portal-access-prototype-v3', DOMAINS = ['agentsonly.com','tp.com'], HASACCT = ['alex.kim@tp.com'];
const pm = o => MODS.map(m => o[m] || 0);
function fresh(){
  const J = 'Jane Smith', A = 'Andres McLeod', u = (n,e,role,by,s,exp) => ({n,e,role,by,s:s||'Active',exp}), r = (n,d,o,by,at) => ({n,d,p:pm(o),by,at});
  return {me:'jsmith@agentsonly.com', invite:'tjordan@agentsonly.com', guest:null, link:'', gone:null, moved:null, codeOk:null, notes:false, newName:'', log:seedLog(),
    users:[u(J,'jsmith@agentsonly.com',SA,A),u('Sam Wang','swang@agentsonly.com','Developer',A),u('Gigi Miller','gmiller@agentsonly.com','Operations',J),u('Linda Cole','lcole@tp.com','Finance',J),u('Derrick Jones','djones@agentsonly.com','Operations',J),u('Amira Hassan','ahassan@tp.com','Country Admin',A),u('Hans Oliver','holiver@agentsonly.com','Read-only',J),u('Mary Reyes','mreyes@agentsonly.com','Operations',A),u(A,'amcleod@agentsonly.com',SA,''),u('Nina Park','npark@tp.com','Finance',J,'Expired',days(-2))],
    roles:[{n:SA,d:'Full access, including Admin Users.',p:MODS.map(()=>2)},
      r('Operations','Manage agent onboarding and daily project operations.',{Agents:2,Projects:2,Training:2,Wallet:1,'Country Admin':1},J,'2026-03-12'),
      r('Finance','Manage payment-related workflows and financial reporting.',{Wallet:2,Deposits:2,'Platform Rates':2,Projects:1},A,'2026-02-03'),
      r('Developer','Technical support and non-financial platform access.',{Agents:1,'AI Assistants':2,Projects:2,'Country Admin':1,Training:1,'View as User':1},A,'2026-02-03'),
      r('Read-only','View selected information without editing.',{Agents:1,Projects:1,Training:1,Referrals:1},J,'2026-05-20'),
      r('Country Admin','Manage country onboarding settings.',{'Country Admin':2,Agents:1},J,'2026-06-22')]};
}
let st; try{ st = JSON.parse(localStorage.getItem(KEY)); }catch(e){} if(!st || !st.users) st = fresh(); st.log ??= seedLog(); st.roles.forEach(r => { r.d ??= (fresh().roles.find(x => x.n === r.n) || {d:''}).d; });
const save = () => { try{ localStorage.setItem(KEY, JSON.stringify(st)); }catch(e){} };
let ui = {rf:[], rd:[], rq:'', hf:[], hq:'', hs:'desc', hp:1, tabs:{}, found:{}, agent:null, sort:'asc', q:'', menu:null, page:1, per:10, key:'', next:null, off:'', cw:0}, M = null, A = {}, toastT = null, protoOpen = false, back = null;

const by = e => st.users.find(u => u.e.toLowerCase() === String(e).trim().toLowerCase());
const role = n => st.roles.find(r => r.n === n);
const ini = n => n.trim().split(/\s+/).map(w => w[0]).slice(0,2).join('').toUpperCase();
const first1 = n => n.trim().split(/\s+/)[0];
const fmt = t => new Date(t).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:typeof t === 'string' ? 'UTC' : undefined});
const meU = () => { const u = by(st.me); return u && u.s === 'Active' ? u : null; };
/* st.peek shows a page the way a role with View on every page sees it. It's only for the prototype. */
const isSA = () => !st.peek && !!meU() && meU().role === SA;
const perms = () => st.peek ? MODS.map(() => 1) : meU() ? role(meU().role).p : null;
const can = (p, n) => p[MODS.indexOf(n)];
const firstPage = p => (NAV.find(n => can(p, n[0])) || [''])[0];
const people = n => n === 1 ? '1 person' : n+' people';
const cnt = n => st.users.filter(u => u.role === n && u.s === 'Active').length;

/* ---------- pages (the part of the address after #) ---------- */
const path = () => decodeURIComponent(location.hash.replace(/^#\/?/, '')) || 'users';
function go(p){ ui.menu = null; ui.agent = null; ui.key = ''; if(path() !== p) location.hash = '/' + encodeURI(p); }
addEventListener('hashchange', () => { ui.menu = null; M = null; A = {}; scrollTo(0,0); render(); });

const sel = (id, val, ph, opts, act, bad, end='', top='') => { const on = ui.menu === id; return `<div class="sel ${bad?'bad':''}" data-pop><button type="button" class="${val?'':'ph0'}" data-a="menu" data-v="${esc(id)}" aria-haspopup="listbox" aria-expanded="${on}" aria-label="${esc(ph)}: ${esc(val||'none')}"><span class="slv">${esc(val||ph)}</span>${im(on?'chevron-up':'chevron-down')}</button>${on?`<div class="pop" role="listbox">${top}${opts.map(o=>`<button type="button" role="option" aria-selected="${o===val}" data-a="${act}" data-v="${esc(o)}">${/^(role$|mv:)/.test(id)&&role(o)&&role(o).d?`<span class="ol">${esc(o)}<small>${esc(role(o).d)}</small></span>`:esc(o)}${o===val?im('check'):''}</button>`).join('')}${end}</div>`:''}</div>`; };
function shell(cur, inner, p){
  return `<div class="app"><aside class="side"><div class="top">${LOGO()}<div class="portal">Admin Portal</div><span class="bdg v">Development</span></div>
  <nav aria-label="Admin Portal">${p?NAV.filter(n=>can(p,n[0])).map(n=>nv('page/'+n[0],n[0],n[1],n[2],cur===n[0])).join('')+(isSA()?nv('users','Admin Users',cur==='Admin Users'?'tool-on':'tool',cur==='Admin Users'?'g':'b',cur==='Admin Users'):''):''}</nav>
  <div class="bot"><button class="nv v" data-a="logout"><span class="ic">${im('logout',25.2)}</span>Logout</button><small>ao-admin-portal: v0.0.74</small></div></aside><main class="main"><img class="dotbg" src="assets/icons/bg.svg" alt=""><div class="wrap">${inner}</div></main></div>`;
}
const nv = (to, t, i, c, on) => `<button class="nv ${c} ${on?'on':''}" data-k="${t}" data-a="go" data-v="${to}" ${on?'aria-current="page"':''}><span class="ic">${im(i,25.2)}</span>${t}</button>`;
const empty = (t, d, b, a, v='', small=0) => `<div class="empty ${small?'':'full'}" role="status"><img src="assets/${small?'empty-search':'empty'}.png" width="${small?120:238}" height="${small?120:238}" alt=""><h2>${esc(t)}</h2><p>${esc(d)}</p><button class="btn sm" data-a="${a}" data-v="${esc(v)}">${esc(b)}</button></div>`;
/* Search field with a clear button. The button only shows when the field has text. */
const SX = (input, key, v) => `<span class="sx">${input}${v?`<button type="button" class="sxb" data-a="clr" data-v="${key}" aria-label="Clear search"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>`:''}</span>`;
/* The role filter only offers roles that someone in the list has, including people with a pending or expired invitation. */
const inUse = n => st.users.some(u => u.role === n);
const shown = () => { const q = ui.q.trim().toLowerCase(); ui.rf = ui.rf.filter(inUse); return st.users.filter(u => (!ui.rf.length || ui.rf.includes(u.role)) && (!q || (u.n+' '+u.e).toLowerCase().includes(q))).sort((a,b) => a.n.localeCompare(b.n) * (ui.sort === 'asc' ? 1 : -1)); };
const BD = {Invited:'vw',Expired:''}, badge = u => `<span class="bdg s ${BD[u.s]}">${u.s}</span>`;
/* Works like the filters on the live site: search, tick one or more, then OK. Closing the list without OK changes nothing. */
function tickFilter(id, what, every, many, opts, find){
  const on = ui.menu === id, f = ui[id], l = !f.length ? every : f.length === 1 ? f[0] : f.length + ' ' + many, q = ui.rq.trim().toLowerCase(), o = opts.filter(n => n.toLowerCase().includes(q));
  return `<div class="sel rf" data-pop><button type="button" data-a="menu" data-v="${id}" aria-haspopup="dialog" aria-expanded="${on}" aria-label="Filter by ${what}: ${esc(l)}"><span>${esc(l)}</span>${im(on?'chevron-up':'chevron-down')}</button>${on?`<div class="pop" role="dialog" aria-label="Filter by ${what}">${find?`<div class="rs">${SX(`<input class="in" id="rq" data-i="U.rq" value="${esc(ui.rq)}" placeholder="${find}" aria-label="${find}" autocomplete="off">`,'U.rq',ui.rq)}</div>`:''}<div class="ro">${o.map(n => { const c = ui.rd.includes(n); return `<button type="button" role="checkbox" aria-checked="${c}" data-k="${esc(n)}" data-a="rpick" data-v="${esc(n)}"><i class="ck ${c?'on':''}">${c?ic('tick'):''}</i>${esc(n)}</button>`; }).join('')||'<p>No roles found</p>'}</div><div class="rb"><button type="button" class="rst" data-a="rreset" ${ui.rd.length||f.length?'':'disabled'}>Reset</button><button type="button" class="btn p" data-a="rok">OK</button></div></div>`:''}</div>`;
}
const roleFilter = () => tickFilter('rf','role','All roles','roles',st.roles.map(r => r.n).filter(inUse),'Search roles');
const pages = (n, at, l) => `<div class="pg"><button class="sq" data-a="page" data-v="${at-1}" ${at<2?'disabled':''} aria-label="Previous page">${im('chevron-left')}</button><span class="no">${Array.from({length:n},(_,i)=>`<button data-a="page" data-v="${i+1}" class="${at===i+1?'on':''}">${i+1}</button>`).join('')}</span><button class="sq" data-a="page" data-v="${at+1}" ${at>=n?'disabled':''} aria-label="Next page">${im('chevron-right')}</button>${sel('per',ui.per+'/page',l,['10/page','25/page','50/page'],'per')}</div>`;
/* Users, Roles and History are tabs of the same page. Each has its own address, so the browser's Back button works. */
const adminTabs = (on, body) => `<h1>Admin Users</h1><div class="tbox ${on==='roles'?'fit':''}"><div class="tabs"><nav class="tl" aria-label="Admin Users">${[['users','Users'],['roles','Roles'],['history','History']].map(([v,l])=>`<button data-k="${v}" class="${v===on?'on':''}" ${v===on?'aria-current="page"':''} data-a="go" data-v="${v}">${l}</button>`).join('')}</nav></div><div class="box"><div class="inner" data-k="${on}">${body}</div></div></div>`;
function usersPage(){
  const all = shown(), n = Math.max(1, Math.ceil(all.length/ui.per)); ui.page = Math.min(ui.page, n); const from = (ui.page-1)*ui.per, rows = all.slice(from, from+ui.per);
  return adminTabs('users',`<div class="hd"><h2>Users</h2><button class="btn p" data-a="invite">Invite New</button></div><div class="srch">${SX(`<input class="in" data-i="U.q" value="${esc(ui.q)}" placeholder="Search by name or email" aria-label="Search by name or email" autocomplete="off">`,'U.q',ui.q)}${roleFilter()}</div>
  ${all.length?`<div class="tb"><div class="us"><table><thead><tr><th aria-sort="${ui.sort}ending"><button class="srt ${ui.sort}" data-a="sort" aria-label="Name, sorted ${ui.sort==='asc'?'A to Z':'Z to A'}">Name<span>${im('sort',16)}${im('sort-up',16,'a')}</span></button></th><th>Email</th><th>Role</th><th class="c-act" aria-label="Options"></th></tr></thead><tbody>${rows.map(u => { const me = u.e === st.me, id = 'm:'+u.e; return `<tr data-k="${esc(u.e)}"><td><div class="nm"><span class="av">${esc(ini(u.n))}</span><b><span class="nt">${esc(u.n)}</span>${me?'<span class="you">(you)</span>':''}${u.s==='Active'?'':badge(u)}</b></div></td><td class="t">${esc(u.e)}</td><td><span class="rl"><span class="rln">${esc(u.role)}</span>${me?LOCK('You can’t change your own role or remove yourself. Ask another Super Admin.'):''}</span></td><td>${me?'':`<div class="acts" data-pop><button class="dots" data-a="menu" data-v="${esc(id)}" aria-label="Options for ${esc(u.n)}" aria-haspopup="menu" aria-expanded="${ui.menu===id}">${ic('dots')}</button>${ui.menu===id?userMenu(u):''}</div>`}</td></tr>`; }).join('')}</tbody></table></div>
  ${pages(n, ui.page, 'Users per page')}</div>`:empty('No users found',ui.rf.length?'Try another search, or choose other roles.':'Check the spelling, or search for something else.',ui.rf.length?'Clear search and filter':'Clear search','clearq','',1)}`);
}
const mi = (a, v, i, t) => `<button role="menuitem" data-a="${a}" data-v="${esc(v)}">${ic(i,'m')}${t}</button>`;
const userMenu = u => `<div class="pop" role="menu">${mi('details',u.e,'eye','View details')}${u.s==='Active'?mi('change',u.e,'edit','Change role')+mi('remove',u.e,'trash','Remove user'):u.s==='Invited'?mi('resend',u.e,'refresh','Resend invitation')+mi('revoke',u.e,'slash','Revoke invitation'):mi('again',u.e,'refresh','Send new invitation')+mi('unlist',u.e,'trash','Remove from list')}</div>`;
const lvl = v => v ? `<span class="bdg s ${v===2?'ed':'vw'}">${LV[v]}</span>` : `<span class="noacc">${LV[0]}</span>`;
/* One row per page and one column per role. Admin Users is the last row, because only Super Admins can open it. */
function rolesPage(){
  const td = (r, x) => `<td data-k="${esc(r.n)}">${x}</td>`;
  return adminTabs('roles',`<div class="hd"><h2>Roles</h2><button class="btn p" data-a="add">${im('plus')}Create New Role</button></div>
  <div class="rtw"><div class="rt" id="rt" style="--cw:${ui.cw||148}px;--rh:${ui.rh||52}px" tabindex="0" role="region" aria-label="Roles and their access"><table><thead><tr><th>Page</th>${st.roles.map(r=>`<th data-k="${esc(r.n)}"><div>${r.d?`<span class="lock rw" tabindex="0"><span class="rn">${esc(r.n)}</span><span class="tt" role="tooltip">${r.n.length>14?`<b>${esc(r.n)}</b><br>`:''}${esc(r.d)}</span></span>`:`<span class="rn" title="${esc(r.n)}">${esc(r.n)}</span>`}${r.n===SA?LOCK('This role can’t be edited or deleted. It always has full access.'):`<button class="dots" data-a="edit" data-v="${esc(r.n)}" title="Edit role" aria-label="Edit ${esc(r.n)}">${ic('edit','m')}</button>`}</div></th>`).join('')}</tr><tr class="mc"><th>Users</th>${st.roles.map(r=>td(r,cnt(r.n))).join('')}</tr></thead><tbody>${MODS.map((m,i)=>`<tr><td>${m}</td>${st.roles.map(r=>td(r,lvl(r.p[i]))).join('')}</tr>`).join('')}<tr><td>Admin Users</td>${st.roles.map(r=>td(r,lvl(r.n===SA?2:0))).join('')}</tr></tbody></table></div><i class="fd"></i></div>`);
}

/* ---------- sign-in pages and emails ---------- */
const auth = (t, sub, body, foot) => `<div class="app"><main class="auth"><div class="card"><div class="h">${LOGO('l')}<h1>${esc(t)}</h1>${sub?`<p>${esc(sub)}</p>`:''}</div>${body?`<form class="fm" novalidate>${body}</form>`:''}${foot?`<div class="ft">${foot}</div>`:''}</div></main></div>`;
const fld = (l, k, t, e, h='', ph='') => `<label class="f"><span>${l}</span><input class="in ${e?'bad':''}" type="${t}" data-i="${k}" value="${esc(({A,M})[k[0]][k.slice(2)])}" placeholder="${ph}" autocomplete="off" aria-invalid="${!!e}">${e?`<div class="hint bad" role="alert">${e}</div>`:h?`<div class="hint">${h}</div>`:''}</label>`;
/* People can type past the limit but can't save. The counter only shows once they're over it. */
const LIM = {name:60, d:150}, over = k => tidy(M[k]).length > LIM[k];
const lfld = (l, k, e, ph, area) => { const o = over(k), m = o ? `${l.replace(' (optional)','')} must be ${LIM[k]} characters or fewer.` : e; return `<label class="f"><span>${l}</span>${area?`<textarea class="in grow ${m?'bad':''}" data-i="M.${k}" placeholder="${ph}" aria-invalid="${!!m}">${esc(M[k])}</textarea>`:`<input class="in ${m?'bad':''}" data-i="M.${k}" value="${esc(M[k])}" placeholder="${ph}" autocomplete="off" aria-invalid="${!!m}">`}${m?`<div class="cn"><div class="hint bad" role="alert">${m}</div>${o?`<div class="hint ct bad">${tidy(M[k]).length}/${LIM[k]}</div>`:''}</div>`:''}</label>`; };
const pwOk = s => (s||'').length >= 8 && [/[a-z]/,/[A-Z]/,/\d/,/[^A-Za-z0-9]/].filter(r => r.test(s)).length >= 3;
const CODE_ERR = 'This code is wrong or has expired. Check it or <button type="button" class="lk" data-a="resendcode">resend a new code</button>.';
const codeField = o => `<label class="f"><span>Email code</span><input class="in ${o.err||o.tried?'bad':''}" data-i="${o===M?'M':'A'}.code" value="${esc(o.code)}" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="Enter 6-digit code">${o.err?`<div class="hint bad" role="alert">${CODE_ERR}</div>`:o.tried?'<div class="hint bad" role="alert">Enter the 6-digit code.</div>':`<div class="hint">${o.re?'We sent a new code. ':'Didn’t get the code? '}<button type="button" class="lk" data-a="resendcode">Resend code</button></div>`}</label>`;
const codePage = e => auth('Verify Your Identity',`Please check your email.\nWe’ve sent a code to ${e}.`,`<label class="f"><span>6-digit code</span><input class="in ${A.err||A.tried?'bad':''}" data-i="A.code" value="${esc(A.code)}" inputmode="numeric" maxlength="6" autocomplete="off" aria-invalid="${!!(A.err||A.tried)}">${A.err?`<div class="hint bad" role="alert">${CODE_ERR}</div>`:A.tried?'<div class="hint bad" role="alert">Enter the 6-digit code.</div>':`<div class="hint">${A.re?'We sent a new code. ':''}The code expires in 5 minutes.</div>`}</label><button class="btn p" data-a="acode">Continue</button>`,'Didn’t receive a code? <button class="lk" data-a="resendcode">Resend</button>');
const guest = () => by(st.invite) || st.guest || {n:'Taylor Jordan',e:st.invite,role:'Operations',by:'Jane Smith',exp:days(7)};
function linkState(){ if(st.link) return st.link; const u = by(st.invite); return !u ? 'revoked' : {Active:'accepted',Expired:'expired',Invited:'ok'}[u.s]; }
function invitePage(sub){
  const s = linkState(), u = guest(), signin = 'Have access already? <button class="lk" data-a="logout">Sign in</button>';
  if(s === 'expired') return auth('This invitation has expired','Ask the person who invited you to send a new one.','',signin);
  if(s === 'revoked') return auth('This invitation is no longer valid','Check your email for a newer invitation, or ask the person who invited you.','',signin);
  if(s === 'accepted') return auth('You already accepted this invitation','Sign in to open the Admin Portal.','<button class="btn p" data-a="logout">Sign in</button>');
  if(s === 'other') return auth('This invitation is for a different email',`You’re signed in as ${st.me}. Switch to the account that received the invitation.`,'<button class="btn p" data-a="switch">Switch account</button>','<button class="lk" data-a="home">Go to the Admin Portal</button>');
  if(sub === 'create'){
    if(A.name === undefined) A.name = u.n; const w = A.tried && !pwOk(A.pw);
    return auth('Create Account','',fld('Full name','A.name','text',A.tried&&!A.name.trim()?'Enter your full name.':'')+`<label class="f"><span>Email</span><input class="in" value="${esc(u.e)}" disabled><div class="hint">Your invitation was sent to this email.</div></label>`+fld('Password','A.pw','password',w?'Use at least 8 characters, with 3 of these: lower case letters, upper case letters, numbers and special characters.':'')+fld('Confirm password','A.pw2','password',A.tried&&!w&&A.pw!==A.pw2?'The passwords don’t match.':'')+'<button class="btn p" data-a="mkacct">Continue</button>');
  }
  if(sub === 'login') return auth('Admin Login','',`<label class="f"><span>Email</span><input class="in" value="${esc(u.e)}" disabled><div class="hint">Your invitation was sent to this email.</div></label><button class="btn p" data-a="iemail">Continue</button>`);
  if(sub === 'password') return pwPage('ilogin','Use your Agent Portal or Client Portal password.');
  if(sub === 'code') return codePage(u.e);
  return auth('You’re invited to the Admin Portal',`This invitation expires on ${fmt(u.exp)}.`,`<div class="inv"><div>Role<b>${esc(u.role)}</b></div><div>Invited by<b>${esc(u.by)}</b></div><div>Email<b>${esc(u.e)}</b></div></div><button class="btn p" data-a="accept">Accept invitation</button>`);
}
/* Email and password are two steps, as on the live login page. */
function loginPage(){ if(A.email === undefined) A.email = st.loginAs || ''; return auth('Admin Login','',fld('Email','A.email','email',A.tried&&!okMail(A.email)?'Enter a valid email address.':'')+'<button class="btn p" data-a="lemail">Continue</button>'); }
const pwPage = (act, h) => auth('Admin Login','',fld('Password','A.pw','password',A.tried&&!A.pw?'Enter your password.':'',h)+`<button type="button" class="lk fp" data-a="np" data-v="Resetting a password">Forgot password</button><button class="btn p" data-a="${act}">Continue</button>`);
const mail = (t, b, foot='') => `<div class="app"><main class="mail"><article><img src="assets/logo.png" alt="Agents Only"><h1>${esc(t)}</h1>${b}<p>Cheers,\nYour Agents Only team</p>${foot}</article></main></div>`;
const mailInvite = () => { const u = guest(); return mail(`${u.by} invited you to the Admin Portal`,`<p>Hi ${esc(first1(u.n))},</p><p>${esc(u.by)} invited you to join the Agents Only Admin Portal with the ${esc(u.role)} role.</p><p>Accept the invitation by ${fmt(u.exp)}. The link only works for ${esc(u.e)}.</p><p>If you weren’t expecting this email, you can ignore it.</p><p><button class="btn p" data-a="openinv">View invitation</button></p>`,'<div class="fo">If the button doesn’t work, paste this link into your browser:<br><button class="lk" data-a="openinv">https://admin.example.com/invitation/example-link</button></div>'); };
const mailRemoved = () => mail('Your Admin Portal access was removed',`<p>Hi ${esc(first1((st.gone||{n:'Gigi'}).n))},</p><p>You can no longer open the Agents Only Admin Portal.</p><p>If you think this is a mistake, contact your manager.</p>`);

/* Someone whose role just changed. `was` is the role they had before. */
const movedU = () => st.moved || {n:'Gigi Miller',e:'gmiller@agentsonly.com',role:'Finance',was:'Operations'};
const mailRole = () => { const u = movedU(), p = role(u.role).p, sa = u.role === SA; return mail('Your Admin Portal role has changed',`<p>Hi ${esc(first1(u.n))},</p><p>Your role is now <b>${esc(u.role)}</b>. Before, it was ${esc(u.was)}.</p>${sa?'<p>You can now edit every page and manage who has access.</p>':`<div class="mrole">${list(p,2)?kv('You can edit',list(p,2)):''}${list(p,1)?kv('You can view',list(p,1)):''}</div><p>Your menu only shows the pages your role can open.</p>`}<p><button class="btn p" data-a="asmoved">Open the Admin Portal</button></p><p>If you think this is a mistake, contact your manager.</p>`); };
const changed = (u, was) => { st.moved = {n:u.n,e:u.e,role:u.role,was}; next('ch',`Next, see what ${first1(u.n)} gets.`,'Open the email','mailrole'); };

/* ---------- pop-ups ---------- */
const okMail = s => /^[^\s@]+@([a-z0-9-]+\.)+[a-z]{2,}$/i.test((s||'').trim());
const MAIL = {format:'Enter a valid email address.', domain:'Only @agentsonly.com and @tp.com emails can be invited.', user:'This person already has access to the Admin Portal.', pending:'This person already has a pending invitation. You can resend it from the list of users.'};
function mailBad(s){ if(!okMail(s)) return 'format'; const u = by(s), e = s.trim().toLowerCase(); return u && u.s === 'Active' ? 'user' : u && u.s === 'Invited' ? 'pending' : !DOMAINS.includes(e.split('@')[1]) ? 'domain' : ''; }
const kv = (a, b) => `<div class="kv"><small>${a}</small><b>${esc(b)}</b></div>`;
const list = (p, v) => MODS.filter((_,i) => p[i] === v).join(', ');
const summary = n => { const p = role(n).p; return `<div class="sum"><div class="cap">What this role can access</div>${list(p,2)?kv('Can edit',list(p,2)+(n===SA?', Admin Users':'')):''}${list(p,1)?kv('Can view',list(p,1)):''}${list(p,0)?kv('No access',list(p,0)):''}</div>`; };
const SAWARN = n => `<div class="al" role="status">${im('alert')}<div><b>Full access</b>${esc(n)} will be able to edit everything in the Admin Portal, including who has access.</div></div>`;
const table3 = (h, rows) => `<div class="chg"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(x=>`<tr>${x.map(y=>`<td>${esc(y)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`, changes = rows => table3(['Permission','Before','After'], rows);
const delta = (a, b) => MODS.map((m,i)=>[m,LV[a[i]],LV[b[i]]]).filter(x=>x[1]!==x[2]);
/* Everything that's different after editing a role: name, description and access. */
function editRows(r, o){ const rows = delta(r.p, o.p); if(tidy(o.d) !== r.d) rows.unshift(['Description',r.d||'None',tidy(o.d)||'None']); if(tidy(o.name) !== r.n) rows.unshift(['Role name',r.n,tidy(o.name)]); return rows; }
/* Does moving from role a to role b give more access, less, some of each, or the same? Admin Users counts too. */
function diff(a, b){ const p = role(a).p.concat(a===SA?2:0), q = role(b).p.concat(b===SA?2:0), up = q.some((v,i)=>v>p[i]), down = q.some((v,i)=>v<p[i]); return up && down ? 'mix' : up ? 'up' : down ? 'down' : ''; }
const alertBox = (t, d, c='') => `<div class="al ${c}" role="status">${c==='r'?ic('err'):c==='n'?ic('info'):im('alert')}<div><b>${esc(t)}</b>${esc(d)}</div></div>`;
function roleAlert(u, n){
  if(n === SA) return SAWARN(u.n);
  return {up:alertBox('Access will increase',`${u.n} will be able to see and edit more of the Admin Portal.`),down:alertBox('Access will decrease',`${u.n} will lose access to some pages${u.role===SA?', including Admin Users':''}.`),mix:alertBox('Access will change',`${u.n} will get more access to some pages and less to others.`)}[diff(u.role,n)] || alertBox('Access stays the same',`${u.role} and ${n} have the same permissions.`,'n');
}
const foot = (a, b, act, red, sec='close') => `<footer><button type="button" class="btn" data-a="${sec}">${a}</button><button class="btn ${red?'d':'p'}" data-a="${act}">${b}</button></footer>`;
const dlg = (t, b, f, c='') => `<div class="ov"><form class="dlg ${c==='n'?'n':''}" role="dialog" aria-modal="true" aria-label="${esc(t)}" novalidate data-k="${M.t}"><header><h2>${esc(t)}</h2><button type="button" data-a="closeall" aria-label="Close">${im('modal-close',24)}</button></header><div class="bd">${b}</div>${f}</form></div>`;
const need = (v, t) => M.tried && !String(v||'').trim() ? `<div class="hint bad" role="alert">${t}</div>` : '';
const NEWROLE = `<button type="button" role="option" aria-selected="false" class="add" data-a="add">${ic('plus')}Create New Role</button>`;
const rolePick = (l, opts) => `<div><span class="lb">${l}</span>${sel('role',M.role,'Select a role',opts,'pickrole',M.tried&&!M.role,'',NEWROLE)}${need(M.role,l==='Role'?'Select a role.':'Select a new role.')}</div>`;
const who = u => `<div class="sum">${kv('User',`${u.n} (${u.e})`)}${kv('Current role',u.role)}</div>`;
const holders = n => st.users.filter(u => u.role === n).sort((a,b) => ['Active','Invited','Expired'].indexOf(a.s) - ['Active','Invited','Expired'].indexOf(b.s) || a.n.localeCompare(b.n));
const movers = n => holders(n).filter(u => u.s !== 'Expired');
const plural = (n, a, b) => n ? n+' '+(n > 1 ? b : a) : '';
/* Deleting a role: everyone who has it needs a new one first. Expired invitations are removed with the role. */
function holderRow(u){
  const pn = `<div class="pn"><b>${esc(u.n)}</b>${u.s==='Active'?'':badge(u)}<small>${esc(u.e)}</small></div>`;
  if(u.s === 'Expired') return `<li data-k="${esc(u.e)}">${pn}<div class="gonow"><b>Will be removed from the list</b><div class="hint">To invite this person again, send a new invitation.</div></div></li>`;
  const v = M.mv[u.e], inv = u.s === 'Invited', d = v && v !== '-' && !inv ? {up:'Access will increase.',down:'Access will decrease.',mix:'Access will change.'}[diff(u.role,v)] || 'Access stays the same.' : '';
  return `<li data-k="${esc(u.e)}">${pn}<div>${sel('mv:'+u.e, v==='-'?'Revoke invitation':v, 'Select a role', st.roles.map(r=>r.n).filter(n=>n!==SA&&n!==M.old), 'mvrole', M.tried&&!v, inv?`<button type="button" role="option" aria-selected="${v==='-'}" class="rv" data-a="mvrole" data-v="-">Revoke invitation</button>`:'', NEWROLE)}${need(v,'Select a role.')}${d?`<div class="hint">${d}</div>`:''}</div></li>`;
}
const tidy = s => (s||'').trim().replace(/\s+/g,' ');
const nameUsed = () => st.roles.some(r => r.n.toLowerCase() === tidy(M.name).toLowerCase() && r.n !== M.old);
const editDirty = () => { const r = role(M.old); return tidy(M.name) !== r.n || tidy(M.d) !== r.d || String(M.p) !== String(r.p); };
/* A new description doesn't change anyone's access, so it saves without the before and after, and without a code. */
const onlyDesc = () => { const r = role(M.old); return !!r && tidy(M.d) !== r.d && tidy(M.name) === r.n && String(M.p) === String(r.p); };
/* A correct code covers 2 hours for this person. */
const trusted = () => !!st.codeOk && st.codeOk.e === st.me && Date.now() - st.codeOk.at < 72e5, needsCode = () => !trusted();
const ready = {
  invite: () => M.name.trim() && !mailBad(M.email) && M.role, change: () => !!M.role, remove: () => true,
  role: () => tidy(M.name) && !nameUsed() && !over('name') && !over('d') && M.p.some(Boolean) && (M.t === 'add' || editDirty()), del: () => movers(M.old).every(u => M.mv[u.e]), code: () => /^\d{6}$/.test(M.code||'')
};
/* Buttons in pop-ups are always enabled. If something is missing, show errors and move to the first one. */
function missing(){ M.tried = true; if('email' in M) M.seen = true; setTimeout(() => { const t = document.querySelector('.dlg .in.bad, .dlg .sel.bad>button, .dlg .perm.bad input:checked, .dlg .hint.bad'); if(!t) return; if(t.matches('input,textarea,button')) t.focus({preventScroll:true}); const p = t.closest('.perm'); (p ? p.parentElement.querySelector('.hint.bad') : t).scrollIntoView({block:'center'}); }, 0); }
function modal(){
  if(!M) return '';
  const u = M.e && by(M.e), others = st.roles.map(r => r.n);
  if(M.t === 'isl') return val('isl',false)
    ? dlg('Turn off Island Browser?','<p>Agents can work on this project in any browser again. Your approved websites and security controls are kept in case you turn it back on.</p>', foot('Cancel','Turn off','islgo',1),'n')
    : dlg('Turn on Island Browser?','<p>This starts right away. Agents using another browser will be blocked from this project until they switch to Island Browser. They can’t open any websites there until you add at least 1.</p>', foot('Cancel','Turn on','islgo'),'n');
  if(M.t === 'hist') return historyDlg();
  if(M.t === 'details'){
    const r = role(u.role), sa = r.n === SA, row = (v, i, l) => list(r.p,v) ? `<div${v?'':' class="no"'}><dt>${ic(i,'m')}${l}</dt><dd>${sa ? 'Every page, including Admin Users' : list(r.p,v)}</dd></div>` : '';
    const from = u.by ? `Invited by ${esc(u.by)}.` : 'There’s no record of who invited them.', until = u.s === 'Active' ? '' : ` The invitation ${u.s === 'Invited' ? 'expires' : 'expired'} on ${fmt(u.exp)}.`;
    return dlg('User details',`<div class="pp1"><span class="av l">${esc(ini(u.n))}</span><div><b>${esc(u.n)}${u.s==='Active'?'':badge(u)}</b><span>${esc(u.e)}</span></div></div>
    <section class="uac" aria-label="Role and access"><div class="uah"><div><b><span class="vh">Role: </span>${esc(r.n)}</b>${r.d?`<p>${esc(r.d)}</p>`:''}</div>${u.s!=='Active'?'':`<button type="button" class="btn sm" data-a="change" data-v="${esc(u.e)}">Change role</button>`}</div><dl>${row(2,'edit','Can edit')}${row(1,'eye','Can view')}${row(0,'slash','No access')}</dl></section>
    <p class="by1">${from}${until}</p>`,'');
  }
  if(M.t === 'invite'){
    const bad = M.email.trim() ? (M.seen ? MAIL[mailBad(M.email)] : '') : M.tried ? 'Enter an email address.' : '';
    return dlg('Invite New',`<p>They can open the Admin Portal only after they accept the invitation. The invitation expires in 7 days.</p>${fld('Full name','M.name','text',M.tried&&!M.name.trim()?'Enter their full name.':'','','Enter full name')}${fld('Work email','M.email','email',bad,'Only @agentsonly.com and @tp.com emails can be invited.','name@agentsonly.com')}${rolePick('Role',others)}${M.role===SA?SAWARN(M.name.trim()||'This person'):''}${M.role?summary(M.role):''}`, foot('Cancel',M.role===SA&&needsCode()?'Continue':'Send invite','send'));
  }
  if(M.t === 'change'){
    return dlg('Change role',`<p>The new role starts as soon as you change it.</p>${who(u)}${rolePick('New role',others.filter(n=>n!==u.role))}${M.role?roleAlert(u,M.role)+summary(M.role):''}`, foot(M.prev?'Back':'Cancel',needsCode()?'Continue':'Change role','dochange'));
  }
  if(M.t === 'code'){
    const [to, b, red] = {person:[`change ${u&&u.n}’s role`,'Change role'],remove:[`remove ${u&&u.n}`,'Remove user',1],role:['change this role','Apply changes'],del:['delete this role','Delete role',1],invite:['invite a Super Admin','Send invite']}[M.for];
    return dlg('Confirm it’s you',`<p>To ${esc(to)}, enter the 6-digit code we sent to ${esc(st.me)}. We won’t ask again for 2 hours.</p>${codeField(M)}`, foot('Back',b,'checkcode',red),'n');
  }
  if(M.t === 'remove') return dlg('Remove user?',`<p>You can invite this person again later.</p>${who(u)}${alertBox('Access ends immediately',`${u.n} will be signed out and can’t open the Admin Portal.`,'r')}<label class="f"><span>Reason (optional)</span><textarea class="in" data-i="M.why" placeholder="Why are you removing this person?">${esc(M.why)}</textarea></label>`, foot('Cancel',needsCode()?'Continue':'Remove user','doremove',!needsCode()));
  if(M.t === 'add' || M.t === 'edit'){
    const c = M.t === 'add', r = c ? null : role(M.old), e = nameUsed() ? 'This role name is already in use. Choose another name.' : (M.tried || !c) && !tidy(M.name) ? 'Enter a role name.' : '', pe = (M.tried || !c) && !M.p.some(Boolean);
    return dlg(c?'Create New Role':'Edit role',`<p>${c?'A new role starts with no access. Choose what it can view or edit.':`Changes apply to everyone with this role. Created by ${esc(r.by)} on ${fmt(r.at)}.`}</p>${lfld('Role name','name',e,'Enter a role name')}${lfld('Description (optional)','d','','What is this role for?',1)}<div class="role-perm"><div class="perm ${pe?'bad':''}"><table><thead><tr><th>Page</th>${LV.map(l=>`<th>${l}</th>`).join('')}</tr></thead><tbody>${MODS.map((m,i)=>`<tr><td>${m}</td>${LV.map((l,v)=>`<td><input type="radio" name="p${i}" data-a="lvl" data-v="${i},${v}" aria-label="${m}: ${l}" ${M.p[i]===v?'checked':''}></td>`).join('')}</tr>`).join('')}</tbody></table></div>${pe?'<div class="hint bad" role="alert">Choose View or Edit for at least one page.</div>':!c&&M.tried&&!editDirty()?'<div class="hint bad" role="alert">Nothing has changed yet. Change the name, the description or the access to at least one page.</div>':''}</div>`,
      foot(M.from?'Back':'Cancel',c?'Create role':onlyDesc()?'Save changes':'Continue',c?'docreate':'review').replace('<footer>',c?'<footer>':'<footer><button type="button" class="btn do" data-a="del">Delete role</button>'));
  }
  if(M.t === 'confirm'){
    const r = role(M.old), rows = editRows(r, M);
    return dlg('Confirm role changes',`<p>Everyone with this role gets the new permissions straight away.</p><div class="sum">${kv('Role',r.n)}${kv('People affected',cnt(r.n)?people(cnt(r.n)):'No one')}</div>${changes(rows)}`, foot('Back',needsCode()?'Verify &amp; apply changes':'Apply changes','apply',0,'backform'));
  }
  if(M.t === 'del'){
    const l = holders(M.old), c = l.filter(x => x.s === 'Active').length, i = l.filter(x => x.s === 'Invited').length, x = l.length-c-i, n = c+i;
    if(!l.length) return dlg(`Delete ${M.old}?`,'<p>No one has this role, so no one will lose access. You can’t undo this.</p>', foot('Back','Delete role','dodelete',1,'backform'),'n');
    const t = [plural(c,'person','people'), plural(i,'pending invitation','pending invitations')].filter(Boolean).join(' and ');
    return dlg(`Delete ${M.old}?`,`<p>${n?`${t} ${n>1?'have':'has'} this role. Choose a new role for ${n===1?'them':i?'each one':'each person'}. `:'No users have this role. '}${x?`${plural(x,'expired invitation','expired invitations')} will be removed. `:''}You can’t undo this.</p><ul class="mvl">${l.map(holderRow).join('')}</ul>`, foot('Back',n&&needsCode()?'Continue':'Delete role','delgo',!(n&&needsCode()),'backform'));
  }
}

/* ---------- which screen is this? ---------- */
function screenKey(){
  if(M) switch(M.t){
    case 'details': { const u = by(M.e); return u.s === 'Active' ? 'details' : 'detailsInv'; }
    case 'invite': return M.seen && M.email && mailBad(M.email) ? 'inviteErr' : M.role === SA ? 'inviteSuper' : 'invite';
    case 'change': return M.role === SA ? 'changeSuper' : 'change'; case 'code': return M.err ? 'codeErr' : 'code';
    case 'del': return holders(M.old).length ? 'del' : 'delNone'; default: return M.t;
  }
  const p = path();
  if(p === 'email/invite') return 'mail'; if(p === 'email/removed') return 'mailGone'; if(p === 'email/role') return 'mailRole';
  if(p.startsWith('invite')) return linkState() !== 'ok' ? 'link' : {'invite/create':'account','invite/login':'haveAccount','invite/password':'haveAccount','invite/code':'joinCode'}[p] || 'invited';
  if(p.startsWith('login')) return '';
  if(!perms()) return 'gone'; if(denied(p)) return 'noaccess';
  if(ui.menu && ui.menu.startsWith('m:')) return {Active:'usersMenu',Invited:'pendingMenu',Expired:'expiredMenu'}[by(ui.menu.slice(2)).s];
  if(ui.key) return ui.key; if(!p.startsWith('page/')) return p;
  const n = p.slice(5); return (n === 'Agents' && ui.agent ? 'Agent details' : n) + (can(perms(),n) === 2 ? '' : ':v');
}
const denied = p => p.startsWith('page/') ? !can(perms(), p.slice(5)) : !isSA();

/* ---------- draw everything ---------- */
function view(){
  const p = path();
  if(p === 'email/invite') return mailInvite(); if(p === 'email/removed') return mailRemoved(); if(p === 'email/role') return mailRole();
  if(p.startsWith('invite')) return invitePage(p.split('/')[1]);
  if(p === 'login' || p === 'login/password' && !st.loginAs) return loginPage(); if(p === 'login/password') return pwPage('dologin'); if(p === 'login/code') return codePage(st.loginAs);
  const q = perms();
  if(!q) return shell('', empty('You don’t have access to the Admin Portal','If you think this is a mistake, contact your manager.','Log out','logout'), null);
  if(denied(p)){ const f = firstPage(q); return shell('', empty('You don’t have access to this page','Ask a Super Admin if you need access.','Go to '+f,'go','page/'+f), q); }
  if(p === 'users') return shell('Admin Users', usersPage(), q); if(p === 'roles') return shell('Admin Users', rolesPage(), q); if(p === 'history') return shell('Admin Users', historyPage(), q);
  const n = p.slice(5); return shell(n, pageView(n, can(q,n) === 2), q);
}
function hint(){
  const p = path(), f = (id,t,b,a) => ({id,t,b,a});
  if(M && M.t === 'code' || /\/code$/.test(p)) return f('code','Any 6 digits work. Enter 000000 to see the error.','Fill in a code','fillcode');
  if(M && M.t === 'invite' && !M.email) return f('fi','Type your own details, or use an example.','Fill in an example','fill');
  if(M && M.t === 'add' && !M.name) return f('fa','Name the role and choose its access, or use an example.','Fill in an example','fill');
  if(M && trusted() && (/^(change|remove|confirm)$/.test(M.t) || M.t === 'invite' && M.role === SA || M.t === 'del' && movers(M.old).length)) return f('tr','You entered an email code less than 2 hours ago, so this won’t ask for one.','Ask for a code again','askagain');
  if(p === 'login' && !A.email) return f('le','Type any email, or use an example.','Fill in an example','fill');
  if(/^invite\/(create|password)$/.test(p) && !A.pw && linkState() === 'ok') return f('pw',p === 'invite/create' ? 'Any password that follows the rules works.' : 'Any password works.','Fill in a password','fill');
  if(p === 'login/password' && !A.pw) return f('pw','Any password works.','Fill in a password','fill');
  if(!M && p === 'email/removed' && st.gone) return f('gr',`Next, see what ${first1(st.gone.n)} sees in the Admin Portal.`,'Open the Admin Portal','asgone');
  return M ? null : ui.next;
}
/* An open list floats above the pop-up, so opening it never changes the pop-up's size. */
/* The description grows with its text. A height the person drags is kept while they type. */
const dragged = () => { const t = document.querySelector('.dlg textarea'); if(M && t && t.fitH && Math.abs(t.offsetHeight - t.fitH) > 2) M.dh = t.offsetHeight; };
function fitArea(){
  const t = document.querySelector('.dlg textarea'); if(!t || !M) return;
  const bd = t.closest('.bd'), y = bd.scrollTop; t.style.height = '';
  const h = Math.max(t.classList.contains('grow') ? Math.min(t.scrollHeight + 2, 167) : 0, t.offsetHeight, M.dh || 0);
  t.style.height = h + 'px'; t.fitH = t.offsetHeight; bd.scrollTop = y;
}
function fitModal(){
  const d = document.querySelector('.dlg'); if(!d) return;
  const bd = d.querySelector('.bd');
  const pop = d.querySelector('.sel .pop'); if(!pop) return;
  const b = pop.parentElement.querySelector('button').getBoundingClientRect(), v = bd.getBoundingClientRect();
  if(b.bottom < v.top || b.top > v.bottom){ ui.menu = null; return render(); }
  const under = innerHeight - b.bottom - 24, over = b.top - 24, up = under < 200 && over > under;
  Object.assign(pop.style, {position:'fixed', left:b.left+'px', width:b.width+'px', maxHeight:Math.min(308, up ? over : under)+'px', top:up ? 'auto' : b.bottom+11+'px', bottom:up ? innerHeight-b.top+11+'px' : 'auto'});
}
/* Roles table: fades on the right and bottom while there's more to see, and shadows on the Page column and header once it's scrolled. */
function fitRoles(){
  const t = $('rt'); if(!t) return;
  /* If the columns don't all fit, size them so the last one in view is cut in half. That shows there's more. */
  const min = 148, room = t.clientWidth - 172, w = room >= min*st.roles.length ? min : Math.max(min, Math.floor(room / Math.max(1.5, Math.floor(room/min - .5) + .5)));
  if(ui.cw !== w){ ui.cw = w; t.style.setProperty('--cw', w+'px'); }
  /* Rows are at least 52 high, and share any height that's left. The two header rows take 88. */
  const h = Math.max(52, Math.floor((t.clientHeight - 88) / t.querySelectorAll('tbody tr').length)); if(ui.rh !== h){ ui.rh = h; t.style.setProperty('--rh', h+'px'); }
  const b = t.parentElement, on = (c, v) => b.classList.toggle(c, v);
  on('l', t.scrollLeft > 1); on('r', t.scrollLeft + t.clientWidth < t.scrollWidth - 1); on('t', t.scrollTop > 1); on('b', t.scrollTop + t.clientHeight < t.scrollHeight - 1);
  b.style.setProperty('--tw', t.clientWidth + 'px'); b.style.setProperty('--sbw', t.offsetWidth - t.clientWidth + 'px'); b.style.setProperty('--sbh', t.offsetHeight - t.clientHeight + 'px');
}
/* The column with menus and buttons stays on the right while the rest of the table scrolls. It has a shadow while something is hidden behind it. */
function fitPins(){ document.querySelectorAll('.tw,.us').forEach(t => t.classList.toggle('pin', !!t.querySelector('th.c-act') && t.scrollLeft + t.clientWidth < t.scrollWidth - 1)); }
document.fonts.ready.then(() => fitPins());
/* Lists inside a table or a row of tabs float above it, so they're never cut off. */
function fitMenus(){
  const pop = document.querySelector('.tw .pop,.us .pop,.tabs .pop'); if(!pop) return;
  const b = pop.parentElement.querySelector('[aria-expanded=true]').getBoundingClientRect(), up = innerHeight - b.bottom < pop.scrollHeight + 16 && b.top > innerHeight - b.bottom;
  Object.assign(pop.style, {position:'fixed', left:'auto', right:document.documentElement.clientWidth - b.right + 'px', top:up ? 'auto' : b.bottom + 6 + 'px', bottom:up ? innerHeight - b.top + 6 + 'px' : 'auto', maxHeight:(up ? b.top : innerHeight - b.bottom) - 16 + 'px'});
}
let tabOn = '';
function fitTabs(){
  document.querySelectorAll('.tabs').forEach(t => { const l = t.querySelector('.tl'); t.classList.remove('ov2'); t.classList.toggle('ov2', l.scrollWidth > l.clientWidth + 1); });
  const o = [...document.querySelectorAll('.tl .on')], k = path() + o.map(x => x.textContent); if(k === tabOn) return; tabOn = k;
  o.forEach(x => { const l = x.parentElement; l.scrollLeft = x.offsetLeft + x.offsetWidth > l.clientWidth ? x.offsetLeft - 32 : 0; });
}
/* Works from 900 wide. The side bar and the spacing get smaller in two steps. */
function fitWidth(){
  const dock = st.notes && innerWidth - 340 >= 900 ? 340 : 0, w = innerWidth - dock, c = document.documentElement;
  c.style.setProperty('--dock', dock + 'px'); c.classList.toggle('w2', w < 1280); c.classList.toggle('w1', w < 1100);
}
let navOn = null; /* keeps the current page visible in the side bar */
function render(){
  fitWidth();
  dragged(); const kind = document.querySelector('.dlg')?.dataset.k, tx = [...document.querySelectorAll('.tl')].map(l => [l, l.scrollLeft]), was = tabOn;
  morph($('app'), view()); morph($('modal'), modal());
  $('app').inert = !!M; document.body.style.overflow = M ? 'hidden' : '';
  const d = document.querySelector('.dlg'); if(d && d.dataset.k !== kind) d.querySelector('.bd').scrollTop = 0;
  fitArea(); fitModal(); fitRoles(); fitTabs(); if(tabOn === was) tx.forEach(([l, x]) => { l.scrollLeft = x; }); fitMenus(); fitPins();
  const on = document.querySelector('.side .on'); if(on !== navOn){ navOn = on; if(on) on.scrollIntoView({block:'nearest'}); }
  if(d && d.dataset.k !== kind) (d.querySelector('.bd input:not([type=radio]),.bd textarea') || d.querySelector('footer .btn:last-child') || d.querySelector('header button')).focus({preventScroll:true});
  if(!d && kind && back && back.isConnected) back.focus({preventScroll:true});
  tools(); save();
}
function tools(){
  const h = hint(), n = NOTES[screenKey()], p = path();
  /* Who this screen is for, in the same words as the Client Portal prototype. */
  const inv = /^(invite|email\/invite)/.test(p) && st.link !== 'other', rem = p === 'email/removed' || !perms() && !!st.gone && st.gone.e === st.me, chd = p === 'email/role', off = p.startsWith('login'), out = inv || rem || chd || off;
  const ls = linkState(), viewer = inv ? `Invited person (${guest().n})` : rem ? `Removed person (${(st.gone||{n:'Gigi Miller'}).n})` : chd ? `${movedU().role} (${movedU().n})` : off ? 'Nobody, signed out' : 'Someone without access';
  morph($('hint'), h && ui.off !== h.id ? `<div class="pnote" data-k="${h.id}"><button class="x" data-a="off" data-v="${h.id}" aria-label="Hide this tip">✕</button><b>Prototype</b>${esc(h.t)}<br><button data-a="${h.a}">${esc(h.b)}</button></div>` : '');
  const ppl = st.roles.map(r => st.users.find(u => u.s === 'Active' && u.role === r.n && u.e === st.me) || st.users.find(u => u.s === 'Active' && u.role === r.n)).filter(Boolean), pick = (id, l, opts) => `<label class="grp"><span class="sl">${l}</span><select data-s="${id}">${opts.map(o=>`<option value="${esc(o[0])}" ${o[2]?'selected':''}>${esc(o[1])}</option>`).join('')}</select></label>`;
  morph($('strip'), `<div class="proto ${protoOpen?'open':''}"><div class="pmenu" role="group" aria-label="Prototype settings">${pick('me',inv||rem||chd?'Viewing as':'Signed in as',(out||!ppl.some(u=>u.e===st.me)?[['',viewer,1]]:[]).concat(ppl.filter(u=>!chd||u.e!==movedU().e).map(u=>[u.e,`${u.role} (${u.n})`,!out&&!st.peek&&u.e===st.me]),[['*','View only on every page (example)',!out&&!!st.peek]]))}${inv?pick('link','Invitation link',[['ok','Works'],['expired','Expired'],['revoked','Revoked']].concat(ls==='accepted'?[['accepted','Already accepted']]:[]).map(o=>[...o,o[0]===ls])):''}${!out&&isSA()?pick('code','Email code',[['no','Not entered yet',!trusted()],['yes','Entered in the last 2 hours',trusted()]]):''}<div class="pend"><a class="pb" href="index.html" target="_top">All flows</a><button class="pb" data-a="reset">Start over</button></div></div><div class="pp">${p.startsWith('page/')&&perms()&&!denied(p)?`<div class="ppill see" role="group" aria-label="See this page with">${[['edit','Edit'],['view','View only']].map(([v,l])=>`<button data-a="seeas" data-v="${v}" aria-pressed="${(can(perms(),p.slice(5))===2)===(v==='edit')}">${l}</button>`).join('')}</div>`:''}<button class="ppill" data-a="notes" aria-pressed="${st.notes}">${st.notes?'Hide notes':'Design notes'}</button><button class="ppill" data-pill aria-expanded="${protoOpen}">Prototype</button></div></div>`);
  morph($('notesbox'), st.notes ? `<aside id="notes" aria-label="Design notes"><button class="x" data-a="notes" aria-label="Hide notes">✕</button>${n?`<small>Design notes</small><h2>${esc(n[0])}</h2><ul>${n[1].map(t=>{const a=t.startsWith('Assumption: '); if(a) t=t.slice(12); return `<li>${a?'<em>Assumption</em>':''}${esc(t[0].toUpperCase()+t.slice(1))}</li>`;}).join('')}</ul>`:'<small>Design notes</small><h2>No notes for this screen</h2>'}</aside>` : '');
}
function toast(t, key, dark){ ui.key = key || ''; clearTimeout(toastT); $('toast').innerHTML = [].concat(t).map(t => `<div class="toast ${dark?'dk':''}" role="status">${dark?'':`<span class="okc">${im('toast-check')}</span>`}<b>${esc(t)}</b><button data-a="untoast" aria-label="Close">${dark?'✕':im('toast-close')}</button></div>`).join(''); toastT = setTimeout(untoast, 7000); }
function untoast(){ clearTimeout(toastT); $('toast').innerHTML = ''; }
const open = o => { if(!M) back = document.activeElement; M = o; ui.menu = null; ui.key = ''; ui.next = null; untoast(); };
const next = (id,t,b,a) => { ui.next = {id,t,b,a}; };

/* ---------- actions ---------- */
const drop = u => { st.users.splice(st.users.indexOf(u),1); };
function inviteOut(u, t){ Object.assign(u,{s:'Invited',exp:days(7),by:meU().n}); st.invite = u.e; st.guest = {...u}; st.link = ''; M = null; ui.menu = null; ui.q = ''; ui.rf = []; ui.page = Math.floor(shown().indexOf(u)/ui.per)+1; toast(t, 'sent'); next('ma',`Next, see what ${first1(u.n)} gets.`,'Open the invitation email','asinvited'); }
/* Prototype menu: try the same invitation with a link that works, has expired or was revoked. */
function tryLink(v){
  const u = guest(), i = st.users.indexOf(u); if(i >= 0) st.users.splice(i,1);
  st.link = ''; Object.assign(u, v === 'expired' ? {s:'Expired',exp:days(-1)} : {s:'Invited',exp:days(7)}); st.guest = {...u}; if(v !== 'revoked') st.users.push(u);
  A = {}; ui.next = null; untoast(); if(path().startsWith('invite')) go('invite'); render();
}
/* User details stays open under Change role and its code step. X and Escape there go back to it. */
const under = m => { for(let o = m.prev; o; o = o.prev) if(o.t === 'details') return o; return null; };
const askCode = (f, extra={}) => { M = {t:'code',for:f,prev:M,e:M.e,code:'',...extra}; };
const finish = {
  person: o => { const u = by(o.e), was = u.role; u.role = o.role; record('change',{u:per1(u),a:was,b:o.role}); M = null; toast(`${u.n}’s role is now ${o.role}.`); if(u.s === 'Active') changed(u, was); },
  remove: o => { const u = by(o.e); record('remove',{u:per1(u),role:u.role,why:tidy(o.why)}); st.gone = {...u}; drop(u); M = null; toast(`${u.n} was removed.`); next('rm',`Next, see what ${first1(u.n)} gets.`,'Open the email','mailgone'); },
  invite: o => { const old = by(o.email); if(old) drop(old); const u = {n:tidy(o.name),e:o.email.trim(),role:o.role}; st.users.push(u); record('invite',{u:per1(u),role:u.role}); inviteOut(u,`Invitation sent to ${u.n}.`); },
  role: o => { const r = role(o.old), n = tidy(o.name); record('redit',{role:n,n:cnt(r.n),rows:editRows(r,o)}); st.users.forEach(u => { if(u.role === r.n) u.role = n; }); Object.assign(r,{n,d:tidy(o.d),p:o.p}); M = null; toast(`${n} role updated.`); },
  del: o => { let to = null; record('rdel',{role:o.old,to:holders(o.old).map(u => ({...per1(u),b:u.s === 'Expired' ? 'Expired invitation removed' : o.mv[u.e] === '-' ? 'Invitation revoked' : o.mv[u.e]}))}); holders(o.old).forEach(u => { if(u.s === 'Expired' || o.mv[u.e] === '-') drop(u); else { u.role = o.mv[u.e]; if(u.s === 'Active') to = to || u; } }); st.roles = st.roles.filter(r => r.n !== o.old); M = null; toast(`${o.old} role deleted.`); if(to) changed(to, o.old); }
};
const focusRf = () => setTimeout(() => { const b = document.querySelector('.rf>button'); if(b) b.focus({preventScroll:true}); }, 0);
const act = {
  tab: v => { const [p,t] = v.split('|'); ui.tabs[p] = t; ui.menu = null; delete V.e_bn; delete V.e_ba; },
  bedit: k => { V['e_'+k] = val(k,BILL[k]); setTimeout(() => { const e = $('e_'+k); if(e){ e.focus(); e.setSelectionRange(e.value.length, e.value.length); } }, 0); }, bsave: k => { V[k] = V['e_'+k].trim(); delete V['e_'+k]; toast('Changes saved.'); },
  ctlno: () => CTL.forEach(c => { delete V['c_'+c[0]]; }), isl: () => open({t:'isl'}), islgo: () => { V.isl = !val('isl',false); M = null; toast(`Island Browser is ${V.isl?'on':'off'} for this project.`); }, agent: v => { ui.agent = v; scrollTo(0,0); }, find: k => { if(k === 'ag') ui.agent = null; ui.found[k] = V[k] || ''; },
  flip: v => { const [k,d] = v.split(','); V[k] = !val(k,!!d); }, pset: v => { V[ui.menu.slice(2)] = v; ui.menu = null; }, saved: () => toast('Changes saved.'),
  tkget: () => { const v = val('tk','').trim(), ok = tix(v).filter(x => !isOld(x)); V.tkd = v; if(ok.length) toast(ok.map(x => `The JSON file (${x}) is downloaded`)); }, pvget: () => { V.pvd = val('pvc','').trim() + '|' + val('pvq','Summarize this contact in two sentences.'); },
  np: v => { ui.menu = null; toast(v + ' isn’t part of this prototype.', '', 1); }, seeas: v => { const n = path().slice(5); st.peek = v === 'view'; if(!st.peek && can(perms(),n) !== 2) st.me = 'jsmith@agentsonly.com'; },
  go: v => go(v), home: () => { st.link = ''; const p = perms(); go(isSA() ? 'users' : p ? 'page/'+firstPage(p) : 'users'); },
  menu: v => { ui.menu = ui.menu === v ? null : v; if(/^[rh]f$/.test(ui.menu||'')){ ui.rd = ui[ui.menu].slice(); ui.rq = ''; setTimeout(() => $('rq') && $('rq').focus(), 0); } },
  clr: v => { const [o,k] = v.split('.'); if(o === 'U'){ ui[k] = ''; if(k !== 'rq') ui.page = ui.hp = 1; } else { V[k] = ''; ui.found[k] = ''; } document.querySelector(`[data-i="${v}"]`).focus(); },
  rpick: v => { ui.rd = ui.rd.includes(v) ? ui.rd.filter(n => n !== v) : [...ui.rd, v]; }, rok: () => { ui[ui.menu] = ui.rd.slice(); ui.page = ui.hp = 1; ui.menu = null; focusRf(); }, rreset: () => { ui[ui.menu] = []; ui.page = ui.hp = 1; ui.menu = null; focusRf(); }, page: v => { ui[path() === 'history' ? 'hp' : 'page'] = +v; }, per: v => { ui.per = parseInt(v); ui.page = ui.hp = 1; ui.menu = null; }, sort: () => { ui.sort = ui.sort === 'asc' ? 'desc' : 'asc'; ui.page = 1; }, clearq: () => { ui.q = ''; ui.rf = []; document.querySelector('.srch input').focus(); },
  hist: v => open({t:'hist',id:v}), hsort: () => { ui.hs = ui.hs === 'desc' ? 'asc' : 'desc'; ui.hp = 1; }, clearh: () => { ui.hq = ''; ui.hf = []; document.querySelector('.srch input').focus(); },
  logout: () => { st.loginAs = linkState() === 'accepted' && path().startsWith('invite') ? st.invite : path().startsWith('invite') ? '' : st.me; go('login'); }, lemail: () => { A.tried = true; if(okMail(A.email)){ st.loginAs = A.email.trim(); go('login/password'); } }, dologin: () => { A.tried = true; if(A.pw) go('login/code'); },
  details: v => open({t:'details',e:v}), invite: () => open({t:'invite',name:'',email:'',role:''}), pickrole: v => { M.role = v; ui.menu = null; },
  change: v => open({t:'change',e:v,role:'',prev:M}), remove: v => open({t:'remove',e:v,why:''}),
  send: () => !ready.invite() ? missing() : M.role === SA && needsCode() ? askCode('invite') : finish.invite(M),
  dochange: () => !ready.change() ? missing() : needsCode() ? askCode('person') : finish.person(M),
  doremove: () => !ready.remove() ? missing() : needsCode() ? askCode('remove') : finish.remove(M),
  checkcode: () => { if(!ready.code()) return missing(); if(M.code === '000000'){ M.err = true; return; } st.codeOk = {e:st.me,at:Date.now()}; finish[M.for](M.prev); },
  resend: v => { const u = by(v); record('resend',{u:per1(u),role:u.role}); inviteOut(u,`Invitation sent again to ${u.n}.`); }, again: v => { const u = by(v); record('invite',{u:per1(u),role:u.role}); inviteOut(u,`New invitation sent to ${u.n}.`); },
  revoke: v => { const u = by(v); record('revoke',{u:per1(u),role:u.role}); st.invite = u.e; st.guest = {...u}; drop(u); ui.menu = null; toast(`Invitation to ${u.n} revoked.`); next('rv',`Next, see what ${first1(u.n)} sees after opening the old link.`,'Open the old link','openinv'); }, unlist: v => { const u = by(v); record('unlist',{u:per1(u),role:u.role}); drop(u); ui.menu = null; toast('Expired invitation removed.'); },
  /* Create New Role also opens from a role list in another pop-up. It then goes back there with the new role selected. */
  add: () => { const b = M; if(b){ if(b.t === 'del') b.at = ui.menu.slice(3); ui.menu = null; } else open({}); M = {t:'add',name:'',d:'',p:MODS.map(()=>0),old:null,from:b}; }, edit: v => open({t:'edit',old:v,name:v,d:role(v).d,p:role(v).p.slice()}),
  lvl: v => { const [i,l] = v.split(',').map(Number); M.p[i] = l; }, review: () => { if(!ready.role()) return missing(); if(onlyDesc()) return finish.role(M); M.t = 'confirm'; M.tried = false; }, backform: () => { M.t = 'edit'; M.tried = false; },
  docreate: () => { if(!ready.role()) return missing(); const n = tidy(M.name), b = M.from; record('rcreate',{role:n,d:tidy(M.d),p:M.p.slice()}); st.roles.push({n,d:tidy(M.d),p:M.p,by:meU().n,at:new Date().toISOString().slice(0,10)}); M = b || null; if(b && b.t === 'del') b.mv[b.at] = n; else if(b) b.role = n; toast(`${n} role created.`); if(!b) setTimeout(() => { const t = $('rt'); if(t) t.scrollTo({left:t.scrollWidth,behavior:'smooth'}); }, 60); },
  apply: () => needsCode() ? askCode('role') : finish.role(M), del: () => { M.t = 'del'; M.mv = M.mv || {}; M.tried = false; }, mvrole: v => { M.mv[ui.menu.slice(3)] = v; ui.menu = null; }, delgo: () => !ready.del() ? missing() : needsCode() && movers(M.old).length ? askCode('del') : finish.del(M), dodelete: () => finish.del({...M,mv:{}}),
  close: () => { M = M.prev || M.from || null; ui.menu = null; }, closeall: () => { M = M && (M.from || under(M)) || null; ui.menu = null; }, askagain: () => { st.codeOk = null; },
  accept: () => go(HASACCT.includes(guest().e) ? 'invite/login' : 'invite/create'), iemail: () => go('invite/password'), ilogin: () => { A.tried = true; if(A.pw){ st.newName = ''; go('invite/code'); } }, mkacct: () => { A.tried = true; if(A.name.trim() && pwOk(A.pw) && A.pw === A.pw2){ st.newName = tidy(A.name); go('invite/code'); } }, switch: () => { st.link = ''; }, openinv: () => { ui.next = null; untoast(); go('invite'); },
  acode: () => { if(!/^\d{6}$/.test(A.code||'')){ A.tried = true; return; } if(A.code === '000000'){ A.err = true; return; }
    if(path() === 'login/code'){ st.peek = false; st.me = (by(st.loginAs)||{e:st.loginAs}).e; return act.home(); }
    st.peek = false; const u = by(st.invite); Object.assign(u,{s:'Active',n:st.newName||u.n}); delete u.exp; st.me = u.e; record('join',{u:per1(u),role:u.role},u); go(u.role === SA ? 'users' : 'page/'+firstPage(role(u.role).p)); toast(`Welcome! Your role is ${u.role}.`); next('own','Next, see the list as the Super Admin again.','Back to the Super Admin','asadmin'); setTimeout(() => { ui.key = 'joined'; render(); },0); },
  resendcode: () => { Object.assign(M || A,{code:'',err:false,re:true,tried:false}); },
  untoast, off: v => { ui.off = v; }, notes: () => { st.notes = !st.notes; }, asinvited: () => { ui.next = null; untoast(); go('email/invite'); }, asadmin: () => { ui.next = null; untoast(); st.peek = false; st.me = 'jsmith@agentsonly.com'; go('users'); }, mailrole: () => { ui.next = null; untoast(); go('email/role'); }, asmoved: () => { const u = movedU(); st.peek = false; st.me = u.e; go(u.role === SA ? 'users' : 'page/'+firstPage(role(u.role).p)); }, mailgone: () => { ui.next = null; untoast(); go('email/removed'); }, asgone: () => { st.peek = false; st.me = st.gone.e; go('page/Agents'); },
  reset: () => { const n = st.notes; st = fresh(); st.notes = n; protoOpen = false; clean(); go('users'); }, fillcode: () => { Object.assign(M || A,{code:'481920',err:false,tried:false}); },
  fill: () => { if(M && M.t === 'invite') Object.assign(M, by('tjordan@agentsonly.com') ? {name:'Robin Ellis',email:'rellis@tp.com',role:'Finance'} : {name:'Taylor Jordan',email:'tjordan@agentsonly.com',role:'Operations'}); else if(M) Object.assign(M,{name:role('Reporting')?'Support':'Reporting',d:role('Reporting')?'Help agents with account and country questions.':'Check agent and referral numbers.',p:pm({Agents:1,'Country Admin':2,'Platform Rates':1,Referrals:2})}); else { if(path() === 'login') A.email = 'jsmith@agentsonly.com'; else A.pw = A.pw2 = 'Welcome2026!'; } }
};
function clean(){ M = null; A = {}; V = {}; Object.assign(ui,{tabs:{},found:{},agent:null,rf:[],rd:[],rq:'',hf:[],hq:'',hs:'desc',hp:1}); back = null; untoast(); Object.assign(ui,{sort:'asc',q:'',menu:null,page:1,per:10,key:'',next:null,off:''}); }
/* Signed in as: stay on the page if this person can open it. If not, start clean on their first page. */
function sameplace(){
  const at = path();
  if(!perms() || !/^(page\/|users$|roles$|history$)/.test(at) || denied(at)){ clean(); return act.home(); }
  st.link = ''; M = null; A = {}; back = null; untoast(); Object.assign(ui,{menu:null,key:'',next:null,off:''});
}
const taylor = s => { record('invite',{at:s==='Invited'?Date.now():days(-8),u:{n:'Taylor Jordan',e:'tjordan@agentsonly.com'},role:'Operations'}); const u = {n:'Taylor Jordan',e:'tjordan@agentsonly.com',role:'Operations',by:'Jane Smith',s,exp:days(s==='Expired'?-1:7)}; st.users.push(u); st.invite = u.e; st.guest = {...u}; };
const slug = m => m.toLowerCase().replace(/ /g,'');
function start(id){
  const n = st.notes; st = fresh(); st.notes = n; clean(); let to = 'users', then = null; const G = 'gmiller@agentsonly.com';
  const inv = (name, email, role='Operations') => () => { M = {t:'invite',name,email,role,seen:true}; }, chg = r => ({t:'change',e:G,role:r});
  const pg = /^(pg|vo)-(.+)$/.exec(id); if(pg){ to = 'page/' + MODS.find(m => slug(m) === pg[2]); st.peek = pg[1] === 'vo'; }
  const tx = {'tx-ok':'100613','tx-ticket':'100482','tx-some':'100613, 100482, 100517','tx-all':'100482, 100517'}[id]; if(tx){ to = 'page/Projects'; then = () => { ui.tabs.Projects = 'Ticket Downloader'; V.tk = tx; act.tkget(); }; }
  if(id === 'tx-preview'){ to = 'page/Projects'; then = () => { ui.tabs.Projects = 'AI Config'; ui.tabs['AI Config'] = 'Placeholder Preview'; V.pvc = OLD_C; act.pvget(); }; }
  switch(id){
    case 'role-filter': then = () => act.menu('rf'); break;
    case 'details': then = () => act.details('djones@agentsonly.com'); break;
    case 'no-menu': st.me = 'djones@agentsonly.com'; to = 'page/Agents'; then = () => { ui.key = 'page'; }; break; case 'no-link': st.me = 'djones@agentsonly.com'; break;
    case 'invite': then = () => act.invite(); break; case 'invite-newrole': then = () => { inv('Taylor Jordan','tjordan@agentsonly.com','')(); ui.menu = 'role'; }; break; case 'invite-super': then = inv('Taylor Jordan','tjordan@agentsonly.com',SA); break;
    case 'invite-invalid': then = inv('Taylor Jordan','tjordan@agentsonly'); break; case 'invite-domain': then = inv('Taylor Jordan','taylor@example.com'); break; case 'invite-user': then = inv('Sam Wang','swang@agentsonly.com'); break;
    case 'invite-pending': taylor('Invited'); then = inv('Taylor Jordan','tjordan@agentsonly.com'); break;
    case 'pending': taylor('Invited'); then = () => { ui.page = Math.floor(shown().findIndex(u => u.e === 'tjordan@agentsonly.com')/ui.per)+1; ui.menu = 'm:tjordan@agentsonly.com'; }; break; case 'expired': then = () => { ui.menu = 'm:npark@tp.com'; }; break;
    case 'join': taylor('Invited'); to = 'email/invite'; break; case 'join-account': { const u = {n:'Alex Kim',e:'alex.kim@tp.com',role:'Operations',by:'Jane Smith',s:'Invited',exp:days(7)}; st.users.push(u); record('invite',{u:per1(u),role:u.role}); st.invite = u.e; st.guest = {...u}; to = 'email/invite'; break; } case 'link-other': taylor('Invited'); st.me = 'swang@agentsonly.com'; st.link = 'other'; to = 'invite'; break; case 'link-expired': taylor('Expired'); to = 'invite'; break; case 'link-revoked': to = 'invite'; break; case 'link-used': taylor('Active'); to = 'invite'; break;
    case 'change': then = () => { ui.menu = 'm:'+G; }; break; case 'change-less': then = () => { M = {t:'change',e:'amcleod@agentsonly.com',role:'Finance'}; }; break; case 'change-super': then = () => { M = chg(SA); }; break; case 'code-recent': st.codeOk = {e:st.me,at:Date.now()}; then = () => { M = chg('Finance'); }; break; case 'code-wrong': then = () => { M = {t:'code',for:'person',e:G,prev:chg('Finance'),code:'000000',err:true}; }; break;
    case 'remove': then = () => act.remove(G); break; case 'removed': { const u = by(G); record('remove',{u:per1(u),role:u.role,why:''}); st.gone = {...u}; drop(u); to = 'email/removed'; break; } case 'changed': { const u = by(G); record('change',{u:per1(u),a:u.role,b:'Finance'}); st.moved = {n:u.n,e:u.e,role:'Finance',was:u.role}; u.role = 'Finance'; to = 'email/role'; break; }
    case 'history': to = 'history'; break; case 'history-filter': to = 'history'; then = () => act.menu('hf'); break; case 'history-role': to = 'history'; then = () => act.hist('s0'); break; case 'history-removed': to = 'history'; then = () => act.hist('s1'); break;
    case 'roles': to = 'roles'; break; case 'add-role': to = 'roles'; then = () => act.add(); break;
    case 'role-used': to = 'roles'; then = () => { M = {t:'add',name:'finance',d:'',p:pm({Wallet:1}),old:null}; }; break; case 'edit-role': to = 'roles'; then = () => act.edit('Operations'); break;
    case 'delete-used': taylor('Invited'); to = 'roles'; then = () => { act.edit('Operations'); act.del(); }; break;
    case 'delete-role': st.roles.push({n:'Reporting',d:'Check agent and referral numbers.',p:pm({Agents:1,Referrals:2}),by:'Jane Smith',at:'2026-11-04'}); to = 'roles'; then = () => { act.edit('Reporting'); act.del(); }; break;
  }
  history.replaceState(null, '', location.pathname + '#/' + encodeURI(to)); if(then) then(); render();
  const pop = document.querySelector('.acts .pop'); if(pop) pop.scrollIntoView({block:'center'});
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  if(e.target.closest('[data-pill]')){ protoOpen = !protoOpen; return tools(); }
  if(protoOpen && !e.target.closest('.proto')){ protoOpen = false; tools(); }
  const b = e.target.closest('[data-a]');
  if(!b){ if(ui.menu && !e.target.closest('[data-pop]')){ ui.menu = null; render(); } return; }
  if(b.type !== 'radio') e.preventDefault();
  if(b.disabled || !act[b.dataset.a]) return;
  if(!/^(menu|pickrole|mvrole|lvl|per|notes|off)$/.test(b.dataset.a) && !b.closest('.pop')) ui.menu = null;
  act[b.dataset.a](b.dataset.v); render();
});
document.addEventListener('submit', e => e.preventDefault());
document.addEventListener('input', e => {
  const k = e.target.dataset.i; if(!k) return; const [o, f] = k.split('.'), t = {M, A, V, U:ui}[o]; let v = e.target.value;
  if(f === 'code'){ v = v.replace(/\D/g,'').slice(0,6); e.target.value = v; t.err = t.tried = false; } if(k === 'M.email') M.seen = false;
  t[f] = v; if(o === 'U' && f !== 'rq'){ ui.page = ui.hp = 1; ui.menu = null; } render();
});
/* Checks the email when the person leaves the field. Waits for a click to finish, so buttons don't move under the pointer. */
let down = false; document.addEventListener('pointerdown', () => { down = true; }, true); document.addEventListener('pointerup', () => setTimeout(() => { down = false; }, 0), true);
const later = f => { if(down) setTimeout(() => later(f), 30); else f(); };
document.addEventListener('focusout', e => { if(e.target.dataset.i === 'M.email') later(() => { if(M && M.t === 'invite' && !M.seen && M.email){ M.seen = true; render(); } }); });
document.addEventListener('change', e => { const s = e.target.dataset.s, v = e.target.value; if(s === 'link') return tryLink(v); if(s === 'code'){ st.codeOk = v === 'yes' ? {e:st.me,at:Date.now()} : null; render(); } if(s === 'me' && v){ st.peek = v === '*'; if(!st.peek) st.me = v; protoOpen = false; sameplace(); render(); } });
document.addEventListener('keydown', e => {
  if(e.key === 'Escape'){ if(protoOpen){ protoOpen = false; return tools(); } if(ui.menu){ ui.menu = null; return render(); } if(M){ act.closeall(); render(); } return; }
  if(e.key === 'Enter' && e.target.matches('[data-enter]')){ e.preventDefault(); const f = e.target.closest('.fnd'); (f ? f.querySelector('[data-a=find]') : e.target.nextElementSibling).click(); return; }
  if(e.key === 'Enter' && e.target.matches('.dlg .bd input:not([type=radio])')){ e.preventDefault(); document.querySelector('.dlg footer .btn:last-child').click(); return; }
  if(/^Arrow(Up|Down)$/.test(e.key) && ui.menu){ const l = [...document.querySelectorAll('.pop button')]; if(!l.length) return; e.preventDefault(); l[(l.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1) + l.length) % l.length].focus(); return; }
  if(e.key === 'Tab' && M && !document.activeElement.closest('#strip,#hint,#notesbox')){ const f = [...document.querySelectorAll('.dlg button,.dlg input,.dlg textarea')], a = f[0], z = f[f.length-1], c = document.activeElement; if(!c.closest('.dlg') || !e.shiftKey && c === z){ e.preventDefault(); a.focus(); } else if(e.shiftKey && c === a){ e.preventDefault(); z.focus(); } }
});
addEventListener('scroll', e => { fitMenus(); fitPins(); if(e.target.id === 'rt') fitRoles(); else if(M && e.target.matches?.('.dlg .bd')) fitModal(); }, true);
addEventListener('resize', () => { fitWidth(); dragged(); fitArea(); fitModal(); fitRoles(); fitTabs(); fitMenus(); fitPins(); });
const want = new URLSearchParams(location.search).get('flow');
if(want) start(want); else render();
/* Shortened text in a table shows in full when you point at it. */
document.addEventListener('mouseover', e => { const t = e.target.closest('td.t,.us .nt,.us .rln'); if(!t) return; const x = t.querySelector('.lk') || t; if(x.scrollWidth > x.clientWidth) t.title = t.innerText; else t.removeAttribute('title'); });
