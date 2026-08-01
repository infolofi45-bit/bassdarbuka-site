// Bassdarbuka — ortak yardımcı fonksiyonlar (index.html, dj.html, admin.html tarafından kullanılır)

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

// Türkçe karakterleri sadeleştirip URL-dostu bir kısaltma (slug) üretir.
// Örn: "İrem" -> "irem", "F.R.K.N-26" -> "f-r-k-n-26"
function slugify(str) {
  const map = { 'ç':'c','Ç':'c','ğ':'g','Ğ':'g','ı':'i','İ':'i','ö':'o','Ö':'o','ş':'s','Ş':'s','ü':'u','Ü':'u' };
  return str
    .split('').map(ch => map[ch] || ch).join('')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function avatarColor(i) {
  return AVATAR_COLORS[i % AVATAR_COLORS.length];
}

async function loadContent() {
  const res = await fetch('content.json', { cache: 'no-store' });
  if (!res.ok) throw new Error('content.json okunamadı');
  return res.json();
}

// Bir DJ kartı/profili için avatar HTML'i üretir: fotoğraf varsa fotoğraf,
// yoksa marka renginde baş harfli rozet.
function avatarHtml(dj) {
  if (dj.foto) {
    return `<img src="${dj.foto}" alt="${dj.sahneAdi}">`;
  }
  return initials(dj.sahneAdi);
}
