// d:\Documents\Gemini JB\kupi-prodaj\public\app.js
'use strict';

const CATEGORIES = [
  'Автомобили',
  'Електроника',
  'Дом и градина',
  'Мода и облека',
  'Спорт и рекреација',
  'Недвижности',
  'Останато'
];

const CITIES = [
  'Скопје',
  'Битола',
  'Охрид',
  'Прилеп',
  'Тетово',
  'Куманово',
  'Штип',
  'Велес',
  'Струмица',
  'Гостивар',
  'Кавадарци',
  'Кочани',
  'Струга',
  'Кичево',
  'Гевгелија',
  'Останато'
];

const ICONS = {
  heart: (filled) =>
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  camera: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  comment: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  phone: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  share: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
  flag: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`
};

let supabaseClient = null;

const state = {
  configured: false,
  user: null,
  unreadMessages: 0,
  favoriteIds: new Set(),
  view: 'browse',
  viewMode: localStorage.getItem('kp_view_mode') === 'list' ? 'list' : 'grid',
  filters: {
    q: '',
    category: 'Сите',
    city: 'Сите градови',
    currency: '',
    minPrice: '',
    maxPrice: '',
    sort: 'newest',
    favoritesOnly: false,
    sellerId: null,
    sellerInfo: null
  },
  listings: [],
  uploadedImages: [],
  activeListing: null,
  activeListingImageIdx: 0,
  activeComments: [],
  conversations: [],
  activeConversationId: null,
  pendingAuthAction: null,
  confirmCallback: null,
  messagePollTimer: null,
  unreadPollTimer: null
};

const $ = (id) => document.getElementById(id);

function initSupabase() {
  const cfg = window.KUPI_PRODAJ_CONFIG || {};
  const rawUrl = String(cfg.SUPABASE_URL || '').trim();
  const key = String(cfg.SUPABASE_ANON_KEY || '').trim();
  if (
    window.supabase &&
    rawUrl.startsWith('https://') &&
    !rawUrl.includes('PASTE_YOUR') &&
    key.length > 20 &&
    !key.includes('PASTE_YOUR')
  ) {
    try {
      const cleanUrl = new URL(rawUrl).origin;
      supabaseClient = window.supabase.createClient(cleanUrl, key);
      state.configured = true;
      return;
    } catch {
      // invalid url
    }
  }
  state.configured = false;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeImageUrl(url) {
  const s = String(url || '').trim();
  if (!s) return '';
  if (/^\/uploads\/[a-zA-Z0-9._-]+$/.test(s)) return s;
  if (/^https:\/\/[a-zA-Z0-9.-]+\/storage\/v1\/object\/public\/listing-images\/.+$/.test(s)) return s;
  return '';
}

function formatPrice(price, currency) {
  const num = Number(price || 0);
  const formatted = num.toLocaleString('mk-MK');
  return currency === 'MKD' ? `${formatted} ден.` : `${formatted} €`;
}

function formatDate(iso) {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return String(iso);

  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSec < 60) return 'пред малку';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `пред ${diffMin} мин.`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `пред ${diffHours} ч.`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return 'вчера';
  if (diffDays < 7) return `пред ${diffDays} дена`;

  return date.toLocaleDateString('mk-MK', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}

function translateAuthError(err) {
  const msg = String(err?.message || '').toLowerCase();
  if (msg.includes('invalid login credentials')) return 'Погрешна е-пошта или лозинка.';
  if (msg.includes('email not confirmed')) return 'Потврдете ја е-поштата пред најава (или исклучете Confirm email во Supabase).';
  if (msg.includes('user already registered')) return 'Веќе постои профил со оваа е-пошта.';
  if (msg.includes('password should be at least')) return 'Лозинката мора да содржи најмалку 6 карактери.';
  if (msg.includes('rate limit')) return 'Премногу обиди. Почекајте малку и обидете се повторно.';
  return err?.message || 'Настана грешка.';
}

function showToast(message, type = 'default') {
  const container = $('toastContainer');
  const el = document.createElement('div');
  el.className = `toast ${type === 'error' ? 'toast-error' : type === 'success' ? 'toast-success' : ''}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function openConfirmModal(title, message, onConfirm) {
  $('confirmTitle').textContent = title;
  $('confirmMessage').textContent = message;
  state.confirmCallback = onConfirm;
  $('confirmModal').classList.remove('hidden');
}

function closeConfirmModal() {
  $('confirmModal').classList.add('hidden');
  state.confirmCallback = null;
}

function openAuthModal(defaultTab = 'login', pendingAction = null) {
  if (!state.configured) {
    showToast('Прво внесете ги Supabase податоците во public/config.js.', 'error');
    return;
  }
  state.pendingAuthAction = pendingAction;
  switchAuthTab(defaultTab);
  $('authModal').classList.remove('hidden');
}

function closeAuthModal() {
  $('authModal').classList.add('hidden');
}

function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.authTab === tab);
  });
  $('loginForm').classList.toggle('hidden', tab !== 'login');
  $('registerForm').classList.toggle('hidden', tab !== 'register');
}

function openLightbox(url) {
  const safe = safeImageUrl(url);
  if (!safe) return;
  $('lightboxImg').src = safe;
  $('lightboxModal').classList.remove('hidden');
}

function closeLightbox() {
  $('lightboxModal').classList.add('hidden');
  $('lightboxImg').removeAttribute('src');
}

function updateUnreadBadge(count) {
  state.unreadMessages = Number(count || 0);
  const badge = $('unreadBadge');
  if (state.unreadMessages > 0 && state.user) {
    badge.textContent = state.unreadMessages > 99 ? '99+' : String(state.unreadMessages);
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}

function renderAuthSlot() {
  const authSlot = $('authSlot');
  const myListingsBtn = $('navMyListings');
  const savedBtn = $('navSaved');

  if (state.user) {
    myListingsBtn.classList.remove('hidden');
    savedBtn.classList.remove('hidden');
    authSlot.innerHTML = `
      <div class="user-pill">
        <span>${escapeHtml(state.user.name)}</span>
        <button type="button" class="btn btn-outline btn-xs" id="logoutBtn">Одјава</button>
      </div>
    `;
    $('logoutBtn').addEventListener('click', handleLogout);
  } else {
    myListingsBtn.classList.add('hidden');
    savedBtn.classList.add('hidden');
    authSlot.innerHTML = `<button type="button" class="btn btn-outline btn-sm" id="openAuthBtn">Најава</button>`;
    $('openAuthBtn').addEventListener('click', () => openAuthModal('login'));
  }
  updateUnreadBadge(state.unreadMessages);
}

async function refreshUnreadAndFavorites() {
  if (!state.configured || !state.user) {
    state.favoriteIds = new Set();
    updateUnreadBadge(0);
    return;
  }
  try {
    const [{ count }, { data: favRows }] = await Promise.all([
      supabaseClient
        .from('messages')
        .select('id', { count: 'exact', head: true })
        .neq('sender_id', state.user.id)
        .eq('is_read', false),
      supabaseClient
        .from('favorites')
        .select('listing_id')
        .eq('user_id', state.user.id)
    ]);
    updateUnreadBadge(count || 0);
    state.favoriteIds = new Set((favRows || []).map((r) => r.listing_id));
  } catch {
    // ignore background error
  }
}

async function refreshSession() {
  if (!state.configured) {
    state.user = null;
    renderAuthSlot();
    return;
  }
  try {
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (!session || !session.user) {
      state.user = null;
      state.favoriteIds = new Set();
      state.unreadMessages = 0;
      renderAuthSlot();
      return;
    }

    const { data: profile } = await supabaseClient
      .from('profiles')
      .select('id, name, city, created_at')
      .eq('id', session.user.id)
      .maybeSingle();

    const meta = session.user.user_metadata || {};
    state.user = {
      id: session.user.id,
      email: session.user.email,
      name: (profile && profile.name) || meta.name || session.user.email.split('@')[0],
      city: (profile && profile.city) || meta.city || 'Скопје',
      phone: meta.phone || ''
    };
    await refreshUnreadAndFavorites();
  } catch {
    state.user = null;
  }
  renderAuthSlot();
}

async function handleLogout() {
  if (!state.configured) return;
  try {
    await supabaseClient.auth.signOut();
    state.user = null;
    state.favoriteIds = new Set();
    state.unreadMessages = 0;
    state.activeConversationId = null;
    state.filters.favoritesOnly = false;
    renderAuthSlot();
    showToast('Се одјавивте.', 'success');
    if (state.view === 'messages' || state.view === 'my-listings' || state.view === 'publish') {
      navigateTo('browse');
    } else if (state.view === 'detail' && state.activeListing) {
      loadListingDetail(state.activeListing.id);
    } else {
      loadListings();
    }
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function initStaticSelects() {
  const filterCity = $('filterCity');
  const itemCity = $('itemCity');
  const regCity = $('regCity');
  const itemCategory = $('itemCategory');

  for (const city of CITIES) {
    filterCity.add(new Option(city, city));
    itemCity.add(new Option(city, city));
    regCity.add(new Option(city, city));
  }

  for (const cat of CATEGORIES) {
    itemCategory.add(new Option(cat, cat));
  }

  renderCategoryBar();
  updateViewModeButtons();
}

function renderCategoryBar() {
  const bar = $('categoryBar');
  const allCats = ['Сите', ...CATEGORIES];
  bar.innerHTML = allCats
    .map(
      (cat) => `
      <button type="button" class="cat-chip ${state.filters.category === cat && !state.filters.favoritesOnly ? 'active' : ''}" data-category="${escapeHtml(cat)}">
        ${escapeHtml(cat)}
      </button>
    `
    )
    .join('');

  bar.querySelectorAll('.cat-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filters.favoritesOnly = false;
      state.filters.category = btn.dataset.category;
      renderCategoryBar();
      loadListings();
    });
  });
}

