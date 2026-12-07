/* نظام بسمة · the store in front: digital products, a pretend purchase, the buyer's own code, the Telegram bot step, and into the app.
   Nothing is charged and nothing is sent: the payment, the bot and the channel are acted out on this screen so the client can feel the path. */
const CATS = [['all', 'الكل'], ['tahsili', 'التحصيلي'], ['qudrat', 'القدرات'], ['free', 'القسم المجاني'], ['parents', 'أولياء الأمور']];   // her store's own sections
const PRODUCTS0 = [
  { id: 'sub', cat: 'tahsili', kind: 'sub', name: 'اشتراك قناة التحصيلي + نظام بسمة', short: 'الباقة الكاملة', price: 149, color: '#15182D', desc: 'دخول قناة بسمة الخاصة على تيليجرام، ومعها حسابك في نظام بسمة: خطتك، إنجازك اليومي، المتصدرون، وجلسات «ادرس معنا». دفعة واحدة للموسم كامل.', has: ['قناة تيليجرام الخاصة', 'حساب في نظام بسمة', 'جلسات مذاكرة جماعية', 'متابعة من بسمة'] },
  { id: 'bundle', cat: 'tahsili', kind: 'file', name: 'حزمة الملخصات الأربعة', short: 'رياضيات ، فيزياء ، كيمياء ، أحياء', price: 119, color: '#15182D', pages: 212, desc: 'الملخصات الأربعة في ملف واحد مرتب، مع فهرس لكل مادة.' },
  { id: 'math', cat: 'tahsili', kind: 'file', name: 'ملخص الرياضيات', short: 'كل القوانين في ٥٦ صفحة', price: 39, color: '#5548F2', pages: 56, desc: 'القوانين والأفكار الأساسية مع مثال محلول لكل فكرة.' },
  { id: 'phys', cat: 'tahsili', kind: 'file', name: 'ملخص الفيزياء', short: 'القوانين والوحدات', price: 39, color: '#0EA5A4', pages: 48, desc: 'كل قانون مع وحدته ومتى تستخدمه.' },
  { id: 'chem', cat: 'tahsili', kind: 'file', name: 'ملخص الكيمياء', short: 'من الذرة إلى العضوية', price: 39, color: '#FF6A4D', pages: 52, desc: 'جداول مقارنة وملخصات سريعة قبل الاختبار.' },
  { id: 'bio', cat: 'tahsili', kind: 'file', name: 'ملخص الأحياء', short: 'رسومات وجداول', price: 39, color: '#12B886', pages: 56, desc: 'رسومات مبسطة وجداول تسهّل الحفظ.' },
  { id: 'bank', cat: 'tahsili', kind: 'file', name: 'بنك أسئلة التحصيلي', short: '١٠٠٠ سؤال مع الحل', price: 59, color: '#FF5C9A', pages: 340, desc: 'ألف سؤال مصنفة على المواد والأقسام، وكل سؤال معه حله.' },
  { id: 'qq', cat: 'qudrat', kind: 'file', name: 'ملخص القدرات الكمّي', short: 'القوانين وطرق الحل السريعة', price: 35, color: '#3B82F6', pages: 44, desc: 'كل ما تحتاجه في القسم الكمّي، مرتب على الأبواب.' },
  { id: 'qv', cat: 'qudrat', kind: 'file', name: 'ملخص القدرات اللفظي', short: 'التناظر ، الإكمال ، المقروء', price: 35, color: '#8B5CF6', pages: 40, desc: 'طريقة التفكير في كل نوع من أسئلة اللفظي، مع أمثلة.' },
  { id: 'qb', cat: 'qudrat', kind: 'file', name: 'بنك تدريب القدرات', short: '٨٠٠ سؤال مع الحل', price: 49, color: '#0EA5A4', pages: 260, desc: 'أسئلة تدريب على الكمّي واللفظي، وكل سؤال معه حله.' },
  { id: 'ftab', cat: 'free', kind: 'file', name: 'جدول مذاكرة أسبوعي', short: 'ملف تطبعه وتعبّيه', price: 0, color: '#FFAB01', pages: 2, desc: 'جدول بسيط ترتب فيه أسبوعك. هدية من بسمة.' },
  { id: 'fgo', cat: 'free', kind: 'file', name: 'كيف تبدأ التحصيلي؟', short: 'دليل البداية', price: 0, color: '#12B886', pages: 12, desc: 'من أين تبدأ، وكم تذاكر، وكيف توزع المواد.' },
  { id: 'pg', cat: 'parents', kind: 'file', name: 'دليل ولي الأمر', short: 'كيف تتابع ابنك بدون ضغط؟', price: 29, color: '#FF6A4D', pages: 24, desc: 'كيف تساند ابنك في موسم الاختبارات، ومتى تتدخل.' },
  { id: 'pa', cat: 'parents', kind: 'file', name: 'دليل القبول الجامعي', short: 'النسب ، التخصصات ، المواعيد', price: 39, color: '#5548F2', pages: 36, desc: 'شرح مبسط للنسبة الموزونة وطريقة التقديم.' },
];
I.bag = '<path d="M6 8h12l-1 12H7zM9 8V7a3 3 0 0 1 6 0v1"/>';
const prod = id => S.products.find(p => p.id === id);
const visible = () => S.products.filter(p => !p.hidden);
const cartTotal = () => S.cart.reduce((a, id) => a + (prod(id) ? prod(id).price : 0), 0);
const mkCode = () => { const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = () => Array.from({ length: 4 }, () => A[Math.floor(Math.random() * A.length)]).join(''); return `BSM-${r()}-${r()}`; };
const sar = n => n === 0 ? '<span class="free">مجاني</span>' : `${ar(n)} <small>ريال</small>`;
const myOrders = () => S.orders;
const owned = () => [...new Set(S.orders.flatMap(o => o.items))];
const cover = (p, cls = '') => p.kind === 'sub'
  ? `<span class="cov sub ${cls}" style="--c:${p.color}">${MARK_SVG}<b>بسمة</b><i>القناة + النظام</i></span>`
  : `<span class="cov ${cls}" style="--c:${p.color}"><em>تحصيلي</em><b>${esc(p.name.replace('ملخص ', ''))}</b><i>${p.pages ? ar(p.pages) + ' صفحة' : 'ملف رقمي'}</i></span>`;

