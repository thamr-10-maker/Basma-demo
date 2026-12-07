/* نظام بسمة · the shell: who is in, which screen, and the clicks */
const NAV_S = [['home', 'الرئيسية', 'home'], ['plan', 'خطتي', 'plan'], ['log', 'إنجازاتي', 'log'], ['top', 'المتصدرون', 'top'], ['study', 'ادرس معنا', 'study'], ['msgs', 'الرسائل', 'msgs'], ['me', 'حسابي', 'me']];
const NAV_A = [['a/dash', 'الرئيسية', 'home'], ['a/students', 'الطلاب', 'users'], ['a/reports', 'التقارير', 'chart'], ['a/send', 'التواصل', 'send'], ['a/sessions', 'ادرس معنا', 'study'], ['a/top', 'المتصدرون', 'top'], ['a/settings', 'الإعدادات', 'gear']];
let pending = null;
function applyTheme() { document.documentElement.dataset.theme = S.theme; }
const MARK = `<svg class="mark" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="12" fill="var(--pri)"/><path d="M11 21.500c2.500 5.500 15.500 5.500 18 0" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/><circle cx="14.500" cy="14.500" r="2.300" fill="#fff"/><circle cx="25.500" cy="14.500" r="2.300" fill="#FFB82E"/></svg>`;

/* ---- before he is in ---- */
V.welcome = () => `<main class="auth"><div class="auth-art" aria-hidden="true"><span></span><span></span><span></span></div>
  <div class="auth-in">${MARK}<h1>نظام بسمة</h1><p>خطتك ، إنجازك ، وزملاؤك اللي يذاكرون معك. كل يوم.</p>
    <button class="btn wide big" data-a="demo">جرّب بحساب جاهز</button><button class="btn wide ghost" data-a="authS">تسجيل طالب جديد</button><button class="btn wide ghost" data-a="authA">دخول بسمة (الإدارة)</button>
    <small>نسخة تجريبية للعرض. البيانات فيها غير حقيقية.</small></div></main>`;
V.auth = () => { const a = UI.auth; return `<main class="auth"><div class="auth-in narrow"><button class="icb flip back" data-a="authBack" aria-label="رجوع">${ico('back')}</button>${MARK}
  ${a.kind === 'admin' ? `<h1>لوحة بسمة</h1><p>الدخول للإدارة فقط.</p><form data-f="adminIn"><label>كلمة السر<input type="password" name="pw" placeholder="في النسخة التجريبية: أي شي" autocomplete="off"></label><button class="btn wide big">دخول</button></form>`
    : a.step === 0 ? `<h1>حساب جديد</h1><p>رقم جوالك وكود الدعوة من قناة بسمة.</p><form data-f="auth0"><label>رقم الجوال<input name="phone" inputmode="numeric" dir="ltr" required placeholder="05XXXXXXXX" maxlength="10" value="${esc(a.phone || '')}"></label><label>كود الدعوة<input name="code" dir="ltr" required placeholder="BASMA2026" value="${esc(a.code || '')}" autocapitalize="characters"></label><p class="err" id="err" hidden></p><button class="btn wide big">أرسل رمز التحقق</button><small>كود النسخة التجريبية: <b dir="ltr">${esc(S.settings.code)}</b></small></form>`
    : a.step === 1 ? `<h1>رمز التحقق</h1><p>أرسلنا رمز على <b dir="ltr">${esc(a.phone)}</b></p><form data-f="auth1"><input class="otp" name="otp" inputmode="numeric" dir="ltr" maxlength="4" required placeholder="• • • •" autocomplete="one-time-code"><p class="err" id="err" hidden></p><button class="btn wide big">تأكيد</button><small>في النسخة التجريبية: اكتب أي ٤ أرقام. في النسخة النهائية يوصلك برسالة نصية.</small></form>`
    : `<h1>آخر خطوة</h1><p>اختر الاسم اللي يشوفه زملاؤك، وهدفك.</p><form data-f="auth2"><label>اسمك في المنصة<input name="name" required maxlength="20" placeholder="مثال: نجمة التحصيلي"></label><label>هدفك<input name="goal" maxlength="60" placeholder="مثال: ٩٥ في التحصيلي"></label><div class="row2"><label>موعد اختبارك<input type="date" name="examDate"></label><label>ساعات المذاكرة في الأسبوع<input type="number" name="weekHours" min="1" max="100" value="14"></label></div><button class="btn wide big">ادخل المنصة</button></form>`}</div></main>`; };
