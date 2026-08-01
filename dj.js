// Bassdarbuka — tekil DJ profil sayfası.
// URL: dj.html?slug=<dj-slug>  (slug, content.json içindeki djKadrosu[].slug alanıdır)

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

function renderProfile(dj, index, data) {
  document.title = `${dj.sahneAdi} — Bassdarbuka`;

  const waNumber = trPhoneToWa(data.iletisim.telefon1);
  const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(`Merhaba, ${dj.sahneAdi} için fiyat teklifi almak istiyorum.`)}`;
  const headerBtn = document.getElementById('waHeaderBtn');
  if (headerBtn) headerBtn.href = waLink;

  const hasPhoto = !!dj.foto;
  const color = avatarColor(index);

  document.getElementById('djProfile').innerHTML = `
    <div class="profile-photo" style="${hasPhoto ? '' : `background:${color}`}">${avatarHtml(dj)}</div>
    <div class="profile-info">
      <span class="eyebrow">DJ Profili</span>
      <h1>${dj.sahneAdi}</h1>
      <span class="unvan profile-unvan">${dj.unvan}</span>
      <p class="profile-bio">${dj.bio}</p>
      <a class="btn btn-primary" href="${waLink}" target="_blank" rel="noopener">${dj.sahneAdi} için Teklif Al</a>
    </div>
  `;

  if (dj.gorseller && dj.gorseller.length) {
    document.getElementById('djGallerySection').style.display = '';
    document.getElementById('djGallery').innerHTML = dj.gorseller
      .map(src => `<div class="gallery-item"><img src="${src}" alt="${dj.sahneAdi} — sahne fotoğrafı" loading="lazy"></div>`)
      .join('');
  }
}

function showNotFound() {
  document.getElementById('djProfile').style.display = 'none';
  document.getElementById('djNotFound').style.display = '';
}

async function init() {
  initNav();
  document.getElementById('footYear').textContent = `© ${new Date().getFullYear()} Bassdarbuka. Tüm hakları saklıdır.`;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');

  try {
    const data = await loadContent();
    const index = data.djKadrosu.findIndex(d => d.slug === slug);
    if (index === -1) {
      showNotFound();
      return;
    }
    renderProfile(data.djKadrosu[index], index, data);
  } catch (err) {
    console.error(err);
    showNotFound();
  }
}

init();