function storeShell(body, o = {}) { const n = S.cart.length;
  return `<div class="demo"><span>نسخة تجريبية ، منتجات ودفع للعرض فقط</span><button data-a="swap">${ico('swap')}${S.role === 'admin' ? 'شوفي المنصة كطالب' : 'افتح لوحة بسمة'}</button></div>
    <div class="shop"><header class="shop-top"><a class="brand" href="#/store">${MARK}<b>بسمة</b></a>
      <div class="top-r">${S.role === 'student' ? `<a class="btn sm ghost" href="#/home">منصتي</a>` : S.role === 'admin' ? `<a class="btn sm ghost" href="#/a/dash">لوحتي</a>` : `<a class="btn sm ghost" href="#/login">دخول الطلاب</a>`}
        <a class="icb" href="#/cart" aria-label="السلة">${ico('bag')}${n ? `<i class="bdg n">${ar(n)}</i>` : ''}</a></div></header>
      <main class="shop-page${o.narrow ? ' narrow' : ''}">${body}</main>
      <footer class="shop-foot"><p>${MARK}<b>بسمة</b></p><span>منصة تساعد الطلاب وأولياء الأمور على الوصول للمعلومات والفرص التعليمية.</span>
        <div class="s-links"><a href="https://t.me/bosee376b" target="_blank" rel="noopener">${ico('send')}تيليجرام</a><a href="https://youtube.com/@bosee_376" target="_blank" rel="noopener">${ico('study')}يوتيوب بسمة</a></div>
        <span>جميع الحقوق محفوظة | ${ar(2026).replace(/٬/g, '')} بسمة</span><span>نسخة تجريبية: المنتجات والأسعار والدفع للعرض فقط.</span></footer></div>`; }

