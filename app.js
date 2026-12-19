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
  flag: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
  eye: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  thumb: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>`,
  search: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  compare: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  print: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
  copy: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`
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
  const logoutBtn = $('optLogoutBtn');
  const logoutDivider = $('optLogoutDivider');
  const notifDropdown = $('notifDropdown');
  const optMyListings = $('optMyListingsBtn');
  const optSaved = $('optSavedBtn');

  if (state.user) {
    myListingsBtn.classList.remove('hidden');
    savedBtn.classList.remove('hidden');
    if (optMyListings) optMyListings.classList.remove('hidden');
    if (optSaved) optSaved.classList.remove('hidden');
    if (notifDropdown) notifDropdown.classList.remove('hidden');
    authSlot.innerHTML = '';
    if (logoutBtn) logoutBtn.classList.remove('hidden');
    if (logoutDivider) logoutDivider.classList.remove('hidden');
    if (typeof loadUserNotifications === 'function') loadUserNotifications();
  } else {
    myListingsBtn.classList.add('hidden');
    savedBtn.classList.add('hidden');
    if (optMyListings) optMyListings.classList.add('hidden');
    if (optSaved) optSaved.classList.add('hidden');
    if (notifDropdown) notifDropdown.classList.add('hidden');
    if (logoutBtn) logoutBtn.classList.add('hidden');
    if (logoutDivider) logoutDivider.classList.add('hidden');
    authSlot.innerHTML = `<button type="button" class="btn btn-outline btn-sm" id="openAuthBtn">Најава</button>`;
    $('openAuthBtn').addEventListener('click', () => openAuthModal('login'));
  }
  if (typeof syncOptionsProfileUI === 'function') {
    syncOptionsProfileUI(typeof loadStoredOptions === 'function' ? loadStoredOptions() : {});
  }
  const triggerLabel = document.querySelector('#optionsTrigger .options-trigger-label');
  if (triggerLabel) {
    triggerLabel.innerHTML = state.isFounder
      ? `Опции <span class="founder-badge" style="margin-left:4px;">${escapeHtml(state.founderBadge || 'Основач')}</span>`
      : 'Опции';
  }
  updateUnreadBadge(state.unreadMessages);
}

const LOCAL_FAVS_KEY = 'kp_favorites_v1';
const EUR_TO_MKD = 60;