ACT.demo = () => { if (!S.me) seedMe(); S.role = 'student'; save(); go(pending || '#/home'); pending = null; render(); };
ACT.authS = () => { UI.auth = { kind: 'student', step: 0 }; UI.authOn = true; render(); };
ACT.authA = () => { UI.auth = { kind: 'admin' }; UI.authOn = true; render(); };
ACT.authBack = () => { if (UI.auth.step) UI.auth.step--; else UI.authOn = false; render(); };
const err = t => { const e = $('#err'); e.textContent = t; e.hidden = false; };
FORMS.auth0 = (f, d) => { const ph = d.phone.replace(/\D/g, ''); if (!/^05\d{8}$/.test(ph)) return err('اكتب رقم جوال صحيح يبدأ بـ 05'); if (d.code.trim().toUpperCase() !== S.settings.code) return err('كود الدعوة غير صحيح. خذه من قناة بسمة.'); Object.assign(UI.auth, { phone: ph, code: d.code, step: 1 }); render(); };
FORMS.auth1 = (f, d) => { if (!/^\d{4}$/.test(d.otp.trim())) return err('الرمز ٤ أرقام'); UI.auth.step = 2; render(); };
FORMS.auth2 = (f, d) => { S.me = { id: 'me', name: d.name.trim(), phone: UI.auth.phone, color: SEED.AV[Math.floor(Math.random() * SEED.AV.length)], goal: d.goal.trim(), examDate: d.examDate, weekHours: +d.weekHours || 14, showTop: true, joined: TODAY(), perm: false };
  S.tasks = []; S.logs = {}; S.attended = {}; S.notif = [{ id: uid(), type: 'win', text: 'أهلًا بك في نظام بسمة 🌿 ابدأ بأول مهمة في خطتك.', at: Date.now(), go: '#/plan' }]; S.role = 'student'; UI.authOn = false; save(); go(pending || '#/home'); pending = null; render(); };
FORMS.adminIn = () => { S.role = 'admin'; UI.authOn = false; save(); go('#/a/dash'); render(); };
ACT.swap = () => { if (S.role === 'admin') { if (!S.me) seedMe(); S.role = 'student'; save(); go('#/home'); } else { S.role = 'admin'; save(); go('#/a/dash'); } render(); };

/* ---- the frame round every screen ---- */
function shell(body, cur) { const admin = S.role === 'admin', nav = admin ? NAV_A : NAV_S, un = admin ? S.threads.filter(t => t.replyUnread).length : unreadN() + myThreads().filter(t => t.unread).length;
  const link = ([h, n, i]) => `<a href="#/${h}" class="${cur === h ? 'on' : ''}"${cur === h ? ' aria-current="page"' : ''}>${ico(i)}<span>${n}</span>${(h === 'msgs' || h === 'a/send') && un ? `<i class="bdg n">${ar(un)}</i>` : ''}</a>`;
  const tabs = admin ? nav.slice(0, 5) : nav.slice(0, 5);
  return `<div class="demo"><span>نسخة تجريبية ، بيانات للعرض</span><button data-a="swap">${ico('swap')}${admin ? 'شوفي المنصة كطالب' : 'افتح لوحة بسمة'}</button></div>
    <div class="shell${admin ? ' adm' : ''}"><aside class="rail"><a class="brand" href="#/${nav[0][0]}">${MARK}<b>نظام بسمة</b>${admin ? '<em>الإدارة</em>' : ''}</a><nav>${nav.map(link).join('')}</nav></aside>
      <div class="main"><header class="top"><a class="brand" href="#/${nav[0][0]}">${MARK}<b>${admin ? 'لوحة بسمة' : 'نظام بسمة'}</b></a>
        <div class="top-r">${admin ? `<a class="icb" href="#/a/top" aria-label="المتصدرون">${ico('top')}</a><a class="icb" href="#/a/settings" aria-label="الإعدادات">${ico('gear')}</a>` : `<a class="icb" href="#/msgs" aria-label="الرسائل والإشعارات">${ico('bell')}${un ? `<i class="bdg n">${ar(un)}</i>` : ''}</a><a href="#/me" aria-label="حسابي">${avatar(S.me)}</a>`}</div></header>
        <main class="page" id="page">${body}</main></div>
      <nav class="tabs" aria-label="التنقل">${tabs.map(link).join('')}</nav></div>`; }