/* ---------- the front ---------- */
V.store = () => { const sub = prod('sub'), cat = UI.cat || 'all', rest = visible().filter(p => p.kind !== 'sub' && (cat === 'all' || p.cat === cat)), own = owned();
  return storeShell(`<section class="s-hero"><div class="s-hero-t"><p>القدرات ، التحصيلي ، وأولياء الأمور</p><h1>لأن رحلتك<br>تستحق أن تكون<br>أسهل!</h1>
        <span>معلومات ومصادر تعليمية متكاملة ، ومعها خطة ومتابعة وزملاء يذاكرون معك.</span></div>
      ${sub && !sub.hidden ? `<a class="s-feat" href="#/p/sub"><div class="s-feat-h">${cover(sub, 'big')}<div><em>${esc(sub.short)}</em><b>${esc(sub.name)}</b></div></div>
        <ul>${sub.has.map(x => `<li>${ico('check')}${esc(x)}</li>`).join('')}</ul>
        <div class="s-feat-f"><b>${sar(sub.price)}</b><span>دفعة واحدة للموسم</span><i class="btn">${own.includes('sub') ? 'اشتريتها ✔' : 'اشترك الآن'}</i></div></a>` : ''}</section>
    <section class="s-sec"><header><h2>المنتجات</h2><span class="muted">تحميل فوري بعد الدفع</span></header>
      <div class="cats">${CATS.map(([k, n]) => `<button class="${cat === k ? 'on' : ''}" data-a="cat" data-v="${k}">${n}</button>`).join('')}</div>
      <div class="s-grid">${rest.map(p => `<a class="s-card" href="#/p/${p.id}">${cover(p)}<div><b>${esc(p.name)}</b><span>${esc(p.short)}</span><i>${sar(p.price)}${own.includes(p.id) ? '<em class="tag live">عندك</em>' : ''}</i></div></a>`).join('')}</div></section>
    <section class="s-sec how"><header><h2>من الشراء إلى المذاكرة في دقيقة</h2></header>
      <ol>${[['تشتري من هنا', 'ادفع مرة واحدة، ويطلع لك كودك الخاص على طول.'], ['ترسل الكود لبوت بسمة', 'البوت يتأكد منه، ويعطيك رابط القناة لك أنت فقط.'], ['تفتح المنصة', 'حسابك جاهز: خطتك، إنجازك، وزملاؤك.']].map(([a, b], i) => `<li><i>${ar(i + 1)}</i><div><b>${a}</b><span>${b}</span></div></li>`).join('')}</ol></section>`); };

V.product = id => { const p = prod(id); if (!p || p.hidden) return storeShell(empty('المنتج غير موجود', '', '<a class="btn sm" href="#/store">المتجر</a>'), { narrow: 1 }); const inCart = S.cart.includes(p.id), has = owned().includes(p.id);
  return storeShell(`<a class="s-back" href="#/store">${ico('back', 'flipx')}المتجر</a>
    <section class="s-prod">${cover(p, 'xl')}<div class="s-prod-t"><em>${esc(p.short)}</em><h1>${esc(p.name)}</h1><p>${esc(p.desc)}</p>
      ${p.has ? `<ul class="s-has">${p.has.map(x => `<li>${ico('check')}${esc(x)}</li>`).join('')}</ul>` : `<ul class="s-has"><li>${ico('file')}ملف PDF ، ${ar(p.pages)} صفحة</li><li>${ico('check')}تحميل فوري بعد الدفع</li><li>${ico('check')}يبقى في حسابك وتحمله متى ما تبي</li></ul>`}
      <div class="s-buy"><b>${sar(p.price)}</b>${p.price === 0 ? `<button class="btn" data-a="dl">${ico('file')}حمّله مجانًا</button>` : has ? `<a class="btn" href="#/mine">في مشترياتك ✔</a>` : inCart ? `<a class="btn" href="#/cart">في السلة ، أكمل الشراء</a>` : `<button class="btn" data-a="buyNow" data-id="${p.id}">اشترِ الآن</button><button class="btn ghost" data-a="addCart" data-id="${p.id}">أضف للسلة</button>`}</div>
      ${p.kind === 'sub' ? `<p class="perk">${ico('lock')}كودك لك أنت فقط ويشتغل مرة واحدة. لو أحد نسخه ما ينفعه.</p>` : ''}</div></section>`); };
ACT.cat = e => { UI.cat = e.dataset.v; render(); };
ACT.addCart = e => { if (!S.cart.includes(e.dataset.id)) S.cart.push(e.dataset.id); save(); render(); toast('انضاف للسلة'); };
ACT.buyNow = e => { if (!S.cart.includes(e.dataset.id)) S.cart.push(e.dataset.id); save(); go('#/cart'); };
ACT.rmCart = e => { S.cart = S.cart.filter(x => x !== e.dataset.id); save(); render(); };

