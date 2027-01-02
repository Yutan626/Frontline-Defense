// =========================================================
// AUTHENTICATION & LOCAL PROFILE SYSTEM (v2.6.0)
// Connected to index.html (loads after game.js & menu.js)
// =========================================================

const USERS_KEY = 'fieldUsers';
const SESSION_KEY = 'fieldSession';

async function hashPassword(pw) {
  try {
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('fd_v26_' + pw));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
  } catch (e) {}
  // Fallback hash for non-HTTPS file:// contexts where crypto.subtle may be restricted
  let h = 2166136261;
  const s = 'fd_v26_' + pw;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return 'fnv_' + (h >>> 0).toString(16);
}

function getUsersMap() {
  try {
    const raw = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  } catch (e) {
    return {};
  }
}

function saveUsersMap(map) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(map));
  } catch (e) {}
}

function currentUser() {
  try {
    const raw = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    if (!raw || typeof raw !== 'object' || !raw.username) return null;
    const users = getUsersMap();
    return users[raw.username.toLowerCase()] ? raw : null;
  } catch (e) {
    return null;
  }
}

let _syncingUser = false;
function syncUserToStorage() {
  if (_syncingUser) return;
  const user = currentUser();
  if (!user) return;
  const users = getUsersMap();
  const key = user.username.toLowerCase();
  if (!users[key]) return;
  _syncingUser = true;
  try {
    users[key].profile = typeof PROFILE !== 'undefined' ? JSON.parse(JSON.stringify(PROFILE)) : null;
    users[key].updatedAt = Date.now();
    saveUsersMap(users);
  } finally {
    _syncingUser = false;
  }
}

// --- 1. ACCOUNT MANAGEMENT ---
async function signUp(username, password) {
  const cleanName = String(username || '').trim().slice(0, 24);
  const pw = String(password || '');
  if (!cleanName) {
    showAuthError(L('请输入用户名', 'Please enter a username.'));
    return false;
  }
  if (pw.length < 8) {
    showAuthError(L('密码至少需要 8 个字符', 'Password must be at least 8 characters.'));
    return false;
  }
  const users = getUsersMap();
  const key = cleanName.toLowerCase();
  if (users[key]) {
    showAuthError(L('该用户名已被注册，请直接登录', 'Username already exists. Please log in instead.'));
    return false;
  }

  if (typeof PROFILE !== 'undefined') PROFILE.name = cleanName;
  if ($('nm')) $('nm').value = cleanName;
  if (typeof saveProfile === 'function') saveProfile();

  const pwHash = await hashPassword(pw);
  users[key] = {
    username: cleanName,
    pwHash,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    profile: exportProfilePayload()
  };
  saveUsersMap(users);
  localStorage.setItem(SESSION_KEY, JSON.stringify({ username: cleanName, loggedInAt: Date.now() }));

  if (typeof updateProfileBadge === 'function') updateProfileBadge();
  hideLoginPanel();
  return true;
}

async function logIn(username, password) {
  const cleanName = String(username || '').trim().slice(0, 24);
  const pw = String(password || '');
  if (!cleanName) {
    showAuthError(L('请输入用户名', 'Please enter a username.'));
    return false;
  }
  if (pw.length < 8) {
    showAuthError(L('密码至少需要 8 个字符', 'Password must be at least 8 characters.'));
    return false;
  }
  const users = getUsersMap();
  const record = users[cleanName.toLowerCase()];
  if (!record) {
    showAuthError(L('未找到该账号，请先注册', 'Account not found. Please sign up first.'));
    return false;
  }
  const pwHash = await hashPassword(pw);
  if (pwHash !== record.pwHash) {
    showAuthError(L('密码错误', 'Incorrect password.'));
    return false;
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify({ username: record.username, loggedInAt: Date.now() }));
  if (record.profile) {
    applyCloudProfile(record.profile);
  }
  if (typeof PROFILE !== 'undefined') PROFILE.name = record.username;
  if ($('nm')) $('nm').value = record.username;
  if (typeof saveProfile === 'function') saveProfile();
  if (typeof updateProfileBadge === 'function') updateProfileBadge();

  hideLoginPanel();
  return true;
}

