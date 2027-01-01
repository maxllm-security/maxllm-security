'use strict';
// Kalit: o'zbekcha matn. Qiymat: [ruscha, inglizcha]
const DICT = {
  'Qanday ishlaymiz': ['Как мы работаем', 'How we work'],
  'Ariza': ['Заявка', 'Request'],
  'Loyihangiz haqida qisqacha yozasiz.': ['Вы кратко описываете свой проект.', 'You briefly describe your project.'],
  'Kelishuv': ['Согласование', 'Agreement'],
  'Test doirasi va NDA kelishiladi.': ['Согласуем объём тестирования и NDA.', 'We agree on the test scope and NDA.'],
  'Manual test': ['Ручной тест', 'Manual testing'],
  'Tizim ruxsat berilgan doirada tekshiriladi.': ['Проверяем систему в согласованных рамках.', 'We test the system within the agreed scope.'],
  'Hisobot': ['Отчёт', 'Report'],
  'Topilmalar va tuzatish tavsiyalari topshiriladi.': ['Передаём находки и рекомендации по исправлению.', 'You get findings and remediation advice.'],
  'MaxLLM Security — AI & LLM Penetration Testing': ['MaxLLM Security — пентест AI и LLM', 'MaxLLM Security — AI & LLM Penetration Testing'],
  'Paketlar': ['Пакеты', 'Plans'],
  'Ariza qoldirish': ['Оставить заявку', 'Apply'],
  'AI va LLM tizimlaringizni': ['Проверьте AI- и LLM-системы', 'Test your AI and LLM systems'],
  'xakerlardan oldin': ['раньше, чем хакеры', 'before hackers do'],
  'tekshiring': ['', ''],
  'Prompt Injection, Data Leakage, Jailbreak va Agentic AI zaifliklarini qoʻlda (manual) aniqlash va professional Audit Report.': ['Ручной поиск уязвимостей Prompt Injection, Data Leakage, Jailbreak и Agentic AI и профессиональный отчёт об аудите.', 'Manual testing for Prompt Injection, Data Leakage, Jailbreak and Agentic AI flaws, with a professional audit report.'],
  'Xizmatga yozilish': ['Заказать услугу', 'Request a service'],
  'Xizmat paketlari': ['Пакеты услуг', 'Service plans'],
  'Loyihangiz hajmiga mos paketni tanlang — u avtomatik ravishda ariza formasiga qoʻyiladi.': ['Выберите пакет под размер проекта — он автоматически подставится в форму заявки.', 'Pick a plan that fits your project — it is filled into the request form automatically.'],
  'Tezkor start': ['Быстрый старт', 'Quick start'],
  'AI Chatbot Tezkor Auditi · 1–2 kun': ['Экспресс-аудит AI-чат-бота · 1–2 дня', 'Express AI chatbot audit · 1–2 days'],
  'Jailbreaking & Guardrail tekshiruvi': ['Проверка Jailbreaking и Guardrail', 'Jailbreaking & guardrail testing'],
  'System Prompt sizib chiqishi': ['Утечка System Prompt', 'System prompt leakage'],
  'Qisqa PDF Audit Report': ['Краткий PDF-отчёт', 'Short PDF audit report'],
  'Quick Scan tanlash': ['Выбрать Quick Scan', 'Choose Quick Scan'],
  '★ Eng mashhur · Tavsiya etiladi': ['★ Популярный · Рекомендуем', '★ Most popular · Recommended'],
  'Optimal tanlov': ['Оптимальный выбор', 'Best value'],
  'LLM & RAG Chuqur Pentesti · 4–7 kun': ['Глубокий пентест LLM и RAG · 4–7 дней', 'In-depth LLM & RAG pentest · 4–7 days'],
  '/ toʻliq audit': ['/ полный аудит', '/ full audit'],
  'dagi barcha tekshiruvlar': ['— все проверки включены', '— all checks included'],
  'OWASP Top 10 for LLM toʻliq manual audit': ['Полный ручной аудит по OWASP Top 10 for LLM', 'Full manual OWASP Top 10 for LLM audit'],
  'RAG baza & API Data Leakage testi': ['Тест утечки данных из RAG-базы и API', 'RAG store & API data leakage testing'],
  'Toʻliq PDF Report +': ['Полный PDF-отчёт +', 'Full PDF report +'],
  '1 marta bepul Re-test': ['1 бесплатная перепроверка', '1 free re-test'],
  'Full Audit tanlash →': ['Выбрать Full Audit →', 'Choose Full Audit →'],
  'Korporativ': ['Для компаний', 'Corporate'],
  'Murakkab AI agentlar va banklar · 1–2 hafta': ['Сложные AI-агенты и банки · 1–2 недели', 'Complex AI agents and banks · 1–2 weeks'],
  'Full Audit dagi barcha tekshiruvlar': ['Все проверки из Full Audit', 'Everything in Full Audit'],
  'Koʻp bosqichli Red Teaming ssenariylari': ['Многоэтапные сценарии Red Teaming', 'Multi-stage red teaming scenarios'],
  'Jamoa bilan yopiq taqdimot + Re-test': ['Закрытая презентация команде + перепроверка', 'Private team briefing + re-test'],
  'Enterprise tanlash': ['Выбрать Enterprise', 'Choose Enterprise'],
  'Maʼlumotlaringizni qoldiring — sizga tez orada aloqaga chiqamiz.': ['Оставьте свои данные — мы скоро свяжемся с вами.', 'Leave your details and we will contact you soon.'],
  'Xavfsizlik eslatmasi:': ['Важно:', 'Security note:'],
  'Bu formaga API kalitlar, tokenlar, parollar yoki NDA imzolanmagan maxfiy maʼlumotlarni yozmang.': ['Не пишите в форме API-ключи, токены, пароли и конфиденциальные данные без подписанного NDA.', 'Do not enter API keys, tokens, passwords or confidential data not covered by a signed NDA.'],
  'Xizmat paketi *': ['Пакет услуг *', 'Service plan *'],
  'Full Audit — $800 (Tavsiya etiladi)': ['Full Audit — $800 (Рекомендуем)', 'Full Audit — $800 (Recommended)'],
  'Ismingiz *': ['Ваше имя *', 'Your name *'],
  'Kompaniya / Loyiha nomi': ['Компания / проект', 'Company / project'],
  'Telefon raqam *': ['Номер телефона *', 'Phone number *'],
  'AI / LLM tizimingiz haqida qisqacha': ['Кратко о вашей AI / LLM системе', 'Briefly about your AI / LLM system'],
  'Arizani yuborish': ['Отправить заявку', 'Send request'],
  'Masalan: Sardor': ['Например: Сардор', 'e.g. Sardor'],
  'Masalan: Fintech AI': ['Например: Fintech AI', 'e.g. Fintech AI'],
  'Sayt havolasi, chatbot turi (RAG, Telegram bot, API)...': ['Ссылка на сайт, тип чат-бота (RAG, Telegram-бот, API)...', 'Website link, chatbot type (RAG, Telegram bot, API)...'],
  'Yuborilmoqda...': ['Отправка...', 'Sending...'],
  'Iltimos, qayta yuborish uchun {s} soniya kuting.': ['Повторная отправка через {s} сек.', 'Please wait {s} seconds before sending again.'],
  '✅ Arizangiz qabul qilindi.': ['✅ Заявка принята.', '✅ Your request was received.'],
  '❌ Notoʻgʻri paket tanlandi.': ['❌ Выбран неверный пакет.', '❌ Invalid plan selected.'],
  '❌ Ismingizni kamida 2 ta belgida kiriting.': ['❌ Введите имя (минимум 2 символа).', '❌ Enter your name (at least 2 characters).'],
  '❌ Toʻgʻri Gmail/Email manzil kiriting.': ['❌ Введите правильный email.', '❌ Enter a valid email address.'],
  '❌ Toʻgʻri telefon raqam kiriting.': ['❌ Введите правильный номер телефона.', '❌ Enter a valid phone number.'],
  '❌ Iltimos, captchani belgilang.': ['❌ Пройдите капчу.', '❌ Please complete the captcha.'],
  '✅ Arizangiz muvaffaqiyatli yuborildi! Tez orada siz bilan bogʻlanamiz.': ['✅ Заявка отправлена! Мы скоро свяжемся с вами.', '✅ Your request was sent! We will contact you soon.'],
  '❌ Yuborishda xatolik. Keyinroq urinib koʻring yoki @MaxLLMSecurity ga yozing.': ['❌ Ошибка отправки. Попробуйте позже или напишите @MaxLLMSecurity.', '❌ Sending failed. Try later or message @MaxLLMSecurity.'],
  '❌ Tarmoq xatoligi yoki vaqt tugadi. Iltimos, qayta urinib koʻring.': ['❌ Ошибка сети или истекло время. Попробуйте ещё раз.', '❌ Network error or timeout. Please try again.']
};