function render() { const h = (location.hash || '#/').slice(2), parts = h.split('/'), app = $('#app'); applyTheme();
  if (!S.role) { if (parts[0] === 's' && parts[1]) pending = '#/s/' + parts[1]; app.innerHTML = UI.authOn ? V.auth() : V.welcome(); return; }
  let body, cur;
  if (S.role === 'admin') { const k = parts[0] === 'a' ? parts[1] : 'dash'; cur = 'a/' + ({ st: 'students', th: 'send', s: 'sessions' }[k] || k);
    body = k === 'students' ? V.astudents() : k === 'st' ? V.ast(parts[2]) : k === 'reports' ? V.areports() : k === 'send' ? V.asend() : k === 'th' ? V.thread(parts[2]) : k === 'sessions' ? V.asessions() : k === 's' ? V.room(parts[2]) : k === 'settings' ? V.asettings() : k === 'top' ? V.top() : (cur = 'a/dash', V.adash()); }
  else if (S.me && S.me.suspended) { app.innerHTML = `<main class="auth"><div class="auth-in narrow">${MARK}<h1>حسابك موقوف</h1><p>تواصل مع بسمة لإعادة تفعيله.</p><button class="btn ghost wide" data-a="swap">افتح لوحة بسمة (للتجربة)</button></div></main>`; return; }
  else { const k = parts[0] || 'home'; cur = k === 's' ? 'study' : k; if (parts[0] === 'a') return go('#/home');
    body = k === 'plan' ? V.plan() : k === 'log' ? V.log() : k === 'top' ? V.top() : k === 'study' ? V.study() : k === 's' ? V.room(parts[1]) : k === 'msgs' ? (parts[1] ? V.thread(parts[1]) : V.msgs()) : k === 'me' ? V.me() : (cur = 'home', V.home()); }
  const y = scrollY, same = render.last === h; app.innerHTML = shell(body, cur); render.last = h; scrollTo(0, same ? y : 0);
  if ($('[data-room]')) { tickRoom(); if (!roomTimer) roomTimer = setInterval(tickRoom, 1000); } const c = $('.chat'); if (c) c.scrollTop = c.scrollHeight; }

/* ---- the clicks, the forms, the typing ---- */
ACT.closeSheet = closeSheet;
document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el) return; const f = ACT[el.dataset.a]; if (!f) return; if (f(el, e) !== true) e.preventDefault(); });
document.addEventListener('submit', e => { const f = e.target.closest('[data-f]'); if (!f) return; e.preventDefault(); const d = Object.fromEntries(new FormData(f)); FORMS[f.dataset.f](f, d); });
document.addEventListener('input', e => { const k = e.target.dataset.in; if (k && INPUTS[k]) INPUTS[k](e.target.value); });
document.addEventListener('change', e => { const t = e.target; if (t.dataset.ch && CHANGES[t.dataset.ch]) CHANGES[t.dataset.ch](t); if (t.dataset.tg && TOGGLES[t.dataset.tg]) { TOGGLES[t.dataset.tg](t.checked); save(); render(); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#sheet').hidden) closeSheet(); });
addEventListener('hashchange', () => { closeSheet(); render(); });
load(); save(); render();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