function logOut() {
  syncUserToStorage();
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch (e) {}
  // Reset active screen state to a clean Guest session (saved account remains safe in fieldUsers)
  if (typeof PROFILE !== 'undefined') {
    PROFILE.name = '';
    PROFILE.lastRun = null;
  }
  if ($('nm')) $('nm').value = '';
  if (typeof DEFAULT_STATS === 'function' && typeof ST !== 'undefined') {
    Object.assign(ST, DEFAULT_STATS());
  }
  if (typeof DEFAULT_ACH === 'function' && typeof AP !== 'undefined') {
    Object.assign(AP, DEFAULT_ACH());
  }
  if (typeof saveProfile === 'function') saveProfile();
  if (typeof gateModes === 'function') gateModes();
  if (typeof refreshAch === 'function') refreshAch();
  if (typeof mark === 'function') mark();
  if (typeof updateProfileBadge === 'function') updateProfileBadge();
  renderAuthPanel();
}

// --- 2. CLOUD / PROFILE SYNC HELPERS ---
function exportProfilePayload() {
  return typeof PROFILE !== 'undefined' ? JSON.parse(JSON.stringify(PROFILE)) : null;
}

function applyCloudProfile(cloudData) {
  if (!cloudData || typeof cloudData !== 'object') return false;
  try {
    localStorage.setItem('fieldProfile', JSON.stringify(cloudData));
    const fresh = typeof loadProfile === 'function' ? loadProfile() : null;
    if (fresh && typeof ST !== 'undefined' && typeof AP !== 'undefined') {
      Object.assign(ST, fresh.stats);
      Object.assign(AP, fresh.achievements);
      if (Array.isArray(fresh.board)) {
        board.length = 0;
        board.push(...fresh.board);
      }
      if (typeof PROFILE !== 'undefined') Object.assign(PROFILE, fresh);
      if ($('nm') && fresh.name) $('nm').value = fresh.name;
      if (typeof saveProfile === 'function') saveProfile();
      if (typeof gateModes === 'function') gateModes();
      if (typeof refreshAch === 'function') refreshAch();
      if (typeof mark === 'function') mark();
      if (typeof render === 'function') render();
      if (typeof updateProfileBadge === 'function') updateProfileBadge();
    }
    return true;
  } catch (e) {
    return false;
  }
}

function uploadProgress() {
  syncUserToStorage();
  return exportProfilePayload();
}

function downloadProgress(cloudData) {
  if (cloudData) applyCloudProfile(cloudData);
}

// Hook into saveProfile so any coin, unlock, upgrade, or achievement save also updates the active account
if (typeof saveProfile === 'function') {
  const _baseSaveProfile = saveProfile;
  saveProfile = function () {
    _baseSaveProfile();
    syncUserToStorage();
  };
}

// --- 3. LOGIN UI & SCREEN CONTROLS ---
let authMode = 'login'; // 'login' | 'signup'

function ensureAuthPanel() {
  let panel = $('authPanel');
  if (panel) return panel;
  panel = document.createElement('div');
  panel.id = 'authPanel';
  panel.hidden = true;
  panel.addEventListener('click', e => {
    if (e.target === panel) hideLoginPanel();
  });
  document.body.appendChild(panel);
  return panel;
}