V.cart = () => { const items = S.cart.map(prod).filter(Boolean), extra = !S.cart.includes('sub') && !owned().includes('sub') && prod('sub');
  return storeShell(`<h1 class="s-h1">السلة</h1>${items.length ? `<section class="card">${items.map(p => `<div class="s-line">${cover(p, 'sm')}<div><b>${esc(p.name)}</b><span>${esc(p.short)}</span></div><i>${sar(p.price)}</i><button class="icb" data-a="rmCart" data-id="${p.id}" aria-label="حذف من السلة">${ico('trash')}</button></div>`).join('')}
      <div class="s-total"><span>الإجمالي</span><b>${sar(cartTotal())}</b></div></section>
    ${extra ? `<button class="card s-up" data-a="addCart" data-id="sub">${cover(extra, 'sm')}<div><b>أضف القناة والمنصة</b><span>${esc(extra.has.join(' ، '))}</span></div><i>+ ${sar(extra.price)}</i></button>` : ''}
    <form class="card" data-f="pay"><h2>بياناتك</h2><label>الاسم<input name="name" required maxlength="24" placeholder="الاسم اللي يظهر في المنصة" value="${esc((S.me && S.me.name) || '')}"></label>
      <h2>طريقة الدفع</h2><div class="seg three" role="radiogroup">${[['mada', 'مدى'], ['apple', 'Apple Pay'], ['card', 'بطاقة ائتمانية']].map(([k, n], i) => `<label><input type="radio" name="method" value="${k}"${i === 0 ? ' checked' : ''}><span>${n}</span></label>`).join('')}</div>
      <div class="fakecard" aria-hidden="true"><span>بطاقة تجريبية</span><b dir="ltr">4242 •••• •••• 4242</b><i>لا تكتب بيانات بطاقتك. الدفع هنا تمثيل فقط.</i></div>
      <button class="btn wide big">ادفع ${ar(cartTotal())} ريال</button><small class="muted center">${ico('lock')} في النسخة النهائية: بوابة دفع سعودية مرخصة (مدى ، Apple Pay ، فيزا).</small></form>`
    : empty('السلة فاضية', 'اختر من المتجر وارجع هنا.', '<a class="btn sm" href="#/store">تصفح المتجر</a>')}`, { narrow: 1 }); };
FORMS.pay = (f, d) => { const b = $('.btn.big', f); b.disabled = true; b.textContent = 'جارٍ الدفع…';
  setTimeout(() => { const items = [...S.cart], o = { id: 'B' + (10480 + S.orders.length + Math.floor(Math.random() * 9)), at: Date.now(), name: d.name.trim(), items, total: cartTotal(), method: d.method, code: items.includes('sub') ? mkCode() : null, used: false };
    S.orders.unshift(o); S.cart = []; UI.bot = { step: 0 }; save(); go('#/done/' + o.id); }, 1100); };

/* ---------- after paying: the receipt, the files, and the personal code ---------- */
V.done = id => { const o = S.orders.find(x => x.id === id); if (!o) return storeShell(empty('الطلب غير موجود', '', '<a class="btn sm" href="#/store">المتجر</a>'), { narrow: 1 }); const files = o.items.map(prod).filter(p => p && p.kind === 'file');
  return storeShell(`<section class="s-ok"><span class="s-okc">${ico('check')}</span><h1>تم الدفع ، شكرًا ${esc(o.name)}</h1><p>طلب رقم <b dir="ltr">${o.id}</b> ، ${ar(o.total)} ريال</p></section>
    ${o.code ? `<section class="s-code"><p>كودك الخاص</p><b dir="ltr">${o.code}</b><span>${o.used ? 'استخدمته ✔ حسابك مربوط به' : 'يشتغل مرة واحدة ، ولك أنت فقط'}</span>
        <div><button class="btn sm ghost" data-a="copyCode" data-c="${o.code}">${ico('link')}نسخ الكود</button></div></section>
      <section class="card"><h2>الخطوة الجاية</h2><ol class="s-steps"><li class="${o.used ? 'd' : 'c'}"><b>أرسل الكود لبوت بسمة في تيليجرام</b><span>البوت يتأكد منه في ثانية.</span></li><li class="${o.used ? 'd' : ''}"><b>ادخل القناة برابطك الخاص</b><span>رابط لشخص واحد ، ما ينفع أحد غيرك.</span></li><li class="${o.used ? 'd' : ''}"><b>افتح نظام بسمة</b><span>حسابك جاهز بدون كلمة سر.</span></li></ol>
        ${o.used ? `<button class="btn wide big" data-a="enterApp" data-id="${o.id}">افتح نظام بسمة</button>` : `<a class="btn wide big tg" href="#/bot/${o.id}">${ico('send')}افتح بوت بسمة</a>`}</section>` : ''}
    ${files.length ? `<section class="card"><h2>ملفاتك</h2>${files.map(p => `<div class="s-line">${cover(p, 'sm')}<div><b>${esc(p.name)}</b><span>PDF ، ${ar(p.pages)} صفحة</span></div><button class="btn sm" data-a="dl">${ico('file')}تحميل</button></div>`).join('')}<p class="muted">تلقاها دايم في «مشترياتي».</p></section>` : ''}
    ${!o.code ? `<a class="btn ghost wide" href="#/store">رجوع للمتجر</a>` : ''}`, { narrow: 1 }); };
