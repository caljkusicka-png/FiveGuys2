// ---------- podaci ----------
const TREES = [
  { id: 3,  name: 'Mare',       region: 'Dalmacija', place: 'Brač, Postira',       sort: 'Oblica',     age: 120, price: 59, yieldKg: 19, opg: 'OPG Jurić',    story: 'Raste uz suhozid koji je obitelj podigla prije tri generacije.' },
  { id: 9,  name: 'Bura',       region: 'Kvarner',   place: 'Krk, Vrbnik',         sort: 'Drobnica',   age: 60,  price: 45, yieldKg: 13, opg: 'OPG Žgaljić',  story: 'Stoji na rubu maslinika i prva osjeti buru s Velebita.' },
  { id: 14, name: 'Kamenka',    region: 'Kvarner',   place: 'Cres, Lubenice',      sort: 'Slivnjača',  age: 150, price: 65, yieldKg: 23, opg: 'OPG Muškardin', story: 'Korijenje joj se probilo kroz kamenjar iznad mora.' },
  { id: 21, name: 'Lučica',     region: 'Dalmacija', place: 'Šolta, Grohote',      sort: 'Levantinka', age: 35,  price: 39, yieldKg: 9,  opg: 'OPG Burić',    story: 'Mlada maslina na samom ulazu u obiteljski maslinik.' },
  { id: 27, name: 'Terra',      region: 'Istra',     place: 'Vodnjan',             sort: 'Buža',       age: 90,  price: 59, yieldKg: 20, opg: 'OPG Belci',    story: 'Duboko je ukorijenjena u crvenoj istarskoj zemlji.' },
  { id: 33, name: 'Sunčica',    region: 'Istra',     place: 'Bale',                sort: 'Istarska bjelica', age: 45, price: 49, yieldKg: 14, opg: 'OPG Belci', story: 'Najsunčaniji kut maslinika, prva sazrijeva svake jeseni.' },
  { id: 40, name: 'Stara Dama', region: 'Dalmacija', place: 'Korčula, Vela Luka',  sort: 'Lastovka',   age: 400, price: 79, yieldKg: 27, opg: 'OPG Prižmić',  story: 'Najstarije stablo u ponudi — krošnja joj se širi nad cijelim suhozidom.' },
  { id: 46, name: 'Galeb',      region: 'Dalmacija', place: 'Hvar, Stari Grad',    sort: 'Oblica',     age: 70,  price: 55, yieldKg: 17, opg: 'OPG Jurić',    story: 'S njezinih grana vidi se cijelo Starogradsko polje.' },
  { id: 52, name: 'Lunara',       region: 'Kvarner',   place: 'Lun, Pag',             sort: 'Oblica',           age: 1600, price: 85, yieldKg: 28, opg: 'OPG Palčić',  story: 'Stara maslina iz lunjskog maslinika, oblikovana vjetrom i kamenitim tlom.' },
  { id: 53, name: 'Tisućljetna',  region: 'Kvarner',   place: 'Lun, Pag',             sort: 'Drobnica',         age: 2000, price: 89, yieldKg: 30, opg: 'OPG Palčić',  story: 'Impresivno deblo čuva priču o dugoj tradiciji maslinarstva na Pagu.' },
  { id: 54, name: 'Morska Straža',region: 'Kvarner',   place: 'Lun, Pag',             sort: 'Slivnjača',        age: 180,  price: 59, yieldKg: 19, opg: 'OPG Palčić',  story: 'Raste na rubu maslinika, izložena suncu i buri s otvorenog mora.' },
  { id: 55, name: 'Srebrni List', region: 'Kvarner',   place: 'Lun, Pag',             sort: 'Oblica',           age: 95,   price: 49, yieldKg: 15, opg: 'OPG Palčić',  story: 'Srebrnasta krošnja posebno se ističe u kasnopopodnevnom svjetlu.' },
  { id: 56, name: 'Mali Knez',    region: 'Kvarner',   place: 'Lun, Pag',             sort: 'Levantinka',       age: 70,   price: 45, yieldKg: 13, opg: 'OPG Palčić',  story: 'Kompaktno stablo s pravilnom krošnjom, ušuškano među suhozidima.' },
  { id: 57, name: 'Čvorak',       region: 'Kvarner',   place: 'Lun, Pag',             sort: 'Drobnica',         age: 130,  price: 55, yieldKg: 17, opg: 'OPG Palčić',  story: 'Gusta krošnja pruža zaklon pticama koje se vraćaju u maslinik.' },
  { id: 58, name: 'Kamena',       region: 'Kvarner',   place: 'Lun, Pag',             sort: 'Istarska bjelica', age: 240,  price: 65, yieldKg: 21, opg: 'OPG Palčić',  story: 'Korijen joj se čvrsto drži za kamenjar iznad paške obale.' },
  { id: 59, name: 'Zlatica',      region: 'Kvarner',   place: 'Lun, Pag',             sort: 'Buža',             age: 110,  price: 49, yieldKg: 16, opg: 'OPG Palčić',  story: 'U jesen se plodovi zlatno presijavaju među tamnozelenim listovima.' },
  { id: 60, name: 'Vjetrovka',    region: 'Kvarner',   place: 'Lun, Pag',             sort: 'Plominka',         age: 320,  price: 69, yieldKg: 23, opg: 'OPG Palčić',  story: 'Stara krošnja oblikovana je godinama bure i posolicom.' },
  { id: 61, name: 'Maslina iz Kaštela', region: 'Dalmacija', place: 'Kaštela',       sort: 'Oblica',           age: 150,  price: 65, yieldKg: 20, opg: 'OPG Burić',   story: 'Dalmatinsko stablo snažnog debla, uz koje se njeguje tradicija maslinarstva.' },
  { id: 62, name: 'Peliška',      region: 'Dalmacija', place: 'Pelješka Duba',        sort: 'Lastovka',         age: 85,   price: 49, yieldKg: 15, opg: 'OPG Prižmić', story: 'Raste na sunčanim padinama Pelješca, u krajoliku suhozida i mora.' },
  { id: 63, name: 'Lunjski Čuvar',region: 'Kvarner',   place: 'Lun, Pag',             sort: 'Rošinjola',        age: 500,  price: 75, yieldKg: 25, opg: 'OPG Palčić',  story: 'Široka krošnja čuva hlad u jednom od najstarijih maslinika na Jadranu.' },
];

