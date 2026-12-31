/* The History tab: who changed access to the Admin Portal, and when.
   Each row keeps the names, emails and roles as they were at the time, so nothing goes blank when a person or a role is removed later. */
const KINDS = [['Invitations',['invite','resend','revoke','unlist']],['Joined',['join']],['Role changes',['change']],['Removed users',['remove']],['Roles created',['rcreate']],['Roles edited',['redit']],['Roles deleted',['rdel']]];
const kindOf = k => KINDS.find(x => x[1].includes(k))[0];

/* Example rows. The dates count back from today. */
function seedLog(){
  const J = {by:'Jane Smith',byE:'jsmith@agentsonly.com',ip:'203.0.113.24'}, A = {by:'Andres McLeod',byE:'amcleod@agentsonly.com',ip:'198.51.100.7'}, H = {by:'Hans Oliver',byE:'holiver@agentsonly.com',ip:'203.0.113.88'};
  const t = (d, h, m) => { const x = new Date(); x.setDate(x.getDate() - d); x.setHours(h, m, 0, 0); return x.getTime(); }, p = (n, e) => ({n, e});
  const hans = p('Hans Oliver','holiver@agentsonly.com'), kim = p('Kim Soto','ksoto@tp.com');
  return [
    {...J, at:t(1,16,12), k:'redit', role:'Operations', n:3, rows:[['Wallet','No access','View']]},
    {...A, at:t(1,10,5), k:'remove', u:p('Ben Torres','btorres@tp.com'), role:'Operations', why:'Moved to another company.'},
    {...A, at:t(2,14,48), k:'change', u:p('Amira Hassan','ahassan@tp.com'), a:'Read-only', b:'Country Admin'},
    {...J, at:t(2,9,31), k:'change', u:p('Linda Cole','lcole@tp.com'), a:'Read-only', b:'Finance'},
    {...H, at:t(3,11,20), k:'join', u:hans, role:'Read-only'},
    {...J, at:t(3,10,54), k:'invite', u:hans, role:'Read-only'},
    {...A, at:t(4,15,37), k:'rdel', role:'Support', to:[{...p('Derrick Jones','djones@agentsonly.com'),b:'Operations'},{...p('Mary Reyes','mreyes@agentsonly.com'),b:'Operations'}]},
    {...J, at:t(5,13,2), k:'revoke', u:kim, role:'Developer'},
    {...J, at:t(6,9,15), k:'resend', u:kim, role:'Developer'},
    {...J, at:t(6,9,3), k:'remove', u:p('Paul Reed','preed@agentsonly.com'), role:'Support', why:''},
    {...J, at:t(7,16,40), k:'invite', u:kim, role:'Developer'},
    {...A, at:t(8,11,26), k:'redit', role:'Developer', n:1, rows:[['Description','Technical support.','Technical support and non-financial platform access.'],['View as User','No access','View'],['Wallet','View','No access']]},
    {...A, at:t(8,10,58), k:'rcreate', role:'Support', p:pm({Agents:1,Projects:1,Training:1})},
    {...J, at:t(9,14,9), k:'invite', u:p('Nina Park','npark@tp.com'), role:'Finance'}
  ].map((x, i) => ({id:'s'+i, ...x}));
}
/* Adds a row for a change made in the prototype. */
const record = (k, x, who = meU()) => st.log.unshift({id:'n'+Date.now()+st.log.length, at:Date.now(), by:who.n, byE:who.e, ip:who.e === 'jsmith@agentsonly.com' ? '203.0.113.24' : '203.0.113.61', k, ...x});
const per1 = u => ({n:u.n, e:u.e});

const says = x => ({
  invite:() => `Invited ${x.u.n} with the ${x.role} role`, resend:() => `Sent ${x.u.n}’s invitation again`, revoke:() => `Revoked ${x.u.n}’s invitation`, unlist:() => `Removed ${x.u.n}’s expired invitation`,
  join:() => `Joined with the ${x.role} role`, change:() => `Changed ${x.u.n}’s role from ${x.a} to ${x.b}`, remove:() => `Removed ${x.u.n}`,
  rcreate:() => `Created the ${x.role} role`, redit:() => `Edited the ${x.role} role`, rdel:() => `Deleted the ${x.role} role`
})[x.k]();
const dayOf = t => new Date(t).toLocaleDateString('en-US',{month:'2-digit',day:'2-digit',year:'numeric'}), timeOf = t => new Date(t).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});

