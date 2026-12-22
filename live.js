/* نظام بسمة · the real mode: accounts, saving and reading from the database.
   Runs only when config.js holds the project address and its public key; otherwise the app stays a demo.
   The app keeps working on S as before. This file fills S from the database and sends the changes back. */
const Live = (() => {
  const C = window.BASMA_CONFIG, TK = 'basma-live-token', DK = 'basma-live-dirty';
  let tok = null; try { tok = JSON.parse(localStorage.getItem(TK)); } catch (e) {}
  let pushT = null, pushing = false, again = false, lastSync = 0, setT = null, beat = 0, booted = false;
  const ERR = { BAD_CODE: 'الكود غير صحيح. تأكد منه في قناة بسمة.', BAD_PHONE: 'اكتب رقم الجوال بالشكل: 05xxxxxxxx', BAD_NAME: 'الاسم من حرفين إلى 24 حرف.', BAD_PIN_FORMAT: 'الرقم السري أرقام فقط، من 4 إلى 8.',
    PHONE_EXISTS: 'هذا الرقم مسجّل من قبل. اضغط «عندي حساب».', BAD_LOGIN: 'الرقم أو الرقم السري غير صحيح.', LOCKED: 'محاولات كثيرة. جرّب بعد ربع ساعة.', AUTH: 'انتهت الجلسة، سجّل الدخول من جديد.',
    SUSPENDED: 'حسابك موقوف. تواصل مع بسمة.', QUOTA: 'خلصت جلساتك لهذا الأسبوع.', NO_PERM: 'إنشاء الجلسات للمتصدرين ومن تختاره بسمة.', NO_PASSWORD: 'لم تُضبط كلمة سر الإدارة بعد.', SHORT: 'كلمة السر 8 حروف أو أكثر.', BIG: 'البيانات كبيرة جدًا.', NET: 'ما فيه اتصال. جرّب بعد شوي.' };
  const say = r => toast(ERR[(r && r.error) || 'NET'] || 'صار خطأ. جرّب مرة ثانية.');
  async function rpc(fn, args) {
    try { const r = await fetch(C.url.replace(/\/+$/, '') + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: C.key, Authorization: 'Bearer ' + C.key }, body: JSON.stringify(args || {}) });
      if (!r.ok) return { ok: false, error: 'NET' }; return await r.json(); } catch (e) { return { ok: false, error: 'NET' }; }
  }
  const call = (fn, args) => rpc(fn, Object.assign({ p_token: tok && tok.t }, args || {}));
  const setTok = v => { tok = v; if (v) localStorage.setItem(TK, JSON.stringify(v)); else localStorage.removeItem(TK); };
  const quiet = () => $('#sheet').hidden && !['INPUT', 'TEXTAREA', 'SELECT'].includes((document.activeElement || {}).tagName);

  /* ---- the student's own data, as it travels ---- */
  const blob = () => ({ tasks: S.tasks, logs: S.logs, lessons: S.lessons || [], notif: S.notif, attended: S.attended, read: S.read || {}, seen: S.seen || {}, seenSess: S.seenSess || {}, theme: S.theme, push: !!S.settings.push });
  const profile = () => ({ name: S.me.name, color: S.me.color, goal: S.me.goal || '', examDate: S.me.examDate || '', weekHours: S.me.weekHours || 14, showTop: !!S.me.showTop });
  function days() { const t = TODAY(), out = {}; for (let i = 0; i < 200; i++) { const d = addDays(t, -i), c = committed(d), p = dayPoints(d); if (c || p) out[d] = { c: c ? 1 : 0, t: S.tasks.filter(x => x.done && x.doneAt === d).length, h: (S.logs[d] && S.logs[d].hours) || 0, p }; } return out; }
  function changed() { if (!tok || tok.role !== 'student' || !S.me) return; localStorage.setItem(DK, '1'); clearTimeout(pushT); pushT = setTimeout(push, 1500); }
  async function push() { if (!tok || tok.role !== 'student' || !S.me) return true; if (pushing) { again = true; return false; } pushing = true; clearTimeout(pushT);
    const r = await call('b_save', { p_data: blob(), p_profile: profile(), p_days: days(), p_pct: myStats().pct }); pushing = false;
    if (r.ok) { localStorage.removeItem(DK); if (again) { again = false; changed(); } return true; }
    if (r.error === 'AUTH') { signOutLocal(); return false; }
    if (r.error === 'SUSPENDED') { S.me.suspended = true; saveLocal(); render(); return false; }
    pushT = setTimeout(push, 20000); return false; }

  /* ---- what everyone shares: sessions, Basma's messages, the board ---- */
  function applyShared(sh) { const first = !S.seen;
    S.read = S.read || {}; S.seen = S.seen || {}; S.seenSess = S.seenSess || {};
    S.settings = Object.assign({}, S.settings, sh.settings); if (sh.subjects && sh.subjects.length) S.subjects = sh.subjects;
    S.me.perm = !!sh.flags.perm; S.me.suspended = !!sh.flags.suspended; FAKES = sh.board || [];
    S.sessions = sh.sessions || []; let fresh = false;
    S.sessions.forEach(s => { if (!S.seenSess[s.id]) { S.seenSess[s.id] = 1; fresh = true; if (s.by !== 'me' && phase(s).st !== 'done' && !first) notifyQuiet('session', `جلسة مذاكرة جديدة: ${s.title} ، ${when(s.start)}`, '#/s/' + s.id); } });
    S.threads = (sh.threads || []).map(t => { const last = t.items[t.items.length - 1] || {}; t.unread = last.who !== 'me' && (S.read[t.id] || 0) < t.at;
      if (!S.seen[t.id]) { fresh = true;
        if (t.kind === 'task') { if (!S.tasks.some(x => x.id === 'bt-' + t.id)) S.tasks.push({ id: 'bt-' + t.id, title: t.title, subj: (t.meta && t.meta.subj) || '', sec: '', kind: 'weekly', due: (t.meta && t.meta.due) || addDays(TODAY(), 3), mins: 0, done: false, from: 'basma', challenge: true }); notifyQuiet('task', 'مهمة جديدة من بسمة: ' + t.title, '#/plan'); }
        else notifyQuiet(t.kind === 'remind' ? 'remind' : 'msg', (t.kind === 'ann' ? 'إعلان: ' : t.kind === 'remind' ? 'تذكير: ' : 'رسالة من بسمة: ') + t.title, '#/msgs/' + t.id); }
      else if (S.seen[t.id] < t.at && last.who === 'basma') { fresh = true; notifyQuiet('msg', 'رد جديد من بسمة', '#/msgs/' + t.id); }
      S.seen[t.id] = t.at; return t; });
    return fresh; }
  function notifyQuiet(type, text, go) { S.notif.unshift({ id: uid(), type, text, at: Date.now(), go }); S.notif = S.notif.slice(0, 60);
    if (S.settings.push && 'Notification' in window && Notification.permission === 'granted') { try { new Notification('نظام بسمة', { body: text, icon: 'img/icon-192.png' }); } catch (e) {} } }

  async function boot() { if (localStorage.getItem(DK) && S.me && S.role === 'student') await push();
    const r = await call('b_boot'); if (!r.ok) { if (r.error === 'AUTH') signOutLocal(); return false; }
    const d = r.data || {}, push0 = !!d.push;
    S.me = Object.assign({}, r.me, { id: 'me', sid: r.me.id, examDate: r.me.examDate || r.shared.settings.exam });
    S.tasks = d.tasks || []; S.logs = d.logs || {}; S.lessons = d.lessons || []; S.notif = d.notif || []; S.attended = d.attended || {}; S.read = d.read || {}; S.seen = d.seen || null; S.seenSess = d.seenSess || {}; if (d.theme) S.theme = d.theme;
    S.settings = Object.assign({}, S.settings, { push: push0 }); S.role = 'student'; S.over = {}; S.groups = [];
    const fresh = applyShared(r.shared); saveLocal(); if (fresh) changed(); booted = true; lastSync = Date.now(); return true; }
  async function sync(force) { if (!tok || document.hidden || (!force && Date.now() - lastSync < 40000)) return; lastSync = Date.now();
    if (tok.role === 'admin') { if (await adminBoot() && quiet()) render(); return; }
    if (!booted) { if (await boot() && quiet()) render(); return; }
    const r = await call('b_sync'); if (!r.ok) { if (r.error === 'AUTH') signOutLocal(); return; }
    const fresh = applyShared(r.shared); saveLocal(); if (fresh) changed(); if (quiet()) render(); }

  /* ---- Basma's side ---- */
  let report = [], blobs = {};
  async function adminBoot() { const r = await call('b_admin_boot'); if (!r.ok) { if (r.error === 'AUTH') signOutLocal(); return false; }
    S.role = 'admin'; S.me = null; S.over = {}; S.settings = Object.assign({}, S.settings, r.settings); if (r.subjects && r.subjects.length) S.subjects = r.subjects;
    FAKES = r.students || []; S.sessions = r.sessions || []; S.groups = r.groups || []; S.threads = r.threads || []; report = r.report || []; saveLocal(); booted = true; lastSync = Date.now(); return true; }
  const settingsSoon = () => { clearTimeout(setT); setT = setTimeout(async () => { const r = await call('b_admin_settings', { p_settings: { code: S.settings.code, exam: S.settings.exam, quota: S.settings.quota }, p_subjects: S.subjects }); if (!r.ok) say(r); }, 700); };
  function membersOf(to) { if (to === 'all') return null; if (Array.isArray(to)) return to; if (typeof to === 'string' && to.startsWith('lv:')) return people().filter(p => level(p) === to.slice(3)).map(p => p.id); return ((S.groups.find(g => g.id === to) || {}).members) || []; }
  /* per-day totals across all students, with the empty days filled in */
  function series(n) { const t = TODAY(), by = {}; report.forEach(x => by[x.d] = x); const out = []; for (let i = n - 1; i >= 0; i--) { const d = addDays(t, -i), x = by[d] || {}; out.push({ d, act: +x.act || 0, hours: +x.hours || 0, tasks: +x.tasks || 0 }); } return out; }
  function detail(p) { const b = blobs[p.id]; if (!b) { if (b !== null) { blobs[p.id] = null; call('b_admin_student', { p_id: p.id }).then(r => { blobs[p.id] = r && r.ok ? r : { tasks: [], logs: {} }; if (location.hash === '#/a/st/' + p.id && quiet()) render(); }); } return { days: [], plan: [], loading: true }; }
    const t = TODAY(), out = []; for (let i = 0; i < 10; i++) { const d = addDays(t, -i), l = b.logs[d] || {}; out.push({ d, hours: l.hours || 0, note: l.note || '', tasks: b.tasks.filter(x => x.kind === 'daily' && x.due === d) }); }
    return { days: out, plan: b.tasks.filter(x => x.due >= t && !x.done).sort((a, c) => a.due < c.due ? -1 : 1).slice(0, 8) }; }

  /* ---- in and out ---- */
  function signOutLocal() { setTok(null); localStorage.removeItem(DK); localStorage.removeItem(KEY); booted = false; FAKES = []; S = FRESH(); saveLocal(); go('#/login'); render(); }
  async function enter(r, role) { if (!r.ok) { say(r); return false; } setTok({ t: r.token, role }); localStorage.removeItem(DK); S = FRESH(); const ok = role === 'admin' ? await adminBoot() : await boot(); if (!ok) { toast(ERR.NET); return false; }
    UI.liveSeen = false; UI.authOn = false; go(role === 'admin' ? '#/a/dash' : (pending || '#/home')); pending = null; render(); return true; }
  const busy = (f, on) => { const b = $('button.btn', f); if (b) { b.disabled = on; b.classList.toggle('wait', on); } };
  async function start() { if (!tok) { if (S.role) { S = FRESH(); saveLocal(); } return; }
    if (S.role !== tok.role) { S.role = null; }                       // nothing cached yet: wait for the first answer
    lastSync = Date.now(); const ok = tok.role === 'admin' ? await adminBoot() : await boot(); if (ok || !tok) render(); }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
  setInterval(() => sync(), 45000);
  addEventListener('online', () => { if (localStorage.getItem(DK)) push(); });
  addEventListener('pagehide', () => { if (localStorage.getItem(DK) && tok && tok.role === 'student' && S.me) { try { fetch(C.url.replace(/\/+$/, '') + '/rest/v1/rpc/b_save', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: C.key, Authorization: 'Bearer ' + C.key }, body: JSON.stringify({ p_token: tok.t, p_data: blob(), p_profile: profile(), p_days: days(), p_pct: myStats().pct }) }); } catch (e) {} } });

  /* the room: tell the others I am here, and see who is */
  async function roomBeat(s) { if (Date.now() - beat < 20000) return; beat = Date.now(); const r = await call('b_presence', { p_id: s.id }); if (!r.ok) return;
    const same = JSON.stringify(s.crowd || []) === JSON.stringify(r.crowd); s.crowd = r.crowd; s.n = r.crowd.length; if (!same && quiet() && $('[data-room]')) render(); }

  return { rpc, call, say, changed, push, sync, start, enter, busy, signOutLocal, settingsSoon, membersOf, series, detail, roomBeat, blobs: () => blobs, tok: () => tok, resetBeat: () => { beat = 0; } };
})();
