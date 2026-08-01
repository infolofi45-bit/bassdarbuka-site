// Bassdarbuka — site içeriğini content.json'dan okuyup sayfaya basar.
// content.json dosyasını admin.html üzerinden veya elle düzenleyerek
// site metinlerini, fiyatları ve DJ kadrosunu güncelleyebilirsiniz.

const AVATAR_COLORS = ['#ff2f9e', '#f0b93d', '#b98af0', '#5fd0c9', '#ff8a5c'];

function trPhoneToWa(phone) {
  const digits = phone.replace(/\D/g, ''); // 0506 930 03 26 -> 05069300326
  const local = digits.startsWith('0') ? digits.slice(1) : digits;
  return '90' + local; // Türkiye ülke kodu
}

function formatTL(n) {
  return n.toLocaleString('tr-TR') + ' TL';
}

function initials(name) {
  return name
    .split(/[\s.-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase();
}

async function loadContent() {
  const res = await fetch('content.json', { cache: 'no-store' });
  if (!res.ok) throw new Error('content.json okunamadı');
  return res.json();
}

function renderHero(data) {
  document.getElementById('heroSub').textContent = data.marka.altBaslik;
  const tagsEl = document.getElementById('heroTags');
  tagsEl.innerHTML = data.etkinlikTurleri.map(t => `<span>${t}</span>`).join('');

  const statsEl = document.getElementById('heroStats');
  const s = data.hakkimizda.istatistikler.slice(0, 3);
  statsEl.innerHTML = s.map(st => `<div><b>${st.sayi}</b><span>${st.etiket}</span></div>`).join('');
}

function renderAbout(data) {
  document.getElementById('aboutP1').textContent = data.hakkimizda.paragraf1;
  document.getElementById('aboutP2').textContent = data.hakkimizda.paragraf2;
  const grid = document.getElementById('statGrid');
  grid.innerHTML = data.hakkimizda.istatistikler
    .map(st => `<div class="stat-card"><b>${st.sayi}</b><span>${st.etiket}</span></div>`)
    .join('');
}

function renderServices(data) {
  const grid = document.getElementById('svcGrid');
  grid.innerHTML = data.hizmetler.map(h => `
    <div class="svc-card">
      <div class="svc-top">
        <h3>${h.ad}</h3>
        <span class="svc-price mono">${formatTL(h.fiyat)}</span>
      </div>
      <p>${h.aciklama}</p>
    </div>
  `).join('');
  document.getElementById('priceNote').textContent = '* ' + data.fiyatNotu;

  // Teklif formundaki etkinlik türü seçenekleri
  const evSelect = document.getElementById('fEvent');
  evSelect.innerHTML = data.etkinlikTurleri.map(t => `<option value="${t}">${t}</option>`).join('');
}

function renderDjGrid(data) {
  const grid = document.getElementById('djGrid');
  grid.innerHTML = data.djKadrosu.map((dj, i) => {
    const color = AVATAR_COLORS[i % AVATAR_COLORS.length];
    const no = String(i + 1).padStart(2, '0');
    return `
      <div class="dj-card">
        <span class="track-no mono">TRACK ${no}</span>
        <div class="dj-avatar" style="background:${color}">${initials(dj.sahneAdi)}</div>
        <h3>${dj.sahneAdi}</h3>
        <span class="unvan">${dj.unvan}</span>
        <p>${dj.bio}</p>
      </div>
    `;
  }).join('');
}

function renderContact(data) {
  const waNumber = trPhoneToWa(data.iletisim.telefon1);
  const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent('Merhaba, etkinliğim için fiyat teklifi almak istiyorum.')}`;
  const igLink = `https://instagram.com/${data.iletisim.instagram}`;

  ['waHeaderBtn', 'waHeroBtn', 'waCtaBtn'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = waLink;
  });
  const igBtn = document.getElementById('igCtaBtn');
  if (igBtn) igBtn.href = igLink;

  const list = document.getElementById('contactList');
  list.innerHTML = `
    <li>
      <div>
        <span class="k">Telefon</span>
        <a class="v" href="tel:+${trPhoneToWa(data.iletisim.telefon1)}">${data.iletisim.telefon1}</a>
      </div>
    </li>
    <li>
      <div>
        <span class="k">Telefon</span>
        <a class="v" href="tel:+${trPhoneToWa(data.iletisim.telefon2)}">${data.iletisim.telefon2}</a>
      </div>
    </li>
    <li>
      <div>
        <span class="k">E-posta</span>
        <a class="v" href="mailto:${data.iletisim.eposta}">${data.iletisim.eposta}</a>
      </div>
    </li>
    <li>
      <div>
        <span class="k">Instagram</span>
        <a class="v" href="${igLink}" target="_blank" rel="noopener">@${data.iletisim.instagram}</a>
      </div>
    </li>
  `;

  const form = document.getElementById('quoteForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const msg = [
      `Merhaba, fiyat teklifi almak istiyorum.`,
      `Ad Soyad: ${fd.get('isim') || '-'}`,
      `Etkinlik Türü: ${fd.get('etkinlik') || '-'}`,
      `Tarih: ${fd.get('tarih') || '-'}`,
      `Mesaj: ${fd.get('mesaj') || '-'}`
    ].join('\n');
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
}

function initNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

async function init() {
  initNav();
  document.getElementById('footYear').textContent = `© ${new Date().getFullYear()} Bassdarbuka. Tüm hakları saklıdır.`;
  try {
    const data = await loadContent();
    renderHero(data);
    renderAbout(data);
    renderServices(data);
    renderDjGrid(data);
    renderContact(data);
  } catch (err) {
    console.error(err);
    document.querySelector('main').insertAdjacentHTML('afterbegin',
      `<div class="wrap" style="padding:120px 24px 0;color:#ff8a5c;">
        İçerik yüklenemedi. Bu sayfayı bir web sunucusu üzerinden açtığınızdan emin olun
        (dosyayı doğrudan çift tıklayarak açmak content.json'un okunmasını engeller).
      </div>`);
  }
}

init();
