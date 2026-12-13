const CATEGORIES = ['전체', '데스크테리어', '차량', 'IT', '키덜트'];

const state = {
  items: [],
  q: '',
  cat: '전체',
  failed: false,
};

const el = {
  tabs: document.getElementById('tabs'),
  q: document.getElementById('q'),
  grid: document.getElementById('grid'),
  count: document.getElementById('count'),
  empty: document.getElementById('empty'),
};

init();

async function init() {
  try {
    const res = await fetch('data.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    state.items = Array.isArray(data.items) ? data.items : [];
  } catch (err) {
    state.failed = true;
    state.items = [];
  }

  buildTabs();
  bindSearch();
  readUrl();
  render();
}

function buildTabs() {
  el.tabs.innerHTML = '';
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tab';
    btn.textContent = cat;
    btn.setAttribute('role', 'tab');
    btn.dataset.cat = cat;
    btn.addEventListener('click', () => {
      state.cat = cat;
      render();
    });
    el.tabs.appendChild(btn);
  });
}

function bindSearch() {
  el.q.addEventListener('input', () => {
    state.q = el.q.value;
    render();
  });
  el.q.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      el.q.value = '';
      state.q = '';
      render();
    }
    if (e.key === 'Enter') {
      const first = visibleItems()[0];
      if (first) window.open(first.link, '_blank', 'noopener');
    }
  });
}

function readUrl() {
  const params = new URLSearchParams(location.search);
  const no = params.get('no');
  const cat = params.get('cat');
  const q = params.get('q');
  const hash = decodeURIComponent((location.hash || '').replace(/^#/, ''));

  if (no && /^\d+$/.test(no.trim())) {
    state.q = no.trim().padStart(2, '0');
  } else if (hash && /^\d+$/.test(hash.trim())) {
    state.q = hash.trim().padStart(2, '0');
  } else if (q) {
    state.q = q;
  }

  if (cat && CATEGORIES.includes(cat)) state.cat = cat;
  if (state.q) el.q.value = state.q;
}

function isNumber(q) {
  return /^\d+$/.test(q);
}

function matchItem(item, q) {
  const no = String(item.no ?? '');
  if (!q) return true;
  if (isNumber(q)) {
    return no === q || no === q.padStart(no.length, '0') || no.startsWith(q);
  }
  const name = String(item.name ?? '').toLowerCase();
  const cat = String(item.category ?? '').toLowerCase();
  return name.includes(q) || cat.includes(q);
}

function visibleItems() {
  const q = state.q.trim().toLowerCase();
  return state.items.filter((item) => {
    if (state.cat !== '전체' && item.category !== state.cat) return false;
    return matchItem(item, q);
  });
}

function render() {
  const q = state.q.trim().toLowerCase();
  const items = visibleItems();

  [...el.tabs.children].forEach((btn) => {
    btn.setAttribute('aria-selected', String(btn.dataset.cat === state.cat));
  });

  el.count.textContent = items.length ? `${items.length}개 상품` : '';

  el.grid.innerHTML = '';
  const frag = document.createDocumentFragment();
  items.forEach((item) => frag.appendChild(card(item)));
  el.grid.appendChild(frag);

  if (state.failed) {
    el.empty.hidden = false;
    el.empty.textContent = '상품 목록을 불러오지 못했습니다.';
  } else if (!items.length) {
    el.empty.hidden = false;
    el.empty.textContent = q
      ? `‘${state.q.trim()}’에 해당하는 상품이 없습니다.`
      : '이 카테고리 상품을 준비 중입니다.';
  } else {
    el.empty.hidden = true;
  }

  syncUrl();
}

function card(item) {
  const a = document.createElement('a');
  a.className = 'card';
  a.href = item.link;
  a.target = '_blank';
  a.rel = 'noopener noreferrer sponsored';
  a.dataset.no = item.no ?? '';

  const thumb = document.createElement('div');
  thumb.className = 'thumb';
  const img = document.createElement('img');
  img.src = item.image || '';
  img.alt = item.name || '';
  img.loading = 'lazy';
  img.decoding = 'async';
  img.width = 492;
  img.height = 492;
  thumb.appendChild(img);

  const meta = document.createElement('div');
  meta.className = 'meta';
  const no = document.createElement('span');
  no.className = 'no';
  no.textContent = item.no ?? '';
  const cat = document.createElement('span');
  cat.className = 'cat';
  cat.textContent = item.category ?? '';
  meta.append(no, cat);

  const name = document.createElement('h2');
  name.className = 'name';
  name.textContent = item.name ?? '';

  const price = document.createElement('p');
  price.className = 'price';
  if (item.discount) {
    const off = document.createElement('span');
    off.className = 'off';
    off.textContent = `${item.discount}%`;
    price.appendChild(off);
  }
  const won = document.createElement('span');
  won.className = 'won';
  won.textContent = formatPrice(item.price, item.priceText);
  price.appendChild(won);

  a.append(thumb, meta, name, price);
  return a;
}

function formatPrice(price, priceText) {
  if (priceText) return priceText;
  if (typeof price === 'number' && isFinite(price)) {
    return price.toLocaleString('ko-KR') + '원';
  }
  return '';
}

function syncUrl() {
  const params = new URLSearchParams();
  const q = state.q.trim();
  if (isNumber(q)) params.set('no', q.padStart(2, '0'));
  else if (q) params.set('q', q);
  if (state.cat !== '전체') params.set('cat', state.cat);

  const query = params.toString();
  const url = query ? `${location.pathname}?${query}` : location.pathname;
  history.replaceState(null, '', url);
}