/* Search looks at the person who made the change and at everyone it affected. */
const logShown = () => { const q = ui.hq.trim().toLowerCase(); return st.log.filter(x => (!ui.hf.length || ui.hf.includes(kindOf(x.k))) && (!q || [x.by, x.byE, ...[x.u, ...(x.to||[])].filter(Boolean).flatMap(u => [u.n, u.e])].join(' ').toLowerCase().includes(q))).sort((a, b) => (b.at - a.at) * (ui.hs === 'desc' ? 1 : -1)); };
function historyPage(){
  const all = logShown(), n = Math.max(1, Math.ceil(all.length/ui.per)); ui.hp = Math.min(ui.hp, n); const rows = all.slice((ui.hp-1)*ui.per, ui.hp*ui.per), q = ui.hq.trim(), f = ui.hf.length;
  return adminTabs('history',`<div class="hd"><h2>History</h2></div><div class="srch">${SX(`<input class="in" data-i="U.hq" value="${esc(ui.hq)}" placeholder="Search by name or email" aria-label="Search by name or email" autocomplete="off">`,'U.hq',ui.hq)}${tickFilter('hf','type of change','All changes','types',KINDS.map(x => x[0]))}</div>
  ${all.length?`<div class="tb"><div class="us hs"><table><thead><tr><th aria-sort="${ui.hs}ending"><button class="srt ${ui.hs}" data-a="hsort" aria-label="Date, ${ui.hs==='desc'?'newest first':'oldest first'}">Date<span>${im('sort',16)}${im('sort-up',16,'a')}</span></button></th><th>Changed by</th><th>Change</th><th>IP address</th><th class="c-act" aria-label="Details"></th></tr></thead><tbody>${rows.map(x => `<tr data-k="${x.id}"><td>${dayOf(x.at)}<small>${timeOf(x.at)}</small></td><td class="t">${esc(x.by)}</td><td>${esc(says(x))}</td><td class="t">${esc(x.ip)}</td><td><button class="lk" data-a="hist" data-v="${x.id}" aria-label="Details: ${esc(says(x))}">Details</button></td></tr>`).join('')}</tbody></table></div>
  ${pages(n, ui.hp, 'Changes per page')}</div>`:empty('No changes found', q&&f?'Try another search, or choose other types of change.':f?'Choose other types of change.':'Check the spelling, or search for something else.', q&&f?'Clear search and filter':f?'Clear filter':'Clear search','clearh','',1)}`);
}
/* Details of one row: one sentence that says what happened, then one even list. The sentence has the names and the list has the emails. */
function historyDlg(){
  const x = st.log.find(r => r.id === M.id), line = (l, v) => `<div><dt>${esc(l)}</dt><dd>${v}</dd></div>`, txt = (l, v) => line(l, esc(v)), user = x.u ? txt('User',x.u.e) : '';
  const move = r => r[0] === 'Role name' || r[0] === 'Description' ? txt('Old '+r[0].toLowerCase().replace('role ',''),r[1])+txt('New '+r[0].toLowerCase().replace('role ',''),r[2]) : line(r[0]+' access',`<span class="old">${esc(r[1])}</span> <i role="img" aria-label="changed to">→</i> ${esc(r[2])}`);
  const what = {
    change:() => user+txt('Old role',x.a)+txt('New role',x.b),
    remove:() => user+txt('Role they had',x.role)+txt('Reason',x.why||'No reason given'),
    rcreate:() => (x.d?txt('Description',x.d):'')+(list(x.p,2)?txt('Can edit',list(x.p,2)):'')+(list(x.p,1)?txt('Can view',list(x.p,1)):''),
    redit:() => txt('People with this role',x.n||'None')+x.rows.map(move).join(''),
    rdel:() => x.to.length ? x.to.map(p => txt(p.n, /^(Expired|Invitation)/.test(p.b) ? p.b : 'Moved to '+p.b)).join('') : txt('People with this role','None')
  };
  const act = x.k === 'change' ? `changed ${x.u.n}’s role` : x.k === 'invite' ? `invited ${x.u.n}` : x.k === 'join' ? 'joined the Admin Portal' : says(x).replace(/^./, c => c.toLowerCase());
  return dlg('Change details',`<p class="did">${esc(x.by)} <b>${esc(act)}</b></p><dl class="hl">${(what[x.k]||(() => user+txt('Role',x.role)))()}${x.k==='join'?'':txt('Changed by',x.byE)}${txt('Date',`${fmt(x.at)} at ${timeOf(x.at)}`)}${txt('IP address',x.ip)}</dl>`,'');
}