function renderAuthPanel() {
  const panel = ensureAuthPanel();
  const user = currentUser();
  const bestW = Math.min(222, (typeof ST !== 'undefined' && ST.wave) || 0);
  const coins = (typeof getCoins === 'function' ? getCoins() : 0).toLocaleString();
  const achGot = (typeof AP !== 'undefined' && Array.isArray(AP.got)) ? AP.got.length : 0;

  if (user) {
    panel.innerHTML = `
      <div class="auth-card">
        <div class="auth-head">
          <h2>${L('战地档案 · 已登录', 'SERVICE PROFILE')}</h2>
          <button type="button" class="auth-close" id="authCloseBtn">✕</button>
        </div>
        <div class="auth-user-box">
          <div class="auth-avatar">🎖</div>
          <div>
            <strong id="authUserName"></strong>
            <small>${L('本地存档已自动同步 · 支持未来联机继承', 'Local save synced · Ready for future online sync')}</small>
          </div>
        </div>
        <div class="auth-stats-row">
          <div><span>${L('最高波数', 'Best Wave')}</span><strong>W${bestW}</strong></div>
          <div><span>${L('军费金币', 'Coins')}</span><strong>🪙 ${coins}</strong></div>
          <div><span>${L('战地勋章', 'Medals')}</span><strong>🏅 ${achGot}/102</strong></div>
        </div>
        <div class="auth-actions">
          <button type="button" class="auth-primary" id="authBoardBtn">${L('🏆 查看排行榜', '🏆 View Leaderboard')}</button>
          <button type="button" class="auth-danger" id="authLogoutBtn">${L('退出登录', 'Log Out')}</button>
        </div>
      </div>
    `;
    panel.querySelector('#authUserName').textContent = user.username;
    panel.querySelector('#authCloseBtn').onclick = hideLoginPanel;
    panel.querySelector('#authBoardBtn').onclick = () => {
      hideLoginPanel();
      if (typeof open_ === 'function') open_('board');
    };
    panel.querySelector('#authLogoutBtn').onclick = logOut;
    return;
  }

  const isSignUp = authMode === 'signup';
  const defaultName = ($('nm') && $('nm').value.trim()) || (typeof PROFILE !== 'undefined' && PROFILE.name) || '';
  panel.innerHTML = `
    <div class="auth-card">
      <div class="auth-head">
        <h2>${isSignUp ? L('创建战地账号', 'CREATE PROFILE') : L('登录战地档案', 'PLAYER LOGIN')}</h2>
        <button type="button" class="auth-close" id="authCloseBtn">✕</button>
      </div>
      <div class="auth-tabs">
        <button type="button" class="${!isSignUp ? 'active' : ''}" id="tabLogin">${L('登录 Log In', 'Log In')}</button>
        <button type="button" class="${isSignUp ? 'active' : ''}" id="tabSignup">${L('注册 Sign Up', 'Sign Up')}</button>
      </div>
      <form id="authForm" autocomplete="off">
        <label class="auth-lbl">${L('用户名（任意字符）', 'Username (anything)')}</label>
        <input type="text" id="authUserInp" maxlength="24" placeholder="${L('输入用户名', 'Enter username')}" />
        <label class="auth-lbl">${L('密码（至少 8 位）', 'Password (at least 8 characters)')}</label>
        <input type="password" id="authPassInp" minlength="8" placeholder="${L('至少 8 个字符', 'Minimum 8 characters')}" />
        <div id="authError" hidden></div>
        <button type="submit" class="auth-primary">${isSignUp ? L('注册并保存当前进度', 'Create Account & Save') : L('登录并加载存档', 'Log In')}</button>
      </form>
      <div class="auth-foot">
        <button type="button" class="auth-link" id="authGuestBoard">${L('🏆 暂不登录，直接查看排行榜 →', '🏆 View Leaderboard as Guest →')}</button>
      </div>
    </div>
  `;
  const uInp = panel.querySelector('#authUserInp');
  const pInp = panel.querySelector('#authPassInp');
  uInp.value = defaultName;

  panel.querySelector('#authCloseBtn').onclick = hideLoginPanel;
  panel.querySelector('#tabLogin').onclick = () => { authMode = 'login'; renderAuthPanel(); };
  panel.querySelector('#tabSignup').onclick = () => { authMode = 'signup'; renderAuthPanel(); };
  panel.querySelector('#authGuestBoard').onclick = () => {
    hideLoginPanel();
    if (typeof open_ === 'function') open_('board');
  };
  panel.querySelector('#authForm').onsubmit = async e => {
    e.preventDefault();
    if (isSignUp) await signUp(uInp.value, pInp.value);
    else await logIn(uInp.value, pInp.value);
  };
}