const STAGES = [
  { month: 'Rezervacija', title: 'Rezervacija potvrđena', note: 'Transakcija je potvrđena na Sepoliji.' },
  { month: 'Ožujak',      title: 'Rezidba',         note: 'Krošnja je prorijeđena da sunce i zrak dođu do svake grane.' },
  { month: 'Svibanj',     title: 'Cvatnja',         note: 'Na granama su se pojavili sitni bijeli cvjetovi.' },
  { month: 'Srpanj',      title: 'Razvoj ploda',    note: 'Plodovi su zeleni i rastu. OPG prati vlagu tla i zdravlje stabla.' },
  { month: 'Rujan',       title: 'Dozrijevanje',    note: 'Masline mijenjaju boju iz zelene u ljubičastu.' },
  { month: 'Studeni',     title: 'Berba i prerada', note: 'Ručna berba i odvojena hladna prerada u uljari.' },
];

const STORAGE_KEY = 'maslinik-demo-v1';

// ---------- stanje ----------
let adoptions = load();
let filters = { region: '', season: 2027, sort: '' };
let cart = [];
const HARVEST_DISCOUNT_PERCENT = 10;
const OIL_LITRES_PER_KG = 0.14;
const estimatedOilLitres = tree => tree.yieldKg * OIL_LITRES_PER_KG;

function load() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; }
}
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(adoptions)); } catch {}
  updateCount();
}
const isTaken = (treeId, season) => adoptions.some(a => a.treeId === treeId && a.season === season);
const treeById = id => TREES.find(t => t.id === id);
const pad = n => String(n).padStart(3, '0');
const fmt = (n, d = 1) => n.toLocaleString('hr-HR', { minimumFractionDigits: d, maximumFractionDigits: d });
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// jednostavan deterministički "hash" za ID certifikata
function hash(str) {
  let out = '';
  for (let round = 0; round < 5; round++) {
    let h = 2166136261 ^ round;
    for (const ch of str) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
    out += (h >>> 0).toString(16).padStart(8, '0');
  }
  return '0x' + out;
}

// ---------- SVG ilustracije stabla ----------
function rand(seed) {
  let s = seed * 9301 + 49297;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}
function treeShape(seed, x, ground, scale = 1) {
  const r = rand(seed);
  const h = (70 + r() * 30) * scale;
  const lean = (r() - .5) * 18 * scale;
  let leaves = '';
  const n = 9 + Math.floor(r() * 5);
  for (let i = 0; i < n; i++) {
    const cx = x + lean + (r() - .5) * 90 * scale;
    const cy = ground - h + (r() - .3) * 38 * scale;
    const rx = (20 + r() * 18) * scale, ry = (13 + r() * 9) * scale;
    const shade = ['#5d6b39', '#6f7d45', '#7f8c55', '#8b9a62', '#4f5d30'][Math.floor(r() * 5)];
    leaves += `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${shade}" opacity=".92"/>`;
  }
  let olives = '';
  for (let i = 0; i < 6; i++) {
    olives += `<circle cx="${(x + lean + (r() - .5) * 70 * scale).toFixed(1)}" cy="${(ground - h + (r() - .2) * 30 * scale).toFixed(1)}" r="${2.6 * scale}" fill="#3b2a3f" opacity=".7"/>`;
  }
  const trunk = `<path d="M${x - 7 * scale} ${ground} C ${x - 4 * scale} ${ground - h * .4}, ${x + lean - 10 * scale} ${ground - h * .6}, ${x + lean} ${ground - h + 10 * scale}
                 M${x + 6 * scale} ${ground} C ${x + 8 * scale} ${ground - h * .45}, ${x + lean + 14 * scale} ${ground - h * .6}, ${x + lean + 18 * scale} ${ground - h + 18 * scale}"
                 stroke="#6b5640" stroke-width="${9 * scale}" fill="none" stroke-linecap="round"/>`;
  return trunk + leaves + olives;
}
function treeScene(tree) {
  const photo = treePhoto(tree);
  return `<div class="card-image" role="img" aria-label="Maslinik u blizini mjesta ${esc(tree.place)}" style="background-image:url('${photo.url}')">
    <span class="card-status">${isTaken(tree.id, filters.season) ? 'Rezervirana' : 'Dostupna'}</span>
    <span class="card-id">#${pad(tree.id)}</span>
    <a class="photo-credit" href="${photo.source}" target="_blank" rel="noopener">Izvor fotografije ↗</a>
  </div>`;
}

