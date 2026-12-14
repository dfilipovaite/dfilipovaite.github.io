/* ===== GRAFIKOS PUSLAPIO DARBAI =====
   Kaip pridėti nuotrauką:
   1. Įdėkite ją į aplanką "images".
   2. Atitinkamo skyriaus "works" sąraše pridėkite eilutę:
      { src: 'images/pavadinimas.jpg', en: 'English caption', lt: 'Lietuviškas aprašas' },
   (aprašai neprivalomi, bet eilutės gale turi būti kablelis, išskyrus paskutinę)
   Kol sąrašas tuščias, rodoma "netrukus". */
const sections = [
  {
    id: 'digital',
    title: { en: 'Digital graphics', lt: 'Skaitmeninė grafika' },
    desc:  { en: 'Google Ads, Facebook & Instagram posts', lt: 'Google Ads, Facebook ir Instagram įrašai' },
    works: [
      { src: 'images/DnD_postas.png', en: 'DnD post', lt: 'DnD postas' },
      { src: 'images/gimtadienis_donum.png', en: 'Birthday gift', lt: 'Gimtadienio dovana' },
      { src: 'images/KP_edukacija.png', en: 'Culture Pass education', lt: 'Kultūros paso edukacija' }
    ]
  },
  {
    id: 'print',
    title: { en: 'Print', lt: 'Spauda' },
    desc:  { en: 'Posters, postcards, bookmarks, gift vouchers', lt: 'Plakatai, atvirutės, skirtukai, dovanų kuponai' },
    works: [
    { src: 'images/Plakatas_soul_stone.png', en: 'Plakatas_soul_stone', lt: 'Plakatas_soul_stone' },
    ]
  },
  {
    id: 'packaging',
    title: { en: 'Packaging', lt: 'Pakuotė' },
    desc:  { en: 'Puzzle box', lt: 'Dėlionės dėžutė' },
    works: [
      // { src: 'images/dezute-1.jpg', en: 'Puzzle box', lt: 'Dėlionės dėžutė' },
    ]
  }
];

/* ===== NUO ČIA NIEKO KEISTI NEREIKIA ===== */
(function () {
  const L = document.documentElement.lang === 'lt' ? 'lt' : 'en';
  const root = document.getElementById('sections');
  const index = document.getElementById('gIndex');
  const emptyText = L === 'lt' ? 'Darbai netrukus.' : 'Work coming soon.';

  /* Didesnės nuotraukos langas */
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = '<img alt=""><p></p>';
  document.body.appendChild(box);
  const boxImg = box.querySelector('img');
  const boxCap = box.querySelector('p');

  function openBox(src, cap) {
    boxImg.src = src;
    boxCap.textContent = cap || '';
    box.classList.add('open');
  }
  function closeBox() { box.classList.remove('open'); }
  box.addEventListener('click', closeBox);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBox(); });

  sections.forEach((s, i) => {
    const num = '0' + (i + 1);

    const link = document.createElement('a');
    link.href = '#' + s.id;
    link.textContent = num + ' ' + s.title[L];
    index.appendChild(link);

    const sec = document.createElement('section');
    sec.className = 'g-section';
    sec.id = s.id;
    sec.innerHTML =
      '<div class="g-head"><span class="num">' + num + '</span>' +
      '<h2>' + s.title[L] + '</h2><p>' + s.desc[L] + '</p></div>';

    const grid = document.createElement('div');
    grid.className = 'g-grid';

    if (s.works.length === 0) {
      grid.innerHTML = '<p class="g-empty">' + emptyText + '</p>';
    } else {
      s.works.forEach(w => {
        const cap = w[L] || '';
        const btn = document.createElement('button');
        btn.className = 'g-item';
        btn.type = 'button';
        const img = document.createElement('img');
        img.src = w.src;
        img.alt = cap;
        img.loading = 'lazy';
        img.addEventListener('error', () => {
          const note = document.createElement('p');
          note.className = 'g-empty';
          note.textContent = (L === 'lt' ? 'Nerasta nuotrauka: ' : 'Image not found: ') + w.src;
          btn.replaceWith(note);
        });
        btn.appendChild(img);
        btn.addEventListener('click', () => openBox(w.src, cap));
        grid.appendChild(btn);
      });
    }

    sec.appendChild(grid);
    root.appendChild(sec);
  });
})();