ACT.copyCode = e => { navigator.clipboard && navigator.clipboard.writeText(e.dataset.c).catch(() => {}); toast('تم نسخ الكود'); };
ACT.dl = () => toast('في النسخة النهائية يبدأ تحميل الملف هنا');

/* ---------- the Telegram bot, acted out ---------- */
V.bot = id => { const o = S.orders.find(x => x.id === id); if (!o || !o.code) return storeShell(empty('ما فيه اشتراك في هذا الطلب', '', '<a class="btn sm" href="#/store">المتجر</a>'), { narrow: 1 }); const st = (UI.bot && UI.bot.id === id ? UI.bot.step : (UI.bot = { id, step: o.used ? 3 : 0 }).step), again = UI.bot.again;
  const B = (t, extra = '') => `<div class="tg-m in"><p>${t}</p>${extra}</div>`, U = t => `<div class="tg-m out"><p dir="auto">${t}</p></div>`;
  return storeShell(`<div class="tg"><header class="tg-h"><a class="icb flip" href="#/done/${o.id}" aria-label="رجوع">${ico('back')}</a><span class="av bs">ب</span><div><b>بوت بسمة</b><i>محاكاة لمحادثة تيليجرام</i></div></header>
    <div class="tg-b">${B(`أهلًا ${esc(o.name)} 👋<br>أرسل لي كود اشتراكك وأدخّلك القناة والمنصة.`)}
      ${st >= 1 ? U(o.code) + B(`تم التحقق ✔<br>الكود صحيح ، وأول مرة يُستخدم. ربطته بحسابك في تيليجرام.`) + B(`هذا رابطك الخاص لقناة بسمة.<br><small>يشتغل لشخص واحد ومرة واحدة.</small>`, st === 1 ? `<button class="tg-btn" data-a="botJoin">انضم للقناة</button>` : '') : ''}
      ${st >= 2 ? `<div class="tg-sys">انضممت إلى «قناة بسمة ، تحصيلي ${ar(2027)}»</div>` + B(`حسابك في نظام بسمة جاهز 🎉<br>ما تحتاج كلمة سر: تدخل من هنا متى ما تبي.`, `<button class="tg-btn pri" data-a="enterApp" data-id="${o.id}">افتح نظام بسمة</button>`) : ''}
      ${again ? U(o.code) + B(`هذا الكود مستخدم من قبل ، ومربوط بحساب ثاني. ⛔<br>لو أنت صاحبه ، ادخل من حسابك نفسه في تيليجرام.`) : ''}</div>
    <footer class="tg-f">${st === 0 ? `<button class="btn wide" data-a="botSend">أرسل كودي <span dir="ltr">${o.code}</span></button>` : st >= 2 && !again ? `<button class="btn ghost wide" data-a="botAgain">وش يصير لو أحد ثاني جرّب كودي؟</button>` : `<p class="muted center">${st === 1 ? 'اضغط «انضم للقناة» فوق' : 'هكذا يرد البوت على أي أحد يجرب كودك.'}</p>`}</footer></div>`, { narrow: 1 }); };