function treePhoto(tree) {
  const photos = {
    3: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Maslinik%2CPeli%C5%A1ka_Duba000884.JPG/960px-Maslinik%2CPeli%C5%A1ka_Duba000884.JPG',
      source: 'https://commons.wikimedia.org/wiki/File:Maslinik,Peli%C5%A1ka_Duba000884.JPG',
    },
    9: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Old_olive_grove_-_Flickr_-_darko149.jpg/960px-Old_olive_grove_-_Flickr_-_darko149.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Old_olive_grove_-_Flickr_-_darko149.jpg',
    },
    14: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Grabrova%2C_Mo%C5%A1%C4%8Denice_Olive_grove_garden_-_panoramio.jpg/960px-Grabrova%2C_Mo%C5%A1%C4%8Denice_Olive_grove_garden_-_panoramio.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Grabrova,_Mo%C5%A1%C4%8Denice_Olive_grove_garden_-_panoramio.jpg',
    },
    21: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Maslinik%2CPeli%C5%A1ka_Duba00885.JPG/960px-Maslinik%2CPeli%C5%A1ka_Duba00885.JPG',
      source: 'https://commons.wikimedia.org/wiki/File:Maslinik,Peli%C5%A1ka_Duba00885.JPG',
    },
    27: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Pore%C4%8D%2C_Olivenhain.JPG/960px-Pore%C4%8D%2C_Olivenhain.JPG',
      source: 'https://commons.wikimedia.org/wiki/File:Pore%C4%8D,_Olivenhain.JPG',
    },
    33: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Olive_grove_%2828719935406%29.jpg/960px-Olive_grove_%2828719935406%29.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Olive_grove_(28719935406).jpg',
    },
    40: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Maslinik.jpg/960px-Maslinik.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Maslinik.jpg',
    },
    46: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Olive_grove_%2828920833015%29.jpg/960px-Olive_grove_%2828920833015%29.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Olive_grove_(28920833015).jpg',
    },
    52: {
      url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Olive_tree_%28Olea_europaea%29_branch_with_immature_olives%2C_Pra%C3%A7a_Jo%C3%A3o_do_Rio%2C_Lisbon%2C_Portugal_julesvernex2.jpg/960px-Olive_tree_%28Olea_europaea%29_branch_with_immature_olives%2C_Pra%C3%A7a_Jo%C3%A3o_do_Rio%2C_Lisbon%2C_Portugal_julesvernex2.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Olive_tree_(Olea_europaea)_branch_with_immature_olives,_Pra%C3%A7a_Jo%C3%A3o_do_Rio,_Lisbon,_Portugal_julesvernex2.jpg',
    },
    53: {
      url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Ancient_olive_tree_of_Vouves_closeup.jpg/960px-Ancient_olive_tree_of_Vouves_closeup.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Ancient_olive_tree_of_Vouves_closeup.jpg',
    },
    54: {
      url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Parakoila_Lesvos_autumn_landscape.jpg/960px-Parakoila_Lesvos_autumn_landscape.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Parakoila_Lesvos_autumn_landscape.jpg',
    },
    55: {
      url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Ancient_olive_tree_with_a_twisted_trunk%2C_Palma_de_Mallorca_%28IMG_2641%29.jpg/960px-Ancient_olive_tree_with_a_twisted_trunk%2C_Palma_de_Mallorca_%28IMG_2641%29.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Ancient_olive_tree_with_a_twisted_trunk,_Palma_de_Mallorca_(IMG_2641).jpg',
    },
    56: {
      url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Olivares_de_Morata_de_Taju%C3%B1a_y_valle_del_Jarama.jpg/960px-Olivares_de_Morata_de_Taju%C3%B1a_y_valle_del_Jarama.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Olivares_de_Morata_de_Taju%C3%B1a_y_valle_del_Jarama.jpg',
    },
    57: {
      url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Kreta_%28GR%29%2C_Asomatos%2C_Berge_und_K%C3%BCste_--_2023_--_8390.jpg/960px-Kreta_%28GR%29%2C_Asomatos%2C_Berge_und_K%C3%BCste_--_2023_--_8390.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Kreta_(GR),_Asomatos,_Berge_und_K%C3%BCste_--_2023_--_8390.jpg',
    },
    58: {
      url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Olive_picking-morocco-tawnat-azour.jpg/960px-Olive_picking-morocco-tawnat-azour.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Olive_picking-morocco-tawnat-azour.jpg',
    },
    59: {
      url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Ostuni_olive_grove_SS379-3339.jpg/960px-Ostuni_olive_grove_SS379-3339.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Ostuni_olive_grove_SS379-3339.jpg',
    },
    60: {
      url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Israel_Olive_Picking_%288157005209%29.jpg/960px-Israel_Olive_Picking_%288157005209%29.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Israel_Olive_Picking_(8157005209).jpg',
    },
    61: {
      url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Olive_harvesting.jpg/960px-Olive_harvesting.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Olive_harvesting.jpg',
    },
    62: {
      url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Olives_of_Gethsemane.jpg/960px-Olives_of_Gethsemane.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Olives_of_Gethsemane.jpg',
    },
    63: {
      url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Korfu_%28GR%29%2C_Agii_Douli%2C_Olivenhain_--_2018_--_1284-8.jpg/960px-Korfu_%28GR%29%2C_Agii_Douli%2C_Olivenhain_--_2018_--_1284-8.jpg',
      source: 'https://commons.wikimedia.org/wiki/File:Korfu_(GR),_Agii_Douli,_Olivenhain_--_2018_--_1284-8.jpg',
    },
  };
  return photos[tree.id];
}

let revealObserver = null;

function observeRevealElements(root = document) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('reveal-enabled');
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });
  }

  root.querySelectorAll('[data-reveal]:not([data-reveal-observed])').forEach(element => {
    element.dataset.revealObserved = 'true';
    revealObserver.observe(element);
  });
}

// ---------- prikaz ----------
function showView(name) {
  document.querySelectorAll('.view').forEach(v => v.hidden = v.id !== name);
  document.querySelectorAll('.nav [data-view]').forEach(link => link.classList.remove('nav-active'));
  if (name === 'pocetna') document.querySelector('.nav [href="#"]').classList.add('nav-active');
  if (name === 'moje') renderMine();
}