let lang = 'uz';
const t = (uz) => (lang === 'uz' || !Object.hasOwn(DICT, uz)) ? uz : DICT[uz][lang === 'ru' ? 0 : 1];

// Sahifadagi asl o'zbekcha matnlarni bir marta yig'ib olish
const nodes = [];
const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  const key = node.nodeValue.trim();
  if (Object.hasOwn(DICT, key)) nodes.push([node, node.nodeValue, key]);
}
const holders = [...document.querySelectorAll('[placeholder]')].map((el) => [el, el.placeholder]);

function setLang(next) {
  lang = ['uz', 'ru', 'en'].includes(next) ? next : 'uz';
  nodes.forEach(([node, raw, key]) => { node.nodeValue = raw.replace(key, () => t(key)); });
  holders.forEach(([el, uz]) => { el.placeholder = t(uz); });
  document.documentElement.lang = lang;
  const langSelectEl = document.getElementById('langSelect');
  if (langSelectEl) langSelectEl.value = lang;
  const formStatusEl = document.getElementById('formStatus');
  if (formStatusEl) formStatusEl.className = 'hidden';
  const btn = document.getElementById('submitBtn');
  if (btn) btn.textContent = t(btn.disabled ? 'Yuborilmoqda...' : 'Arizani yuborish');
  try { localStorage.setItem('lang', lang); } catch (e) { /* saqlash o'chirilgan */ }
}

const langSelect = document.getElementById('langSelect');
if (langSelect) {
  langSelect.addEventListener('change', (e) => setLang(e.target.value));
}
let saved = 'uz';
try { saved = localStorage.getItem('lang') || 'uz'; } catch (e) { /* saqlash o'chirilgan */ }
setLang(saved);