function showLoginPanel() {
  const panel = ensureAuthPanel();
  renderAuthPanel();
  panel.hidden = false;
  const inp = panel.querySelector('#authUserInp');
  if (inp) setTimeout(() => inp.focus(), 30);
}

function hideLoginPanel() {
  const panel = $('authPanel');
  if (panel) panel.hidden = true;
}

function showAuthError(message) {
  const err = $('authError');
  if (!err) return;
  err.textContent = message;
  err.hidden = false;
}
// --- 4. TOP-RIGHT PROFILE CARD (ATTACHED SAFELY AFTER MENU.JS) ---
function updateProfileBadge() {
  let badge = $('profileBadge');
  if (!badge) {
    badge = document.createElement('button');
    badge.id = 'profileBadge';
    badge.type = 'button';
    badge.className = 'profile-badge';
    badge.onclick = () => showLoginPanel();
    document.body.appendChild(badge);
  }
  const user = currentUser();
  const tr = (zh, en) => (typeof L === 'function' ? L(zh, en) : en);
  const pName = user ? user.username : tr('游客模式 · 未登录', 'Guest Soldier');
  const bestW = user ? Math.min(222, (typeof ST !== 'undefined' && ST.wave) || 0) : 0;
  const coins = user ? ((typeof ST !== 'undefined' && ST.coins) || 0).toLocaleString() : '0';
  const achGot = user && typeof AP !== 'undefined' && Array.isArray(AP.got) ? AP.got.length : 0;
  const achAll = typeof ACH !== 'undefined' && Array.isArray(ACH) ? ACH.length : 102;
  const rankIdx = user && typeof board !== 'undefined' && Array.isArray(board) ? board.findIndex(r => r.name === pName) : -1;

  const statusTag = user
    ? rankIdx >= 0
      ? `#${rankIdx + 1} · ${tr('已登录', 'LOGGED IN')}`
      : tr('已登录 · 档案已绑定', 'LOGGED IN')
    : tr('游客 · 点击登录', 'GUEST · SIGN IN');

  badge.classList.toggle('is-guest', !user);
  badge.innerHTML = `
    <div class="pb-avatar">${user ? '🎖' : '👤'}</div>
    <div class="pb-body">
      <div class="pb-top">
        <strong class="pb-name"></strong>
        <span class="pb-rank ${user ? 'online' : ''}">${statusTag}</span>
      </div>
      <div class="pb-meta">
        <span>🌊 W${bestW}</span>
        <span>🪙 ${coins}</span>
        <span>🏅 ${achGot}/${achAll}</span>
      </div>
      <small class="pb-cta">${user ? tr('⚙ 账号管理 / 切换账号 →', '⚙ Manage Account / Switch →') : tr('🔑 登录或注册以永久保存战绩 →', '🔑 Log in or sign up to save progress →')}</small>
    </div>
  `;
  badge.querySelector('.pb-name').textContent = pName;
}

