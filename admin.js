// Bassdarbuka — Site Yönetimi
// Bu panel content.json'u okur, form alanlarını doldurur ve
// yapılan değişiklikleri yeni bir content.json olarak indirmenizi sağlar.

let data = null;

function showStatus(msg, type = 'ok') {
  const box = document.getElementById('statusBox');
  box.textContent = msg;
  box.className = `admin-status show ${type}`;
  setTimeout(() => box.classList.remove('show'), 4000);
}

/* ---------- Genel / Hakkımızda ---------- */
function fillSimpleFields() {
  document.getElementById('in-slogan').value = data.marka.altBaslik || '';
  document.getElementById('in-p1').value = data.hakkimizda.paragraf1 || '';
  document.getElementById('in-p2').value = data.hakkimizda.paragraf2 || '';
  document.getElementById('in-pricenote').value = data.fiyatNotu || '';
  document.getElementById('in-tel1').value = data.iletisim.telefon1 || '';
  document.getElementById('in-tel2').value = data.iletisim.telefon2 || '';
  document.getElementById('in-eposta').value = data.iletisim.eposta || '';
  document.getElementById('in-insta').value = data.iletisim.instagram || '';

  document.getElementById('in-slogan').oninput = e => data.marka.altBaslik = e.target.value;
  document.getElementById('in-p1').oninput = e => data.hakkimizda.paragraf1 = e.target.value;
  document.getElementById('in-p2').oninput = e => data.hakkimizda.paragraf2 = e.target.value;
  document.getElementById('in-pricenote').oninput = e => data.fiyatNotu = e.target.value;
  document.getElementById('in-tel1').oninput = e => data.iletisim.telefon1 = e.target.value;
  document.getElementById('in-tel2').oninput = e => data.iletisim.telefon2 = e.target.value;
  document.getElementById('in-eposta').oninput = e => data.iletisim.eposta = e.target.value;
  document.getElementById('in-insta').oninput = e => data.iletisim.instagram = e.target.value;
}

/* ---------- İstatistikler ---------- */
function renderStats() {
  const wrap = document.getElementById('statList');
  wrap.innerHTML = '';
  data.hakkimizda.istatistikler.forEach((st, i) => {
    const card = document.createElement('div');
    card.className = 'entry-card';
    card.innerHTML = `
      <div class="entry-top">
        <span class="entry-label">İSTATİSTİK ${i + 1}</span>
        <button class="btn-remove" type="button">Kaldır</button>
      </div>
      <div class="field-row">
        <div class="field"><label>Sayı / değer</label><input type="text" value="${escapeAttr(st.sayi)}" data-k="sayi"></div>
        <div class="field"><label>Etiket</label><input type="text" value="${escapeAttr(st.etiket)}" data-k="etiket"></div>
      </div>
    `;
    card.querySelectorAll('input').forEach(inp => {
      inp.oninput = () => { st[inp.dataset.k] = inp.value; };
    });
    card.querySelector('.btn-remove').onclick = () => {
      data.hakkimizda.istatistikler.splice(i, 1);
      renderStats();
    };
    wrap.appendChild(card);
  });
}
document.getElementById('addStat').onclick = () => {
  data.hakkimizda.istatistikler.push({ sayi: '', etiket: '' });
  renderStats();
};

/* ---------- Etkinlik türleri (tag chips) ---------- */
function renderEventTags() {
  const wrap = document.getElementById('eventTagList');
  wrap.innerHTML = '';
  data.etkinlikTurleri.forEach((tag, i) => {
    const chip = document.createElement('span');
    chip.className = 'tag-chip';
    chip.innerHTML = `${escapeHtml(tag)} <button type="button" aria-label="Kaldır">×</button>`;
    chip.querySelector('button').onclick = () => {
      data.etkinlikTurleri.splice(i, 1);
      renderEventTags();
    };
    wrap.appendChild(chip);
  });
}
document.getElementById('addEventTag').onclick = () => {
  const input = document.getElementById('newEventTag');
  const val = input.value.trim();
  if (!val) return;
  data.etkinlikTurleri.push(val);
  input.value = '';
  renderEventTags();
};