function getLocalFavorites() {
  try {
    const raw = localStorage.getItem(LOCAL_FAVS_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveLocalFavorites(set) {
  try {
    localStorage.setItem(LOCAL_FAVS_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // ignore storage errors
  }
}

const PROHIBITED_PATTERNS = [
  /\b(porn|porno|xxx|nsfw|hentai|nude|nudes|naked|onlyfans|escort|sexwork|camgirl|blowjob|anal|milf|bdsm|fetish|cock|dick|pussy|boobs|tits|cum)\b/i,
  /\b(gore|beheading|snuff|necrophilia|bestiality|zoophilia|cp|csam|pedophil|rape|suicide|selfharm|self-harm)\b/i,
  /\b(p0rn|pr0n|s3x|n5fw|g0re)\b/i,
  /\b(kur|kuroj|kurac|kure|cicki|cicka|picka|pichka|ebanje|kurva|drolja|sise|penis|vagina)\b/i,
  /(порно|порнографија|сексуалн|ескорт|проституц|голотија|насилств|обезглав|самоубиств|курој|цицки|пичка|ебење|курва|клање)/i
];

function containsProhibitedContent(...fields) {
  const combined = fields
    .filter(Boolean)
    .map((v) => String(v))
    .join(' ');
  return PROHIBITED_PATTERNS.some((rx) => rx.test(combined));
}

const KP_PREMIUM_KEY = 'kp_premium_v1';

function getLocalPremiumSet() {
  try {
    const raw = localStorage.getItem(KP_PREMIUM_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function setLocalPremium(id, enabled = true) {
  const set = getLocalPremiumSet();
  if (enabled) set.add(Number(id));
  else set.delete(Number(id));
  try {
    localStorage.setItem(KP_PREMIUM_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // ignore storage errors
  }
}

function isListingPremium(item) {
  if (!item) return false;
  return Boolean(item.is_premium) || getLocalPremiumSet().has(Number(item.id));
}

async function activateListingPremium(listingId) {
  setLocalPremium(listingId, true);
  if (state.configured && supabaseClient) {
    try {
      await supabaseClient
        .from('listings')
        .update({ is_premium: true, updated_at: new Date().toISOString() })
        .eq('id', Number(listingId));
    } catch {
      // Fallback persisted locally if column is not yet added in Supabase
    }
  }
}

let _pendingPremiumCallback = null;

function openPremiumPayModal(onPaid) {
  if (state.isFounder) {
    if (onPaid) onPaid();
    return;
  }
  const modal = $('premiumPayModal');
  const form = $('premiumPayForm');
  if (!modal || !form) {
    if (onPaid) onPaid();
    return;
  }
  form.reset();
  _pendingPremiumCallback = onPaid;
  modal.classList.remove('hidden');
}

function initPremiumPayModal() {
  const modal = $('premiumPayModal');
  const form = $('premiumPayForm');
  if (!modal || !form) return;
  const close = () => {
    modal.classList.add('hidden');
    _pendingPremiumCallback = null;
  };
  if ($('closePremiumPayBtn')) $('closePremiumPayBtn').addEventListener('click', close);
  if ($('cancelPremiumPayBtn')) $('cancelPremiumPayBtn').addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('confirmPremiumPayBtn');
    if (btn) btn.disabled = true;
    try {
      const cb = _pendingPremiumCallback;
      modal.classList.add('hidden');
      _pendingPremiumCallback = null;
      if (cb) await cb();
    } finally {
      if (btn) btn.disabled = false;
    }
  });
}

function toMkd(price, currency) {
  const num = Number(price || 0);
  return String(currency || '').toUpperCase() === 'EUR' ? num * EUR_TO_MKD : num;
}

async function refreshUnreadAndFavorites() {
  const localFavs = getLocalFavorites();
  if (!state.configured || !state.user) {
    state.favoriteIds = localFavs;
    updateUnreadBadge(0);
    return;
  }
  try {
    const [msgRes, favRes] = await Promise.all([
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
    updateUnreadBadge(msgRes?.count || 0);
    if (!favRes.error && Array.isArray(favRes.data)) {
      const merged = new Set([...localFavs, ...favRes.data.map((r) => r.listing_id)]);
      state.favoriteIds = merged;
    } else {
      state.favoriteIds = localFavs;
    }
  } catch {
    state.favoriteIds = localFavs;
  }
}

async function verifyFounderStatus(accessToken) {
  state.isFounder = false;
  state.founderBadge = '';
  if (!accessToken) return;
  try {
    const res = await fetch('/.netlify/functions/founder', {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.isFounder) {
      state.isFounder = true;
      state.founderBadge = data.badge || 'Основач';
    }
  } catch {
    state.isFounder = false;
  }
}

async function founderDeleteListing(listingId) {
  if (!state.isFounder) return;
  openConfirmModal('Бришење оглас (Основач)', 'Дали сте сигурни дека сакате трајно да го избришете овој оглас?', async () => {
    try {
      const { data: { session } } = await supabaseClient.auth.getSession();
      const token = session?.access_token;
      if (!token) throw new Error('Недостасува сесија.');
      const res = await fetch(`/.netlify/functions/founder?id=${encodeURIComponent(listingId)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || 'Грешка при бришење.');
      showToast('Огласот е избришан од Основач.', 'success');
      navigateTo('browse');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

async function refreshSession() {
  if (!state.configured) {
    state.user = null;
    state.isFounder = false;
    renderAuthSlot();
    return;
  }
  try {
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (!session || !session.user) {
      state.user = null;
      state.isFounder = false;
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
    const fallbackName = session.user.email
      ? session.user.email.split('@')[0]
      : (session.user.phone || 'Корисник');
    state.user = {
      id: session.user.id,
      email: session.user.email || '',
      name: (profile && profile.name) || meta.name || fallbackName,
      city: (profile && profile.city) || meta.city || 'Скопје',
      phone: session.user.phone || meta.phone || '',
      avatar_url: (profile && profile.avatar_url) || meta.avatar_url || ''
    };
    await Promise.all([
      refreshUnreadAndFavorites(),
      verifyFounderStatus(session.access_token)
    ]);
  } catch {
    state.user = null;
    state.isFounder = false;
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
    live: $('viewLive'),
    'seller-profile': $('viewSellerProfile'),
    detail: $('viewDetail'),
    publish: $('viewPublish'),
    messages: $('viewMessages'),
    'my-listings': $('viewMyListings')
  };

  Object.entries(views).forEach(([key, el]) => {
    if (!el) return;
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
  if (viewName === 'live') {
    if (updateHash) location.hash = '#/vo-zivo';
    setActiveView('live');
    loadLiveFeed();
    subscribeLiveFeedRealtime();
    return;
  }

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
    if (updateHash) location.hash = `#/prodavac/${param}`;
    setActiveView('seller-profile');
    loadSellerProfilePage(String(param));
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
  if (hash === '#/vo-zivo') {
    navigateTo('live', null, false);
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
    const isOwnSeller = state.user && state.user.id === state.filters.sellerId;
    const opts = typeof loadStoredOptions === 'function' ? loadStoredOptions() : {};
    const biz = isOwnSeller && opts.isBusiness ? opts : null;
    const bizHtml = biz && biz.bizName
      ? `<div class="biz-card-box">
           <div><span class="biz-badge">Бизнис продавач</span> <strong>${escapeHtml(biz.bizName)}</strong></div>
           ${biz.bizTaxId ? `<div>ЕДБ/Рег. број: ${escapeHtml(biz.bizTaxId)}</div>` : ''}
           ${biz.bizAddress ? `<div>Адреса: ${escapeHtml(biz.bizAddress)}</div>` : ''}
           ${biz.bizHours ? `<div>Работно време: ${escapeHtml(biz.bizHours)}</div>` : ''}
           ${biz.bizWebsite ? `<div>Веб: <a href="${escapeHtml(biz.bizWebsite)}" target="_blank" rel="noopener noreferrer">${escapeHtml(biz.bizWebsite)}</a></div>` : ''}
         </div>`
      : '';
    const text = s
      ? `Огласи од <strong>${escapeHtml(s.name)}</strong> (${escapeHtml(s.city)} · ${s.active_count} активни)`
      : `Огласи од избраниот продавач`;
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <div style="flex:1;">
        <span>${text}</span>
        ${bizHtml}
      </div>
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

    if (state.filters.sort === 'popular') {
      query = query.order('views', { ascending: false }).order('id', { ascending: false });
    } else {
      query = query.order('created_at', { ascending: false }).order('id', { ascending: false });
    }

    const { data, error } = await query;
    if (error) throw error;

    const minMkd = state.filters.minPrice !== '' ? Number(state.filters.minPrice) : null;
    const maxMkd = state.filters.maxPrice !== '' ? Number(state.filters.maxPrice) : null;
    const hiddenSet = getHiddenListings();

    let mapped = (data || []).map((row) => ({
      ...row,
      images: Array.isArray(row.images) ? row.images : [],
      seller_name: row.seller?.name || 'Корисник',
      comment_count: row.comments?.[0]?.count || 0,
      is_favorited: state.favoriteIds.has(row.id),
      is_premium: isListingPremium(row)
    }));

    mapped = mapped.filter((item) => {
      if (hiddenSet.has(item.id)) return false;
      if (containsProhibitedContent(item.title, item.description, item.contact_note)) return false;
      if (state.filters.negotiableOnly && !item.negotiable) return false;
      const mkd = toMkd(item.price, item.currency);
      if (minMkd !== null && !Number.isNaN(minMkd) && mkd < minMkd) return false;
      if (maxMkd !== null && !Number.isNaN(maxMkd) && mkd > maxMkd) return false;
      return true;
    });

    if (state.filters.sort === 'price_asc') {
      mapped.sort((a, b) => toMkd(a.price, a.currency) - toMkd(b.price, b.currency));
    } else if (state.filters.sort === 'price_desc') {
      mapped.sort((a, b) => toMkd(b.price, b.currency) - toMkd(a.price, a.currency));
    }

    // Premium listings always appear first
    mapped.sort((a, b) => (b.is_premium ? 1 : 0) - (a.is_premium ? 1 : 0));

    state.listings = mapped;
    renderListingsGrid();
  } catch (err) {
    showToast(err.message || 'Грешка при вчитување огласи.', 'error');
  }
}

async function toggleFavorite(listingId) {
  const currentlySaved = state.favoriteIds.has(listingId);
  const favBtnEl = document.querySelector(`.fav-btn[data-fav-id="${listingId}"]`);
  if (favBtnEl) {
    favBtnEl.classList.add('is-blurring');
    setTimeout(() => favBtnEl.classList.remove('is-blurring'), 160);
  }

  // Optimistic local update (works even if Supabase favorites table has RLS/permission denied)
  if (currentlySaved) {
    state.favoriteIds.delete(listingId);
  } else {
    state.favoriteIds.add(listingId);
  }
  saveLocalFavorites(state.favoriteIds);

  if (state.configured && state.user) {
    try {
      if (currentlySaved) {
        await supabaseClient
          .from('favorites')
          .delete()
          .eq('user_id', state.user.id)
          .eq('listing_id', listingId);
      } else {
        await supabaseClient
          .from('favorites')
          .upsert({ user_id: state.user.id, listing_id: listingId });
      }
    } catch {
      // Fallback to local favorites silently on permission denied
    }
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

      const isFresh = item.created_at && (Date.now() - new Date(item.created_at).getTime()) < 86400000;
      const hasDrop = checkAndTrackPriceDrop(item.id, item.price, item.currency);
      const likeData = getListingLikeState(item.id, item.likes || 0);
      const viewsCount = getListingViewCount(item.id, item.views || 0);
      const isCompared = getCompareIds().includes(item.id);
      const dualPrice =
        String(item.currency || '').toUpperCase() === 'EUR'
          ? `≈ ${Math.round(toMkd(item.price, 'EUR')).toLocaleString('mk-MK')} ден.`
          : `≈ ${Math.round(Number(item.price || 0) / EUR_TO_MKD).toLocaleString('mk-MK')} €`;

      return `
        <article class="listing-card ${item.is_premium ? 'is-premium' : ''}" data-listing-id="${item.id}" tabindex="0" role="button" aria-label="${escapeHtml(item.title)}">
          <div class="card-media">
            ${mediaHtml}
            ${item.is_premium ? '<span class="card-badge-premium">ПРЕМИУМ</span>' : ''}
            ${item.status === 'sold' ? '<span class="card-badge-sold">ПРОДАДЕНО</span>' : ''}
            ${isFresh && item.status !== 'sold' ? '<span class="card-fresh-badge">НОВО ДЕНЕС</span>' : ''}
            ${hasDrop ? '<span class="card-drop-badge">НАМАЛЕНА ЦЕНА</span>' : ''}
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
            <div class="card-price" title="${escapeHtml(dualPrice)}">
              <span>${escapeHtml(formatPrice(item.price, item.currency))}</span>
              ${item.negotiable ? '<span class="negotiable-tag">По договор</span>' : ''}
            </div>
            ${carLine}
            <div class="card-footer">
              <span>${escapeHtml(formatDate(item.created_at))}</span>
              <span class="card-stats-inline">
                <button type="button" class="card-inline-like ${likeData.liked ? 'is-liked' : ''}" data-like-id="${item.id}" title="Ми се допаѓа">
                  ${ICONS.thumb} <span>${likeData.count}</span>
                </button>
                <span title="Прегледи" style="display:inline-flex;align-items:center;gap:4px;">${ICONS.eye} ${viewsCount}</span>
                <span title="Коментари" style="display:inline-flex;align-items:center;gap:4px;">${ICONS.comment} ${Number(item.comment_count || 0)}</span>
                ${state.isFounder ? `<button type="button" class="card-inline-del" data-founder-del-id="${item.id}" title="Избриши оглас (Основач)">Избриши</button>` : ''}
              </span>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('.listing-card').forEach((card) => {
    const open = () => navigateTo('detail', Number(card.dataset.listingId));
    card.addEventListener('click', (e) => {
      if (e.target.closest('.fav-btn, .card-inline-like, .card-inline-del')) return;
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

  grid.querySelectorAll('[data-like-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleListingLike(Number(btn.dataset.likeId));
    });
  });

  grid.querySelectorAll('[data-quickview-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openQuickView(Number(btn.dataset.quickviewId));
    });
  });

  grid.querySelectorAll('[data-compare-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleCompareListing(Number(btn.dataset.compareId));
    });
  });

  grid.querySelectorAll('[data-hide-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      hideListing(Number(btn.dataset.hideId));
    });
  });

  grid.querySelectorAll('[data-founder-del-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      founderDeleteListing(Number(btn.dataset.founderDelId));
    });
  });

  updateFeatureStripUI();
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
    if (containsProhibitedContent(row.title, row.description, row.contact_note)) {
      throw new Error('Овој оглас е забранет поради недозволена содржина.');
    }
    if (commErr) throw commErr;

    state.activeListing = {
      ...row,
      images: Array.isArray(row.images) ? row.images : [],
      seller_name: row.seller?.name || 'Корисник',
      is_favorited: state.favoriteIds.has(row.id),
      is_premium: isListingPremium(row)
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

        <div class="card detail-content-card ${item.is_premium ? 'is-premium' : ''}">
          <div class="detail-meta-row">
            ${item.is_premium ? '<span class="premium-badge-inline">ПРЕМИУМ</span>' : ''}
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
          <div class="comment-date">
            ${
              String(item.currency || '').toUpperCase() === 'EUR'
                ? `≈ ${Math.round(toMkd(item.price, 'EUR')).toLocaleString('mk-MK')} МКД`
                : `≈ ${Math.round(Number(item.price || 0) / EUR_TO_MKD).toLocaleString('mk-MK')} EUR`
            } · ${item.negotiable ? 'Цената е по договор' : 'Фиксна цена'}
          </div>
          <div class="detail-extra-box">
            <div>Прегледи: <strong id="detailViewsCount">${getListingViewCount(item.id, item.views || 0)}</strong> · Допаѓања: <strong id="detailLikesCount">${getListingLikeState(item.id, item.likes || 0).count}</strong></div>
            <div>Ориентациона рата (12м): <strong>${Math.round(toMkd(item.price, item.currency) / 12).toLocaleString('mk-MK')} ден./мес.</strong></div>
            <div>Безбедна средба (${escapeHtml(item.city)}): <strong>${escapeHtml(getMeetupSpot(item.city))}</strong></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
              <button type="button" class="card-mini-btn ${getListingLikeState(item.id, item.likes || 0).liked ? 'is-liked' : ''}" id="detailLikeBtn">${ICONS.thumb} Ми се допаѓа</button>
              <button type="button" class="card-mini-btn" id="detailPrintBtn">${ICONS.print} Печати</button>
              <button type="button" class="card-mini-btn" id="detailCopySummaryBtn">${ICONS.copy} Копирај опис</button>
            </div>
            <input type="text" class="detail-note-input" id="detailPersonalNote" placeholder="Лична белешка за овој оглас (само за вас)..." value="${escapeHtml(getListingNote(item.id))}" />
          </div>
          <div class="no-payment-box">
            Плаќањето не се врши преку веб-страницата. Цената и преземањето се договараат директно со продавачот.
          </div>
        </div>

        <div class="card contact-card">
          <h3>Продавач и контакт</h3>
          <div class="seller-row">
            <div class="avatar-circle">${
              safeImageUrl(item.seller?.avatar_url)
                ? `<img src="${escapeHtml(safeImageUrl(item.seller.avatar_url))}" alt="" />`
                : sellerInitial
            }</div>
            <div>
              <button type="button" class="seller-link-btn" id="viewSellerListingsBtn">${escapeHtml(item.seller_name)}</button>
              <div class="comment-date">${escapeHtml(item.city)} · види профил и огласи</div>
            </div>
          </div>

          <div class="contact-list">
            <a href="tel:${escapeHtml(item.contact_phone)}" class="call-now-btn">
              ${ICONS.phone} <span>Јави се на ${escapeHtml(item.contact_phone)}</span>
            </a>
            <div class="contact-row">
              <small>Телефон</small>
              <div style="display:inline-flex;align-items:center;gap:8px;">
                <a href="tel:${escapeHtml(item.contact_phone)}" style="display:inline-flex;align-items:center;gap:6px;">
                  ${ICONS.phone} <strong>${escapeHtml(item.contact_phone)}</strong>
                </a>
                <button type="button" class="btn btn-ghost btn-xs" id="copyPhoneBtn">Копирај</button>
              </div>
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
          isOwner || state.isFounder
            ? `
              <div class="card owner-card">
                <h3>Управување</h3>
                <div class="owner-actions">
                  ${isOwner && !item.is_premium ? `<button type="button" class="btn btn-premium btn-sm" id="detailActivatePremiumBtn">${state.isFounder ? 'Активирај Премиум (Бесплатно)' : 'Активирај Премиум (100 ден.)'}</button>` : ''}
                  ${isOwner ? `<button type="button" class="btn btn-outline btn-sm" id="editListingBtn">Измени оглас</button>` : ''}
                  ${isOwner ? `<button type="button" class="btn btn-outline btn-sm" id="toggleSoldBtn">${item.status === 'sold' ? 'Врати во активни' : 'Означи како продадено'}</button>` : ''}
                  ${isOwner ? `<button type="button" class="btn btn-danger btn-sm" id="deleteListingBtn">Избриши оглас</button>` : ''}
                  ${!isOwner && state.isFounder ? `<button type="button" class="btn btn-danger btn-sm" id="founderDeleteListingBtn">Избриши (Основач)</button>` : ''}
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

  trackListingView(item.id);
  pushRecentlyViewed(item);

  if ($('detailLikeBtn')) {
    $('detailLikeBtn').addEventListener('click', () => {
      const updated = toggleListingLike(item.id);
      if ($('detailLikesCount')) $('detailLikesCount').textContent = updated.count;
      $('detailLikeBtn').classList.toggle('is-liked', updated.liked);
    });
  }
  if ($('detailPrintBtn')) {
    $('detailPrintBtn').addEventListener('click', () => window.print());
  }
  if ($('detailCopySummaryBtn')) {
    $('detailCopySummaryBtn').addEventListener('click', async () => {
      const summary = `${item.title} — ${formatPrice(item.price, item.currency)} (${item.city})\n${window.location.href}`;
      try {
        await navigator.clipboard.writeText(summary);
        showToast('Резимето е копирано.', 'success');
      } catch {
        showToast('Копирањето не успеа.', 'error');
      }
    });
  }
  if ($('detailPersonalNote')) {
    $('detailPersonalNote').addEventListener('input', (e) => {
      saveListingNote(item.id, e.target.value);
    });
  }
  if ($('founderDeleteListingBtn')) {
    $('founderDeleteListingBtn').addEventListener('click', () => founderDeleteListing(item.id));
  }
  if ($('detailActivatePremiumBtn')) {
    $('detailActivatePremiumBtn').addEventListener('click', () => {
      openPremiumPayModal(async () => {
        await activateListingPremium(item.id);
        item.is_premium = true;
        showToast('Огласот е активиран како Премиум!', 'success');
        renderListingDetail();
      });
    });
  }

  if (currentImg) {
    $('detailMainMedia').addEventListener('click', () => openLightbox(currentImg));
  }

  container.querySelectorAll('.gallery-thumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeListingImageIdx = Number(btn.dataset.imgIdx);
      renderListingDetail();
    });
  });

  if ($('copyPhoneBtn')) {
    $('copyPhoneBtn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(item.contact_phone || '');
        showToast('Телефонскиот број е копиран.', 'success');
      } catch {
        showToast('Копирањето не успеа.', 'error');
      }
    });
  }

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
      const canDelete = state.user && (state.user.id === c.user_id || state.user.id === listingOwnerId || state.isFounder);
      const isFounderComment = state.isFounder && state.user && c.user_id === state.user.id;
      return `
        <div class="comment-item" data-comment-id="${c.id}">
          <div class="comment-head">
            <div>
              <span class="comment-author">${escapeHtml(c.author_name)}</span>
              ${isFounderComment ? `<span class="founder-badge" style="margin-left:6px;">${escapeHtml(state.founderBadge || 'Основач')}</span>` : ''}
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
      if ($('itemIsPremium')) {
        $('itemIsPremium').checked = isListingPremium(l);
        $('itemIsPremium').dataset.alreadyPremium = isListingPremium(l) ? '1' : '0';
      }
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

let _nsfwModelPromise = null;

function loadExternalScriptOnce(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve();
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Script load failed'));
    document.head.appendChild(s);
  });
}

async function getNsfwModel() {
  if (!_nsfwModelPromise) {
    _nsfwModelPromise = (async () => {
      try {
        await loadExternalScriptOnce('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@3.21.0/dist/tf.min.js');
        await loadExternalScriptOnce('https://cdn.jsdelivr.net/npm/nsfwjs@2.4.2/dist/nsfwjs.min.js');
      } catch {
        await loadExternalScriptOnce('https://unpkg.com/@tensorflow/tfjs@3.21.0/dist/tf.min.js');
        await loadExternalScriptOnce('https://unpkg.com/nsfwjs@2.4.2/dist/nsfwjs.min.js');
      }
      if (window.nsfwjs && typeof window.nsfwjs.load === 'function') {
        return await window.nsfwjs.load();
      }
      return null;
    })();
  }
  return _nsfwModelPromise;
}

function analyzeCanvasPixels(img) {
  const size = 96;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, size, size);
  const data = ctx.getImageData(0, 0, size, size).data;
  let skinPixels = 0;
  let bloodPixels = 0;
  const total = size * size;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    // YCbCr skin-tone detection (Kovac / Chai-Ngan standard thresholds)
    const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
    const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
    if (r > 95 && g > 40 && b > 20 && (Math.max(r, g, b) - Math.min(r, g, b) > 15) && Math.abs(r - g) > 15 && r > g && r > b && cb >= 77 && cb <= 127 && cr >= 133 && cr <= 173) {
      skinPixels++;
    }
    if (r > 140 && g < 55 && b < 55) {
      bloodPixels++;
    }
  }
  return {
    skinRatio: skinPixels / total,
    bloodRatio: bloodPixels / total
  };
}

async function checkImageSafety(file) {
  if (containsProhibitedContent(file.name)) {
    return { safe: false, reason: 'Недозволено име на датотека (NSFW/порно/насилство).' };
  }
  const objUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Invalid image'));
      el.src = objUrl;
    });

    // 1. Neural-network NSFW classification (nsfwjs)
    let modelChecked = false;
    try {
      const model = await getNsfwModel();
      if (model) {
        const predictions = await model.classify(img);
        modelChecked = true;
        const scores = {};
        for (const p of predictions) {
          scores[p.className] = p.probability;
        }
        const porn = scores.Porn || 0;
        const hentai = scores.Hentai || 0;
        const sexy = scores.Sexy || 0;
        if (porn >= 0.25 || hentai >= 0.25 || sexy >= 0.55 || (porn + sexy) >= 0.50) {
          return {
            safe: false,
            reason: 'Сликата е блокирана: детектирана е несоодветна NSFW или порнографска содржина.'
          };
        }
      }
    } catch (err) {
      console.warn('NSFW model check fallback:', err);
    }

    // 2. Canvas YCbCr skin-tone & gore/blood pixel analysis (always runs)
    const { skinRatio, bloodRatio } = analyzeCanvasPixels(img);
    if (bloodRatio > 0.42) {
      return { safe: false, reason: 'Сликата е блокирана поради прекумерна крвава/gore содржина.' };
    }
    if (!modelChecked && skinRatio > 0.28) {
      return { safe: false, reason: 'Сликата е блокирана: детектирана е несоодветна содржина (премногу гола кожа).' };
    }
    if (skinRatio > 0.42) {
      return { safe: false, reason: 'Сликата е блокирана: детектирана е несоодветна NSFW содржина.' };
    }

    return { safe: true };
  } finally {
    URL.revokeObjectURL(objUrl);
  }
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
      $('selectImageBtn').textContent = 'Се проверува сликата...';
      const safety = await checkImageSafety(file);
      if (!safety.safe) {
        showToast(safety.reason, 'error');
        continue;
      }
      $('selectImageBtn').textContent = 'Се прикачува...';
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
  const otherId = state.user && state.user.id === conv.buyer_id ? conv.seller_id : conv.buyer_id;
  const otherName = state.user && state.user.id === conv.buyer_id ? conv.seller_name : conv.buyer_name;
  const chatPane = $('chatPane');

  chatPane.innerHTML = `
    <div class="chat-header">
      <div class="chat-header-info">
        <button type="button" class="seller-link-btn chat-user-btn" id="chatOpenProfileBtn">${escapeHtml(otherName)}</button>
        <div class="comment-date">
          <a href="#/oglas/${conv.listing_id}">${escapeHtml(conv.listing_title)}</a>
          · ${escapeHtml(formatPrice(conv.listing_price, conv.listing_currency))}
        </div>
      </div>
      <div class="chat-header-actions">
        <button type="button" class="btn btn-outline btn-xs" id="chatMakeOfferBtn">Понуди цена</button>
        <a href="#/oglas/${conv.listing_id}" class="btn btn-outline btn-xs">Отвори оглас</a>
      </div>
    </div>

    <div class="chat-messages" id="chatMessagesList">
      ${
        messages.length
          ? messages
              .map((m) => {
                const mine = state.user && m.sender_id === state.user.id;
                return `<div class="msg-bubble ${mine ? 'msg-mine' : 'msg-theirs'}"><div class="msg-text">${escapeHtml(m.body)}</div><span class="msg-time">${escapeHtml(formatDate(m.created_at))}</span></div>`;
              })
              .join('')
          : '<div class="chat-empty"><p>Напишете ја првата порака.</p></div>'
      }
    </div>

    <div class="chat-quick-bar" id="chatQuickBar">
      <button type="button" class="chat-quick-chip" data-chat-quick="Дали е сè уште достапно?">Достапно?</button>
      <button type="button" class="chat-quick-chip" data-chat-quick="Кога може да се види во живо?">Средба во живо?</button>
      <button type="button" class="chat-quick-chip" data-chat-quick="Која е последната цена?">Последна цена?</button>
    </div>

    <form class="chat-composer" id="chatComposerForm">
      <input type="text" id="chatMessageInput" maxlength="2000" placeholder="Напишете порака..." autocomplete="off" required />
      <button type="submit" class="btn btn-primary chat-send-btn">Испрати</button>
    </form>
  `;

  const msgBox = $('chatMessagesList');
  msgBox.scrollTop = msgBox.scrollHeight;

  if ($('chatOpenProfileBtn') && otherId) {
    $('chatOpenProfileBtn').addEventListener('click', () => navigateTo('seller', otherId));
  }

  if ($('chatMakeOfferBtn')) {
    $('chatMakeOfferBtn').addEventListener('click', () => {
      const offer = prompt('Внесете ваша понуда (пр. 500 € или 30.000 ден.):');
      if (offer && offer.trim()) {
        const input = $('chatMessageInput');
        if (input) {
          input.value = `Здраво, нудам ${offer.trim()} за „${conv.listing_title}“. Дали ви одговара?`;
          input.focus();
        }
      }
    });
  }

  chatPane.querySelectorAll('[data-chat-quick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = $('chatMessageInput');
      if (input) {
        input.value = btn.dataset.chatQuick;
        input.focus();
      }
    });
  });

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
              <h3><a href="#/oglas/${item.id}">${escapeHtml(item.title)}</a> ${isListingPremium(item) ? '<span class="premium-badge-inline">ПРЕМИУМ</span>' : ''}</h3>
              <div class="comment-date">
                ${escapeHtml(formatPrice(item.price, item.currency))} · ${escapeHtml(item.category)} · ${escapeHtml(item.city)}
                ${item.status === 'sold' ? '· <strong style="color:var(--danger);">ПРОДАДЕНО</strong>' : '· <strong style="color:var(--success);">Активен</strong>'}
              </div>
            </div>
            <div class="my-listing-actions">
              ${!isListingPremium(item) ? `<button type="button" class="btn btn-premium btn-xs my-prem-btn" data-id="${item.id}">${state.isFounder ? 'Премиум (Бесплатно)' : 'Премиум (100 ден.)'}</button>` : ''}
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

    container.querySelectorAll('.my-prem-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.id);
        openPremiumPayModal(async () => {
          await activateListingPremium(id);
          showToast('Огласот е активиран како Премиум!', 'success');
          loadMyListings();
        });
      });
    });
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
      minPrice: '',
      maxPrice: '',
      sort: 'newest',
      favoritesOnly: false,
      negotiableOnly: false,
      sellerId: null,
      sellerInfo: null
    };
    $('navSearchInput').value = '';
    $('filterCity').value = 'Сите градови';
    $('filterMinPrice').value = '';
    $('filterMaxPrice').value = '';
    $('filterSort').value = 'newest';
    const negChip = $('toggleNegotiableChip');
    if (negChip) negChip.setAttribute('aria-pressed', 'false');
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
    if (containsProhibitedContent(title, description, $('contactNote').value, ...(state.uploadedImages || []))) {
      showToast('Огласот е забранет: содржи недозволена содржина (NSFW, порнографија или насилство).', 'error');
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

    const wantPremium = Boolean($('itemIsPremium')?.checked);
    const alreadyPremium = editId && $('itemIsPremium')?.dataset.alreadyPremium === '1';

    const executeSave = async (activatePrem) => {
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
        if (activatePrem) {
          await activateListingPremium(savedId);
          showToast('Премиум промоцијата (100 ден.) е активирана!', 'success');
        }
        navigateTo('detail', savedId);
      } catch (err) {
        showToast(err.message, 'error');
      } finally {
        submitBtn.disabled = false;
      }
    };

    if (wantPremium && !alreadyPremium) {
      openPremiumPayModal(() => executeSave(true));
      return;
    }
    await executeSave(false);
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
        options: { data: { name, city } }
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

  if ($('facebookAuthBtn')) {
    $('facebookAuthBtn').addEventListener('click', async () => {
      if (!state.configured || !supabaseClient) {
        showToast('Supabase не е конфигуриран.', 'error');
        return;
      }
      try {
        const { error } = await supabaseClient.auth.signInWithOAuth({
          provider: 'facebook',
          options: {
            redirectTo: window.location.origin + window.location.pathname
          }
        });
        if (error) throw error;
      } catch (err) {
        showToast(translateAuthError(err), 'error');
      }
    });
  }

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
  initExtraFeatures();
  initLegalAndCompliance();
  initNotifications();
  initPremiumPayModal();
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
  root.setAttribute('data-simple', opts.simpleMode ? 'true' : 'false');
}

function syncOptionsProfileUI(opts) {
  const name = (state.user && state.user.name) || opts.profileName || 'Гостин';
  const city = (state.user && state.user.city) || opts.profileCity || '';
  const phone = (state.user && state.user.phone) || opts.profilePhone || '';
  const bio = (state.user && state.user.bio) || opts.profileBio || '';

  const avatarUrl = (state.user && state.user.avatar_url) || opts.avatarUrl || '';
  const avatarEl = $('optionsAvatar');
  const nameEl = $('optionsProfileName');
  const subEl = $('optionsProfileSub');
  const myProfBtn = $('optMyProfileBtn');
  if (avatarEl) {
    const safeAv = safeImageUrl(avatarUrl);
    avatarEl.innerHTML = safeAv
      ? `<img src="${escapeHtml(safeAv)}" alt="" />`
      : escapeHtml((name.trim()[0] || 'К').toUpperCase());
  }
  if (myProfBtn) myProfBtn.classList.toggle('hidden', !state.user);
  if (nameEl) {
    nameEl.innerHTML = state.isFounder
      ? `${escapeHtml(name)} <span class="founder-badge">${escapeHtml(state.founderBadge || 'Основач')}</span>`
      : escapeHtml(name);
  }
  if (subEl) subEl.textContent = city ? `${city} • Уреди профил` : 'Преглед и уредување профил';

  if ($('optProfileName')) $('optProfileName').value = name === 'Гостин' ? '' : name;
  if ($('optProfileCity')) $('optProfileCity').value = city;
  if ($('optProfilePhone')) $('optProfilePhone').value = phone;
  if ($('optProfileBio')) $('optProfileBio').value = bio;
  if ($('optIsBusiness')) {
    $('optIsBusiness').checked = Boolean(opts.isBusiness);
    if ($('optBusinessFields')) $('optBusinessFields').classList.toggle('hidden', !opts.isBusiness);
  }
  if ($('optBizName')) $('optBizName').value = opts.bizName || '';
  if ($('optBizTaxId')) $('optBizTaxId').value = opts.bizTaxId || '';
  if ($('optBizAddress')) $('optBizAddress').value = opts.bizAddress || '';
  if ($('optBizHours')) $('optBizHours').value = opts.bizHours || '';
  if ($('optBizWebsite')) $('optBizWebsite').value = opts.bizWebsite || '';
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
  const simpleModeBtn = $('optSimpleModeBtn');

  if (!dropdown || !trigger) return;

  let opts = loadStoredOptions();
  applyOptionsToDocument(opts);
  syncOptionsProfileUI(opts);

  const syncSwitchStates = () => {
    if (darkBtn) darkBtn.setAttribute('aria-checked', String(Boolean(opts.darkMode)));
    if (compactBtn) compactBtn.setAttribute('aria-checked', String(Boolean(opts.compact)));
    if (largeTextBtn) largeTextBtn.setAttribute('aria-checked', String(Boolean(opts.largeText)));
    if (simpleModeBtn) simpleModeBtn.setAttribute('aria-checked', String(Boolean(opts.simpleMode)));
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

  if ($('optIsBusiness') && $('optBusinessFields')) {
    $('optIsBusiness').addEventListener('change', (e) => {
      $('optBusinessFields').classList.toggle('hidden', !e.target.checked);
    });
  }

  if ($('optMyProfileBtn')) {
    $('optMyProfileBtn').addEventListener('click', () => {
      if (!state.user) return;
      setOpen(false);
      navigateTo('seller', state.user.id);
    });
  }

  if ($('optUploadAvatarBtn') && $('optAvatarFileInput')) {
    $('optUploadAvatarBtn').addEventListener('click', () => {
      if (!state.user) {
        openAuthModal('login');
        return;
      }
      $('optAvatarFileInput').click();
    });
    $('optAvatarFileInput').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file || !state.user) return;
      if (file.size > 5 * 1024 * 1024) {
        showToast('Сликата надминува 5 MB.', 'error');
        return;
      }
      $('optUploadAvatarBtn').disabled = true;
      $('optUploadAvatarBtn').textContent = 'Се проверува...';
      try {
        const safety = await checkImageSafety(file);
        if (!safety.safe) {
          showToast(safety.reason, 'error');
          return;
        }
        $('optUploadAvatarBtn').textContent = 'Се прикачува...';
        const ext = (file.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
        const path = `${state.user.id}/avatar-${Date.now()}.${ext}`;
        const { error: upErr } = await supabaseClient.storage
          .from('listing-images')
          .upload(path, file, { contentType: file.type, upsert: true });
        if (upErr) throw upErr;
        const { data: pub } = supabaseClient.storage.from('listing-images').getPublicUrl(path);
        const avatarUrl = pub?.publicUrl || '';
        if (!avatarUrl) throw new Error('Грешка при добивање линк.');

        opts = { ...opts, avatarUrl };
        saveStoredOptions(opts);
        state.user.avatar_url = avatarUrl;
        syncOptionsProfileUI(opts);

        try {
          await supabaseClient.auth.updateUser({ data: { avatar_url: avatarUrl } });
        } catch {}
        try {
          await supabaseClient.from('profiles').update({ avatar_url: avatarUrl }).eq('id', state.user.id);
        } catch {}

        triggerPulse($('optUploadAvatarBtn'));
        showToast('Профилната слика е зачувана!', 'success');
      } catch (err) {
        showToast(err.message || 'Грешка при прикачување.', 'error');
      } finally {
        $('optUploadAvatarBtn').disabled = false;
        $('optUploadAvatarBtn').textContent = 'Прикачи слика';
      }
    });
  }

  if (profileForm) {
    profileForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const newName = ($('optProfileName')?.value || '').trim() || 'Гостин';
      const newCity = ($('optProfileCity')?.value || '').trim();
      const newPhone = ($('optProfilePhone')?.value || '').trim();
      const newBio = ($('optProfileBio')?.value || '').trim();
      const isBusiness = Boolean($('optIsBusiness')?.checked);
      const bizName = ($('optBizName')?.value || '').trim();
      const bizTaxId = ($('optBizTaxId')?.value || '').trim();
      const bizAddress = ($('optBizAddress')?.value || '').trim();
      const bizHours = ($('optBizHours')?.value || '').trim();
      const bizWebsite = ($('optBizWebsite')?.value || '').trim();

      opts = {
        ...opts,
        profileName: newName,
        profileCity: newCity,
        profilePhone: newPhone,
        profileBio: newBio,
        isBusiness,
        bizName,
        bizTaxId,
        bizAddress,
        bizHours,
        bizWebsite,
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
  bindToggle(simpleModeBtn, 'simpleMode');

  const browserNotifBtn = $('optBrowserNotifsBtn');
  if (browserNotifBtn) {
    const syncNotifSwitch = () => {
      const enabled = Boolean(opts.browserNotifs) && (typeof Notification === 'undefined' || Notification.permission === 'granted');
      browserNotifBtn.setAttribute('aria-checked', String(enabled));
    };
    syncNotifSwitch();
    browserNotifBtn.addEventListener('click', async () => {
      const next = !opts.browserNotifs;
      if (next && typeof Notification !== 'undefined' && Notification.permission === 'default') {
        try {
          const perm = await Notification.requestPermission();
          if (perm !== 'granted') {
            showToast('Дозволете известувања во прелистувачот.', 'error');
            return;
          }
        } catch {
          // ignore permission errors
        }
      }
      opts = { ...opts, browserNotifs: next };
      saveStoredOptions(opts);
      syncNotifSwitch();
      triggerPulse(browserNotifBtn);
      showToast(next ? 'Известувањата се вклучени.' : 'Известувањата се исклучени.', next ? 'success' : 'default');
    });
  }

  const optLogoutBtn = $('optLogoutBtn');
  if (optLogoutBtn) {
    optLogoutBtn.addEventListener('click', () => {
      setOpen(false);
      handleLogout();
    });
  }
}


// ==========================================================================
// Likes, Views, & 30+ Differentiating Features
// ==========================================================================
const KP_LIKES_KEY = 'kp_likes_v1';
const KP_VIEWS_KEY = 'kp_views_v1';
const KP_PRICES_KEY = 'kp_price_history_v1';
const KP_HIDDEN_KEY = 'kp_hidden_v1';
const KP_RECENT_KEY = 'kp_recent_v1';
const KP_SAVED_SEARCHES_KEY = 'kp_saved_searches_v1';
const KP_NOTES_KEY = 'kp_notes_v1';
const KP_COMPARE_KEY = 'kp_compare_v1';
const KP_DRAFT_KEY = 'kp_publish_draft_v1';

function readJsonStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonStore(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // ignore storage errors
  }
}

function getListingLikeState(id, baseLikes = 0) {
  const store = readJsonStore(KP_LIKES_KEY, {});
  const entry = store[id];
  if (!entry) return { liked: false, count: Number(baseLikes || 0) };
  return { liked: Boolean(entry.liked), count: Number(baseLikes || 0) + (entry.liked ? 1 : 0) };
}

function toggleListingLike(id) {
  if (!state.user) {
    openAuthModal('login', () => toggleListingLike(id));
    showToast('Најавете се за да ви се допадне огласот.');
    return { liked: false, count: 0 };
  }
  const store = readJsonStore(KP_LIKES_KEY, {});
  const prev = Boolean(store[id]?.liked);
  store[id] = { liked: !prev };
  writeJsonStore(KP_LIKES_KEY, store);

  const btn = document.querySelector(`[data-like-id="${id}"]`);
  const item = state.listings.find((l) => l.id === id) || state.activeListing;
  const base = item ? Number(item.likes || 0) : 0;
  const nextState = getListingLikeState(id, base);

  if (btn) {
    btn.classList.toggle('is-liked', nextState.liked);
    const span = btn.querySelector('span');
    if (span) span.textContent = nextState.count;
  }
  showToast(nextState.liked ? 'Ви се допадна огласот.' : 'Отстрането допаѓање.', nextState.liked ? 'success' : 'default');
  return nextState;
}

function getListingViewCount(id, baseViews = 0) {
  const store = readJsonStore(KP_VIEWS_KEY, {});
  return Number(baseViews || 0) + Number(store[id] || 0);
}

function trackListingView(id) {
  const store = readJsonStore(KP_VIEWS_KEY, {});
  store[id] = Number(store[id] || 0) + 1;
  writeJsonStore(KP_VIEWS_KEY, store);
  const el = $('detailViewsCount');
  if (el && state.activeListing) {
    el.textContent = getListingViewCount(id, state.activeListing.views || 0);
  }
}

function checkAndTrackPriceDrop(id, price, currency) {
  const mkd = toMkd(price, currency);
  const store = readJsonStore(KP_PRICES_KEY, {});
  const prev = store[id];
  if (prev === undefined) {
    store[id] = mkd;
    writeJsonStore(KP_PRICES_KEY, store);
    return false;
  }
  if (mkd < prev) {
    store[id] = mkd;
    writeJsonStore(KP_PRICES_KEY, store);
    return true;
  }
  return false;
}

function getHiddenListings() {
  return new Set(readJsonStore(KP_HIDDEN_KEY, []));
}

function hideListing(id) {
  const hidden = getHiddenListings();
  hidden.add(id);
  writeJsonStore(KP_HIDDEN_KEY, Array.from(hidden));
  state.listings = state.listings.filter((l) => l.id !== id);
  renderListingsGrid();
  showToast('Огласот е сокриен.');
}

function pushRecentlyViewed(item) {
  if (!item || !item.id) return;
  let recent = readJsonStore(KP_RECENT_KEY, []);
  recent = recent.filter((r) => r.id !== item.id);
  recent.unshift({ id: item.id, title: item.title, price: formatPrice(item.price, item.currency) });
  writeJsonStore(KP_RECENT_KEY, recent.slice(0, 8));
  renderRecentlyViewed();
}

function renderRecentlyViewed() {
  const strip = $('recentlyViewedStrip');
  if (!strip) return;
  const recent = readJsonStore(KP_RECENT_KEY, []);
  if (!recent.length) {
    strip.classList.add('hidden');
    return;
  }
  strip.classList.remove('hidden');
  strip.innerHTML =
    `<span class="recent-strip-label">Неодамна прегледани:</span>` +
    recent
      .map(
        (r) =>
          `<button type="button" class="recent-chip" data-recent-id="${r.id}">${escapeHtml(r.title)} · <strong>${escapeHtml(r.price)}</strong></button>`
      )
      .join('');
  strip.querySelectorAll('[data-recent-id]').forEach((btn) => {
    btn.addEventListener('click', () => navigateTo('detail', Number(btn.dataset.recentId)));
  });
}

function getCompareIds() {
  return readJsonStore(KP_COMPARE_KEY, []);
}

function toggleCompareListing(id) {
  let ids = getCompareIds();
  if (ids.includes(id)) {
    ids = ids.filter((x) => x !== id);
  } else {
    if (ids.length >= 3) {
      showToast('Можете да споредите најмногу 3 огласи.', 'error');
      return;
    }
    ids.push(id);
  }
  writeJsonStore(KP_COMPARE_KEY, ids);
  renderListingsGrid();
  showToast(ids.includes(id) ? 'Додадено за споредба.' : 'Отстрането од споредба.');
}

function openCompareModal() {
  const modal = $('compareModal');
  const body = $('compareBody');
  if (!modal || !body) return;
  const ids = getCompareIds();
  const items = state.listings.filter((l) => ids.includes(l.id));
  if (!items.length) {
    body.innerHTML = '<p>Нема избрани огласи за споредба.</p>';
  } else {
    body.innerHTML = items
      .map((item) => {
        const img = safeImageUrl(item.images?.[0]);
        return `
          <div class="compare-col">
            ${img ? `<img src="${escapeHtml(img)}" alt="${escapeHtml(item.title)}" />` : ''}
            <strong>${escapeHtml(item.title)}</strong>
            <div>Цена: <strong>${escapeHtml(formatPrice(item.price, item.currency))}</strong></div>
            <div>Град: ${escapeHtml(item.city)}</div>
            <div>Состојба: ${escapeHtml(item.condition || '—')}</div>
            <div>По договор: ${item.negotiable ? 'Да' : 'Не'}</div>
            <button type="button" class="btn btn-outline btn-xs" onclick="navigateTo('detail', ${item.id}); document.getElementById('compareModal').classList.add('hidden');">Отвори</button>
          </div>
        `;
      })
      .join('');
  }
  modal.classList.remove('hidden');
}

function openQuickView(id) {
  const item = state.listings.find((l) => l.id === id);
  const modal = $('quickViewModal');
  const body = $('quickViewBody');
  if (!item || !modal || !body) return;
  const img = safeImageUrl(item.images?.[0]);
  body.innerHTML = `
    <div style="display:grid;gap:12px;">
      ${img ? `<img src="${escapeHtml(img)}" alt="${escapeHtml(item.title)}" style="width:100%;max-height:280px;object-fit:cover;border-radius:8px;" />` : ''}
      <h3 style="margin:0;">${escapeHtml(item.title)}</h3>
      <div style="font-size:1.15rem;font-weight:700;color:var(--primary);">${escapeHtml(formatPrice(item.price, item.currency))}</div>
      <div class="comment-date">${escapeHtml(item.category)} · ${escapeHtml(item.city)} · ${escapeHtml(item.condition || '')}</div>
      <p style="margin:0;">${escapeHtml(item.description || '')}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-primary btn-sm" id="qvOpenDetailBtn">Отвори целосен оглас</button>
        <button type="button" class="btn btn-outline btn-sm" id="qvSaveBtn">${state.favoriteIds.has(item.id) ? 'Зачувано ✓' : 'Зачувај'}</button>
      </div>
    </div>
  `;
  modal.classList.remove('hidden');
  $('qvOpenDetailBtn').addEventListener('click', () => {
    modal.classList.add('hidden');
    navigateTo('detail', item.id);
  });
  $('qvSaveBtn').addEventListener('click', () => {
    toggleFavorite(item.id);
    $('qvSaveBtn').textContent = state.favoriteIds.has(item.id) ? 'Зачувано ✓' : 'Зачувај';
  });
}

function getMeetupSpot(city) {
  const spots = {
    'Скопје': 'Плоштад Македонија / City Mall',
    'Битола': 'Широк Сокак (кај Саат Кула)',
    'Охрид': 'Градски плоштад / Кеј',
    'Прилеп': 'Градски плоштад Александрија',
    'Тетово': 'Градски плоштад',
    'Куманово': 'Градски плоштад Нова Југославија',
    'Штип': 'Плоштад Слобода',
    'Велес': 'Младински парк / Центар',
    'Струмица': 'Плоштад Гоце Делчев',
  };
  return spots[city] || 'Јавно место во центарот на градот';
}

function getListingNote(id) {
  const store = readJsonStore(KP_NOTES_KEY, {});
  return store[id] || '';
}

function saveListingNote(id, text) {
  const store = readJsonStore(KP_NOTES_KEY, {});
  store[id] = text;
  writeJsonStore(KP_NOTES_KEY, store);
}

function renderSavedSearches() {
  const container = $('savedSearchesList');
  if (!container) return;
  const saved = readJsonStore(KP_SAVED_SEARCHES_KEY, []);
  container.innerHTML = saved
    .map(
      (s, idx) => `
      <span class="saved-search-pill">
        <button type="button" data-apply-search="${idx}">${escapeHtml(s.label)}</button>
        <button type="button" data-del-search="${idx}" aria-label="Отстрани">✕</button>
      </span>
    `
    )
    .join('');
  container.querySelectorAll('[data-apply-search]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = saved[Number(btn.dataset.applySearch)];
      if (!s) return;
      state.filters = { ...state.filters, ...s.filters };
      if ($('navSearchInput')) $('navSearchInput').value = state.filters.q || '';
      if ($('filterCity')) $('filterCity').value = state.filters.city || 'Сите градови';
      if ($('filterMinPrice')) $('filterMinPrice').value = state.filters.minPrice || '';
      if ($('filterMaxPrice')) $('filterMaxPrice').value = state.filters.maxPrice || '';
      renderCategoryBar();
      loadListings();
    });
  });
  container.querySelectorAll('[data-del-search]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = saved.filter((_, i) => i !== Number(btn.dataset.delSearch));
      writeJsonStore(KP_SAVED_SEARCHES_KEY, next);
      renderSavedSearches();
    });
  });
}

function updateFeatureStripUI() {
  const cmpBtn = $('openCompareBtn');
  const cmpCount = $('compareCount');
  const exportBtn = $('exportSavedBtn');
  const cmpIds = getCompareIds();
  if (cmpBtn && cmpCount) {
    cmpCount.textContent = String(cmpIds.length);
    cmpBtn.classList.toggle('hidden', cmpIds.length === 0);
  }
  if (exportBtn) {
    exportBtn.classList.toggle('hidden', state.favoriteIds.size === 0);
  }
}

function initExtraFeatures() {
  renderRecentlyViewed();
  renderSavedSearches();
  updateFeatureStripUI();

  // Negotiable quick filter chip
  const negChip = $('toggleNegotiableChip');
  if (negChip) {
    negChip.addEventListener('click', () => {
      state.filters.negotiableOnly = !state.filters.negotiableOnly;
      negChip.setAttribute('aria-pressed', String(state.filters.negotiableOnly));
      loadListings();
    });
  }

  // Save current search
  const saveSearchBtn = $('saveSearchBtn');
  if (saveSearchBtn) {
    saveSearchBtn.addEventListener('click', () => {
      const parts = [
        state.filters.q,
        state.filters.category !== 'Сите' ? state.filters.category : '',
        state.filters.city !== 'Сите градови' ? state.filters.city : '',
        state.filters.maxPrice ? `до ${state.filters.maxPrice} ден.` : ''
      ].filter(Boolean);
      const label = parts.join(' · ') || 'Сите огласи';
      const saved = readJsonStore(KP_SAVED_SEARCHES_KEY, []);
      saved.unshift({ label, filters: { ...state.filters } });
      writeJsonStore(KP_SAVED_SEARCHES_KEY, saved.slice(0, 5));
      renderSavedSearches();
      triggerPulse(saveSearchBtn);
      showToast('Пребарувањето е зачувано.', 'success');
    });
  }

  // Surprise / Random listing
  const surpriseBtn = $('surpriseListingBtn');
  if (surpriseBtn) {
    surpriseBtn.addEventListener('click', () => {
      if (!state.listings.length) {
        showToast('Нема достапни огласи.', 'error');
        return;
      }
      const randomItem = state.listings[Math.floor(Math.random() * state.listings.length)];
      navigateTo('detail', randomItem.id);
    });
  }

  // Compare modal
  if ($('openCompareBtn')) $('openCompareBtn').addEventListener('click', openCompareModal);
  if ($('closeCompareBtn')) $('closeCompareBtn').addEventListener('click', () => $('compareModal').classList.add('hidden'));
  if ($('compareModal')) {
    $('compareModal').addEventListener('click', (e) => {
      if (e.target === $('compareModal')) $('compareModal').classList.add('hidden');
    });
  }

  // Quick View modal close
  if ($('closeQuickViewBtn')) $('closeQuickViewBtn').addEventListener('click', () => $('quickViewModal').classList.add('hidden'));
  if ($('quickViewModal')) {
    $('quickViewModal').addEventListener('click', (e) => {
      if (e.target === $('quickViewModal')) $('quickViewModal').classList.add('hidden');
    });
  }

  // Export saved listings as JSON
  if ($('exportSavedBtn')) {
    $('exportSavedBtn').addEventListener('click', () => {
      const savedItems = state.listings.filter((l) => state.favoriteIds.has(l.id));
      const blob = new Blob([JSON.stringify(savedItems, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'zacuvani-oglasi.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Зачуваните огласи се преземени.', 'success');
    });
  }

  // Keyboard shortcuts ('/' to focus search, 'g' to toggle grid/list)
  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (e.key === '/') {
      e.preventDefault();
      if ($('navSearchInput')) $('navSearchInput').focus();
    } else if (e.key.toLowerCase() === 'g' && state.view === 'browse') {
      const listBtn = $('viewModeList');
      const gridBtn = $('viewModeGrid');
      if (listBtn && gridBtn) {
        if (gridBtn.classList.contains('active')) listBtn.click();
        else gridBtn.click();
      }
    }
  });

  // Scroll to top button
  const scrollBtn = $('scrollTopBtn');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('hidden', window.scrollY < 320);
    }, { passive: true });
    scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Offline / Online status banner
  const offlineBanner = $('offlineBanner');
  if (offlineBanner) {
    const syncOnline = () => offlineBanner.classList.toggle('hidden', navigator.onLine);
    window.addEventListener('online', syncOnline);
    window.addEventListener('offline', syncOnline);
    syncOnline();
  }

  // Publish form auto-draft save
  const titleInput = $('itemTitle');
  const descInput = $('itemDescription');
  const priceInput = $('itemPrice');
  if (titleInput && descInput && priceInput) {
    const draft = readJsonStore(KP_DRAFT_KEY, null);
    if (draft && !state.editingListingId) {
      if (!titleInput.value && draft.title) titleInput.value = draft.title;
      if (!descInput.value && draft.desc) descInput.value = draft.desc;
      if (!priceInput.value && draft.price) priceInput.value = draft.price;
    }
    const saveDraft = () => {
      if (state.editingListingId) return;
      writeJsonStore(KP_DRAFT_KEY, {
        title: titleInput.value,
        desc: descInput.value,
        price: priceInput.value
      });
    };
    titleInput.addEventListener('input', saveDraft);
    descInput.addEventListener('input', saveDraft);
    priceInput.addEventListener('input', saveDraft);
  }
}


// ==========================================================================
// Legal Policies, Cookie Consent, & Compliance
// ==========================================================================
const KP_COOKIE_CONSENT_KEY = 'kp_cookie_consent_v1';

const LEGAL_DOCS = {
  privacy: {
    title: 'Политика за приватност',
    html: `
      <p><strong>Купи-Продај</strong> ја почитува вашата приватност и собира само минимални, неопходни податоци за функционирање на огласникот.</p>
      <h3>1. Податоци што ги собираме</h3>
      <ul>
        <li>Податоци за профил (име, е-пошта, град, телефон и опционални бизнис податоци доколку самите ги внесете).</li>
        <li>Содржина на огласите, пораки и коментари што доброволно ги објавувате.</li>
      </ul>
      <h3>2. Аналитика и трети страни</h3>
      <p>Не користиме рекламни тракери, маркетинг пиксели или аналитички колачиња (како Google Analytics или Facebook Pixel). Единствена надворешна инфраструктура е Supabase (автентикација и база на податоци).</p>
      <h3>3. Ваши права</h3>
      <p>Можете во секое време да ги измените или избришете вашите огласи и податоци преку вашиот профил.</p>
    `
  },
  terms: {
    title: 'Услови за користење',
    html: `
      <p>Со користење на <strong>Купи-Продај</strong> се согласувате со следните правила:</p>
      <ul>
        <li>Платформата служи исклучиво како огласник за поврзување на купувачи и продавачи.</li>
        <li>Корисниците се целосно одговорни за точноста, законитоста и безбедноста на своите огласи.</li>
        <li>Строго е забрането објавување на порнографија, NSFW содржина, насилство (gore), измами или нелегални предмети. Таквите објави се блокираат и отстрануваат.</li>
        <li>Креаторите на веб-страницата не гарантираат за квалитетот на предметите и не учествуваат во договорите меѓу корисниците.</li>
      </ul>
    `
  },
  cookies: {
    title: 'Политика за колачиња и локално складирање',
    html: `
      <p>Веб-страницата користи исклучиво технички неопходно локално складирање (<code>localStorage</code> и сесија за најава):</p>
      <ul>
        <li><strong>Сесија за најава (Supabase)</strong> — за да останете најавени.</li>
        <li><strong>kp_user_options_v1</strong> — за темен режим, компактен приказ, поголем текст и профилни поставки.</li>
        <li><strong>kp_favorites_v1, kp_likes_v1, kp_views_v1</strong> — за зачувани огласи, допаѓања и прегледи.</li>
        <li><strong>kp_cookie_consent_v1</strong> — за вашиот избор за согласност за колачиња.</li>
      </ul>
      <p>Не се користат колачиња за рекламирање или следење низ други веб-страници.</p>
    `
  },
  refund: {
    title: 'Политика за поврат на средства',
    html: `
      <p><strong>Важно известување:</strong> Купи-Продај <strong>не врши онлајн плаќања</strong>, не наплаќа провизии и не посредува во финансиски трансакции.</p>
      <p>Сите плаќања и преземања се договараат и извршуваат директно меѓу купувачот и продавачот (најчесто во живо).</p>
      <p><strong>Креаторите и сопствениците на веб-страницата НЕ сносат никаква одговорност</strong> за поврат на средства, рекламации, гаранции, оштетувања или евентуални спорови меѓу купувачот и продавачот.</p>
    `
  }
};

function openLegalModal(type) {
  const doc = LEGAL_DOCS[type] || LEGAL_DOCS.terms;
  const modal = $('legalModal');
  const titleEl = $('legalModalTitle');
  const bodyEl = $('legalModalBody');
  if (!modal || !titleEl || !bodyEl) return;
  titleEl.textContent = doc.title;
  bodyEl.innerHTML = doc.html;
  modal.classList.remove('hidden');
}

function initLegalAndCompliance() {
  document.querySelectorAll('[data-legal]').forEach((btn) => {
    btn.addEventListener('click', () => openLegalModal(btn.dataset.legal));
  });

  const legalModal = $('legalModal');
  const closeLegal = () => legalModal && legalModal.classList.add('hidden');
  if ($('closeLegalBtn')) $('closeLegalBtn').addEventListener('click', closeLegal);
  if ($('legalOkBtn')) $('legalOkBtn').addEventListener('click', closeLegal);
  if (legalModal) {
    legalModal.addEventListener('click', (e) => {
      if (e.target === legalModal) closeLegal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && legalModal && !legalModal.classList.contains('hidden')) {
      closeLegal();
    }
  });

  // Help modal (3-step guide)
  const helpModal = $('helpModal');
  const closeHelp = () => helpModal && helpModal.classList.add('hidden');
  if ($('openHelpBtn') && helpModal) {
    $('openHelpBtn').addEventListener('click', () => helpModal.classList.remove('hidden'));
  }
  if ($('closeHelpBtn')) $('closeHelpBtn').addEventListener('click', closeHelp);
  if ($('helpOkBtn')) $('helpOkBtn').addEventListener('click', closeHelp);
  if (helpModal) {
    helpModal.addEventListener('click', (e) => {
      if (e.target === helpModal) closeHelp();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && helpModal && !helpModal.classList.contains('hidden')) {
      closeHelp();
    }
  });

  const banner = $('cookieConsentBanner');
  const saveConsent = (level) => {
    try {
      localStorage.setItem(KP_COOKIE_CONSENT_KEY, JSON.stringify({ level, ts: Date.now() }));
    } catch {
      // ignore storage errors
    }
    if (banner) banner.classList.add('hidden');
  };

  if (banner) {
    let existing = null;
    try {
      existing = localStorage.getItem(KP_COOKIE_CONSENT_KEY);
    } catch {
      existing = null;
    }
    if (!existing) banner.classList.remove('hidden');
  }

  if ($('cookieEssentialBtn')) {
    $('cookieEssentialBtn').addEventListener('click', () => {
      saveConsent('essential');
      showToast('Зачувани се само неопходните поставки.', 'success');
    });
  }
  if ($('cookieAcceptAllBtn')) {
    $('cookieAcceptAllBtn').addEventListener('click', () => {
      saveConsent('all');
      showToast('Поставките за колачиња се прифатени.', 'success');
    });
  }
  if ($('openCookiePrefsBtn') && banner) {
    $('openCookiePrefsBtn').addEventListener('click', () => {
      banner.classList.remove('hidden');
    });
  }
}


// ==========================================================================
// User Notifications (Messages & Comments on Own Listings)
// ==========================================================================
const KP_NOTIF_SEEN_KEY = 'kp_notif_seen_ts_v1';
let _notifChannel = null;
let _notifItems = [];
let _knownNotifKeys = new Set();

function getNotifSeenTs() {
  try {
    return Number(localStorage.getItem(KP_NOTIF_SEEN_KEY) || 0);
  } catch {
    return 0;
  }
}

function setNotifSeenTs(ts) {
  try {
    localStorage.setItem(KP_NOTIF_SEEN_KEY, String(ts));
  } catch {
    // ignore
  }
}

function fireBrowserNotification(title, body) {
  const opts = typeof loadStoredOptions === 'function' ? loadStoredOptions() : {};
  if (!opts.browserNotifs) return;
  if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
    try {
      new Notification(title, { body });
    } catch {
      // ignore
    }
  }
}

function renderNotificationsList() {
  const listEl = $('notifList');
  const badgeEl = $('notifBadge');
  if (!listEl || !badgeEl) return;

  const seenTs = getNotifSeenTs();
  const unreadCount = _notifItems.filter((n) => n.ts > seenTs).length;

  if (unreadCount > 0) {
    badgeEl.textContent = unreadCount > 99 ? '99+' : String(unreadCount);
    badgeEl.classList.remove('hidden');
  } else {
    badgeEl.classList.add('hidden');
  }

  if (!_notifItems.length) {
    listEl.innerHTML = '<div class="notif-empty">Нема нови известувања.</div>';
    return;
  }

  listEl.innerHTML = _notifItems
    .slice(0, 20)
    .map((n, idx) => {
      const isUnread = n.ts > seenTs;
      return `
        <button type="button" class="notif-item ${isUnread ? 'is-unread' : ''}" data-notif-idx="${idx}">
          <span class="notif-item-title">${escapeHtml(n.title)}</span>
          <span class="notif-item-body">${escapeHtml(n.body)}</span>
          <span class="notif-item-time">${escapeHtml(formatDate(n.createdAt))}</span>
        </button>
      `;
    })
    .join('');

  listEl.querySelectorAll('[data-notif-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = _notifItems[Number(btn.dataset.notifIdx)];
      if (!item) return;
      setNotifSeenTs(Date.now());
      renderNotificationsList();
      const dd = $('notifDropdown');
      if (dd) dd.classList.remove('is-open');
      if (item.type === 'message') {
        navigateTo('messages', item.targetId || null);
      } else if (item.type === 'comment') {
        navigateTo('detail', item.targetId);
      }
    });
  });
}

async function loadUserNotifications(announceNew = false) {
  if (!state.configured || !state.user || typeof supabaseClient === 'undefined' || !supabaseClient) {
    _notifItems = [];
    renderNotificationsList();
    return;
  }

  try {
    const [msgRes, commRes] = await Promise.all([
      supabaseClient
        .from('messages')
        .select('id, conversation_id, body, created_at, sender_id')
        .neq('sender_id', state.user.id)
        .order('created_at', { ascending: false })
        .limit(12),
      supabaseClient
        .from('comments')
        .select('id, listing_id, author_name, body, created_at, user_id, listing:listings!inner(id, title, user_id)')
        .eq('listing.user_id', state.user.id)
        .order('created_at', { ascending: false })
        .limit(12)
    ]);

    const nextItems = [];
    for (const m of msgRes.data || []) {
      nextItems.push({
        key: `msg-${m.id}`,
        type: 'message',
        targetId: m.conversation_id,
        title: 'Нова порака',
        body: m.body || 'Имате нова порака',
        createdAt: m.created_at,
        ts: new Date(m.created_at).getTime()
      });
    }
    for (const c of commRes.data || []) {
      if (c.user_id === state.user.id) continue;
      nextItems.push({
        key: `comm-${c.id}`,
        type: 'comment',
        targetId: c.listing_id,
        title: `Нов коментар од ${c.author_name || 'Корисник'}`,
        body: `${c.listing?.title ? c.listing.title + ': ' : ''}${c.body || ''}`,
        createdAt: c.created_at,
        ts: new Date(c.created_at).getTime()
      });
    }

    nextItems.sort((a, b) => b.ts - a.ts);

    if (announceNew && _knownNotifKeys.size > 0) {
      const fresh = nextItems.filter((i) => !_knownNotifKeys.has(i.key));
      if (fresh.length > 0) {
        const newest = fresh[0];
        showToast(`${newest.title}: ${newest.body}`, 'success');
        triggerPulse($('notifBellBtn'));
        fireBrowserNotification(newest.title, newest.body);
      }
    }

    _knownNotifKeys = new Set(nextItems.map((i) => i.key));
    _notifItems = nextItems;
    renderNotificationsList();
  } catch {
    // ignore background fetch errors
  }
}

function subscribeUserNotificationsRealtime() {
  if (!state.configured || !state.user || !supabaseClient || _notifChannel) return;
  try {
    _notifChannel = supabaseClient
      .channel(`kp-notifs-${state.user.id}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload) => {
        if (payload.new && payload.new.sender_id !== state.user.id) {
          loadUserNotifications(true);
        }
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'comments' }, (payload) => {
        if (payload.new && payload.new.user_id !== state.user.id) {
          loadUserNotifications(true);
        }
      })
      .subscribe();
  } catch {
    // polling fallback remains active
  }
}

function initNotifications() {
  const dropdown = $('notifDropdown');
  const bellBtn = $('notifBellBtn');
  const markAllBtn = $('notifMarkAllReadBtn');

  if (!dropdown || !bellBtn) return;

  bellBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = !dropdown.classList.contains('is-open');
    dropdown.classList.toggle('is-open', isOpen);
    bellBtn.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      loadUserNotifications(false);
    }
  });

  if (markAllBtn) {
    markAllBtn.addEventListener('click', () => {
      setNotifSeenTs(Date.now());
      renderNotificationsList();
      triggerPulse(bellBtn);
    });
  }

  document.addEventListener('click', (e) => {
    if (dropdown.classList.contains('is-open') && !dropdown.contains(e.target)) {
      dropdown.classList.remove('is-open');
      bellBtn.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dropdown.classList.contains('is-open')) {
      dropdown.classList.remove('is-open');
      bellBtn.setAttribute('aria-expanded', 'false');
    }
  });

  subscribeUserNotificationsRealtime();
  setInterval(() => {
    if (state.user && state.configured) {
      loadUserNotifications(true);
    }
  }, 15000);
}


// ==========================================================================
// Live Feed (Real-time New Listings Stream)
// ==========================================================================
let _liveFeedChannel = null;
let _liveFeedItems = [];
let _liveFeedTimer = null;

function renderLiveFeed() {
  const listEl = $('liveFeedList');
  if (!listEl) return;

  if (!_liveFeedItems.length) {
    listEl.innerHTML = '<div class="empty-state"><h3>Нема огласи во живо</h3><p>Новите огласи ќе се појават тука штом бидат објавени.</p></div>';
    return;
  }

  listEl.innerHTML = _liveFeedItems
    .map((item) => {
      const imgUrl = safeImageUrl(Array.isArray(item.images) ? item.images[0] : '');
      const prem = isListingPremium(item);
      return `
        <article class="live-feed-item ${prem ? 'is-premium' : ''}" data-live-id="${item.id}" tabindex="0" role="button">
          ${
            imgUrl
              ? `<img class="live-feed-thumb" src="${escapeHtml(imgUrl)}" alt="" loading="lazy" />`
              : `<div class="live-feed-thumb" style="display:flex;align-items:center;justify-content:center;color:var(--ink-soft);">${ICONS.camera}</div>`
          }
          <div class="live-feed-body">
            <h3>${prem ? '<span class="premium-badge-inline" style="margin-right:6px;">ПРЕМИУМ</span>' : ''}${escapeHtml(item.title)}</h3>
            <div class="live-feed-meta">${escapeHtml(item.category)} · ${escapeHtml(item.city)}</div>
          </div>
          <div class="live-feed-right">
            <div class="live-feed-price">${escapeHtml(formatPrice(item.price, item.currency))}</div>
            <div class="live-feed-time">${escapeHtml(formatDate(item.created_at))}</div>
          </div>
        </article>
      `;
    })
    .join('');

  listEl.querySelectorAll('[data-live-id]').forEach((el) => {
    const open = () => navigateTo('detail', Number(el.dataset.liveId));
    el.addEventListener('click', open);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

async function loadLiveFeed() {
  if (!state.configured || !supabaseClient) return;
  try {
    const { data, error } = await supabaseClient
      .from('listings')
      .select('id, title, category, city, price, currency, images, status, is_premium, created_at, description, contact_note')
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .limit(25);
    if (error) throw error;
    _liveFeedItems = (data || []).filter((r) => !containsProhibitedContent(r.title, r.description, r.contact_note));
    renderLiveFeed();
  } catch {
    // ignore transient fetch errors
  }
}

function subscribeLiveFeedRealtime() {
  if (!state.configured || !supabaseClient) return;
  if (!_liveFeedChannel) {
    try {
      _liveFeedChannel = supabaseClient
        .channel('kp-live-listings-feed')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'listings' }, (payload) => {
          const row = payload.new;
          if (!row || row.status !== 'active') return;
          if (containsProhibitedContent(row.title, row.description, row.contact_note)) return;
          _liveFeedItems = [row, ..._liveFeedItems.filter((x) => x.id !== row.id)].slice(0, 25);
          if (state.view === 'live') {
            renderLiveFeed();
            showToast(`Нов оглас во живо: ${row.title}`, 'success');
          }
        })
        .subscribe();
    } catch {
      // fallback polling handles updates
    }
  }
  if (!_liveFeedTimer) {
    _liveFeedTimer = setInterval(() => {
      if (state.view === 'live') {
        loadLiveFeed();
      }
    }, 12000);
  }
}


// ==========================================================================
// Public User Profile Page (Avatar, Active & Past Listings, Share)
// ==========================================================================
async function loadSellerProfilePage(sellerId) {
  const container = $('sellerProfileContainer');
  if (!container) return;
  container.innerHTML = '<div class="card detail-content-card">Се вчитува профилот...</div>';

  if (!state.configured || !supabaseClient) {
    container.innerHTML = '<div class="card detail-content-card">Supabase не е конфигуриран.</div>';
    return;
  }

  try {
    const [{ data: seller }, { data: rows, error }] = await Promise.all([
      supabaseClient.from('profiles').select('*').eq('id', sellerId).maybeSingle(),
      supabaseClient
        .from('listings')
        .select('*')
        .eq('user_id', sellerId)
        .order('created_at', { ascending: false })
    ]);
    if (error) throw error;

    const cleanRows = (rows || []).filter((r) => !containsProhibitedContent(r.title, r.description, r.contact_note));
    const activeItems = cleanRows.filter((r) => r.status === 'active');
    const pastItems = cleanRows.filter((r) => r.status !== 'active');

    const isOwn = state.user && state.user.id === sellerId;
    const opts = typeof loadStoredOptions === 'function' ? loadStoredOptions() : {};
    const displayName = (seller && seller.name) || (isOwn && state.user.name) || 'Корисник';
    const displayCity = (seller && seller.city) || (isOwn && state.user.city) || 'Македонија';
    const avatarUrl = safeImageUrl((seller && seller.avatar_url) || (isOwn && (state.user.avatar_url || opts.avatarUrl)) || '');
    const memberSince = seller?.created_at ? formatDate(seller.created_at) : '';
    const initial = escapeHtml((displayName.trim()[0] || 'К').toUpperCase());

    const biz = isOwn && opts.isBusiness && opts.bizName ? opts : null;
    const bizHtml = biz
      ? `<div class="biz-card-box" style="margin-top:8px;">
           <div><span class="biz-badge">Бизнис продавач</span> <strong>${escapeHtml(biz.bizName)}</strong></div>
           ${biz.bizTaxId ? `<div>ЕДБ: ${escapeHtml(biz.bizTaxId)}</div>` : ''}
           ${biz.bizAddress ? `<div>Адреса: ${escapeHtml(biz.bizAddress)}</div>` : ''}
           ${biz.bizHours ? `<div>Работно време: ${escapeHtml(biz.bizHours)}</div>` : ''}
         </div>`
      : '';

    let currentTab = 'active';
    const renderTab = () => {
      const list = currentTab === 'active' ? activeItems : pastItems;
      const cardsHtml = list.length
        ? `<div class="listings-grid">${list
            .map((item) => {
              const imgUrl = safeImageUrl(Array.isArray(item.images) ? item.images[0] : '');
              return `
                <article class="listing-card ${isListingPremium(item) ? 'is-premium' : ''}" data-prof-listing="${item.id}" tabindex="0" role="button">
                  <div class="card-media">
                    ${
                      imgUrl
                        ? `<img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(item.title)}" loading="lazy" />`
                        : `<div class="card-placeholder">${ICONS.camera}<span>Без слика</span></div>`
                    }
                    ${item.status === 'sold' ? '<span class="card-badge-sold">ПРОДАДЕНО</span>' : ''}
                  </div>
                  <div class="card-body">
                    <div class="card-top-meta"><span>${escapeHtml(item.category)}</span><span>${escapeHtml(item.city)}</span></div>
                    <h3 class="card-title">${escapeHtml(item.title)}</h3>
                    <div class="card-price"><span>${escapeHtml(formatPrice(item.price, item.currency))}</span></div>
                    <div class="card-footer"><span>${escapeHtml(formatDate(item.created_at))}</span></div>
                  </div>
                </article>
              `;
            })
            .join('')}</div>`
        : `<div class="empty-state"><h3>${currentTab === 'active' ? 'Нема активни огласи' : 'Нема минати огласи'}</h3></div>`;

      container.innerHTML = `
        <div class="page-head">
          <button type="button" class="btn btn-ghost btn-sm" id="profBackBtn">← Назад кон огласите</button>
        </div>
        <div class="profile-hero">
          <div class="profile-hero-left">
            <div class="profile-avatar-lg">
              ${avatarUrl ? `<img src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(displayName)}" />` : initial}
            </div>
            <div class="profile-hero-meta">
              <h1>${escapeHtml(displayName)} ${isOwn && state.isFounder ? `<span class="founder-badge">${escapeHtml(state.founderBadge || 'Основач')}</span>` : ''}</h1>
              <div class="comment-date">${escapeHtml(displayCity)}${memberSince ? ` · Член од ${escapeHtml(memberSince)}` : ''}</div>
              ${bizHtml}
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" id="shareProfileBtn">${ICONS.share} Копирај профил</button>
          </div>
        </div>

        <div class="profile-tabs" role="tablist">
          <button type="button" class="profile-tab-btn ${currentTab === 'active' ? 'active' : ''}" data-ptab="active">Активни (${activeItems.length})</button>
          <button type="button" class="profile-tab-btn ${currentTab === 'past' ? 'active' : ''}" data-ptab="past">Минати / Продадени (${pastItems.length})</button>
        </div>

        ${cardsHtml}
      `;

      $('profBackBtn').addEventListener('click', () => navigateTo('browse'));
      $('shareProfileBtn').addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          showToast('Линкот до профилот е копиран.', 'success');
        } catch {
          showToast('Копирањето не успеа.', 'error');
        }
      });
      container.querySelectorAll('[data-ptab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          currentTab = btn.dataset.ptab;
          renderTab();
        });
      });
      container.querySelectorAll('[data-prof-listing]').forEach((card) => {
        card.addEventListener('click', () => navigateTo('detail', Number(card.dataset.profListing)));
      });
    };

    renderTab();
  } catch (err) {
    container.innerHTML = `<div class="card detail-content-card"><p>${escapeHtml(err.message || 'Грешка при вчитување профил.')}</p></div>`;
  }
}

// Keyboard ArrowLeft / ArrowRight navigation for listing image gallery
document.addEventListener('keydown', (e) => {
  if (state.view !== 'detail' || !state.activeListing) return;
  const imgs = Array.isArray(state.activeListing.images) ? state.activeListing.images : [];
  if (imgs.length < 2) return;
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
  if (e.key === 'ArrowRight') {
    state.activeListingImageIdx = (state.activeListingImageIdx + 1) % imgs.length;
    renderListingDetail();
  } else if (e.key === 'ArrowLeft') {
    state.activeListingImageIdx = (state.activeListingImageIdx - 1 + imgs.length) % imgs.length;
    renderListingDetail();
  }
});
