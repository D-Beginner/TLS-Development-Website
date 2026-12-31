/* TLS Development: shared header, footer, contact buttons and language switch.
   Change a phone number, address or opening hours HERE and it updates on every page.
   (pokok-sena.html is separate and does not use this file.) */
const TLS = {
  // Sales WhatsApp numbers. With two or more, visitors are shared between them at random,
  // and each visitor keeps the same person. Add a line to add a number.
  sales: [
    ['60122848211', '012-284 8211'],
    ['60164244211', '016-424 4211'],
    ['60175092506', '017-509 2506'],
  ],
  office: '+6047721211', officeText: '04-772 1211',
  email: 'tlsdevelopmentsb@gmail.com',
  address: 'A-34, Tingkat Satu, Susuran Tandop, Kawasan Perusahaan Tandop Baru, 05400 Alor Setar, Kedah',
  map: 'https://www.google.com/maps/search/?api=1&query=TLS+Development+Sdn+Bhd+Alor+Setar&query_place_id=ChIJq6qqmm5ESzARYk3Rkx2gTt8',
  // Taman Semarak Api (Arunika) houses shown as RESERVED on the site plan. Add or remove a number here.
  reserved: [8, 36, 50, 51, 52, 53, 54, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75],
  hours: ['Ahad hingga Khamis, 9 pagi hingga 6 petang', 'Sunday to Thursday, 9am to 6pm'],
  facebook: 'https://www.facebook.com/tlsdevelopment/', instagram: 'https://www.instagram.com/tls_dev/', tiktok: 'https://www.tiktok.com/@tls.development'
};
(function () {
  let s; try { s = TLS.sales.find(x => x[0] === localStorage.getItem('tls-sales')); } catch (e) {}
  s = s || TLS.sales[Math.floor(Math.random() * TLS.sales.length)];
  try { localStorage.setItem('tls-sales', s[0]); } catch (e) {}
  TLS.whatsapp = s[0]; TLS.whatsappText = s[1];
  // Second number in the contact list: always 016-424 4211 (visitors who already have it see another one beside it)
  TLS.second = TLS.sales.find(x => x[0] === '60164244211' && x !== s) || TLS.sales.find(x => x !== s);
  const FORM = `<form id="borang" class="borang" novalidate>
<div><label for="nama" data-en="Name">Nama</label><div class="joined"><select id="gelaran" name="gelaran" aria-label="Gelaran / Title"><option value="Encik" data-en="Mr">Encik</option><option value="Puan" data-en="Mrs">Puan</option><option value="Cik" data-en="Miss">Cik</option><option value="Tuan Haji" data-en="Haji">Tuan Haji</option><option value="Puan Hajah" data-en="Hajah">Puan Hajah</option><option value="Dr." data-en="Dr.">Dr.</option><option value="Dato’ / Datuk">Dato’ / Datuk</option><option value="Datin">Datin</option></select><input type="text" id="nama" name="nama" autocomplete="name" required></div></div>
<div><label for="telefon" data-en="Phone number">Nombor telefon</label><div class="joined"><span class="pre" aria-hidden="true">+60</span><input type="tel" id="telefon" name="telefon" autocomplete="tel-national" inputmode="tel" placeholder="12-345 6789" required></div></div>
<div><label for="pilih-projek" data-en="Project">Projek</label><select id="pilih-projek" name="projek"><option value="arunika">Taman Semarak Api, Changlun (Arunika Residensi)</option><option value="pokok-sena">Taman Pokok Sena</option><option value="semarak-api-3">Taman Semarak Api III, Changlun</option><option value="sepadu-kangar">Taman Sepadu Kangar, Perlis</option></select></div>
<fieldset><legend data-en="I would like to">Saya mahu</legend>
<label class="opt"><input type="radio" name="tujuan" value="Lawati tapak" checked><span data-en="Visit the site">Lawati tapak</span></label>
<label class="opt"><input type="radio" name="tujuan" value="Tempah unit"><span data-en="Book a unit">Tempah unit</span></label>
<label class="opt"><input type="radio" name="tujuan" value="Tanya harga dan pinjaman"><span data-en="Ask about prices and loans">Tanya harga dan pinjaman</span></label></fieldset>
<label class="opt top0"><input type="checkbox" id="pdpa" required><span data-en="I agree that TLS Development may use my details to contact me, as described in the <a href='privacy-policy.html'>privacy policy</a>.">Saya bersetuju TLS Development menggunakan maklumat saya untuk menghubungi saya, seperti dalam <a href="privacy-policy.html">dasar privasi</a>.</span></label>
<p id="mesej" role="status" hidden></p>
<button class="btn wa" type="submit"><span data-en="Send with WhatsApp">Hantar melalui WhatsApp</span></button>
</form>`;
  const own = document.querySelector('[data-borang]');
  const noForm = document.body.classList.contains('tentang'); // About us ends after the completed projects: no contact section or booking form
  const icon = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.200l-.3-.2-3 .8.8-3-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.8.8-1 1.900-.6 3 .8 2 2.300 3.700 4.200 4.800 1.800.9 2.500 1 3.400.8.6-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.5-.3Z"/></svg>',
    tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" aria-hidden="true"><path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s7-6.500 7-11.500a7 7 0 0 0-14 0C5 14.500 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" aria-hidden="true"><path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>',
    tt: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg>'
  };
  const body = document.body, about = body.dataset.project || '';
  const hello = 'Salam, saya berminat dengan ' + (about || 'rumah TLS Development') + '.';
  const wa = 'https://wa.me/' + TLS.whatsapp + '?text=' + encodeURIComponent(hello);
  const book = '#tempah';
  const t = (bm, en, tag) => `<${tag || 'span'} data-en="${en}">${bm}</${tag || 'span'}>`;
  const page = location.pathname.split('/').pop() || 'index.html';
  const link = (h, bm, en) => `<a href="${h}" data-en="${en}"${h === page ? ' aria-current="page"' : ''}>${bm}</a>`;

  document.getElementById('tls-header').outerHTML = `<header class="top"><div class="wrap">
    <a class="logo" href="index.html"><img src="LOGO/tls-logo-3d.webp" width="480" height="469" alt=""><span class="nama">TLS Development Sdn Bhd</span></a>
    <nav id="nav">${link('index.html', 'Utama', 'Home')}<div class="drop" id="drop"><button type="button" aria-expanded="false">${t('Projek', 'Projects')}</button><div>
      ${t('Kini dijual', 'Now selling', 'b')}<a href="arunika-residency.html">Taman Semarak Api (Changlun)</a>
      ${t('Akan datang', 'Coming soon', 'b')}<a href="pokok-sena.html">Taman Pokok Sena</a><a href="taman-semarak-api-3.html">Taman Semarak Api III</a><a href="taman-sepadu-kangar.html">Taman Sepadu Kangar</a>
      ${t('Dalam pembinaan', 'Ongoing', 'b')}<a href="arunika-residency.html">Taman Semarak Api (Changlun)</a><a href="taman-rotan-indah.html">Taman Rotan Indah</a>
      ${t('Siap', 'Completed', 'b')}<a href="taman-hijirah-jejawi.html">Taman Hijrah</a>${link('about.html#completed', 'Antara projek siap', 'Some of our completed projects')}</div></div>${link('about.html', 'Tentang kami', 'About us')}${link(document.body.classList.contains('tentang') ? 'index.html#hubungi' : '#hubungi', 'Hubungi kami', 'Contact us')}<button class="lang" id="lang" type="button">English</button></nav>
    <button class="menu" id="menu" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu">${icon.menu}</button>
  </div></header>`;

  const list = `<ul>
      <li>${t('Pejabat', 'Office')}<a href="tel:${TLS.office}">${TLS.officeText}</a></li>
      <li>${t('Jualan', 'Sales')}<b>${[[TLS.whatsapp, TLS.whatsappText], TLS.second].map(n => `<a href="tel:+${n[0]}">${n[1]}</a>`).join('<br>')}</b></li>
      <li>${t('E-mel', 'Email')}<a href="mailto:${TLS.email}">${TLS.email}</a></li>
      <li>${t('Waktu pejabat', 'Office hours')}${t(TLS.hours[0], TLS.hours[1], 'b')}</li>
      <li>${t('Alamat', 'Address')}<a href="${TLS.map}" target="_blank" rel="noopener">${TLS.address}</a></li>
      <li>${t('Media sosial', 'Social media')}<div class="social"><a class="btn" href="${TLS.facebook}" target="_blank" rel="noopener">${icon.fb}Facebook</a><a class="btn" href="${TLS.instagram}" target="_blank" rel="noopener">${icon.ig}Instagram</a><a class="btn" href="${TLS.tiktok}" target="_blank" rel="noopener">${icon.tt}TikTok</a></div></li>
    </ul>`;
  if (own) { own.innerHTML = FORM; own.id = 'tempah'; }
  document.getElementById('tls-footer').outerHTML = (noForm ? '' : own ? `<section class="contact" id="hubungi"><div class="wrap split">
    <div>${t('Hubungi kami', 'Contact us', 'h2')}</div>${list}</div></section>` : `<section class="contact form" id="hubungi"><div class="wrap split">
    <div>${t('Pendaftaran', 'Registration', 'h2')}
      <p class="lead" style="margin-top:16px" data-en="Fill in the form here and press the button. WhatsApp opens with your details, and you just press send.">Isi borang di sini dan tekan butang. WhatsApp akan dibuka dengan maklumat anda, anda hanya perlu tekan hantar.</p>
      ${list}</div>
    <div id="tempah">${FORM}</div></div></section>`) + `
  <footer><div class="wrap"><span>© ${new Date().getFullYear()} TLS Development Sdn Bhd (199201001303 / 232807-P)</span>
    <span class="fsoc"><a class="ic" href="${TLS.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon.fb}</a><a class="ic" href="${TLS.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon.ig}</a><a class="ic" href="${TLS.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${icon.tt}</a><a href="privacy-policy.html">${t('Dasar privasi', 'Privacy policy')}</a></span></div></footer>
  <a class="btn wa float" href="${wa}" target="_blank" rel="noopener">${icon.wa} WhatsApp</a>
  <div class="bar"><a href="tel:+${TLS.whatsapp}">${icon.tel}${t('Telefon', 'Call')}</a><a class="wa" href="${wa}" target="_blank" rel="noopener">${icon.wa}WhatsApp</a>${noForm ? `<a href="${TLS.map}" target="_blank" rel="noopener">${icon.pin}${t('Peta', 'Map')}</a>` : `<a href="${book}">${icon.cal}${t('Daftar', 'Register')}</a>`}</div>`;

  const legal = document.getElementById('maklumat-pemajuan');
  if (legal) document.querySelector('footer').before(legal);
  document.querySelectorAll('a[data-tel]').forEach(a => { a.href = 'tel:+' + TLS.whatsapp; });
  document.querySelectorAll('a[data-wa]').forEach(a => { a.href = wa; a.insertAdjacentHTML('afterbegin', icon.wa); });

  // Language: the page is written in Malay; data-en holds the English text.
  const els = [...document.querySelectorAll('[data-en]')], btn = document.getElementById('lang');
  els.forEach(e => { e.dataset.bm = e.innerHTML; });
  const title = document.title, titleEn = body.dataset.titleEn || title;
  let lang = 'bm';
  function set(l) {
    lang = l; els.forEach(e => { e.innerHTML = l === 'en' ? e.dataset.en : e.dataset.bm; });
    document.documentElement.lang = l === 'en' ? 'en' : 'ms'; document.title = l === 'en' ? titleEn : title;
    btn.textContent = l === 'en' ? 'Bahasa Melayu' : 'English';
    try { localStorage.setItem('tls-bahasa', l); } catch (e) {}
  }
  let saved; try { saved = localStorage.getItem('tls-bahasa'); } catch (e) {}
  if (saved === 'en') set('en');
  btn.addEventListener('click', () => set(lang === 'en' ? 'bm' : 'en'));

  const nav = document.getElementById('nav'), menu = document.getElementById('menu');
  const open = o => { nav.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); };
  menu.addEventListener('click', () => open(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) open(false); });
  const drop = document.getElementById('drop'), db = drop.querySelector('button');
  const show = o => { drop.classList.toggle('open', o); db.setAttribute('aria-expanded', o); };
  db.addEventListener('click', () => show(!drop.classList.contains('open')));
  document.addEventListener('click', e => { if (!drop.contains(e.target) || e.target.closest('a')) show(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { open(false); show(false); } });
  // Booking form (every page except About us): checks the answers, then opens WhatsApp with them filled in.
  if (!noForm) {
    const f = document.getElementById('borang'), m = document.getElementById('mesej'), p = f.projek;
    const pick = new URLSearchParams(location.search).get('projek') || body.dataset.book;
    if ([...p.options].some(o => o.value === pick)) p.value = pick;
    // Taman Semarak Api III is not open for booking yet: hide "Book a unit" while it is selected
    const unit = f.querySelector('[value="Tempah unit"]');
    const soon = () => { const no = p.value === 'semarak-api-3'; unit.closest('label').style.display = no ? 'none' : ''; if (no && unit.checked) f.tujuan[0].checked = true; };
    p.addEventListener('change', soon); soon();
    const en = () => document.documentElement.lang === 'en';
    const say = (html, ok) => { m.hidden = false; m.className = ok ? 'ok' : ''; m.style.color = ok ? '' : '#a3231c'; m.innerHTML = html; };
    // 012-345 6789, 12 345 6789 and +60 12... all become +60 12-345 6789
    const phone = v => {
      const d = v.replace(/\D/g, '').replace(/^0*60/, '').replace(/^0+/, '');
      if (d.length < 8 || d.length > 10) return '';
      const n = d[0] === '1' ? 2 : 1;
      return '+60 ' + d.slice(0, n) + '-' + d.slice(n, -4) + ' ' + d.slice(-4);
    };
    f.telefon.addEventListener('blur', () => { const t = phone(f.telefon.value); if (t) f.telefon.value = t.slice(4); });
    f.addEventListener('submit', e => {
      e.preventDefault();
      const nama = f.nama.value.trim(), tel = phone(f.telefon.value);
      if (!nama) { say(en() ? 'Please enter your name.' : 'Sila isi nama anda.'); return f.nama.focus(); }
      if (!tel) { say(en() ? 'Please enter a full phone number, for example 12-345 6789.' : 'Sila isi nombor telefon penuh, contohnya 12-345 6789.'); return f.telefon.focus(); }
      if (!f.pdpa.checked) { say(en() ? 'Please tick the box so we may contact you.' : 'Sila tandakan kotak persetujuan supaya kami boleh menghubungi anda.'); return f.pdpa.focus(); }
      const text = 'Salam, saya ingin mendaftar.\n\nNama: ' + f.gelaran.value + ' ' + nama + '\nTelefon: ' + tel + '\nProjek: ' + p.options[p.selectedIndex].text + '\nSaya mahu: ' + f.tujuan.value;
      const url = 'https://wa.me/' + TLS.whatsapp + '?text=' + encodeURIComponent(text);
      say((en() ? 'WhatsApp is opening. Press send there so we receive your request. ' : 'WhatsApp sedang dibuka. Tekan hantar di sana supaya kami menerima permintaan anda. ') + '<a target="_blank" rel="noopener" href="' + url + '">' + (en() ? 'Open WhatsApp again' : 'Buka WhatsApp sekali lagi') + '</a>', true);
      window.open(url, '_blank', 'noopener');
    });
    document.querySelectorAll('[data-projek]').forEach(a => a.addEventListener('click', () => { p.value = a.dataset.projek; soon(); }));
  }

  // Arunika 3D tour: plays inside the page. It starts loading quietly when the visitor gets near, and shows when the picture is pressed.
  const tour = document.getElementById('tour');
  if (tour) {
    const pic = tour.querySelector('a'); let f;
    const load = () => {
      if (f) return;
      f = document.createElement('iframe');
      f.src = pic.href; f.title = 'Lawatan 3D Arunika Residensi'; f.allow = 'fullscreen; accelerometer; gyroscope'; f.allowFullscreen = true; f.tabIndex = -1;
      tour.append(f);
    };
    if (!(navigator.connection && navigator.connection.saveData)) new IntersectionObserver((s, o) => { if (s.some(x => x.isIntersecting)) { o.disconnect(); load(); } }, { rootMargin: '200px' }).observe(tour);
    pic.addEventListener('click', e => { e.preventDefault(); load(); pic.remove(); tour.classList.add('on'); f.tabIndex = 0; f.focus({ preventScroll: true }); });
  }

  // Arunika site plan: press a house, or choose its number, to ask about it on WhatsApp.
  const sp = document.getElementById('sp');
  if (sp) {
    const pick = document.getElementById('lot'), info = document.getElementById('lotinfo');
    const nums = [...sp.querySelectorAll('.nums text')], held = n => TLS.reserved.includes(+n);
    TLS.reserved.forEach(n => { sp.querySelector(`.lot[data-n="${n}"]`).classList.add('x'); nums.find(x => x.textContent === String(n)).classList.add('nx'); });
    document.getElementById('nx').textContent = TLS.reserved.length;
    const names = () => [...pick.options].forEach(o => { if (held(o.value)) o.textContent = o.value + (lang === 'en' ? ' (reserved)' : ' (telah direzab)'); });
    [...pick.options].forEach(o => { o.value = o.value === '–' ? '' : o.value; }); names();
    const show = n => {
      sp.querySelectorAll('.on').forEach(x => x.classList.remove('on')); info.innerHTML = ''; pick.value = n || '';
      if (!n) return;
      const l = sp.querySelector(`.lot[data-n="${n}"]`), teres = l.classList.contains('t');
      l.classList.add('on'); l.parentNode.append(l); nums.find(x => x.textContent === String(n)).classList.add('on');
      const msg = `Salam, saya berminat dengan Taman Semarak Api, Changlun (Arunika Residensi), rumah nombor ${n} pada pelan tapak (${teres ? 'teres' : 'berkembar'}). Adakah unit ini masih ada?`;
      if (held(n)) info.innerHTML = `<h3>${t('Nombor', 'Number')} ${n} <span class="held">${t('Telah direzab', 'Reserved')}</span></h3><p>${t('Rumah ini telah direzab. Pilih nombor lain pada pelan, atau tanya kami tentang rumah yang masih ada.', 'This house is reserved. Choose another number on the plan, or ask us which houses are still available.')}</p><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/${TLS.whatsapp}?text=${encodeURIComponent('Salam, saya berminat dengan Taman Semarak Api, Changlun (Arunika Residensi). Rumah nombor ' + n + ' telah direzab. Rumah mana yang masih ada?')}">${icon.wa}${t('Tanya rumah lain', 'Ask about other houses')}</a>`;
      else info.innerHTML = `<h3>${t('Nombor', 'Number')} ${n}</h3><p>${teres ? t('Rumah teres setingkat, dari RM288,000', 'Single-storey terrace, from RM288,000') : t('Rumah berkembar setingkat, dari RM388,000', 'Single-storey semi-detached, from RM388,000')}</p><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/${TLS.whatsapp}?text=${encodeURIComponent(msg)}">${icon.wa}${t('Tanya rumah ini', 'Ask about this house')}</a>`;
      if (lang === 'en') info.querySelectorAll('[data-en]').forEach(e => { e.dataset.bm = e.innerHTML; e.innerHTML = e.dataset.en; });
    };
    sp.addEventListener('click', e => { const l = e.target.closest('.lot'); if (!l) return; show(l.dataset.n); if (innerWidth <= 900) info.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
    pick.addEventListener('change', () => show(pick.value));
    btn.addEventListener('click', () => { names(); show(pick.value); });
    document.querySelectorAll('.key button').forEach(b => b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      document.querySelectorAll('.key button').forEach(x => x.setAttribute('aria-pressed', x === b && on));
      sp.setAttribute('class', on ? b.dataset.k : '');
    }));
  }

  // Home page film: a pause button, and it stays still for people who prefer less movement.
  const film = document.querySelector('#film video'), pause = document.getElementById('pause');
  if (film) {
    const label = () => { const s = pause.firstElementChild; s.dataset.bm = film.paused ? 'Main video' : 'Hentikan video'; s.dataset.en = film.paused ? 'Play video' : 'Pause video'; s.innerHTML = s.dataset[lang]; };
    film.addEventListener('play', label); film.addEventListener('pause', label);
    pause.addEventListener('click', () => { film.paused ? film.play() : film.pause(); });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { film.removeAttribute('autoplay'); film.pause(); }
  }
  if (location.hash) { const h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView(); }
})();