function renderGrid() {
  let list = TREES.filter(t => !filters.region || t.region === filters.region);
  if (filters.sort === 'cijena') list = [...list].sort((a, b) => a.price - b.price);
  if (filters.sort === 'starost') list = [...list].sort((a, b) => b.age - a.age);
  const grid = document.getElementById('grid');
  if (!list.length) {
    grid.innerHTML = '<p class="empty">Nema stabala za odabrane filtere.</p>';
    renderCartSummary();
    return;
  }
  grid.innerHTML = list.map(t => {
    const taken = isTaken(t.id, filters.season);
    const selected = cart.includes(t.id);
    return `<article class="card" data-reveal>
      ${treeScene(t)}
      <div class="card-body">
        <h3>${t.name}</h3>
        <p class="place">${t.place} · ${t.sort}</p>
        <p class="story">${t.story}</p>
        <div class="card-foot">
          <div class="price-info">
            <span class="price">${t.price} € / sezona</span>
            <span class="oil-estimate">≈ ${fmt(estimatedOilLitres(t))} L ulja</span>
          </div>
          <div class="card-actions">
            <button class="btn btn-small" data-open="${t.id}">Upoznaj</button>
            <button class="btn btn-small cart-toggle" data-cart-toggle="${t.id}" aria-label="${selected ? 'Ukloni' : 'Dodaj'} ${esc(t.name)} ${selected ? 'iz' : 'u'} košarice" aria-pressed="${selected}" ${taken && !selected ? 'disabled' : ''}>${selected ? 'Ukloni' : 'Dodaj'}</button>
          </div>
        </div>
      </div>
    </article>`;
  }).join('');
  renderCartSummary();
  observeRevealElements(grid);
}

function renderCartSummary() {
  const summary = document.getElementById('cartSummary');
  if (!summary) return;
  const trees = cart.map(treeById).filter(Boolean);
  if (!trees.length) {
    summary.hidden = true;
    summary.innerHTML = '';
    return;
  }
  const total = trees.reduce((sum, tree) => sum + tree.price, 0);
  const totalOil = trees.reduce((sum, tree) => sum + estimatedOilLitres(tree), 0);
  const count = trees.length;
  const countLabel = count === 1 ? 'stablo' : count < 5 ? 'stabla' : 'stabala';
  summary.innerHTML = `
    <div class="cart-summary-info">
      <strong>Košarica: ${count} ${countLabel}</strong>
      <span>Informativno ukupno: ${fmt(total, 2)} € / sezona</span>
      <span>Procjena ulja: oko ${fmt(totalOil)} L ukupno</span>
    </div>
    <div class="cart-summary-actions">
      <button class="btn btn-small" type="button" data-cart-checkout>Nastavi na potvrdu</button>
      <button class="btn btn-small btn-line" type="button" data-cart-clear>Isprazni</button>
    </div>`;
  summary.hidden = false;
}

function openTree(id) {
  const t = treeById(id);
  const season = filters.season;
  const taken = isTaken(t.id, season);
  const photo = treePhoto(t);
  const body = document.getElementById('modalBody');
  body.innerHTML = `
    <div class="modal-art" role="img" aria-label="Maslinik u blizini mjesta ${esc(t.place)}" style="background-image:url('${photo.url}')">
      <a class="photo-credit" href="${photo.source}" target="_blank" rel="noopener">Izvor fotografije ↗</a>
      <button class="modal-close" data-close aria-label="Zatvori">×</button>
    </div>
    <div class="modal-in">
      <p class="eyebrow">Stablo #${pad(t.id)} · ${t.opg}</p>
      <h2>${t.name}</h2>
      <p>${t.story}</p>
      <div class="facts">
        <div><b>Lokacija</b>${t.place}</div>
        <div><b>Sorta</b>${t.sort}</div>
        <div><b>Starost</b>~${t.age} god.</div>
        <div><b>Urod / procjena ulja</b>${t.yieldKg - 4}–${t.yieldKg + 4} kg · ≈ ${fmt(estimatedOilLitres(t))} L</div>
      </div>
      <ul class="includes">
        <li>Uz svako stablo prikazani su njegova lokacija, sorta i OPG.</li>
        <li>U ponudu je uključeno ulje iz uroda; količina ovisi o stvarnom urodu i nije unaprijed zajamčena.</li>
        <li>Masline se uzgajaju bez prskanja.</li>
        <li>Možeš dogovoriti posjet masliniku i sudjelovati u berbi uz 10% popusta.</li>
      </ul>
      <p class="notice">Cijena od ${t.price} € po sezoni je informativna. MetaMask trenutačno šalje samo 0,001 testnog ETH-a na Sepoliji, bez novčane vrijednosti; ne naplaćuje prikazani iznos u eurima.</p>
      ${taken
        ? `<p class="notice">Ova maslina je već rezervirana za sezonu ${season}. Odaberi drugu sezonu ili drugo stablo.</p>
           <div class="actions"><button class="btn btn-line" data-close>Natrag na katalog</button></div>`
        : `<form id="adoptForm">
            <div class="form-grid">
              <label>Ime i prezime<input name="name" required autocomplete="name" placeholder="npr. Ana Horvat"></label>
              <label>E-mail<input name="email" type="email" required autocomplete="email" placeholder="ana@primjer.hr"></label>
              <label class="full">Adresa za dostavu ulja <span class="muted">(neobavezno)</span><input name="address" autocomplete="street-address"></label>
              <label>Sezona<select name="season"><option ${season === 2027 ? 'selected' : ''}>2027</option><option ${season === 2028 ? 'selected' : ''}>2028</option></select></label>
            </div>
            <label class="harvest-option"><input name="harvest" type="checkbox"> Sudjelovat ću u berbi — popust 10%</label>
            <p class="price-summary" data-price-total></p>
            <p class="notice" data-cart-availability hidden></p>
            <p class="payment-recipient">Primatelj probne uplate: <code>0x9C664c590b4ab04f93a08E7fC717625bF065772b</code></p>
            <p id="formNotice" class="notice" aria-live="polite" hidden></p>
            <div class="actions">
              <button class="btn btn-gold" type="submit">Potvrdi uplatu · MetaMask</button>
              <button class="btn btn-line" type="button" data-close>Odustani</button>
            </div>
          </form>`}
    </div>`;
  const modal = document.getElementById('treeModal');
  modal.showModal();

  const form = document.getElementById('adoptForm');
  if (form) bindCheckoutForm(form, [t.id], modal);
}