const botScroll = () => setTimeout(() => { const b = $('.tg-b'); if (b) b.scrollTop = b.scrollHeight; }, 30);
ACT.botSend = () => { UI.bot.step = 1; const o = S.orders.find(x => x.id === UI.bot.id); o.used = true; save(); render(); botScroll(); };
ACT.botJoin = () => { UI.bot.step = 2; render(); botScroll(); };
ACT.botAgain = () => { UI.bot.again = true; render(); botScroll(); };
ACT.enterApp = e => { const o = S.orders.find(x => x.id === e.dataset.id);
  if (!S.me) { S.me = { id: 'me', name: o.name, phone: '', tg: true, color: SEED.AV[Math.floor(Math.random() * SEED.AV.length)], goal: '', examDate: '', weekHours: 14, showTop: true, joined: TODAY(), perm: false };
    S.tasks = []; S.logs = {}; S.attended = {}; S.notif = [{ id: uid(), type: 'win', text: 'أهلًا بك في نظام بسمة 🌿 ابدأ بهدفك وأول مهمة في خطتك.', at: Date.now(), go: '#/plan' }]; }
  S.role = 'student'; save(); go('#/home'); render(); toast('دخلت بحسابك في تيليجرام ✔'); };

/* ---------- the student's purchases ---------- */
V.mine = () => { const os = myOrders(), files = owned().map(prod).filter(p => p && p.kind === 'file'), sub = os.find(o => o.code);
  return storeShell(`<h1 class="s-h1">مشترياتي</h1>
    ${sub ? `<section class="s-code sm"><p>اشتراك القناة والمنصة</p><b dir="ltr">${sub.code}</b><span>${sub.used ? 'مفعّل ✔' : 'ما فعّلته للحين'}</span><div>${sub.used ? `<button class="btn sm" data-a="enterApp" data-id="${sub.id}">افتح نظام بسمة</button>` : `<a class="btn sm" href="#/bot/${sub.id}">فعّله عبر البوت</a>`}</div></section>` : ''}
    ${files.length ? `<section class="card"><h2>ملفاتي</h2>${files.map(p => `<div class="s-line">${cover(p, 'sm')}<div><b>${esc(p.name)}</b><span>PDF ، ${ar(p.pages)} صفحة</span></div><button class="btn sm" data-a="dl">${ico('file')}تحميل</button></div>`).join('')}</section>` : ''}
    ${os.length ? `<section class="card"><h2>طلباتي</h2>${os.map(o => `<a class="st" href="#/done/${o.id}"><span class="av gr">${ico('bag')}</span><div><b dir="ltr">${o.id}</b><span>${o.items.map(i => (prod(i) || {}).name).filter(Boolean).join(' ، ')}</span></div><i>${ar(o.total)} ريال</i></a>`).join('')}</section>` : empty('ما اشتريت شي للحين', 'كل اللي تشتريه يبقى هنا.', '<a class="btn sm" href="#/store">تصفح المتجر</a>')}`, { narrow: 1 }); };

/* ---------- coming back: no password, his Telegram is his key ---------- */
V.login = () => `<main class="auth"><div class="auth-art" aria-hidden="true"><span></span><span></span><span></span></div><div class="auth-in narrow"><a class="icb flip back" href="#/store" aria-label="رجوع للمتجر">${ico('back')}</a>${MARK}
  <h1>دخول الطلاب</h1><p>تدخل بحسابك في تيليجرام ، بدون كلمة سر ولا رمز.</p>
  <button class="btn wide big" data-a="tgLogin">${ico('send')}ادخل عبر تيليجرام</button><button class="btn wide ghost" data-a="demo">جرّب بحساب جاهز</button><button class="btn wide ghost" data-a="authA">دخول بسمة (الإدارة)</button>
  <small>ما عندك اشتراك؟ <a href="#/store" style="color:#fff;text-decoration:underline">اشترك من المتجر</a></small></div></main>`;
ACT.tgLogin = () => { const o = S.orders.find(x => x.code && x.used); if (S.me && (S.me.demo || o || S.me.tg)) { S.role = 'student'; save(); go(pending || '#/home'); pending = null; render(); } else toast('ما لقينا اشتراك على حسابك. اشترك من المتجر أول.'); };