// Auto-restore active session & mount top-right profile badge on page load
function initAuthSession() {
  const user = currentUser();
  if (user) {
    if (typeof PROFILE !== 'undefined' && !PROFILE.name) PROFILE.name = user.username;
    if ($('nm') && !$('nm').value.trim()) $('nm').value = user.username;
  }
  const nm = $('nm');
  if (nm && !nm.dataset.authBound) {
    nm.dataset.authBound = '1';
    nm.addEventListener('input', updateProfileBadge);
  }
  const tr = (zh, en) => (typeof L === 'function' ? L(zh, en) : en);

  // Wrap #nm so the glorifying wing/star emblem sits INSIDE the player name box
  const nmEl = $('nm');
  if (nmEl && !nmEl.parentElement.classList.contains('nm-glory-wrap')) {
    const wrap = document.createElement('div');
    wrap.className = 'nm-glory-wrap';
    nmEl.parentNode.insertBefore(wrap, nmEl);
    wrap.appendChild(nmEl);
    const leftWing = document.createElement('span');
    leftWing.className = 'nm-wing left';
    leftWing.textContent = '★';
    const rightBadge = document.createElement('span');
    rightBadge.className = 'nm-ace-tag';
    rightBadge.textContent = tr('王牌', 'ACE');
    wrap.append(leftWing, rightBadge);
  }

  // Put 1, 2, 3 skulls directly INSIDE the difficulty dropdown options (#df) + sync language accurately
  const df = $('df');
  const menu = $('m');
  if (df && menu) {
    const syncDiffSkullsAndLang = () => {
      const savedLang = (typeof LANG !== 'undefined' ? LANG : localStorage.getItem('fieldLang')) || 'en';
      const isZh = savedLang === 'zh';
      menu.dataset.lang = isZh ? 'zh' : 'en';
      menu.dataset.diff = df.value || 'normal';
      const aceTag = document.querySelector('.nm-ace-tag');
      if (aceTag) aceTag.textContent = isZh ? '王牌' : 'ACE';
      const locked = isZh ? '（多人推荐 · 敬请期待）' : ' (Co-op Recommended · Coming Soon)';
      const opts = {
        normal: isZh ? '💀 普通' : '💀 Normal',
        hard: (isZh ? '💀💀 困难' : '💀💀 Hard') + locked,
        extreme: (isZh ? '💀💀💀 极限' : '💀💀💀 Extreme') + locked
      };
      for (const opt of df.options) {
        if (opts[opt.value]) opt.textContent = opts[opt.value];
      }
    };
    if (!df.dataset.diffBound) {
      df.dataset.diffBound = '1';
      df.addEventListener('change', syncDiffSkullsAndLang);
      if (typeof applyLang === 'function' && !applyLang._authWrapped) {
        const origApplyLang = applyLang;
        applyLang = function () {
          origApplyLang.apply(this, arguments);
          syncDiffSkullsAndLang();
          updateProfileBadge();
          const ap = $('authPanel');
          if (ap && !ap.hidden) renderAuthPanel();
        };
        applyLang._authWrapped = true;
      }
    }
    syncDiffSkullsAndLang();
  }
  updateProfileBadge();
}

// Tactical Loading Screen on boot
(function mountBootLoader() {
  if ($('fdLoader')) return;
  const isZh = ((typeof LANG !== 'undefined' ? LANG : localStorage.getItem('fieldLang')) || 'en') === 'zh';
  const loader = document.createElement('div');
  loader.id = 'fdLoader';
  loader.innerHTML = `
    <div class="fdl-box">
      <div class="fdl-badge">★ ${isZh ? '守卫前线 · FRONTLINE DEFENSE' : 'FRONTLINE DEFENSE · v2.6.0'}</div>
      <h2>${isZh ? '正在部署前线防线...' : 'DEPLOYING FRONTLINE...'}</h2>
      <div class="fdl-track"><div class="fdl-fill"></div></div>
      <small>${isZh ? '正在同步战地档案、武器库与防御工事' : 'Syncing player profile, armory & fortifications'}</small>
    </div>
  `;
  document.body.appendChild(loader);
  setTimeout(() => {
    loader.classList.add('fade-out');
    setTimeout(() => loader.remove(), 420);
  }, 950);
})();

initAuthSession();
window.addEventListener('DOMContentLoaded', initAuthSession);
window.addEventListener('load', initAuthSession);