function openCart() {
  const trees = cart.map(treeById).filter(Boolean);
  if (!trees.length) {
    toast('Košarica je prazna.');
    return;
  }
  const count = trees.length;
  const countLabel = count === 1 ? 'stablo' : count < 5 ? 'stabla' : 'stabala';
  const total = trees.reduce((sum, tree) => sum + tree.price, 0);
  const totalOil = trees.reduce((sum, tree) => sum + estimatedOilLitres(tree), 0);
  const season = filters.season;
  const body = document.getElementById('modalBody');
  body.innerHTML = `
    <div class="modal-in">
      <button class="modal-close" data-close aria-label="Zatvori">×</button>
      <p class="eyebrow">Odabrana stabla</p>
      <h2>Košarica · ${count} ${countLabel}</h2>
      <ul class="cart-checkout-list">
        ${trees.map(tree => `<li><span>${esc(tree.name)} · ≈ ${fmt(estimatedOilLitres(tree))} L · ${tree.price} €</span><button type="button" data-cart-remove="${tree.id}" aria-label="Ukloni ${esc(tree.name)}">Ukloni</button></li>`).join('')}
      </ul>
      <p class="price-summary">Okvirna procjena za odabrana stabla: oko ${fmt(totalOil)} L ulja ukupno.</p>
      <p class="notice">Cijene u eurima su informativne. MetaMask trenutačno šalje samo probni iznos od 0,001 testnog ETH-a po stablu na Sepoliji; ne naplaćuje se ukupna cijena u eurima.</p>
      <form id="adoptForm">
        <div class="form-grid">
          <label>Ime i prezime<input name="name" required autocomplete="name" placeholder="npr. Ana Horvat"></label>
          <label>E-mail<input name="email" type="email" required autocomplete="email" placeholder="ana@primjer.hr"></label>
          <label class="full">Adresa za dostavu ulja <span class="muted">(neobavezno)</span><input name="address" autocomplete="street-address"></label>
          <label>Sezona<select name="season"><option ${season === 2027 ? 'selected' : ''}>2027</option><option ${season === 2028 ? 'selected' : ''}>2028</option></select></label>
        </div>
        <label class="harvest-option"><input name="harvest" type="checkbox"> Sudjelovat ću u berbi — popust 10%</label>
        <p class="price-summary" data-price-total></p>
        <p class="notice" data-cart-availability hidden></p>
        <p class="payment-recipient">Primatelj probne uplate: <code>0x9C664c590b4ab04f93a08E7fC717625bF065772b</code></p>
        <p id="formNotice" class="notice" aria-live="polite" hidden></p>
        <div class="actions">
          <button class="btn btn-gold" type="submit">Potvrdi sva stabla · MetaMask</button>
          <button class="btn btn-line" type="button" data-close>Natrag</button>
        </div>
      </form>
    </div>`;
  const modal = document.getElementById('treeModal');
  modal.showModal();
  const form = document.getElementById('adoptForm');
  bindCheckoutForm(form, trees.map(tree => tree.id), modal);
}

function bindCheckoutForm(form, treeIds, modal) {
  const ids = [...new Set(treeIds)];
  const total = ids.reduce((sum, id) => sum + (treeById(id)?.price || 0), 0);
  const harvestInput = form.elements.harvest;
  const priceSummary = form.querySelector('[data-price-total]');
  const updatePrice = () => {
    const discount = harvestInput.checked ? total * HARVEST_DISCOUNT_PERCENT / 100 : 0;
    const finalPrice = total - discount;
    priceSummary.textContent = discount
      ? `Informativno ukupno: ${fmt(finalPrice, 2)} € (uključuje ${HARVEST_DISCOUNT_PERCENT}% popusta).`
      : `Informativno ukupno: ${fmt(finalPrice, 2)} € po sezoni.`;
  };
  const submitButton = form.querySelector('[type="submit"]');
  const availabilityNotice = form.querySelector('[data-cart-availability]');
  const updateAvailability = () => {
    const season = Number(form.elements.season.value);
    const unavailable = ids.filter(id => isTaken(id, season));
    if (availabilityNotice) {
      availabilityNotice.textContent = unavailable.length
        ? `Neka stabla već su rezervirana za sezonu ${season}. Ukloni ih iz košarice ili odaberi drugu sezonu.`
        : '';
      availabilityNotice.hidden = unavailable.length === 0;
    }
    submitButton.disabled = unavailable.length > 0;
  };
  form.addEventListener('change', () => {
    updatePrice();
    updateAvailability();
  });
  updatePrice();
  updateAvailability();

  form.onsubmit = async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const season = Number(data.season);
    const notice = document.getElementById('formNotice');
    const unavailable = ids.filter(id => isTaken(id, season));
    if (unavailable.length) {
      notice.textContent = `Neka stabla već su rezervirana za sezonu ${season}.`;
      notice.hidden = false;
      return;
    }

    submitButton.disabled = true;
    const testAmount = fmt(0.001 * ids.length, 3);
    notice.textContent = `Otvori MetaMask i potvrdi probnu uplatu od ${testAmount} testnog ETH-a. Rezervacije će se potvrditi nakon bilježenja transakcije na Sepoliji.`;
    notice.hidden = false;
    try {
      const payment = await sendTestPayment(ids, season, notice);
      if (!payment.confirmed) {
        updateAvailability();
        return;
      }
      const harvestParticipation = harvestInput.checked;
      const now = new Date().toISOString();
      ids.forEach(id => {
        adoptions.push({
          treeId: id, season,
          name: data.name.trim(), email: data.email.trim(), address: data.address.trim(),
          wallet: payment.from, txHash: payment.hash,
          harvestParticipation,
          stage: 0, created: now,
          token: hash(`${id}|${season}|${data.email.trim().toLowerCase()}|${payment.hash}`),
        });
      });
      save();
      cart = cart.filter(id => !ids.includes(id));
      modal.close();
      renderGrid();
      const countLabel = ids.length === 1 ? 'stablo' : ids.length < 5 ? 'stabla' : 'stabala';
      toast(ids.length === 1
        ? `Rezervacija za stablo ${treeById(ids[0]).name} je potvrđena.`
        : `Rezervacije za ${ids.length} ${countLabel} su potvrđene.`);
      showView('moje');
      window.scrollTo(0, 0);
    } catch (error) {
      if (error?.code === 4001) {
        notice.textContent = 'Otkazala si zahtjev u MetaMasku. Rezervacije nisu spremljene.';
      } else if (error?.code === -32000 && /funds/i.test(error.message || '')) {
        notice.textContent = 'Nema dovoljno Sepolia ETH-a za probnu uplatu i mrežnu naknadu.';
      } else {
        notice.textContent = error.message || 'Probna uplata nije dovršena.';
      }
      notice.hidden = false;
      updateAvailability();
    }
  };
}