/* ---------- لوحة بسمة: المتجر ---------- */
function fakeOrders() { const r = SEED.rng(4242), out = [], ids = PRODUCTS0.filter(p => p.price > 0).map(p => p.id); for (let i = 0; i < 64; i++) { const f = FAKES[Math.floor(r() * FAKES.length)], sub = r() < 0.72, items = sub ? ['sub'] : []; if (r() < 0.45 || !sub) items.push(ids[1 + Math.floor(r() * (ids.length - 1))]);
    out.push({ id: 'B' + (10479 - i), at: Date.now() - Math.floor((i * 5.2 + r() * 4) * 36e5), name: f.name, items, total: items.reduce((a, k) => a + PRODUCTS0.find(p => p.id === k).price, 0), code: sub ? 'BSM-••••-' + String(1000 + Math.floor(r() * 8999)) : null, used: sub && r() < 0.9, fake: true }); } return out; }
V.astore = () => { const all = [...S.orders, ...fakeOrders()].sort((a, b) => b.at - a.at), day = all.filter(o => Date.now() - o.at < 864e5), mo = all, sum = a => a.reduce((x, o) => x + o.total, 0), codes = all.filter(o => o.code), used = codes.filter(o => o.used).length;
  const vals = [], labs = []; for (let i = 13; i >= 0; i--) { const d = addDays(TODAY(), -i); vals.push(sum(all.filter(o => iso(new Date(o.at)) === d))); labs.push(ar(new Date(d + 'T12:00:00').getDate())); }
  return `<header class="ph"><h1>المتجر</h1><a class="btn sm ghost" href="#/store">شوفي المتجر</a></header>
    <section class="kpis"><div class="g"><span>مبيعات اليوم</span><b>${ar(sum(day))}</b><i>${ar(day.length)} طلب</i></div><div><span>مبيعات آخر ١٤ يوم</span><b>${ar(sum(mo))}</b><i>${ar(mo.length)} طلب</i></div><div><span>أكواد مفعّلة</span><b>${ar(used)}</b><i>من ${ar(codes.length)} مباعة</i></div><div class="r"><span>اشتروا وما فعّلوا</span><b>${ar(codes.length - used)}</b><i>ذكّريهم من «التواصل»</i></div></section>
    <section class="card"><header><h2>المبيعات آخر ١٤ يوم (ريال)</h2></header>${bars(vals, labs, { hi: 13 })}</section>
    <section class="card"><header><h2>المنتجات</h2><button class="btn sm" data-a="newProd">${ico('plus')}منتج</button></header>
      ${S.products.map(p => `<div class="s-line${p.hidden ? ' off' : ''}">${cover(p, 'sm')}<div><b>${esc(p.name)}</b><span>${p.hidden ? 'مخفي من المتجر' : `${ar(all.filter(o => o.items.includes(p.id)).length)} مبيعة`}</span></div><i>${sar(p.price)}</i><button class="icb" data-a="editProd" data-id="${p.id}" aria-label="تعديل المنتج">${ico('edit')}</button></div>`).join('')}</section>
    <section class="card tbl"><header style="padding:10px 0 4px"><h2>آخر الطلبات</h2><span class="muted">كل كود لمشترٍ واحد</span></header>
      ${all.slice(0, 25).map(o => `<div class="ord"><div><b>${esc(o.name)}${o.fake ? '' : ' <em class="tag">طلب التجربة</em>'}</b><span>${o.items.map(i => (prod(i) || PRODUCTS0.find(p => p.id === i) || {}).name).filter(Boolean).join(' ، ')}</span></div>
        <div class="ord-m"><b>${ar(o.total)} ريال</b><span>${ago(o.at)}</span></div>${o.code ? `<code dir="ltr">${o.code}</code><em class="lv" style="--c:${o.used ? '#12B886' : '#FFB82E'}">${o.used ? 'مفعّل' : 'ما فُعّل'}</em>` : '<code></code><em class="lv" style="--c:#6A6F8E">ملف فقط</em>'}</div>`).join('')}</section>`; };