/* ---------- Hizmetler ---------- */
function renderServices() {
  const wrap = document.getElementById('serviceList');
  wrap.innerHTML = '';
  data.hizmetler.forEach((h, i) => {
    const card = document.createElement('div');
    card.className = 'entry-card';
    card.innerHTML = `
      <div class="entry-top">
        <span class="entry-label">HİZMET ${i + 1}</span>
        <button class="btn-remove" type="button">Kaldır</button>
      </div>
      <div class="field-row">
        <div class="field"><label>Hizmet adı</label><input type="text" value="${escapeAttr(h.ad)}" data-k="ad"></div>
        <div class="field"><label>Fiyat (TL)</label><input type="number" value="${h.fiyat}" data-k="fiyat"></div>
      </div>
      <div class="field"><label>Açıklama</label><textarea data-k="aciklama">${escapeHtml(h.aciklama)}</textarea></div>
    `;
    card.querySelectorAll('[data-k]').forEach(inp => {
      inp.oninput = () => {
        h[inp.dataset.k] = inp.dataset.k === 'fiyat' ? Number(inp.value) : inp.value;
      };
    });
    card.querySelector('.btn-remove').onclick = () => {
      data.hizmetler.splice(i, 1);
      renderServices();
    };
    wrap.appendChild(card);
  });
}
document.getElementById('addService').onclick = () => {
  data.hizmetler.push({ ad: 'Yeni Hizmet', fiyat: 0, aciklama: '' });
  renderServices();
};

/* ---------- DJ kadrosu ---------- */
function renderDjs() {
  const wrap = document.getElementById('djList');
  wrap.innerHTML = '';
  data.djKadrosu.forEach((dj, i) => {
    const card = document.createElement('div');
    card.className = 'entry-card';
    card.innerHTML = `
      <div class="entry-top">
        <span class="entry-label">DJ ${i + 1}</span>
        <button class="btn-remove" type="button">Kaldır</button>
      </div>
      <div class="field-row">
        <div class="field"><label>Sahne adı</label><input type="text" value="${escapeAttr(dj.sahneAdi)}" data-k="sahneAdi"></div>
        <div class="field"><label>Unvan / uzmanlık</label><input type="text" value="${escapeAttr(dj.unvan)}" data-k="unvan"></div>
      </div>
      <div class="field"><label>Kısa tanıtım</label><textarea data-k="bio">${escapeHtml(dj.bio)}</textarea></div>
    `;
    card.querySelectorAll('[data-k]').forEach(inp => {
      inp.oninput = () => { dj[inp.dataset.k] = inp.value; };
    });
    card.querySelector('.btn-remove').onclick = () => {
      data.djKadrosu.splice(i, 1);
      renderDjs();
    };
    wrap.appendChild(card);
  });
}
document.getElementById('addDj').onclick = () => {
  data.djKadrosu.push({ sahneAdi: 'Yeni DJ', unvan: '', bio: '' });
  renderDjs();
};

/* ---------- Yardımcılar ---------- */
function escapeHtml(str = '') {
  return str.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
}
function escapeAttr(str = '') {
  return escapeHtml(str).replace(/"/g, '&quot;');
}

/* ---------- Kaydet / İndir ---------- */
function downloadJson() {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'content.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showStatus('content.json indirildi. Şimdi bu dosyayı hosting\'inize yükleyin.', 'ok');
}
document.getElementById('saveBtn').onclick = downloadJson;
document.getElementById('saveBtnBottom').onclick = downloadJson;

/* ---------- İçe aktar ---------- */
document.getElementById('importBtn').onclick = () => document.getElementById('importFile').click();
document.getElementById('importFile').onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      data = JSON.parse(reader.result);
      renderAll();
      showStatus('Dosya içe aktarıldı.', 'ok');
    } catch (err) {
      showStatus('Dosya okunamadı: geçerli bir content.json değil.', 'err');
    }
  };
  reader.readAsText(file);
};

function renderAll() {
  fillSimpleFields();
  renderStats();
  renderEventTags();
  renderServices();
  renderDjs();
}

async function init() {
  try {
    const res = await fetch('content.json', { cache: 'no-store' });
    data = await res.json();
    renderAll();
  } catch (err) {
    showStatus('content.json yüklenemedi. Bu paneli bir web sunucusu üzerinden açtığınızdan emin olun.', 'err');
  }
}
init();