function renderMine() {
  const box = document.getElementById('mineList');
  if (!adoptions.length) {
    box.innerHTML = `<div class="empty"><p>Još nema potvrđenih rezervacija.</p><a href="#stabla" class="btn" data-view="pocetna">Pogledaj masline</a></div>`;
    return;
  }
  box.innerHTML = adoptions.map((a, i) => {
    const t = treeById(a.treeId);
    const last = STAGES.length - 1;
    const pct = Math.round(a.stage / last * 100);
    const kg = t.yieldKg * (0.85 + (parseInt(a.token.slice(2, 6), 16) % 30) / 100);
    const litres = kg * OIL_LITRES_PER_KG;
    const canRenew = a.stage === last && a.season === 2027 && !isTaken(t.id, 2028);
    return `<article class="mine-card">
      <div class="cert">
        <span class="cert-label">Potvrda rezervacije · Sepolia</span>
        <h3>${t.name} #${pad(t.id)}</h3>
        <span>${t.place}</span>
        <dl>
          <dt>Vlasnik</dt><dd>${esc(a.name)}</dd>
          <dt>Sezona</dt><dd>${a.season}.</dd>
          <dt>OPG</dt><dd>${t.opg}</dd>
        </dl>
        <code>MSL-${pad(t.id)}-${a.season} · ${a.token}</code>
        ${a.txHash ? `<a class="tx-link" href="https://sepolia.etherscan.io/tx/${a.txHash}" target="_blank" rel="noopener">Pogledaj probnu uplatu ↗</a>` : ''}
      </div>
      <div>
        <h3>Dnevnik sezone ${a.season}.</h3>
        <div class="progress" aria-label="Napredak sezone"><span style="width:${pct}%"></span></div>
        <small class="muted">${pct}% sezone</small>
        <ol class="timeline">
          ${STAGES.map((s, k) => `<li class="${k < a.stage ? 'done' : k === a.stage ? 'done now' : ''}">
            <small>${s.month}</small><strong>${s.title}</strong>${k <= a.stage ? `<span class="timeline-note">${s.note}</span>` : ''}
          </li>`).join('')}
        </ol>
        ${a.stage === last ? `<div class="result">Procjena uroda: <b>${fmt(kg)} kg</b> maslina → <b>${fmt(litres)} L</b> ulja. Količina i isporuka nisu potvrđene.</div>` : ''}
        <div class="actions">
          ${a.stage < last ? `<button class="btn btn-small" data-next="${i}">Prikaži sljedeću fazu</button>` : ''}
          ${canRenew ? `<button class="btn btn-small btn-gold" data-renew="${i}">Ista maslina za 2028.</button>` : ''}
          <button class="btn btn-small btn-line" data-remove="${i}">Otkaži rezervaciju</button>
        </div>
      </div>
    </article>`;
  }).join('');
}

function updateCount() {
  const el = document.getElementById('mineCount');
  if (el) {
    el.textContent = adoptions.length;
    el.hidden = !adoptions.length;
  }
}

let toastTimer;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.hidden = true, 3200);
}