function prodForm(p) { const d = p || { name: '', short: '', price: 29, desc: '', color: SEED.AV[S.products.length % SEED.AV.length], pages: 20 };
  sheet(`<h2>${p ? 'تعديل المنتج' : 'منتج جديد'}</h2><form data-f="saveProd" data-id="${p ? p.id : ''}"><label>اسم المنتج<input name="name" required maxlength="50" value="${esc(d.name)}"></label><label>وصف قصير<input name="short" maxlength="40" value="${esc(d.short)}"></label>
    <label>القسم<select name="cat">${CATS.slice(1).map(([k, n]) => `<option value="${k}"${(d.cat || 'tahsili') === k ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    <div class="row2"><label>السعر (ريال)<input type="number" name="price" min="0" max="5000" required value="${d.price}"></label>${!p || p.kind === 'file' ? `<label>عدد الصفحات<input type="number" name="pages" min="1" max="2000" value="${d.pages || 20}"></label>` : '<span></span>'}</div>
    <label>الوصف<textarea name="desc" rows="3" maxlength="300">${esc(d.desc)}</textarea></label>${!p ? `<label>الملف<input type="file" name="file"></label>` : ''}
    <label class="tick"><input type="checkbox" name="hidden"${d.hidden ? ' checked' : ''}><span>أخفيه من المتجر</span></label><button class="btn wide">${p ? 'حفظ' : 'أضيفي المنتج'}</button></form>`); }
ACT.newProd = () => prodForm(); ACT.editProd = e => prodForm(prod(e.dataset.id));
FORMS.saveProd = (f, d) => { const v = { name: d.name.trim(), short: (d.short || '').trim(), cat: d.cat || 'tahsili', price: +d.price || 0, desc: (d.desc || '').trim(), hidden: !!d.hidden }; if (d.pages) v.pages = +d.pages; const p = prod(f.dataset.id);
  if (p) Object.assign(p, v); else S.products.push(Object.assign({ id: 'p' + uid(), kind: 'file', color: SEED.AV[S.products.length % SEED.AV.length] }, v)); save(); closeSheet(); render(); toast(p ? 'تم الحفظ' : 'المنتج صار في المتجر'); };

/* ---------- تقرير ولي الأمر: one page the student can share with his parent, to read only ---------- */
V.report = () => { const me = S.me; if (!me) return storeShell(empty('ما فيه تقرير', 'التقرير يظهر بعد ما يبدأ الطالب في المنصة.', '<a class="btn sm" href="#/store">المتجر</a>'), { narrow: 1 });
  const t = TODAY(), ws = weekStart(t), w = span(7), st = myStats(); let wh = 0; const days = [0, 1, 2, 3, 4, 5, 6].map(i => { const d = addDays(ws, i), h = (S.logs[d] && S.logs[d].hours) || 0; wh += h; return { d, h, on: committed(d), i }; });
  const note = S.threads.filter(x => x.to === 'me' && x.kind === 'dm').map(x => x.items.filter(m => m.who === 'basma').pop()).filter(Boolean)[0];
  return storeShell(`<div class="rep"><section class="rep-h"><span>تقرير ولي الأمر ، أسبوع ${fshort(ws)}</span><h1>${esc(me.name)}</h1><p>هدفه: <b>${esc(me.goal || 'لم يحدد بعد')}</b></p>
      <p>${w.days >= 5 ? 'أسبوع ممتاز: ملتزم أغلب الأيام.' : w.days >= 3 ? 'أسبوع جيد، ويحتاج شوي انتظام.' : 'هذا الأسبوع ضعيف، يحتاج تشجيعك.'}</p></section>
    <section class="stats"><div><b>${ar(wh)}</b><span>ساعة هذا الأسبوع من ${ar(me.weekHours || 0)}</span></div><div><b>${ar(w.tasks)}</b><span>مهمة أنجزها</span></div><div class="hot"><b>${ar(st.streak)}</b><span>يوم متتالي</span></div></section>
    <section class="card"><header><h2>أيام الأسبوع</h2><span class="muted">${ar(w.days)} من ٧</span></header><div class="rep-days">${days.map(x => `<div class="${x.on ? 'on' : ''}"><span>${DAYN[x.i]}</span><b>${x.d > t ? '–' : ar(x.h)}</b><span>ساعة</span></div>`).join('')}</div></section>
    ${note ? `<section class="card"><header><h2>ملاحظة بسمة</h2></header><blockquote>${esc(note.text)}</blockquote></section>` : ''}
    <p class="perk lock">${ico('lock')}هذا التقرير للقراءة فقط. ولي الأمر ما يشوف الرسائل ولا يقدر يغيّر شي.</p></div>`, { narrow: 1 }); };
ACT.shareRep = () => copy(location.origin + location.pathname + '#/r');