function updateViewModeButtons() {
  $('viewModeGrid').classList.toggle('active', state.viewMode === 'grid');
  $('viewModeList').classList.toggle('active', state.viewMode === 'list');
  $('listingsGrid').classList.toggle('list-mode', state.viewMode === 'list');
}

function setActiveView(viewName) {
  state.view = viewName;
  const views = {
    browse: $('viewBrowse'),
    detail: $('viewDetail'),
    publish: $('viewPublish'),
    messages: $('viewMessages'),
    'my-listings': $('viewMyListings')
  };

  Object.entries(views).forEach(([key, el]) => {
    el.classList.toggle('hidden', key !== viewName);
    el.classList.toggle('active', key === viewName);
  });

  document.querySelectorAll('.nav-link').forEach((btn) => {
    const isSavedActive = btn.dataset.nav === 'saved' && viewName === 'browse' && state.filters.favoritesOnly;
    const isBrowseActive = btn.dataset.nav === 'browse' && viewName === 'browse' && !state.filters.favoritesOnly;
    const isOtherActive = btn.dataset.nav === viewName && viewName !== 'browse';
    btn.classList.toggle('active', isSavedActive || isBrowseActive || isOtherActive);
  });

  if (state.messagePollTimer) {
    clearInterval(state.messagePollTimer);
    state.messagePollTimer = null;
  }
}

function navigateTo(viewName, param = null, updateHash = true) {
  if (viewName === 'saved') {
    if (!state.user) {
      openAuthModal('login', () => navigateTo('saved'));
      showToast('Најавете се за да ги видите зачуваните огласи.');
      return;
    }
    state.filters.favoritesOnly = true;
    state.filters.sellerId = null;
    state.filters.sellerInfo = null;
    if (updateHash) location.hash = '#/zacuvani';
    setActiveView('browse');
    renderCategoryBar();
    loadListings();
    return;
  }

  if (viewName === 'seller' && param) {
    state.filters.favoritesOnly = false;
    state.filters.sellerId = String(param);
    if (updateHash) location.hash = `#/prodavac/${param}`;
    setActiveView('browse');
    renderCategoryBar();
    loadSellerFilterInfo(String(param));
    loadListings();
    return;
  }

  if (viewName === 'publish') {
    if (!state.user) {
      openAuthModal('login', () => navigateTo('publish', param));
      showToast('Најавете се за да објавите оглас.');
      return;
    }
    if (updateHash) location.hash = param ? `#/izmeni/${param}` : '#/objavi';
    setActiveView('publish');
    preparePublishForm(param);
    return;
  }

  if (viewName === 'messages') {
    if (!state.user) {
      openAuthModal('login', () => navigateTo('messages', param));
      showToast('Најавете се за да ги видите вашите пораки.');
      return;
    }
    if (updateHash) location.hash = '#/poraki';
    setActiveView('messages');
    loadConversations(param);
    state.messagePollTimer = setInterval(() => {
      if (state.view === 'messages' && state.user) {
        pollActiveMessages();
      }
    }, 3500);
    return;
  }

  if (viewName === 'my-listings') {
    if (!state.user) {
      openAuthModal('login', () => navigateTo('my-listings'));
      return;
    }
    if (updateHash) location.hash = '#/moi-oglasi';
    setActiveView('my-listings');
    loadMyListings();
    return;
  }

  if (viewName === 'detail' && param) {
    if (updateHash) location.hash = `#/oglas/${param}`;
    setActiveView('detail');
    loadListingDetail(Number(param));
    return;
  }

  if (viewName === 'browse') {
    state.filters.favoritesOnly = false;
    state.filters.sellerId = null;
    state.filters.sellerInfo = null;
  }
  if (updateHash) location.hash = '#/';
  setActiveView('browse');
  renderCategoryBar();
  loadListings();
}