// ---------- događaji ----------
document.addEventListener('click', e => {
  const v = e.target.closest('[data-view]');
  if (v) {
    showView(v.dataset.view);
    if (v.getAttribute('href') === '#') { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  }
  const open = e.target.closest('[data-open]');
  if (open) openTree(Number(open.dataset.open));
  const cartToggle = e.target.closest('[data-cart-toggle]');
  if (cartToggle) {
    const id = Number(cartToggle.dataset.cartToggle);
    if (cart.includes(id)) cart = cart.filter(treeId => treeId !== id);
    else if (isTaken(id, filters.season)) toast('Ovo stablo je već rezervirano za odabranu sezonu.');
    else cart.push(id);
    renderGrid();
  }
  if (e.target.closest('[data-cart-checkout]')) openCart();
  if (e.target.closest('[data-cart-clear]')) {
    cart = [];
    renderGrid();
  }
  const cartRemove = e.target.closest('[data-cart-remove]');
  if (cartRemove) {
    const id = Number(cartRemove.dataset.cartRemove);
    cart = cart.filter(treeId => treeId !== id);
    renderGrid();
    document.getElementById('treeModal').close();
    if (cart.length) openCart();
    return;
  }
  if (e.target.closest('[data-close]')) document.getElementById('treeModal').close();

  const next = e.target.closest('[data-next]');
  if (next) { adoptions[next.dataset.next].stage++; save(); renderMine(); }

  const renew = e.target.closest('[data-renew]');
  if (renew) {
    const a = adoptions[renew.dataset.renew];
    adoptions.push({ ...a, season: 2028, stage: 0, created: new Date().toISOString(), token: hash(`${a.treeId}|2028|${a.email.toLowerCase()}`) });
    save(); renderMine(); renderGrid();
    toast('Rezervirano i za sezonu 2028.');
  }

  const remove = e.target.closest('[data-remove]');
  if (remove) {
    if (remove.dataset.confirm) {
      adoptions.splice(Number(remove.dataset.remove), 1);
      save(); renderMine(); renderGrid();
      toast('Rezervacija je otkazana.');
    } else {
      remove.dataset.confirm = '1';
      remove.textContent = 'Klikni ponovno za potvrdu';
    }
  }
});

// klik izvan modala ga zatvara
document.getElementById('treeModal').addEventListener('click', e => {
  if (e.target === e.currentTarget) e.currentTarget.close();
});

// ---------- inicijalizacija ----------
const walletBtn = document.getElementById('walletBtn');
const SEPOLIA_CHAIN_ID = '0xaa36a7';
const PAYMENT_RECIPIENT = '0x9C664c590b4ab04f93a08E7fC717625bF065772b';
const TEST_PAYMENT_WEI = '0x38d7ea4c68000';
const SEPOLIA_CONFIG = {
  chainId: SEPOLIA_CHAIN_ID,
  chainName: 'Sepolia',
  nativeCurrency: { name: 'Sepolia Ether', symbol: 'ETH', decimals: 18 },
  rpcUrls: ['https://ethereum-sepolia-rpc.publicnode.com'],
  blockExplorerUrls: ['https://sepolia.etherscan.io'],
};
let walletProvider = window.ethereum || null;
let walletAddress = null;

function formatAddress(address) {
  return address ? `${address.slice(0, 6)}…${address.slice(-4)}` : '';
}

function setWalletUI(address, chainId) {
  walletAddress = address || null;
  if (!walletBtn) return;
  if (address) {
    walletBtn.classList.add('connected');
    walletBtn.querySelector('span:last-child').textContent = formatAddress(address);
    localStorage.setItem('maslinik-wallet', address);
  } else {
    walletBtn.classList.remove('connected');
    walletBtn.querySelector('span:last-child').textContent = 'Poveži novčanik';
    localStorage.removeItem('maslinik-wallet');
  }

  const networkLabel = document.getElementById('networkLabel');
  if (networkLabel) networkLabel.textContent = address
    ? (chainId === SEPOLIA_CHAIN_ID ? 'Povezano · Sepolia' : 'Pogrešna mreža')
    : 'Čeka novčanik';
  const networkStatus = document.getElementById('networkStatus');
  networkStatus?.classList.toggle('wrong-network', Boolean(address && chainId !== SEPOLIA_CHAIN_ID));
}

async function ensureSepolia(provider) {
  const chainId = await provider.request({ method: 'eth_chainId' });
  if (chainId === SEPOLIA_CHAIN_ID) return true;
  try {
    await provider.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: SEPOLIA_CHAIN_ID }],
    });
    return true;
  } catch (error) {
    if (error?.code === 4902) {
      await provider.request({
        method: 'wallet_addEthereumChain',
        params: [SEPOLIA_CONFIG],
      });
      return true;
    }
    toast(error?.code === 4001
      ? 'Promjena na Sepolia mrežu je otkazana.'
      : 'Ne mogu se prebaciti na Sepolia mrežu.');
    return false;
  }
}

function pendingPaymentKey(account, treeIds, season) {
  const treeKey = [...treeIds].sort((a, b) => a - b).join('-');
  return `maslinik-pending-${account.toLowerCase()}-${treeKey}-${season}`;
}

function showPaymentStatus(element, message, txHash) {
  element.textContent = message;
  if (!txHash || !/^0x[0-9a-f]{64}$/i.test(txHash)) return;
  const link = document.createElement('a');
  link.href = `https://sepolia.etherscan.io/tx/${txHash}`;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = 'Prati transakciju na Etherscanu';
  element.append(document.createTextNode(' '), link);
}

