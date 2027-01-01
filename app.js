'use strict';

const _t = (msg) => (typeof t === 'function' ? t(msg) : msg);
const _lang = () => (typeof lang !== 'undefined' ? lang : 'uz');
const form = document.getElementById('auditForm');

// Sayt begona sahifa ichida (iframe) ochilsa, formani yashirish
if (form && window.top !== window.self) {
  form.hidden = true;
}

const ALLOWED_PACKAGES = {
  quick: 'Quick Scan — $300',
  full: 'Full Audit — $800',
  enterprise: 'Enterprise / Agentic AI Red Teaming — +$2,000'
};

const selectEl = document.getElementById('packageSelect');
const submitBtn = document.getElementById('submitBtn');
const statusBox = document.getElementById('formStatus');
const COOLDOWN_MS = 60000;
let lastSubmitTime = 0;

function showStatus(type, message) {
  statusBox.textContent = message;
  statusBox.className = type === 'ok'
    ? 'block bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-center text-sm font-medium rounded-xl p-3 mt-3'
    : 'block bg-red-500/10 border border-red-500/30 text-red-400 text-center text-sm font-medium rounded-xl p-3 mt-3';
}

document.querySelectorAll('.pkg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-pkg');
    const value = ALLOWED_PACKAGES[key] || ALLOWED_PACKAGES.full;
    selectEl.value = value;
    document.getElementById('ariza').scrollIntoView({ behavior: 'smooth' });
  });
});

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const now = Date.now();
    if (now - lastSubmitTime < COOLDOWN_MS) {
      const secLeft = Math.ceil((COOLDOWN_MS - (now - lastSubmitTime)) / 1000);
      showStatus('err', _t('Iltimos, qayta yuborish uchun {s} soniya kuting.').replace('{s}', secLeft));
      return;
    }

    const formData = new FormData(form);
    if (formData.get('botcheck')) {
      showStatus('ok', _t('✅ Arizangiz qabul qilindi.'));
      form.reset();
      return;
    }

    const pkg = String(formData.get('Xizmat_Paketi') || '').trim();
    const name = String(formData.get('Ism') || '').trim();
    const company = String(formData.get('Kompaniya') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const phone = String(formData.get('Telefon') || '').trim();
    const tg = String(formData.get('Telegram') || '').trim();
    const notes = String(formData.get('Izoh') || '').trim();

    if (!Object.values(ALLOWED_PACKAGES).includes(pkg)) {
      showStatus('err', _t('❌ Notoʻgʻri paket tanlandi.'));
      return;
    }
    if (name.length < 2 || name.length > 80) {
      showStatus('err', _t('❌ Ismingizni kamida 2 ta belgida kiriting.'));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 120) {
      showStatus('err', _t('❌ Toʻgʻri Gmail/Email manzil kiriting.'));
      return;
    }
    if (!/^[+\d\s()-]{7,30}$/.test(phone)) {
      showStatus('err', _t('❌ Toʻgʻri telefon raqam kiriting.'));
      return;
    }

    const captcha = String(formData.get('h-captcha-response') || '');
    if (!captcha) {
      showStatus('err', _t('❌ Iltimos, captchani belgilang.'));
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = _t('Yuborilmoqda...');
    statusBox.className = 'hidden';

    const payload = {
      access_key: '5110538a-4c74-4089-8714-931f0b3e0b82',
      subject: 'Yangi AI Audit arizasi — MaxLLM Security',
      from_name: 'MaxLLM Security Website',
      Xizmat_Paketi: pkg,
      Ism: name,
      Kompaniya: company.slice(0, 100),
      email: email,
      Telefon: phone,
      Telegram: tg.slice(0, 50),
      Izoh: notes.slice(0, 1000),
      Til: _lang(),
      'h-captcha-response': captcha
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        lastSubmitTime = Date.now();
        showStatus('ok', _t('✅ Arizangiz muvaffaqiyatli yuborildi! Tez orada siz bilan bogʻlanamiz.'));
        form.reset();
        selectEl.value = ALLOWED_PACKAGES.full;
      } else {
        showStatus('err', _t('❌ Yuborishda xatolik. Keyinroq urinib koʻring yoki @MaxLLMSecurity ga yozing.'));
      }
    } catch (err) {
      showStatus('err', _t('❌ Tarmoq xatoligi yoki vaqt tugadi. Iltimos, qayta urinib koʻring.'));
    } finally {
      clearTimeout(timeoutId);
      submitBtn.disabled = false;
      submitBtn.textContent = _t('Arizani yuborish');
      window.hcaptcha?.reset();
    }
  });
}