function handleHashChange() {
  const hash = location.hash || '#/';
  const detailMatch = hash.match(/^#\/oglas\/(\d+)$/);
  if (detailMatch) {
    navigateTo('detail', Number(detailMatch[1]), false);
    return;
  }
  const sellerMatch = hash.match(/^#\/prodavac\/([^/]+)$/);
  if (sellerMatch) {
    navigateTo('seller', decodeURIComponent(sellerMatch[1]), false);
    return;
  }
  const editMatch = hash.match(/^#\/izmeni\/(\d+)$/);
  if (editMatch) {
    navigateTo('publish', Number(editMatch[1]), false);
    return;
  }
  if (hash === '#/zacuvani') {
    navigateTo('saved', null, false);
    return;
  }
  if (hash === '#/objavi') {
    navigateTo('publish', null, false);
    return;
  }
  if (hash === '#/poraki') {
    navigateTo('messages', null, false);
    return;
  }
  if (hash === '#/moi-oglasi') {
    navigateTo('my-listings', null, false);
    return;
  }
  navigateTo('browse', null, false);
}

async function loadSellerFilterInfo(sellerId) {
  if (!state.configured) return;
  try {
    const [{ data: seller }, { count }] = await Promise.all([
      supabaseClient.from('profiles').select('id, name, city, created_at').eq('id', sellerId).maybeSingle(),
      supabaseClient.from('listings').select('id', { count: 'exact', head: true }).eq('user_id', sellerId).eq('status', 'active')
    ]);
    state.filters.sellerInfo = seller ? { ...seller, active_count: count || 0 } : null;
    renderActiveFilterBanner();
  } catch {
    state.filters.sellerInfo = null;
  }
}

function renderActiveFilterBanner() {
  const banner = $('activeFilterBanner');
  if (state.filters.favoritesOnly) {
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <span>Прикажани се само вашите <strong>зачувани огласи</strong>.</span>
      <button type="button" class="btn btn-outline btn-xs" id="clearSpecialFilterBtn">Сите огласи</button>
    `;
    $('clearSpecialFilterBtn').addEventListener('click', () => navigateTo('browse'));
    return;
  }
  if (state.filters.sellerId) {
    const s = state.filters.sellerInfo;
    const text = s
      ? `Огласи од <strong>${escapeHtml(s.name)}</strong> (${escapeHtml(s.city)} · ${s.active_count} активни)`
      : `Огласи од избраниот продавач`;
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <span>${text}</span>
      <button type="button" class="btn btn-outline btn-xs" id="clearSpecialFilterBtn">Прикажи од сите</button>
    `;
    $('clearSpecialFilterBtn').addEventListener('click', () => navigateTo('browse'));
    return;
  }
  banner.classList.add('hidden');
  banner.innerHTML = '';
}

async function loadListings() {
  renderActiveFilterBanner();

  if (!state.configured) {
    $('resultsCount').textContent = 'Потребно е поврзување со Supabase';
    $('listingsGrid').innerHTML = `
      <div class="empty-state">
        <h3>Последниот чекор: додадете ги Supabase клучевите</h3>
        <p>Отворете ја датотеката <code>public/config.js</code> и ставете ги вашите <strong>SUPABASE_URL</strong> и <strong>SUPABASE_ANON_KEY</strong> од Supabase -> Project Settings -> API.</p>
      </div>
    `;
    return;
  }

  try {
    await refreshUnreadAndFavorites();

    if (state.filters.favoritesOnly && state.favoriteIds.size === 0) {
      state.listings = [];
      renderListingsGrid();
      return;
    }

    let query = supabaseClient
      .from('listings')
      .select('*, seller:profiles!user_id(id, name, city, created_at), comments(count)')
      .eq('status', 'active');

    if (state.filters.category && state.filters.category !== 'Сите') {
      query = query.eq('category', state.filters.category);
    }
    if (state.filters.city && state.filters.city !== 'Сите градови') {
      query = query.eq('city', state.filters.city);
    }
    if (state.filters.currency) {
      query = query.eq('currency', state.filters.currency);
    }
    if (state.filters.minPrice !== '') {
      query = query.gte('price', Number(state.filters.minPrice));
    }
    if (state.filters.maxPrice !== '') {
      query = query.lte('price', Number(state.filters.maxPrice));
    }
    if (state.filters.sellerId) {
      query = query.eq('user_id', state.filters.sellerId);
    }
    if (state.filters.favoritesOnly) {
      query = query.in('id', Array.from(state.favoriteIds));
    }
    if (state.filters.q) {
      const safeQ = state.filters.q.replace(/[(),.%*]/g, ' ').trim();
      if (safeQ) {
        query = query.or(`title.ilike.%${safeQ}%,description.ilike.%${safeQ}%,city.ilike.%${safeQ}%`);
      }
    }

    if (state.filters.sort === 'price_asc') {
      query = query.order('price', { ascending: true }).order('id', { ascending: false });
    } else if (state.filters.sort === 'price_desc') {
      query = query.order('price', { ascending: false }).order('id', { ascending: false });
    } else if (state.filters.sort === 'popular') {
      query = query.order('views', { ascending: false }).order('id', { ascending: false });
    } else {
      query = query.order('created_at', { ascending: false }).order('id', { ascending: false });
    }

    const { data, error } = await query;
    if (error) throw error;

    state.listings = (data || []).map((row) => ({
      ...row,
      images: Array.isArray(row.images) ? row.images : [],
      seller_name: row.seller?.name || 'Корисник',
      comment_count: row.comments?.[0]?.count || 0,
      is_favorited: state.favoriteIds.has(row.id)
    }));
    renderListingsGrid();
  } catch (err) {
    showToast(err.message || 'Грешка при вчитување огласи.', 'error');
  }
}

async function toggleFavorite(listingId) {
  if (!state.user) {
    openAuthModal('login', () => toggleFavorite(listingId));
    showToast('Најавете се за да зачувате оглас.');
    return;
  }

  const currentlySaved = state.favoriteIds.has(listingId);
  const favBtnEl = document.querySelector(`.fav-btn[data-fav-id="${listingId}"]`);
  if (favBtnEl) {
    favBtnEl.classList.add('is-blurring');
    setTimeout(() => favBtnEl.classList.remove('is-blurring'), 160);
  }
  try {
    if (currentlySaved) {
      const { error } = await supabaseClient
        .from('favorites')
        .delete()
        .eq('user_id', state.user.id)
        .eq('listing_id', listingId);
      if (error) throw error;
      state.favoriteIds.delete(listingId);
    } else {
      const { error } = await supabaseClient
        .from('favorites')
        .upsert({ user_id: state.user.id, listing_id: listingId });
      if (error) throw error;
      state.favoriteIds.add(listingId);
    }

    const listing = state.listings.find((l) => l.id === listingId);
    if (listing) listing.is_favorited = !currentlySaved;

    if (state.activeListing && state.activeListing.id === listingId) {
      state.activeListing.is_favorited = !currentlySaved;
      renderListingDetail();
    } else if (state.filters.favoritesOnly && currentlySaved) {
      loadListings();
    } else {
      renderListingsGrid();
    }
    showToast(!currentlySaved ? 'Огласот е зачуван.' : 'Отстрането од зачувани.', !currentlySaved ? 'success' : 'default');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function renderListingsGrid() {
  const grid = $('listingsGrid');
  const countEl = $('resultsCount');
  const items = state.listings;

  countEl.textContent = items.length === 1 ? '1 оглас' : `${items.length} огласи`;

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>Нема пронајдени огласи</h3>
        <p>Обидете се со други филтри или кликнете „+ Објави оглас“ за да го додадете првиот оглас.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = items
    .map((item) => {
      const imgUrl = safeImageUrl(item.images?.[0]);
      const mediaHtml = imgUrl
        ? `<img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(item.title)}" loading="lazy" />`
        : `<div class="card-placeholder">${ICONS.camera}<span>Без слика</span></div>`;

      const carLine =
        item.category === 'Автомобили' && (item.car_year || item.car_mileage !== null || item.car_fuel)
          ? `<div class="card-specs">${[
              item.car_year ? `${item.car_year}` : '',
              item.car_mileage !== null ? `${Number(item.car_mileage).toLocaleString('mk-MK')} км` : '',
              item.car_fuel || ''
            ]
              .filter(Boolean)
              .map(escapeHtml)
              .join(' · ')}</div>`
          : '';

      return `
        <article class="listing-card" data-listing-id="${item.id}" tabindex="0" role="button" aria-label="${escapeHtml(item.title)}">
          <div class="card-media">
            ${mediaHtml}
            ${item.status === 'sold' ? '<span class="card-badge-sold">ПРОДАДЕНО</span>' : ''}
            <button type="button" class="fav-btn ${item.is_favorited ? 'saved' : ''}" data-fav-id="${item.id}" aria-label="Зачувај оглас" title="Зачувај">
              ${ICONS.heart(item.is_favorited)}
            </button>
          </div>
          <div class="card-body">
            <div class="card-top-meta">
              <span>${escapeHtml(item.category)}</span>
              <span>${escapeHtml(item.city)}</span>
            </div>
            <h3 class="card-title">${escapeHtml(item.title)}</h3>
            <div class="card-price">
              <span>${escapeHtml(formatPrice(item.price, item.currency))}</span>
              ${item.negotiable ? '<span class="negotiable-tag">По договор</span>' : ''}
            </div>
            ${carLine}
            <div class="card-footer">
              <span>${escapeHtml(formatDate(item.created_at))}</span>
              <span style="display:inline-flex;align-items:center;gap:4px;">${ICONS.comment} ${Number(item.comment_count || 0)}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('.listing-card').forEach((card) => {
    const open = () => navigateTo('detail', Number(card.dataset.listingId));
    card.addEventListener('click', (e) => {
      if (e.target.closest('.fav-btn')) return;
      open();
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  grid.querySelectorAll('.fav-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(Number(btn.dataset.favId));
    });
  });
}

async function loadListingDetail(listingId) {
  const container = $('detailContainer');
  if (!state.configured) {
    navigateTo('browse');
    return;
  }
  container.innerHTML = '<div class="card detail-content-card">Се вчитува огласот...</div>';

  try {
    const [{ data: row, error: listErr }, { data: comments, error: commErr }] = await Promise.all([
      supabaseClient
        .from('listings')
        .select('*, seller:profiles!user_id(id, name, city, created_at)')
        .eq('id', listingId)
        .maybeSingle(),
      supabaseClient
        .from('comments')
        .select('*')
        .eq('listing_id', listingId)
        .order('created_at', { ascending: true })
    ]);

    if (listErr) throw listErr;
    if (!row) throw new Error('Огласот не е пронајден.');
    if (commErr) throw commErr;

    state.activeListing = {
      ...row,
      images: Array.isArray(row.images) ? row.images : [],
      seller_name: row.seller?.name || 'Корисник',
      is_favorited: state.favoriteIds.has(row.id)
    };
    state.activeListingImageIdx = 0;
    state.activeComments = comments || [];
    renderListingDetail();
  } catch (err) {
    container.innerHTML = `
      <div class="card detail-content-card">
        <h2>Огласот не е достапен</h2>
        <p>${escapeHtml(err.message)}</p>
        <button type="button" class="btn btn-dark" id="errBackBtn">Назад кон огласите</button>
      </div>
    `;
    $('errBackBtn').addEventListener('click', () => navigateTo('browse'));
  }
}

function renderListingDetail() {
  const item = state.activeListing;
  const comments = state.activeComments;
  const container = $('detailContainer');
  const isOwner = state.user && state.user.id === item.user_id;
  const images = (item.images || []).map(safeImageUrl).filter(Boolean);
  const currentImg = images[state.activeListingImageIdx] || images[0] || '';

  const carSpecsHtml =
    item.category === 'Автомобили' &&
    (item.car_year || item.car_mileage !== null || item.car_fuel || item.car_transmission)
      ? `
        <div class="car-specs-grid">
          ${item.car_year ? `<div class="spec-item"><small>Година</small><strong>${escapeHtml(item.car_year)}</strong></div>` : ''}
          ${item.car_mileage !== null ? `<div class="spec-item"><small>Километража</small><strong>${escapeHtml(Number(item.car_mileage).toLocaleString('mk-MK'))} км</strong></div>` : ''}
          ${item.car_fuel ? `<div class="spec-item"><small>Гориво</small><strong>${escapeHtml(item.car_fuel)}</strong></div>` : ''}
          ${item.car_transmission ? `<div class="spec-item"><small>Менувач</small><strong>${escapeHtml(item.car_transmission)}</strong></div>` : ''}
        </div>
      `
      : '';

  const sellerInitial = escapeHtml((item.seller_name || 'П').trim().charAt(0).toUpperCase());

  container.innerHTML = `
    <div class="detail-topbar">
      <button type="button" class="btn btn-outline btn-sm" id="detailBackBtn">← Назад</button>
      <div class="detail-topbar-actions">
        <span class="comment-date">Објавено ${escapeHtml(formatDate(item.created_at))}</span>
        <button type="button" class="btn btn-outline btn-sm" id="detailFavBtn">
          ${ICONS.heart(item.is_favorited)} ${item.is_favorited ? 'Зачувано' : 'Зачувај'}
        </button>
        <button type="button" class="btn btn-outline btn-sm" id="copyLinkBtn">
          ${ICONS.share} Сподели
        </button>
        ${!isOwner ? `<button type="button" class="btn btn-ghost btn-sm" id="reportListingBtn">${ICONS.flag} Пријави</button>` : ''}
      </div>
    </div>

    <div class="detail-grid">
      <div class="detail-main">
        <div class="card detail-media-card">
          <div class="detail-media-wrap" id="detailMainMedia">
            ${
              currentImg
                ? `<img src="${escapeHtml(currentImg)}" alt="${escapeHtml(item.title)}" />`
                : `<div class="card-placeholder">${ICONS.camera}<span>Нема прикачена фотографија</span></div>`
            }
          </div>
          ${
            images.length > 1
              ? `
                <div class="gallery-thumbs">
                  ${images
                    .map(
                      (img, idx) => `
                        <button type="button" class="gallery-thumb ${idx === state.activeListingImageIdx ? 'active' : ''}" data-img-idx="${idx}">
                          <img src="${escapeHtml(img)}" alt="" />
                        </button>
                      `
                    )
                    .join('')}
                </div>
              `
              : ''
          }
        </div>

        <div class="card detail-content-card">
          <div class="detail-meta-row">
            <span>${escapeHtml(item.category)}</span>
            <span>·</span>
            <span>Состојба: ${escapeHtml(item.condition)}</span>
            <span>·</span>
            <span>${escapeHtml(item.city)}</span>
            ${item.status === 'sold' ? '<span class="status-tag status-tag-sold">ПРОДАДЕНО</span>' : ''}
          </div>
          <h1 class="detail-title">${escapeHtml(item.title)}</h1>
          ${carSpecsHtml}
          <p class="detail-description">${escapeHtml(item.description)}</p>
        </div>

        <div class="card comments-card">
          <h2>Коментари (${comments.length})</h2>
          <form id="commentForm" class="comment-form">
            ${
              state.user
                ? `<div class="comment-date">Коментирате како <strong>${escapeHtml(state.user.name)}</strong></div>`
                : `
                  <div class="field">
                    <label for="commentAuthorName">Вашето име *</label>
                    <input type="text" id="commentAuthorName" required maxlength="60" placeholder="пр. Никола" />
                  </div>
                `
            }
            <div class="field">
              <label for="commentBody">Коментар *</label>
              <textarea id="commentBody" rows="3" required maxlength="1000" placeholder="Поставете прашање за предметот..."></textarea>
            </div>
            <div>
              <button type="submit" class="btn btn-dark btn-sm">Објави коментар</button>
            </div>
          </form>

          <div class="comment-list" id="commentList">
            ${renderCommentsHtml(comments, item.user_id)}
          </div>
        </div>
      </div>

      <aside class="detail-sidebar">
        <div class="card price-card">
          <div class="detail-price">${escapeHtml(formatPrice(item.price, item.currency))}</div>
          <div class="comment-date">${item.negotiable ? 'Цената е по договор' : 'Фиксна цена'}</div>
          <div class="no-payment-box">
            Плаќањето не се врши преку веб-страницата. Цената и преземањето се договараат директно со продавачот.
          </div>
        </div>

        <div class="card contact-card">
          <h3>Продавач и контакт</h3>
          <div class="seller-row">
            <div class="avatar-circle">${sellerInitial}</div>
            <div>
              <button type="button" class="seller-link-btn" id="viewSellerListingsBtn">${escapeHtml(item.seller_name)}</button>
              <div class="comment-date">${escapeHtml(item.city)} · види ги сите огласи</div>
            </div>
          </div>

          <div class="contact-list">
            <div class="contact-row">
              <small>Телефон</small>
              <a href="tel:${escapeHtml(item.contact_phone)}" style="display:inline-flex;align-items:center;gap:6px;">
                ${ICONS.phone} <strong>${escapeHtml(item.contact_phone)}</strong>
              </a>
            </div>
            ${
              item.contact_email
                ? `
                  <div class="contact-row">
                    <small>Е-пошта</small>
                    <a href="mailto:${escapeHtml(item.contact_email)}">${escapeHtml(item.contact_email)}</a>
                  </div>
                `
                : ''
            }
            ${
              item.contact_note
                ? `
                  <div class="contact-row">
                    <small>Белешка</small>
                    <span>${escapeHtml(item.contact_note)}</span>
                  </div>
                `
                : ''
            }
          </div>

          ${
            !isOwner
              ? `
                <button type="button" class="btn btn-primary btn-block" id="messageSellerBtn">Испрати порака</button>
                <div class="quick-msg-box">
                  <span class="quick-msg-label">Брзи прашања до продавачот:</span>
                  <div class="quick-msg-chips">
                    <button type="button" class="quick-chip" data-quick="Здраво, дали предметот е сè уште достапен?">Дали е сè уште достапно?</button>
                    <button type="button" class="quick-chip" data-quick="Здраво, кога може да се види во живо?">Кога може да се види во живо?</button>
                    <button type="button" class="quick-chip" data-quick="Здраво, која е последната цена за готово?">Која е последната цена?</button>
                  </div>
                </div>
              `
              : `<div class="comment-date">Ова е ваш оглас.</div>`
          }
        </div>

        ${
          isOwner
            ? `
              <div class="card owner-card">
                <h3>Управување</h3>
                <div class="owner-actions">
                  <button type="button" class="btn btn-outline btn-sm" id="editListingBtn">Измени оглас</button>
                  <button type="button" class="btn btn-outline btn-sm" id="toggleSoldBtn">
                    ${item.status === 'sold' ? 'Врати во активни' : 'Означи како продадено'}
                  </button>
                  <button type="button" class="btn btn-danger btn-sm" id="deleteListingBtn">Избриши оглас</button>
                </div>
              </div>
            `
            : ''
        }
      </aside>
    </div>
  `;

  $('detailBackBtn').addEventListener('click', () => navigateTo('browse'));
  $('detailFavBtn').addEventListener('click', () => toggleFavorite(item.id));
  $('viewSellerListingsBtn').addEventListener('click', () => navigateTo('seller', item.user_id));

  if (currentImg) {
    $('detailMainMedia').addEventListener('click', () => openLightbox(currentImg));
  }

  container.querySelectorAll('.gallery-thumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeListingImageIdx = Number(btn.dataset.imgIdx);
      renderListingDetail();
    });
  });

  $('copyLinkBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Линкот е копиран.', 'success');
    } catch {
      showToast('Копирајте го линкот од адресната лента.');
    }
  });

  if ($('reportListingBtn')) {
    $('reportListingBtn').addEventListener('click', () => {
      $('reportListingId').value = String(item.id);
      $('reportDetails').value = '';
      $('reportModal').classList.remove('hidden');
    });
  }

  if ($('messageSellerBtn')) {
    $('messageSellerBtn').addEventListener('click', () => startConversation(item.id, item.user_id));
  }

  container.querySelectorAll('.quick-chip').forEach((btn) => {
    btn.addEventListener('click', () => startConversation(item.id, item.user_id, btn.dataset.quick));
  });

  if (isOwner) {
    $('editListingBtn').addEventListener('click', () => navigateTo('publish', item.id));
    $('toggleSoldBtn').addEventListener('click', () => toggleListingStatus(item));
    $('deleteListingBtn').addEventListener('click', () => confirmDeleteListing(item.id, 'browse'));
  }

  $('commentForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const bodyEl = $('commentBody');
    const authorEl = $('commentAuthorName');
    const bodyText = bodyEl.value.trim();
    const authorName = state.user ? state.user.name : (authorEl ? authorEl.value.trim() : '');

    if (!state.user && authorName.length < 2) {
      showToast('Внесете го вашето име за да коментирате.', 'error');
      return;
    }
    if (bodyText.length < 2) {
      showToast('Коментарот не може да биде празен.', 'error');
      return;
    }

    try {
      const { data, error } = await supabaseClient
        .from('comments')
        .insert({
          listing_id: item.id,
          user_id: state.user ? state.user.id : null,
          author_name: authorName,
          body: bodyText
        })
        .select('*')
        .single();

      if (error) throw error;
      state.activeComments.push(data);
      renderListingDetail();
      showToast('Коментарот е објавен.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  bindCommentDeleteButtons();
}

function renderCommentsHtml(comments, listingOwnerId) {
  if (!comments.length) {
    return '<p class="comment-date">Сè уште нема коментари.</p>';
  }

  return comments
    .map((c) => {
      const canDelete = state.user && (state.user.id === c.user_id || state.user.id === listingOwnerId);
      return `
        <div class="comment-item" data-comment-id="${c.id}">
          <div class="comment-head">
            <div>
              <span class="comment-author">${escapeHtml(c.author_name)}</span>
              ${c.user_id === listingOwnerId ? '<span class="status-tag" style="margin-left:6px;">Продавач</span>' : ''}
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="comment-date">${escapeHtml(formatDate(c.created_at))}</span>
              ${canDelete ? `<button type="button" class="btn btn-danger-ghost btn-xs delete-comment-btn" data-id="${c.id}">Избриши</button>` : ''}
            </div>
          </div>
          <p class="comment-body">${escapeHtml(c.body)}</p>
        </div>
      `;
    })
    .join('');
}

function bindCommentDeleteButtons() {
  document.querySelectorAll('.delete-comment-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const commentId = Number(btn.dataset.id);
      openConfirmModal('Бришење коментар', 'Дали сте сигурни дека сакате да го избришете овој коментар?', async () => {
        try {
          const { error } = await supabaseClient.from('comments').delete().eq('id', commentId);
          if (error) throw error;
          state.activeComments = state.activeComments.filter((c) => c.id !== commentId);
          renderListingDetail();
          showToast('Коментарот е избришан.', 'success');
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    });
  });
}

async function toggleListingStatus(item) {
  const nextStatus = item.status === 'sold' ? 'active' : 'sold';
  try {
    const { data, error } = await supabaseClient
      .from('listings')
      .update({ status: nextStatus, updated_at: new Date().toISOString() })
      .eq('id', item.id)
      .select('*, seller:profiles!user_id(id, name, city, created_at)')
      .single();

    if (error) throw error;
    state.activeListing = {
      ...data,
      images: Array.isArray(data.images) ? data.images : [],
      seller_name: data.seller?.name || item.seller_name,
      is_favorited: state.favoriteIds.has(data.id)
    };
    renderListingDetail();
    showToast(
      nextStatus === 'sold' ? 'Огласот е означен како продаден.' : 'Огласот е вратен во активни.',
      'success'
    );
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function confirmDeleteListing(listingId, redirectView = 'browse') {
  openConfirmModal(
    'Бришење оглас',
    'Дали сте сигурни дека сакате трајно да го избришете овој оглас?',
    async () => {
      try {
        const { error } = await supabaseClient.from('listings').delete().eq('id', listingId);
        if (error) throw error;
        showToast('Огласот е избришан.', 'success');
        navigateTo(redirectView);
      } catch (err) {
        showToast(err.message, 'error');
      }
    }
  );
}

// Publish / Edit Form
function updateCarSpecsVisibility() {
  const isCar = $('itemCategory').value === 'Автомобили';
  $('carSpecsSection').classList.toggle('hidden', !isCar);
}

function renderUploadGallery() {
  const gallery = $('uploadGallery');
  if (!state.uploadedImages.length) {
    gallery.classList.add('hidden');
    gallery.innerHTML = '';
    return;
  }
  gallery.classList.remove('hidden');
  gallery.innerHTML = state.uploadedImages
    .map(
      (url, idx) => `
        <div class="upload-thumb-card">
          <img src="${escapeHtml(url)}" alt="" />
          <button type="button" class="upload-thumb-remove" data-idx="${idx}" aria-label="Отстрани слика">✕</button>
        </div>
      `
    )
    .join('');

  gallery.querySelectorAll('.upload-thumb-remove').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      state.uploadedImages.splice(idx, 1);
      renderUploadGallery();
    });
  });
}

async function preparePublishForm(editId = null) {
  const form = $('listingForm');
  form.reset();
  $('editListingId').value = '';
  state.uploadedImages = [];
  renderUploadGallery();

  if (editId) {
    $('publishHeading').textContent = 'Измени оглас';
    $('submitListingBtn').textContent = 'Зачувај промени';
    try {
      const { data: l, error } = await supabaseClient
        .from('listings')
        .select('*')
        .eq('id', editId)
        .maybeSingle();

      if (error) throw error;
      if (!l || !state.user || l.user_id !== state.user.id) {
        showToast('Немате дозвола да го менувате овој оглас.', 'error');
        navigateTo('browse');
        return;
      }

      $('editListingId').value = String(l.id);
      $('itemTitle').value = l.title;
      $('itemCategory').value = l.category;
      $('itemCondition').value = l.condition;
      $('itemPrice').value = String(l.price);
      $('itemCurrency').value = l.currency;
      $('itemCity').value = l.city;
      $('itemNegotiable').checked = Boolean(l.negotiable);
      $('itemDescription').value = l.description;
      $('contactPhone').value = l.contact_phone;
      $('contactEmail').value = l.contact_email || '';
      $('contactNote').value = l.contact_note || '';
      $('carYear').value = l.car_year || '';
      $('carMileage').value = l.car_mileage !== null ? String(l.car_mileage) : '';
      $('carFuel').value = l.car_fuel || '';
      $('carTransmission').value = l.car_transmission || '';
      state.uploadedImages = (Array.isArray(l.images) ? l.images : [])
        .map(safeImageUrl)
        .filter(Boolean)
        .slice(0, 4);
      renderUploadGallery();
      updateCarSpecsVisibility();
    } catch (err) {
      showToast(err.message, 'error');
      navigateTo('browse');
    }
    return;
  }

  $('publishHeading').textContent = 'Објави нов оглас';
  $('submitListingBtn').textContent = 'Објави оглас';
  $('itemCategory').value = 'Автомобили';
  if (state.user) {
    $('itemCity').value = state.user.city || 'Скопје';
    $('contactPhone').value = state.user.phone || '';
    $('contactEmail').value = state.user.email || '';
  }
  updateCarSpecsVisibility();
}

function randomHex(bytes = 6) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function uploadSelectedFiles(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length || !state.user) return;

  const remaining = 4 - state.uploadedImages.length;
  if (remaining <= 0) {
    showToast('Можете да прикачите најмногу 4 фотографии.', 'error');
    return;
  }

  const extByMime = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/gif': 'gif'
  };

  const batch = files.slice(0, remaining);
  $('selectImageBtn').disabled = true;
  $('selectImageBtn').textContent = 'Се прикачува...';

  try {
    for (const file of batch) {
      const ext = extByMime[file.type];
      if (!ext) {
        showToast(`Неподдржан формат (${file.name}).`, 'error');
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        showToast(`Сликата ${file.name} надминува 5 MB.`, 'error');
        continue;
      }
      const filePath = `${state.user.id}/${Date.now()}-${randomHex()}.${ext}`;
      const { error } = await supabaseClient.storage
        .from('listing-images')
        .upload(filePath, file, { contentType: file.type, upsert: false });

      if (error) throw error;
      const { data: pub } = supabaseClient.storage.from('listing-images').getPublicUrl(filePath);
      if (pub && safeImageUrl(pub.publicUrl)) {
        state.uploadedImages.push(pub.publicUrl);
      }
    }
    renderUploadGallery();
  } catch (err) {
    showToast(err.message || 'Грешка при прикачување слика.', 'error');
  } finally {
    $('selectImageBtn').disabled = false;
    $('selectImageBtn').textContent = 'Додај фотографии';
  }
}

// Internal Messaging
async function startConversation(listingId, sellerId, initialMessage = '') {
  if (!state.user) {
    openAuthModal('login', () => startConversation(listingId, sellerId, initialMessage));
    showToast('Најавете се за да испратите порака.');
    return;
  }
  if (sellerId === state.user.id) {
    showToast('Не можете да испратите порака за сопствен оглас.', 'error');
    return;
  }

  try {
    let { data: conv, error: findErr } = await supabaseClient
      .from('conversations')
      .select('*')
      .eq('listing_id', listingId)
      .eq('buyer_id', state.user.id)
      .maybeSingle();

    if (findErr) throw findErr;

    if (!conv) {
      const { data: created, error: createErr } = await supabaseClient
        .from('conversations')
        .insert({
          listing_id: listingId,
          buyer_id: state.user.id,
          seller_id: sellerId
        })
        .select('*')
        .single();
      if (createErr) throw createErr;
      conv = created;
    }

    if (initialMessage) {
      const { error: msgErr } = await supabaseClient.from('messages').insert({
        conversation_id: conv.id,
        sender_id: state.user.id,
        body: initialMessage
      });
      if (msgErr) throw msgErr;
      await supabaseClient
        .from('conversations')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', conv.id);
    }

    navigateTo('messages', conv.id);
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function loadConversations(selectConvId = null) {
  if (!state.configured || !state.user) return;
  try {
    const { data, error } = await supabaseClient
      .from('conversations')
      .select(`
        id, listing_id, buyer_id, seller_id, updated_at,
        listing:listings(id, title, price, currency, images, status),
        buyer:profiles!buyer_id(id, name),
        seller:profiles!seller_id(id, name),
        messages(id, body, sender_id, is_read, created_at)
      `)
      .or(`buyer_id.eq.${state.user.id},seller_id.eq.${state.user.id}`)
      .order('updated_at', { ascending: false });

    if (error) throw error;

    state.conversations = (data || []).map((c) => {
      const msgs = (c.messages || []).slice().sort((a, b) => a.id - b.id);
      const last = msgs[msgs.length - 1];
      const unreadCount = msgs.filter((m) => m.sender_id !== state.user.id && !m.is_read).length;
      const otherName = c.buyer_id === state.user.id ? (c.seller?.name || 'Продавач') : (c.buyer?.name || 'Купувач');
      const images = Array.isArray(c.listing?.images) ? c.listing.images : [];
      return {
        ...c,
        listing_title: c.listing?.title || 'Оглас',
        listing_price: c.listing?.price || 0,
        listing_currency: c.listing?.currency || 'EUR',
        listing_image: images[0] || '',
        buyer_name: c.buyer?.name || 'Купувач',
        seller_name: c.seller?.name || 'Продавач',
        other_user_name: otherName,
        last_message: last ? last.body : '',
        unread_count: unreadCount,
        _messages: msgs
      };
    });

    await refreshUnreadAndFavorites();

    if (selectConvId) {
      state.activeConversationId = Number(selectConvId);
    } else if (!state.activeConversationId && state.conversations.length > 0) {
      state.activeConversationId = state.conversations[0].id;
    }

    renderConversationList();
    if (state.activeConversationId) {
      await openConversation(state.activeConversationId);
    } else {
      renderEmptyChat();
    }
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function renderConversationList() {
  const listEl = $('convList');
  if (!state.conversations.length) {
    listEl.innerHTML = `
      <div style="padding:20px;color:var(--ink-soft);font-size:0.88rem;">
        Немате активни разговори. Отворете оглас и кликнете „Испрати порака“.
      </div>
    `;
    return;
  }

  listEl.innerHTML = state.conversations
    .map((c) => {
      const thumb = safeImageUrl(c.listing_image);
      const isActive = c.id === state.activeConversationId;
      return `
        <button type="button" class="conv-item ${isActive ? 'active' : ''}" data-conv-id="${c.id}">
          ${
            thumb
              ? `<img class="conv-thumb" src="${escapeHtml(thumb)}" alt="" />`
              : `<div class="conv-thumb" style="display:flex;align-items:center;justify-content:center;color:var(--ink-soft);">${ICONS.camera}</div>`
          }
          <div class="conv-meta">
            <div class="conv-top">
              <span class="conv-user">${escapeHtml(c.other_user_name)}</span>
              ${c.unread_count > 0 ? `<span class="badge">${c.unread_count}</span>` : ''}
            </div>
            <div class="conv-listing">${escapeHtml(c.listing_title)}</div>
            <div class="conv-preview">${escapeHtml(c.last_message || 'Нов разговор')}</div>
          </div>
        </button>
      `;
    })
    .join('');

  listEl.querySelectorAll('.conv-item').forEach((btn) => {
    btn.addEventListener('click', () => openConversation(Number(btn.dataset.convId)));
  });
}

function renderEmptyChat() {
  $('chatPane').innerHTML = `
    <div class="chat-empty">
      <h3>Изберете разговор</h3>
      <p>Кликнете на некој разговор од левата страна или испратете порака директно од оглас.</p>
    </div>
  `;
}

async function openConversation(convId) {
  state.activeConversationId = convId;
  const conv = state.conversations.find((c) => c.id === convId);
  if (!conv) return;

  try {
    const { data: messages, error } = await supabaseClient
      .from('messages')
      .select('*')
      .eq('conversation_id', convId)
      .order('created_at', { ascending: true });

    if (error) throw error;

    const hasUnread = (messages || []).some((m) => m.sender_id !== state.user.id && !m.is_read);
    if (hasUnread) {
      await supabaseClient
        .from('messages')
        .update({ is_read: true })
        .eq('conversation_id', convId)
        .neq('sender_id', state.user.id)
        .eq('is_read', false);
      conv.unread_count = 0;
      await refreshUnreadAndFavorites();
    }

    renderConversationList();
    renderChatThread(conv, messages || []);
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function renderChatThread(conv, messages) {
  const otherName = state.user && state.user.id === conv.buyer_id ? conv.seller_name : conv.buyer_name;
  const chatPane = $('chatPane');

  chatPane.innerHTML = `
    <div class="chat-header">
      <div>
        <strong>${escapeHtml(otherName)}</strong>
        <div class="comment-date">
          <a href="#/oglas/${conv.listing_id}">${escapeHtml(conv.listing_title)}</a>
          · ${escapeHtml(formatPrice(conv.listing_price, conv.listing_currency))}
        </div>
      </div>
      <a href="#/oglas/${conv.listing_id}" class="btn btn-outline btn-xs">Отвори оглас</a>
    </div>

    <div class="chat-messages" id="chatMessagesList">
      ${
        messages.length
          ? messages
              .map((m) => {
                const mine = state.user && m.sender_id === state.user.id;
                return `
                  <div class="msg-bubble ${mine ? 'msg-mine' : 'msg-theirs'}">
                    <div>${escapeHtml(m.body)}</div>
                    <span class="msg-time">${escapeHtml(formatDate(m.created_at))}</span>
                  </div>
                `;
              })
              .join('')
          : '<div class="chat-empty"><p>Напишете ја првата порака.</p></div>'
      }
    </div>

    <form class="chat-composer" id="chatComposerForm">
      <input type="text" id="chatMessageInput" maxlength="2000" placeholder="Напишете порака..." autocomplete="off" required />
      <button type="submit" class="btn btn-dark">Испрати</button>
    </form>
  `;

  const msgBox = $('chatMessagesList');
  msgBox.scrollTop = msgBox.scrollHeight;

  $('chatComposerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = $('chatMessageInput');
    const text = input.value.trim();
    if (!text) return;

    input.disabled = true;
    try {
      const { error: msgErr } = await supabaseClient.from('messages').insert({
        conversation_id: conv.id,
        sender_id: state.user.id,
        body: text
      });
      if (msgErr) throw msgErr;

      await supabaseClient
        .from('conversations')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', conv.id);

      input.value = '';
      await loadConversations(conv.id);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      input.disabled = false;
      const refreshedInput = $('chatMessageInput');
      if (refreshedInput) refreshedInput.focus();
    }
  });
}

async function pollActiveMessages() {
  if (!state.configured || !state.user) return;
  try {
    const inputEl = $('chatMessageInput');
    const draft = inputEl ? inputEl.value : '';
    const wasFocused = inputEl && document.activeElement === inputEl;

    if (state.activeConversationId) {
      const { data: msgs } = await supabaseClient
        .from('messages')
        .select('*')
        .eq('conversation_id', state.activeConversationId)
        .order('created_at', { ascending: true });

      const msgBox = $('chatMessagesList');
      const prevCount = msgBox ? msgBox.querySelectorAll('.msg-bubble').length : -1;
      if ((msgs || []).length !== prevCount) {
        await loadConversations(state.activeConversationId);
        const newInput = $('chatMessageInput');
        if (newInput) {
          newInput.value = draft;
          if (wasFocused) newInput.focus();
        }
      }
    }
  } catch {
    // silent poll
  }
}

// My Listings
async function loadMyListings() {
  const container = $('myListingsContainer');
  container.innerHTML = '<div class="card my-listing-row">Се вчитуваат вашите огласи...</div>';

  try {
    const { data, error } = await supabaseClient
      .from('listings')
      .select('*')
      .eq('user_id', state.user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    const items = data || [];

    if (!items.length) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>Сè уште немате објавено огласи</h3>
          <p>Кликнете „+ Нов оглас“ за да го објавите вашиот прв предмет.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = items
      .map((item) => {
        const imgs = Array.isArray(item.images) ? item.images : [];
        const img = safeImageUrl(imgs[0]);
        return `
          <div class="card my-listing-row">
            ${
              img
                ? `<img class="my-listing-thumb" src="${escapeHtml(img)}" alt="" />`
                : `<div class="my-listing-thumb" style="display:flex;align-items:center;justify-content:center;color:var(--ink-soft);">${ICONS.camera}</div>`
            }
            <div class="my-listing-info">
              <h3><a href="#/oglas/${item.id}">${escapeHtml(item.title)}</a></h3>
              <div class="comment-date">
                ${escapeHtml(formatPrice(item.price, item.currency))} · ${escapeHtml(item.category)} · ${escapeHtml(item.city)}
                ${item.status === 'sold' ? '· <strong style="color:var(--danger);">ПРОДАДЕНО</strong>' : '· <strong style="color:var(--success);">Активен</strong>'}
              </div>
            </div>
            <div class="my-listing-actions">
              <button type="button" class="btn btn-outline btn-xs my-edit-btn" data-id="${item.id}">Измени</button>
              <button type="button" class="btn btn-outline btn-xs my-toggle-btn" data-id="${item.id}" data-status="${item.status}">
                ${item.status === 'sold' ? 'Активирај' : 'Означи продадено'}
              </button>
              <button type="button" class="btn btn-danger-ghost btn-xs my-del-btn" data-id="${item.id}">Избриши</button>
            </div>
          </div>
        `;
      })
      .join('');

    container.querySelectorAll('.my-edit-btn').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo('publish', Number(btn.dataset.id)));
    });
    container.querySelectorAll('.my-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = Number(btn.dataset.id);
        const nextStatus = btn.dataset.status === 'sold' ? 'active' : 'sold';
        try {
          const { error: upErr } = await supabaseClient
            .from('listings')
            .update({ status: nextStatus, updated_at: new Date().toISOString() })
            .eq('id', id);
          if (upErr) throw upErr;
          showToast('Статусот е ажуриран.', 'success');
          loadMyListings();
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    });
    container.querySelectorAll('.my-del-btn').forEach((btn) => {
      btn.addEventListener('click', () => confirmDeleteListing(Number(btn.dataset.id), 'my-listings'));
    });
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function bindGlobalEvents() {
  document.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.nav));
  });
  $('brandLink').addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('browse');
  });
  $('publishBackBtn').addEventListener('click', () => navigateTo('browse'));
  $('cancelPublishBtn').addEventListener('click', () => navigateTo('browse'));
  $('myListingsNewBtn').addEventListener('click', () => navigateTo('publish'));

  $('viewModeGrid').addEventListener('click', () => {
    state.viewMode = 'grid';
    localStorage.setItem('kp_view_mode', 'grid');
    updateViewModeButtons();
  });
  $('viewModeList').addEventListener('click', () => {
    state.viewMode = 'list';
    localStorage.setItem('kp_view_mode', 'list');
    updateViewModeButtons();
  });

  // Search & Filters
  $('navSearchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.filters.q = $('navSearchInput').value.trim();
    if (state.view !== 'browse') {
      navigateTo('browse');
    } else {
      loadListings();
    }
  });

  $('filterCity').addEventListener('change', (e) => {
    state.filters.city = e.target.value;
    loadListings();
  });
  $('filterCurrency').addEventListener('change', (e) => {
    state.filters.currency = e.target.value;
    loadListings();
  });
  $('filterMinPrice').addEventListener('input', (e) => {
    state.filters.minPrice = e.target.value;
    loadListings();
  });
  $('filterMaxPrice').addEventListener('input', (e) => {
    state.filters.maxPrice = e.target.value;
    loadListings();
  });
  $('filterSort').addEventListener('change', (e) => {
    state.filters.sort = e.target.value;
    loadListings();
  });
  $('resetFiltersBtn').addEventListener('click', () => {
    state.filters = {
      q: '',
      category: 'Сите',
      city: 'Сите градови',
      currency: '',
      minPrice: '',
      maxPrice: '',
      sort: 'newest',
      favoritesOnly: false,
      sellerId: null,
      sellerInfo: null
    };
    $('navSearchInput').value = '';
    $('filterCity').value = 'Сите градови';
    $('filterCurrency').value = '';
    $('filterMinPrice').value = '';
    $('filterMaxPrice').value = '';
    $('filterSort').value = 'newest';
    renderCategoryBar();
    loadListings();
  });

  // Publish Form
  $('itemCategory').addEventListener('change', updateCarSpecsVisibility);

  const fileInput = $('imageFileInput');
  $('selectImageBtn').addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    if (e.target.files.length) uploadSelectedFiles(e.target.files);
    fileInput.value = '';
  });

  const uploadBox = $('uploadBox');
  uploadBox.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadBox.classList.add('dragover');
  });
  uploadBox.addEventListener('dragleave', () => uploadBox.classList.remove('dragover'));
  uploadBox.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadBox.classList.remove('dragover');
    if (e.dataTransfer.files.length) uploadSelectedFiles(e.dataTransfer.files);
  });

  $('listingForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!state.user) return;

    const editId = $('editListingId').value;
    const category = $('itemCategory').value;
    const title = $('itemTitle').value.trim();
    const price = Math.round(Number($('itemPrice').value));
    const description = $('itemDescription').value.trim();
    const contactPhone = $('contactPhone').value.trim();

    if (title.length < 3) {
      showToast('Насловот мора да содржи најмалку 3 карактери.', 'error');
      return;
    }
    if (!Number.isInteger(price) || price < 0) {
      showToast('Внесете валидна цена.', 'error');
      return;
    }
    if (description.length < 10) {
      showToast('Описот мора да содржи најмалку 10 карактери.', 'error');
      return;
    }
    if (contactPhone.length < 6) {
      showToast('Внесете валиден телефонски број за контакт.', 'error');
      return;
    }

    const payload = {
      user_id: state.user.id,
      title,
      category,
      condition: $('itemCondition').value,
      price,
      currency: $('itemCurrency').value,
      negotiable: $('itemNegotiable').checked,
      city: $('itemCity').value,
      description,
      images: state.uploadedImages,
      contact_phone: contactPhone,
      contact_email: $('contactEmail').value.trim(),
      contact_note: $('contactNote').value.trim(),
      car_year: category === 'Автомобили' && $('carYear').value ? Number($('carYear').value) : null,
      car_mileage: category === 'Автомобили' && $('carMileage').value !== '' ? Number($('carMileage').value) : null,
      car_fuel: category === 'Автомобили' ? $('carFuel').value : '',
      car_transmission: category === 'Автомобили' ? $('carTransmission').value : '',
      updated_at: new Date().toISOString()
    };

    const submitBtn = $('submitListingBtn');
    submitBtn.disabled = true;
    try {
      let savedId;
      if (editId) {
        const { data, error } = await supabaseClient
          .from('listings')
          .update(payload)
          .eq('id', Number(editId))
          .select('id')
          .single();
        if (error) throw error;
        savedId = data.id;
        showToast('Огласот е изменет.', 'success');
      } else {
        const { data, error } = await supabaseClient
          .from('listings')
          .insert(payload)
          .select('id')
          .single();
        if (error) throw error;
        savedId = data.id;
        showToast('Огласот е објавен!', 'success');
      }
      navigateTo('detail', savedId);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      submitBtn.disabled = false;
    }
  });

  // Auth Modal
  $('closeAuthModalBtn').addEventListener('click', closeAuthModal);
  $('authModal').addEventListener('click', (e) => {
    if (e.target === $('authModal')) closeAuthModal();
  });

  document.querySelectorAll('.auth-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchAuthTab(btn.dataset.authTab));
  });

  $('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const { error } = await supabaseClient.auth.signInWithPassword({
        email: $('loginEmail').value.trim(),
        password: $('loginPassword').value
      });
      if (error) throw error;
      await refreshSession();
      onAuthSuccess();
    } catch (err) {
      showToast(translateAuthError(err), 'error');
    }
  });

  $('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = $('regName').value.trim();
    const email = $('regEmail').value.trim();
    const password = $('regPassword').value;
    const phone = $('regPhone').value.trim();
    const city = $('regCity').value;

    if (name.length < 2) {
      showToast('Името мора да содржи најмалку 2 карактери.', 'error');
      return;
    }
    if (password.length < 6) {
      showToast('Лозинката мора да содржи најмалку 6 карактери.', 'error');
      return;
    }

    try {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: { data: { name, city, phone } }
      });
      if (error) throw error;

      if (!data.session) {
        showToast('Профилот е креиран! Потврдете ја е-поштата, па најавете се.', 'success');
        switchAuthTab('login');
        return;
      }

      await refreshSession();
      onAuthSuccess();
    } catch (err) {
      showToast(translateAuthError(err), 'error');
    }
  });

  // Report Modal
  $('closeReportBtn').addEventListener('click', () => $('reportModal').classList.add('hidden'));
  $('cancelReportBtn').addEventListener('click', () => $('reportModal').classList.add('hidden'));
  $('reportForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = Number($('reportListingId').value);
    try {
      const { error } = await supabaseClient.from('reports').insert({
        listing_id: id,
        reporter_id: state.user ? state.user.id : null,
        reason: $('reportReason').value,
        details: $('reportDetails').value.trim()
      });
      if (error) throw error;
      $('reportModal').classList.add('hidden');
      showToast('Пријавата е испратена. Ви благодариме.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  // Confirm Modal
  $('closeConfirmBtn').addEventListener('click', closeConfirmModal);
  $('confirmCancelBtn').addEventListener('click', closeConfirmModal);
  $('confirmOkBtn').addEventListener('click', () => {
    const cb = state.confirmCallback;
    closeConfirmModal();
    if (cb) cb();
  });

  // Lightbox Modal
  $('closeLightboxBtn').addEventListener('click', closeLightbox);
  $('lightboxModal').addEventListener('click', (e) => {
    if (e.target === $('lightboxModal')) closeLightbox();
  });

  window.addEventListener('hashchange', handleHashChange);
}

function onAuthSuccess() {
  closeAuthModal();
  if (state.user) {
    showToast(`Добредојде, ${state.user.name}!`, 'success');
  }
  const pending = state.pendingAuthAction;
  state.pendingAuthAction = null;
  if (pending) {
    pending();
  } else if (state.view === 'detail' && state.activeListing) {
    loadListingDetail(state.activeListing.id);
  } else {
    loadListings();
  }
}

async function initApp() {
  initSupabase();
  initStaticSelects();
  initOptionsMenu();
  bindGlobalEvents();
  await refreshSession();
  handleHashChange();

  state.unreadPollTimer = setInterval(async () => {
    if (!state.user || !state.configured) return;
    await refreshUnreadAndFavorites();
  }, 15000);
}

document.addEventListener('DOMContentLoaded', initApp);


// ==========================================================================
// Опции Dropdown (Profile, Dark Mode, Compact View, Large Text)
// ==========================================================================
const OPTIONS_STORAGE_KEY = 'kp_user_options_v1';

function loadStoredOptions() {
  try {
    const raw = localStorage.getItem(OPTIONS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveStoredOptions(opts) {
  try {
    localStorage.setItem(OPTIONS_STORAGE_KEY, JSON.stringify(opts));
  } catch {
    // ignore storage quota errors
  }
}

function triggerPulse(el) {
  if (!el) return;
  el.classList.remove('is-pulsing');
  void el.offsetWidth;
  el.classList.add('is-pulsing');
}

function applyOptionsToDocument(opts) {
  const root = document.documentElement;
  root.setAttribute('data-theme', opts.darkMode ? 'dark' : 'light');
  root.setAttribute('data-compact', opts.compact ? 'true' : 'false');
  root.setAttribute('data-large-text', opts.largeText ? 'true' : 'false');
}

function syncOptionsProfileUI(opts) {
  const name = (state.user && state.user.name) || opts.profileName || 'Гостин';
  const city = (state.user && state.user.city) || opts.profileCity || '';
  const phone = (state.user && state.user.phone) || opts.profilePhone || '';
  const bio = (state.user && state.user.bio) || opts.profileBio || '';

  const avatarEl = $('optionsAvatar');
  const nameEl = $('optionsProfileName');
  const subEl = $('optionsProfileSub');
  if (avatarEl) avatarEl.textContent = (name.trim()[0] || 'К').toUpperCase();
  if (nameEl) nameEl.textContent = name;
  if (subEl) subEl.textContent = city ? `${city} • Уреди профил` : 'Преглед и уредување профил';

  if ($('optProfileName')) $('optProfileName').value = name === 'Гостин' ? '' : name;
  if ($('optProfileCity')) $('optProfileCity').value = city;
  if ($('optProfilePhone')) $('optProfilePhone').value = phone;
  if ($('optProfileBio')) $('optProfileBio').value = bio;
}

function initOptionsMenu() {
  const dropdown = $('optionsDropdown');
  const trigger = $('optionsTrigger');
  const backdrop = $('optionsBackdrop');
  const profileSection = $('optionsProfileSection');
  const profileToggle = $('optionsProfileToggle');
  const profileForm = $('optionsProfileForm');
  const darkBtn = $('optDarkModeBtn');
  const compactBtn = $('optCompactBtn');
  const largeTextBtn = $('optLargeTextBtn');

  if (!dropdown || !trigger) return;

  let opts = loadStoredOptions();
  applyOptionsToDocument(opts);
  syncOptionsProfileUI(opts);

  const syncSwitchStates = () => {
    if (darkBtn) darkBtn.setAttribute('aria-checked', String(Boolean(opts.darkMode)));
    if (compactBtn) compactBtn.setAttribute('aria-checked', String(Boolean(opts.compact)));
    if (largeTextBtn) largeTextBtn.setAttribute('aria-checked', String(Boolean(opts.largeText)));
  };
  syncSwitchStates();

  const setOpen = (open) => {
    dropdown.classList.toggle('is-open', open);
    if (backdrop) backdrop.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
    if (open) {
      syncOptionsProfileUI(opts);
    }
  };

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!dropdown.classList.contains('is-open'));
  });

  if (backdrop) {
    backdrop.addEventListener('click', () => setOpen(false));
  }

  document.addEventListener('click', (e) => {
    if (dropdown.classList.contains('is-open') && !dropdown.contains(e.target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dropdown.classList.contains('is-open')) {
      setOpen(false);
      trigger.focus();
    }
  });

  if (profileToggle && profileSection) {
    profileToggle.addEventListener('click', () => {
      const expanded = !profileSection.classList.contains('is-expanded');
      profileSection.classList.toggle('is-expanded', expanded);
      profileToggle.setAttribute('aria-expanded', String(expanded));
    });
  }

  if (profileForm) {
    profileForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const newName = ($('optProfileName')?.value || '').trim() || 'Гостин';
      const newCity = ($('optProfileCity')?.value || '').trim();
      const newPhone = ($('optProfilePhone')?.value || '').trim();
      const newBio = ($('optProfileBio')?.value || '').trim();

      opts = {
        ...opts,
        profileName: newName,
        profileCity: newCity,
        profilePhone: newPhone,
        profileBio: newBio,
      };
      saveStoredOptions(opts);

      if (state.user) {
        state.user.name = newName;
        state.user.city = newCity;
        state.user.phone = newPhone;
        state.user.bio = newBio;
        if (typeof renderAuthSlot === 'function') renderAuthSlot();
      }

      syncOptionsProfileUI(opts);
      const saveBtn = $('optProfileSaveBtn');
      triggerPulse(saveBtn);

      const statusEl = $('optProfileStatus');
      if (statusEl) {
        statusEl.textContent = 'Зачувано ✓';
        setTimeout(() => {
          statusEl.textContent = '';
        }, 2000);
      }

      if (state.configured && state.user && typeof supabaseClient !== 'undefined' && supabaseClient) {
        try {
          await supabaseClient.auth.updateUser({
            data: { name: newName, city: newCity, phone: newPhone, bio: newBio },
          });
        } catch {
          // local state already updated optimistically
        }
      }
    });
  }

  const bindToggle = (btn, key) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      opts = { ...opts, [key]: !opts[key] };
      saveStoredOptions(opts);
      applyOptionsToDocument(opts);
      syncSwitchStates();
      triggerPulse(btn);
    });
  };

  bindToggle(darkBtn, 'darkMode');
  bindToggle(compactBtn, 'compact');
  bindToggle(largeTextBtn, 'largeText');
}