async function sendTestPayment(treeIds, season, statusElement) {
  const selectedTreeIds = [...new Set(treeIds)].sort((a, b) => a - b);
  if (!selectedTreeIds.length || selectedTreeIds.some(id => !treeById(id))) {
    throw new Error('Odabir stabala nije valjan. Osvježi katalog i pokušaj ponovno.');
  }
  if (!walletProvider) throw new Error('MetaMask nije dostupan. Instaliraj ga i osvježi stranicu.');
  const accounts = await walletProvider.request({ method: 'eth_requestAccounts' });
  if (!accounts?.length) throw new Error('Poveži MetaMask prije probne uplate.');
  const from = accounts[0];
  if (from.toLowerCase() === PAYMENT_RECIPIENT.toLowerCase()) {
    throw new Error('Povezani novčanik je isti kao primatelj. Odaberi svoj drugi račun za probnu uplatu.');
  }

  const switched = await ensureSepolia(walletProvider);
  const chainId = await walletProvider.request({ method: 'eth_chainId' });
  if (!switched || chainId !== SEPOLIA_CHAIN_ID) {
    throw new Error('Za probnu uplatu prebaci MetaMask na Sepolia testnet.');
  }

  const key = pendingPaymentKey(from, selectedTreeIds, season);
  let pending = localStorage.getItem(key);
  if (pending) {
    pending = JSON.parse(pending);
    const receipt = await walletProvider.request({
      method: 'eth_getTransactionReceipt',
      params: [pending.hash],
    });
    if (!receipt) {
      showPaymentStatus(statusElement, 'Već postoji nefinalizirana uplata. Nemoj slati ponovno; provjeri transakciju.', pending.hash);
      return { confirmed: false };
    }
    localStorage.removeItem(key);
    if (Number.parseInt(receipt.status, 16) !== 1) {
      throw new Error('Prethodna probna transakcija nije uspjela. Nije spremljena rezervacija.');
    }
    return { confirmed: true, hash: pending.hash, from };
  }

  const hashValue = await walletProvider.request({
    method: 'eth_sendTransaction',
    params: [{
      from,
      to: PAYMENT_RECIPIENT,
      value: `0x${(BigInt(TEST_PAYMENT_WEI) * BigInt(selectedTreeIds.length)).toString(16)}`,
    }],
  });
  if (typeof hashValue !== 'string' || !/^0x[0-9a-f]{64}$/i.test(hashValue)) {
    throw new Error('MetaMask nije vratio valjan ID transakcije.');
  }
  pending = { hash: hashValue, from, treeIds: selectedTreeIds, season };
  localStorage.setItem(key, JSON.stringify(pending));
  showPaymentStatus(statusElement, 'Probna transakcija je poslana. Čekam potvrdu na Sepoliji.', hashValue);

  for (let attempt = 0; attempt < 30; attempt++) {
    const receipt = await walletProvider.request({
      method: 'eth_getTransactionReceipt',
      params: [hashValue],
    });
    if (receipt) {
      localStorage.removeItem(key);
      if (Number.parseInt(receipt.status, 16) !== 1) {
        throw new Error('Probna transakcija nije uspjela. Rezervacija nije spremljena.');
      }
      return { confirmed: true, hash: hashValue, from };
    }
    await new Promise(resolve => setTimeout(resolve, 2000));
  }

  showPaymentStatus(statusElement, 'Transakcija još čeka potvrdu. Nemoj ponovno slati uplatu.', hashValue);
  return { confirmed: false };
}

async function connectWallet() {
  if (!walletProvider) {
    toast('MetaMask nije pronađen. Instaliraj proširenje, zatim osvježi stranicu.');
    return;
  }
  try {
    const accounts = await walletProvider.request({ method: 'eth_requestAccounts' });
    if (!accounts?.length) return;
    walletAddress = accounts[0];
    const switched = await ensureSepolia(walletProvider);
    const chainId = await walletProvider.request({ method: 'eth_chainId' });
    setWalletUI(walletAddress, chainId);
    toast(switched ? 'Novčanik je povezan na Sepolia mreži.' : 'Novčanik je povezan.');
  } catch (error) {
    toast(error?.code === 4001
      ? 'Povezivanje novčanika je otkazano.'
      : 'Novčanik nije moguće povezati.');
  }
}

walletBtn?.addEventListener('click', () => {
  if (walletAddress) ensureSepolia(walletProvider).then(ok => {
    if (ok) walletProvider.request({ method: 'eth_chainId' }).then(chainId => setWalletUI(walletAddress, chainId));
  });
  else connectWallet();
});

window.addEventListener('eip6963:announceProvider', event => {
  const provider = event.detail?.provider;
  if (provider && (!walletProvider || event.detail.info?.rdns?.includes('metamask'))) {
    walletProvider = provider;
  }
});
window.dispatchEvent(new Event('eip6963:requestProvider'));

if (walletProvider) {
  walletProvider.request({ method: 'eth_accounts' }).then(accounts => {
    if (!accounts?.length) return;
    walletAddress = accounts[0];
    walletProvider.request({ method: 'eth_chainId' }).then(chainId => setWalletUI(walletAddress, chainId));
  }).catch(() => {});
  walletProvider.on?.('accountsChanged', accounts => {
    if (!accounts.length) setWalletUI(null, null);
    else walletProvider.request({ method: 'eth_chainId' }).then(chainId => setWalletUI(accounts[0], chainId));
  });
  walletProvider.on?.('chainChanged', chainId => setWalletUI(walletAddress, chainId));
  walletProvider.on?.('disconnect', () => setWalletUI(null, null));
}
document.getElementById('nftTools')?.addEventListener('click', () => {
  toast('NFT alati rade samo nakon povezivanja sa Sepolia testnetom.');
});

const regionSel = document.getElementById('fRegion');
if (regionSel) {
  [...new Set(TREES.map(t => t.region))].forEach(r => regionSel.add(new Option(r, r)));
  regionSel.onchange = e => { filters.region = e.target.value; renderGrid(); };
}
const seasonSel = document.getElementById('fSeason');
if (seasonSel) seasonSel.onchange = e => { filters.season = Number(e.target.value); renderGrid(); };
const sortSel = document.getElementById('fSort');
if (sortSel) sortSel.onchange = e => { filters.sort = e.target.value; renderGrid(); };

const heroTrees = document.getElementById('heroTrees');
if (heroTrees) {
  heroTrees.innerHTML =
    treeShape(5, 110, 345, 1.25) + treeShape(11, 300, 330, 1.05) + treeShape(17, 410, 352, 1.3);
}
const statTrees = document.getElementById('statTrees');
if (statTrees) statTrees.textContent = TREES.length;

renderGrid();
observeRevealElements();
updateCount();
