/* ============================================================
   Sudhakar❤️WedPlan — app.js
   ============================================================ */

// ─── STATE ─────────────────────────────────────────────────
let state = {
  user: null,
  categories: [],
  vendors: [],
  expenses: [],
  tasks: [],
  guests: [],
};

const CATEGORY_DEFAULTS = [
  { id:'cat1', name:'Catering',      icon:'\uD83C\uDF7D\uFE0F',  color:'#c084fc', allocatedBudget:0, advancePaid:0, additionalExpenses:0 },
  { id:'cat2', name:'Photography',   icon:'\uD83D\uDCF8',  color:'#fb7185', allocatedBudget:0, advancePaid:0, additionalExpenses:0 },
  { id:'cat3', name:'Decoration',    icon:'\uD83C\uDF38',  color:'#f59e0b', allocatedBudget:0, advancePaid:0, additionalExpenses:0 },
  { id:'cat4', name:'Music & DJ',    icon:'\uD83C\uDFB5',  color:'#34d399', allocatedBudget:0, advancePaid:0, additionalExpenses:0 },
  { id:'cat5', name:'Travel',        icon:'\u2708\uFE0F',  color:'#60a5fa', allocatedBudget:0, advancePaid:0, additionalExpenses:0 },
  { id:'cat6', name:'Attire',        icon:'\uD83D\uDC57',  color:'#f472b6', allocatedBudget:0, advancePaid:0, additionalExpenses:0 },
  { id:'cat7', name:'Venue',         icon:'\uD83C\uDFDB\uFE0F',  color:'#a78bfa', allocatedBudget:0, advancePaid:0, additionalExpenses:0 },
  { id:'cat8', name:'Miscellaneous', icon:'\u2728',  color:'#94a3b8', allocatedBudget:0, advancePaid:0, additionalExpenses:0 },
];

const DEMO_USER = {
  name: 'Sudhakar', partnerName: 'Partner',
  email: 'demo@wedplan.in', password: 'demo123',
  weddingDate: '2026-12-15', totalBudget: 1500000,
};

// ─── PERSISTENCE ───────────────────────────────────────────
function saveState() {
  localStorage.setItem('wp_state', JSON.stringify(state));
}
function loadState() {
  const raw = localStorage.getItem('wp_state');
  if (raw) { try { state = JSON.parse(raw); } catch(e){} }
}

// ─── AUTH ───────────────────────────────────────────────────
function switchAuth(tab) {
  document.getElementById('login-form').classList.toggle('active', tab === 'login');
  document.getElementById('register-form').classList.toggle('active', tab === 'register');
}
function handleLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-password').value;
  loadState();
  if (!state.user) { showToast('No account found. Try demo or register.', 'error'); return; }
  if (state.user.email !== email || state.user.password !== pass) {
    showToast('Invalid email or password.', 'error'); return;
  }
  bootApp();
}
function handleRegister() {
  const name    = document.getElementById('reg-name').value.trim();
  const partner = document.getElementById('reg-partner').value.trim();
  const email   = document.getElementById('reg-email').value.trim();
  const pass    = document.getElementById('reg-password').value;
  const date    = document.getElementById('reg-date').value;
  const budget  = parseFloat(document.getElementById('reg-budget').value) || 0;
  if (!name || !email || !pass) { showToast('Please fill required fields.', 'error'); return; }
  state.user = { name, partnerName: partner, email, password: pass, weddingDate: date, totalBudget: budget };
  state.categories = CATEGORY_DEFAULTS.map(c => ({...c}));
  state.vendors = []; state.expenses = []; state.tasks = []; state.guests = [];
  saveState(); bootApp();
}
function loginDemo() {
  loadState();
  if (!state.user || state.user.email !== DEMO_USER.email) {
    state.user = { ...DEMO_USER };
    state.categories = CATEGORY_DEFAULTS.map(c => ({...c}));
    state.categories[0].allocatedBudget = 400000; state.categories[0].advancePaid = 80000;
    state.categories[1].allocatedBudget = 150000; state.categories[1].advancePaid = 50000;
    state.categories[2].allocatedBudget = 200000; state.categories[2].advancePaid = 30000;
    state.categories[3].allocatedBudget = 80000;  state.categories[3].advancePaid = 20000;
    state.categories[4].allocatedBudget = 100000;
    state.categories[5].allocatedBudget = 120000; state.categories[5].advancePaid = 60000;
    state.categories[6].allocatedBudget = 350000; state.categories[6].advancePaid = 100000;
    state.categories[7].allocatedBudget = 100000;
    state.vendors = [
      { id:'v1', name:'Royal Catering Co.', category:'cat1', phone:'+91 98765 00001', email:'royal@catering.in', service:'Full catering 500 pax', totalCost:350000, advancePaid:80000, notes:'Vegetarian menu confirmed', status:'partial' },
      { id:'v2', name:'Pixel Perfect Studios', category:'cat2', phone:'+91 98765 00002', email:'pixel@studio.in', service:'Photo + Video 2 days', totalCost:120000, advancePaid:50000, notes:'Drone included', status:'partial' },
      { id:'v3', name:'Bloom Decor House', category:'cat3', phone:'+91 98765 00003', email:'bloom@decor.in', service:'Floral + stage decor', totalCost:180000, advancePaid:30000, notes:'', status:'partial' },
      { id:'v4', name:'Rhythm Beats DJ', category:'cat4', phone:'+91 98765 00004', email:'rhythm@dj.in', service:'DJ + sound system', totalCost:60000, advancePaid:20000, notes:'', status:'partial' },
      { id:'v5', name:'Grand Palace Venue', category:'cat6', phone:'+91 98765 00005', email:'grand@venue.in', service:'Banquet hall 2 days', totalCost:300000, advancePaid:100000, notes:'Parking for 200 cars', status:'partial' },
    ];
    state.expenses = [
      { id:'e1', categoryId:'cat1', vendorId:'v1', amount:80000, type:'advance', date:'2026-03-10', desc:'Catering advance' },
      { id:'e2', categoryId:'cat2', vendorId:'v2', amount:50000, type:'advance', date:'2026-03-15', desc:'Photography advance' },
      { id:'e3', categoryId:'cat3', vendorId:'v3', amount:30000, type:'advance', date:'2026-03-20', desc:'Decoration advance' },
      { id:'e4', categoryId:'cat6', vendorId:'v5', amount:100000, type:'advance', date:'2026-04-01', desc:'Venue booking' },
      { id:'e5', categoryId:'cat5', amount:15000, type:'expense', date:'2026-04-10', desc:'Car rental deposit' },
      { id:'e6', categoryId:'cat7', amount:8000, type:'expense', date:'2026-04-12', desc:'Invitation printing' },
    ];
    state.tasks = [
      { id:'t1', title:'Book the wedding venue', dueDate:'2026-05-01', priority:'high', category:'Venue', notes:'', done:true },
      { id:'t2', title:'Finalize catering menu', dueDate:'2026-06-15', priority:'high', category:'Catering', notes:'', done:false },
      { id:'t3', title:'Send wedding invitations', dueDate:'2026-08-01', priority:'medium', category:'Planning', notes:'', done:false },
      { id:'t4', title:'Book makeup artist', dueDate:'2026-07-01', priority:'medium', category:'Attire', notes:'', done:false },
      { id:'t5', title:'Arrange honeymoon travel', dueDate:'2026-10-01', priority:'low', category:'Planning', notes:'', done:false },
    ];
    state.guests = [
      { id:'g1', name:'Ramesh Kumar', relation:'Uncle', phone:'+91 9000000001', side:'groom', rsvp:'confirmed', meal:'veg', notes:'' },
      { id:'g2', name:'Priya Sharma', relation:'Aunt', phone:'+91 9000000002', side:'bride', rsvp:'confirmed', meal:'veg', notes:'' },
      { id:'g3', name:'Arun Mehta', relation:'Friend', phone:'+91 9000000003', side:'groom', rsvp:'pending', meal:'nonveg', notes:'' },
      { id:'g4', name:'Sunita Patel', relation:'Cousin', phone:'+91 9000000004', side:'bride', rsvp:'pending', meal:'jain', notes:'' },
      { id:'g5', name:'Vijay Nair', relation:'Colleague', phone:'+91 9000000005', side:'groom', rsvp:'declined', meal:'veg', notes:'' },
    ];
    saveState();
  }
  bootApp();
}
function logout() {
  document.getElementById('app').classList.add('hidden');
  document.getElementById('auth-overlay').classList.add('active');
  switchAuth('login');
}
function toggleUserMenu() {
  document.getElementById('user-menu').classList.toggle('hidden');
}
document.addEventListener('click', e => {
  const um = document.getElementById('user-menu');
  if (um && !um.classList.contains('hidden') && !e.target.closest('.nav-actions')) um.classList.add('hidden');
  const em = document.getElementById('export-menu');
  if (em && !em.classList.contains('hidden') && !e.target.closest('.nav-actions')) em.classList.add('hidden');
});

// ─── BOOT ────────────────────────────────────────────────────
function bootApp() {
  document.getElementById('auth-overlay').classList.remove('active');
  document.getElementById('app').classList.remove('hidden');
  const u = state.user;
  document.getElementById('um-name').textContent  = u.name + (u.partnerName ? ' & ' + u.partnerName : '');
  document.getElementById('um-email').textContent = u.email;
  document.querySelector('.user-avatar').textContent = u.name.charAt(0).toUpperCase();
  document.getElementById('total-budget-input').value = u.totalBudget || '';
  populateCategoryDropdowns();
  startCountdown();
  navigate('dashboard');
}

// ─── NAVIGATION ──────────────────────────────────────────────
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  const navEl = document.getElementById('nav-' + page);
  if (navEl) navEl.classList.add('active');
  const renderers = {
    dashboard: renderDashboard,
    budget: renderBudget,
    vendors: renderVendors,
    expenses: renderExpenses,
    timeline: renderTimeline,
    guests: renderGuests,
  };
  if (renderers[page]) renderers[page]();
}

// ─── COUNTDOWN ────────────────────────────────────────────────
function startCountdown() {
  updateCountdown();
  setInterval(updateCountdown, 60000);
}
function updateCountdown() {
  const wDate = state.user && state.user.weddingDate ? new Date(state.user.weddingDate) : null;
  const pill  = document.getElementById('nav-countdown');
  const hero  = document.getElementById('timeline-countdown');
  if (!wDate || isNaN(wDate)) { if(pill) pill.textContent = '\uD83D\uDC8D Set wedding date'; return; }
  const now  = new Date();
  const diff = wDate - now;
  if (diff < 0) { if(pill) pill.textContent = '\uD83C\uDF89 Married!'; return; }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const mo = Math.floor(d / 30);
  const dy = d % 30;
  if(pill) pill.textContent = `\uD83D\uDC8D ${d} days to go`;
  if(hero) hero.innerHTML = `
    <h2>\uD83D\uDC8D ${state.user.name}${state.user.partnerName?' & '+state.user.partnerName:''} — Wedding Countdown</h2>
    <div class="countdown-boxes">
      <div class="countdown-box"><span class="countdown-num">${mo}</span><span class="countdown-unit">Months</span></div>
      <div class="countdown-box"><span class="countdown-num">${dy}</span><span class="countdown-unit">Days</span></div>
      <div class="countdown-box"><span class="countdown-num">${h}</span><span class="countdown-unit">Hours</span></div>
      <div class="countdown-box"><span class="countdown-num">${m}</span><span class="countdown-unit">Minutes</span></div>
    </div>
    <p style="margin-top:16px;color:var(--text-muted);font-size:.9rem;">Wedding Date: ${wDate.toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}</p>`;
}

// ─── HELPERS ─────────────────────────────────────────────────
function fmt(n) { return '\u20B9' + (n||0).toLocaleString('en-IN'); }
function uid()  { return 'id' + Date.now() + Math.random().toString(36).slice(2,7); }
function catById(id) { return state.categories.find(c => c.id === id); }
function catSpent(catId) {
  return state.expenses.filter(e => e.categoryId === catId).reduce((s,e) => s + (e.amount||0), 0);
}
function totalSpent() { return state.expenses.reduce((s,e) => s + (e.amount||0), 0); }
function getGradeColor(pct) {
  if (pct >= 100) return '#ef4444';
  if (pct >= 80)  return '#f59e0b';
  return '#34d399';
}
function showToast(msg, type='success') {
  const t = document.getElementById('toast');
  t.textContent = (type === 'error' ? '\u274C ' : '\u2705 ') + msg;
  t.classList.remove('hidden');
  setTimeout(() => t.classList.add('hidden'), 3000);
}
function closeModal(id) { document.getElementById(id).classList.add('hidden'); }
function openModal(id)  { document.getElementById(id).classList.remove('hidden'); }
function populateCategoryDropdowns() {
  ['v-category','e-category','exp-filter-cat','vendor-filter-cat'].forEach(selId => {
    const sel = document.getElementById(selId);
    if (!sel) return;
    const cur = sel.value;
    sel.innerHTML = (selId.includes('filter') ? '<option value="">All Categories</option>' : '');
    state.categories.forEach(c => {
      const o = document.createElement('option');
      o.value = c.id; o.textContent = c.icon + ' ' + c.name;
      sel.appendChild(o);
    });
    sel.value = cur;
  });
  const evSel = document.getElementById('e-vendor');
  if (evSel) {
    evSel.innerHTML = '<option value="">-- None --</option>';
    state.vendors.forEach(v => {
      const o = document.createElement('option');
      o.value = v.id; o.textContent = v.name;
      evSel.appendChild(o);
    });
  }
}

// ─── TOTAL BUDGET ─────────────────────────────────────────────
function updateTotalBudget() {
  const val = parseFloat(document.getElementById('total-budget-input').value) || 0;
  state.user.totalBudget = val;
  saveState();
  renderDashboard();
}

// ─── DASHBOARD ────────────────────────────────────────────────
function renderDashboard() {
  const budget  = state.user.totalBudget || 0;
  const spent   = totalSpent();
  const rem     = budget - spent;
  const pct     = budget > 0 ? Math.round((spent/budget)*100) : 0;
  const hour    = new Date().getHours();
  const greet   = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  document.getElementById('dash-greeting').textContent = `${greet}, ${state.user.name}! \uD83D\uDC4B`;
  document.getElementById('dash-subtitle').textContent = state.user.partnerName
    ? `Planning your wedding with ${state.user.partnerName}` : 'Here\'s your wedding at a glance';
  document.getElementById('dash-total-budget').textContent = fmt(budget);
  document.getElementById('dash-total-spent').textContent  = fmt(spent);
  document.getElementById('dash-remaining').textContent    = fmt(rem);
  document.getElementById('dash-percent').textContent      = pct + '%';

  // Alerts
  const overBudget = state.categories.filter(c => c.allocatedBudget > 0 && catSpent(c.id) > c.allocatedBudget);
  const ab = document.getElementById('alert-banner');
  if (overBudget.length) {
    ab.classList.remove('hidden');
    ab.innerHTML = `\u26A0\uFE0F <strong>Over-budget categories:</strong> ${overBudget.map(c => c.icon + ' ' + c.name).join(', ')}`;
  } else { ab.classList.add('hidden'); }

  drawPieChart();
  drawBarChart();

  // Recent expenses
  const rec = [...state.expenses].sort((a,b) => new Date(b.date)-new Date(a.date)).slice(0,5);
  const rl = document.getElementById('recent-expenses-list');
  rl.innerHTML = rec.length ? rec.map(e => {
    const cat = catById(e.categoryId);
    return `<div class="mini-item">
      <div class="mini-item-left">
        <span class="mini-item-name">${e.desc||'No description'}</span>
        <span class="mini-item-sub">${cat?cat.icon+' '+cat.name:''} · ${e.date}</span>
      </div>
      <span class="mini-item-amount">${fmt(e.amount)}</span>
    </div>`;
  }).join('') : '<div class="empty-state">No expenses yet</div>';

  // Upcoming tasks
  const upcoming = state.tasks.filter(t => !t.done && t.dueDate).sort((a,b) => new Date(a.dueDate)-new Date(b.dueDate)).slice(0,5);
  const ul = document.getElementById('upcoming-tasks-list');
  ul.innerHTML = upcoming.length ? upcoming.map(t => `
    <div class="mini-item">
      <div class="mini-item-left">
        <span class="mini-item-name">${t.title}</span>
        <span class="mini-item-sub priority-${t.priority}">${t.priority.toUpperCase()} · ${t.dueDate}</span>
      </div>
      <span class="mini-item-sub">${t.category}</span>
    </div>`).join('') : '<div class="empty-state">No pending tasks</div>';
}

// ─── PIE CHART ────────────────────────────────────────────────
function drawPieChart() {
  const canvas = document.getElementById('pie-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const data = state.categories.map(c => ({ name:c.name, icon:c.icon, color:c.color, val:catSpent(c.id) })).filter(d => d.val > 0);
  ctx.clearRect(0, 0, 260, 260);
  if (!data.length) {
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath(); ctx.arc(130,130,100,0,Math.PI*2); ctx.fill();
    ctx.fillStyle = '#94a3b8'; ctx.font='14px Outfit'; ctx.textAlign='center';
    ctx.fillText('No expenses yet', 130, 135);
    document.getElementById('pie-legend').innerHTML = '';
    return;
  }
  const total = data.reduce((s,d) => s+d.val, 0);
  let start = -Math.PI/2;
  data.forEach(d => {
    const slice = (d.val/total) * Math.PI*2;
    ctx.beginPath(); ctx.moveTo(130,130);
    ctx.arc(130,130,100,start,start+slice); ctx.closePath();
    ctx.fillStyle = d.color; ctx.fill();
    ctx.strokeStyle = '#0d0d1a'; ctx.lineWidth=2; ctx.stroke();
    start += slice;
  });
  // Donut hole
  ctx.beginPath(); ctx.arc(130,130,50,0,Math.PI*2);
  ctx.fillStyle = '#13132a'; ctx.fill();
  // Legend
  document.getElementById('pie-legend').innerHTML = data.map(d =>
    `<div class="legend-item"><div class="legend-dot" style="background:${d.color}"></div><span>${d.icon} ${d.name}: ${fmt(d.val)}</span></div>`
  ).join('');
}

// ─── BAR CHART ────────────────────────────────────────────────
function drawBarChart() {
  const canvas = document.getElementById('bar-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const cats = state.categories.filter(c => c.allocatedBudget > 0 || catSpent(c.id) > 0);
  ctx.clearRect(0,0,500,260);
  if (!cats.length) { ctx.fillStyle='#94a3b8';ctx.font='14px Outfit';ctx.textAlign='center';ctx.fillText('Set category budgets to see chart',250,130); return; }
  const pad  = 40;
  const bw   = Math.min(40, (500-pad*2)/(cats.length*2.5));
  const maxV = Math.max(...cats.map(c => Math.max(c.allocatedBudget, catSpent(c.id))), 1);
  const ch   = 220-pad;
  cats.forEach((c, i) => {
    const x   = pad + i*(500-pad*2)/cats.length + (500-pad*2)/cats.length*0.1;
    const alH = (c.allocatedBudget/maxV)*ch;
    const spH = (catSpent(c.id)/maxV)*ch;
    // Allocated bar
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath(); ctx.roundRect(x,220-alH,bw,alH,4); ctx.fill();
    // Spent bar
    ctx.fillStyle = c.color;
    ctx.globalAlpha = 0.85;
    ctx.beginPath(); ctx.roundRect(x+bw+4,220-spH,bw,spH,4); ctx.fill();
    ctx.globalAlpha = 1;
    // Label
    ctx.fillStyle = '#64748b'; ctx.font='10px Outfit'; ctx.textAlign='center';
    ctx.fillText(c.icon, x+bw+2, 238);
  });
  // Legend
  ctx.fillStyle='rgba(255,255,255,0.25)'; ctx.fillRect(pad,8,12,8);
  ctx.fillStyle='#94a3b8'; ctx.font='11px Outfit'; ctx.textAlign='left';
  ctx.fillText('Allocated', pad+16, 16);
  ctx.fillStyle='rgba(192,132,252,0.7)'; ctx.fillRect(pad+90,8,12,8);
  ctx.fillStyle='#94a3b8'; ctx.fillText('Spent', pad+106, 16);
}

// ─── BUDGET PAGE ─────────────────────────────────────────────
let activeCatTab = null;
function renderBudget() {
  activeCatTab = activeCatTab || (state.categories[0] && state.categories[0].id);
  const tabBar = document.getElementById('category-tabs');
  tabBar.innerHTML = state.categories.map(c =>
    `<button class="tab-btn ${c.id===activeCatTab?'active':''}" onclick="switchCatTab('${c.id}')">${c.icon} ${c.name}</button>`
  ).join('');
  renderCategoryPanel(activeCatTab);
}
function switchCatTab(id) {
  activeCatTab = id;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  if(event && event.target && event.target.classList) event.target.classList.add('active');
  renderCategoryPanel(id);
}
function renderCategoryPanel(id) {
  const cat   = catById(id); if (!cat) return;
  const spent = catSpent(id);
  const alloc = cat.allocatedBudget || 0;
  const rem   = alloc - spent;
  const pct   = alloc > 0 ? Math.min(Math.round((spent/alloc)*100),100) : 0;
  const bar   = getGradeColor(pct);
  const exps  = state.expenses.filter(e => e.categoryId === id);
  document.getElementById('category-content').innerHTML = `
    <div class="category-panel">
      <div class="cat-panel-header">
        <div class="cat-panel-title">
          <span class="cat-emoji">${cat.icon}</span>
          <span class="cat-name">${cat.name}</span>
        </div>
        <button class="btn-primary" onclick="openExpenseModal()">+ Log Expense</button>
      </div>
      <div class="cat-fields">
        <div class="cat-field">
          <div class="cat-field-label">Allocated Budget</div>
          <input class="cat-field-input" type="number" value="${alloc||''}" placeholder="0"
            onchange="updateCatBudget('${id}',this.value)" />
        </div>
        <div class="cat-field">
          <div class="cat-field-label">Total Spent</div>
          <div class="cat-field-val" style="color:var(--rose)">${fmt(spent)}</div>
        </div>
        <div class="cat-field">
          <div class="cat-field-label">Remaining</div>
          <div class="cat-field-val" style="color:${rem<0?'var(--rose)':'var(--green)'}">${fmt(rem)}</div>
        </div>
      </div>
      <div class="progress-bar-wrap">
        <div class="progress-label"><span>Budget Usage</span><span style="color:${bar}">${pct}%</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:${bar}"></div></div>
      </div>
      <h4 style="margin-bottom:12px;color:var(--text-muted);font-size:.85rem;text-transform:uppercase;letter-spacing:.5px;">Transactions</h4>
      ${exps.length ? `<div class="expense-table-wrap"><table class="expense-table">
        <thead><tr><th>Date</th><th>Description</th><th>Type</th><th>Amount</th><th></th></tr></thead>
        <tbody>${exps.map(e=>`<tr>
          <td>${e.date}</td><td>${e.desc||'—'}</td>
          <td><span class="type-badge type-${e.type}">${e.type}</span></td>
          <td style="font-weight:700;color:var(--rose)">${fmt(e.amount)}</td>
          <td><button class="btn-icon" onclick="deleteExpense('${e.id}')">\uD83D\uDDD1\uFE0F</button></td>
        </tr>`).join('')}</tbody>
      </table></div>` : '<div class="empty-state">No transactions yet. Click "+ Log Expense" to add one.</div>'}
    </div>`;
}
function updateCatBudget(id, val) {
  const cat = catById(id); if (!cat) return;
  cat.allocatedBudget = parseFloat(val)||0;
  saveState(); renderDashboard();
}

// ─── VENDORS PAGE ─────────────────────────────────────────────
function openVendorModal(id) {
  const v = id ? state.vendors.find(x=>x.id===id) : null;
  document.getElementById('vendor-modal-title').textContent = v ? 'Edit Vendor' : 'Add Vendor';
  document.getElementById('vendor-id').value   = v ? v.id : '';
  document.getElementById('v-name').value      = v ? v.name : '';
  document.getElementById('v-phone').value     = v ? v.phone : '';
  document.getElementById('v-email').value     = v ? v.email : '';
  document.getElementById('v-service').value   = v ? v.service : '';
  document.getElementById('v-total').value     = v ? v.totalCost : '';
  document.getElementById('v-advance').value   = v ? v.advancePaid : '';
  document.getElementById('v-notes').value     = v ? v.notes : '';
  populateCategoryDropdowns();
  if (v) document.getElementById('v-category').value = v.category;
  openModal('vendor-modal');
}
function saveVendor() {
  const id   = document.getElementById('vendor-id').value;
  const name = document.getElementById('v-name').value.trim();
  const cat  = document.getElementById('v-category').value;
  if (!name || !cat) { showToast('Name and category required','error'); return; }
  const total   = parseFloat(document.getElementById('v-total').value)||0;
  const advance = parseFloat(document.getElementById('v-advance').value)||0;
  const status  = advance >= total && total > 0 ? 'paid' : advance > 0 ? 'partial' : 'pending';
  const data = { name, category:cat, phone:document.getElementById('v-phone').value,
    email:document.getElementById('v-email').value, service:document.getElementById('v-service').value,
    totalCost:total, advancePaid:advance, notes:document.getElementById('v-notes').value, status };
  if (id) { const i = state.vendors.findIndex(v=>v.id===id); if(i>-1) state.vendors[i]={...state.vendors[i],...data}; }
  else state.vendors.push({ id:uid(), ...data });
  saveState(); closeModal('vendor-modal');
  populateCategoryDropdowns(); renderVendors();
  showToast(id ? 'Vendor updated!' : 'Vendor added!');
}
function deleteVendor(id) {
  if (!confirm('Delete this vendor?')) return;
  state.vendors = state.vendors.filter(v=>v.id!==id);
  saveState(); renderVendors(); showToast('Vendor deleted');
}
function renderVendors() {
  const search  = (document.getElementById('vendor-search')?.value||'').toLowerCase();
  const catF    = document.getElementById('vendor-filter-cat')?.value||'';
  const statusF = document.getElementById('vendor-filter-status')?.value||'';
  populateCategoryDropdowns();
  let list = state.vendors.filter(v => {
    const matchS = !search || v.name.toLowerCase().includes(search) || (v.service||'').toLowerCase().includes(search);
    const matchC = !catF || v.category === catF;
    const matchSt= !statusF || v.status === statusF;
    return matchS && matchC && matchSt;
  });
  const grid = document.getElementById('vendors-grid');
  grid.innerHTML = list.length ? list.map(v => {
    const cat = catById(v.category);
    const bal = (v.totalCost||0)-(v.advancePaid||0);
    return `<div class="vendor-card">
      <div class="vendor-card-header">
        <div><div class="vendor-name">${v.name}</div><div class="vendor-info-row" style="margin-top:4px">${v.service||''}</div></div>
        <span class="vendor-cat">${cat?cat.icon+' '+cat.name:'Unknown'}</span>
      </div>
      <div class="vendor-info">
        ${v.phone?`<div class="vendor-info-row">\uD83D\uDCDE ${v.phone}</div>`:''}
        ${v.email?`<div class="vendor-info-row">\u2709\uFE0F ${v.email}</div>`:''}
      </div>
      <div class="vendor-amounts">
        <div class="vendor-amt"><div class="vendor-amt-label">Total</div><div class="vendor-amt-val">${fmt(v.totalCost)}</div></div>
        <div class="vendor-amt"><div class="vendor-amt-label">Paid</div><div class="vendor-amt-val" style="color:var(--green)">${fmt(v.advancePaid)}</div></div>
        <div class="vendor-amt"><div class="vendor-amt-label">Balance</div><div class="vendor-amt-val" style="color:var(--rose)">${fmt(bal)}</div></div>
      </div>
      <div class="vendor-card-footer">
        <span class="status-badge status-${v.status}">${v.status.charAt(0).toUpperCase()+v.status.slice(1)}</span>
        <div class="card-actions">
          <button class="btn-icon" onclick="openVendorModal('${v.id}')">\u270F\uFE0F</button>
          <button class="btn-icon" onclick="deleteVendor('${v.id}')">\uD83D\uDDD1\uFE0F</button>
        </div>
      </div>
    </div>`;
  }).join('') : '<div class="empty-state" style="grid-column:1/-1;padding:48px">No vendors found. Add your first vendor!</div>';
}

// ─── EXPENSES PAGE ────────────────────────────────────────────
function openExpenseModal(id) {
  const e = id ? state.expenses.find(x=>x.id===id) : null;
  document.getElementById('expense-id').value = e ? e.id : '';
  document.getElementById('e-amount').value   = e ? e.amount : '';
  document.getElementById('e-date').value     = e ? e.date : new Date().toISOString().split('T')[0];
  document.getElementById('e-desc').value     = e ? e.desc : '';
  populateCategoryDropdowns();
  if (e) { document.getElementById('e-category').value=e.categoryId; document.getElementById('e-type').value=e.type; }
  openModal('expense-modal');
}
function saveExpense() {
  const id     = document.getElementById('expense-id').value;
  const catId  = document.getElementById('e-category').value;
  const amount = parseFloat(document.getElementById('e-amount').value)||0;
  const date   = document.getElementById('e-date').value;
  if (!catId || !amount || !date) { showToast('Fill all required fields','error'); return; }
  const data = { categoryId:catId, amount, type:document.getElementById('e-type').value,
    date, desc:document.getElementById('e-desc').value, vendorId:document.getElementById('e-vendor').value||'' };
  if (id) { const i=state.expenses.findIndex(e=>e.id===id); if(i>-1) state.expenses[i]={...state.expenses[i],...data}; }
  else state.expenses.push({ id:uid(), ...data });
  saveState(); closeModal('expense-modal'); renderExpenses(); renderDashboard();
  showToast(id?'Expense updated!':'Expense added!');
}
function deleteExpense(id) {
  if (!confirm('Delete this expense?')) return;
  state.expenses = state.expenses.filter(e=>e.id!==id);
  saveState(); renderExpenses(); renderDashboard();
  if (activeCatTab) renderCategoryPanel(activeCatTab);
  showToast('Expense deleted');
}
function clearExpenseFilters() {
  document.getElementById('exp-filter-cat').value  = '';
  document.getElementById('exp-filter-from').value = '';
  document.getElementById('exp-filter-to').value   = '';
  renderExpenses();
}
function renderExpenses() {
  populateCategoryDropdowns();
  const catF  = document.getElementById('exp-filter-cat')?.value||'';
  const from  = document.getElementById('exp-filter-from')?.value||'';
  const to    = document.getElementById('exp-filter-to')?.value||'';
  let list = state.expenses.filter(e => {
    if (catF && e.categoryId !== catF) return false;
    if (from && e.date < from) return false;
    if (to   && e.date > to)   return false;
    return true;
  }).sort((a,b)=>new Date(b.date)-new Date(a.date));
  const ttl = list.reduce((s,e)=>s+e.amount,0);
  document.getElementById('exp-count').textContent = list.length;
  document.getElementById('exp-total').textContent = fmt(ttl);
  const tbody = document.getElementById('expense-tbody');
  tbody.innerHTML = list.length ? list.map(e => {
    const cat = catById(e.categoryId);
    return `<tr>
      <td>${e.date}</td>
      <td><span class="vendor-cat">${cat?cat.icon+' '+cat.name:'—'}</span></td>
      <td>${e.desc||'—'}</td>
      <td><span class="type-badge type-${e.type}">${e.type}</span></td>
      <td style="font-weight:700;color:var(--rose)">${fmt(e.amount)}</td>
      <td><button class="btn-icon" onclick="deleteExpense('${e.id}')">\uD83D\uDDD1\uFE0F</button></td>
    </tr>`;
  }).join('') : '<tr><td colspan="6" class="empty-state">No expenses found</td></tr>';
}

// ─── TIMELINE PAGE ────────────────────────────────────────────
let taskFilter = 'all';
function filterTasks(f, el) {
  taskFilter = f;
  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
  if(el && el.classList) el.classList.add('active');
  renderTimeline();
}
function openTaskModal(id) {
  const t = id ? state.tasks.find(x=>x.id===id) : null;
  document.getElementById('task-id').value    = t?t.id:'';
  document.getElementById('t-title').value    = t?t.title:'';
  document.getElementById('t-date').value     = t?t.dueDate:'';
  document.getElementById('t-notes').value    = t?t.notes:'';
  document.getElementById('t-priority').value = t?t.priority:'high';
  document.getElementById('t-category').value = t?t.category:'Planning';
  openModal('task-modal');
}
function saveTask() {
  const id    = document.getElementById('task-id').value;
  const title = document.getElementById('t-title').value.trim();
  if (!title) { showToast('Enter a task title','error'); return; }
  const data = { title, dueDate:document.getElementById('t-date').value,
    priority:document.getElementById('t-priority').value,
    category:document.getElementById('t-category').value,
    notes:document.getElementById('t-notes').value };
  if (id) { const i=state.tasks.findIndex(t=>t.id===id); if(i>-1) state.tasks[i]={...state.tasks[i],...data}; }
  else state.tasks.push({ id:uid(), done:false, ...data });
  saveState(); closeModal('task-modal'); renderTimeline();
  showToast(id?'Task updated!':'Task added!');
}
function toggleTask(id) {
  const t = state.tasks.find(x=>x.id===id);
  if (t) { t.done=!t.done; saveState(); renderTimeline(); }
}
function deleteTask(id) {
  state.tasks = state.tasks.filter(t=>t.id!==id);
  saveState(); renderTimeline(); showToast('Task deleted');
}
function renderTimeline() {
  updateCountdown();
  let list = state.tasks.filter(t => taskFilter==='all'||( taskFilter==='done'?t.done:!t.done ));
  list.sort((a,b)=>{
    if (a.done!==b.done) return a.done?1:-1;
    if (a.dueDate&&b.dueDate) return new Date(a.dueDate)-new Date(b.dueDate);
    return 0;
  });
  document.getElementById('timeline-list').innerHTML = list.length ? list.map(t=>`
    <div class="timeline-item ${t.done?'done':''}">
      <div class="timeline-checkbox ${t.done?'checked':''}" onclick="toggleTask('${t.id}')">${t.done?'\u2713':''}</div>
      <div class="timeline-item-body">
        <div class="timeline-item-title">${t.title}</div>
        <div class="timeline-item-meta">
          <span class="priority-${t.priority}">\u25CF ${t.priority.toUpperCase()}</span>
          <span>${t.category}</span>
          ${t.dueDate?`<span>\uD83D\uDCC5 ${t.dueDate}</span>`:''}
          ${t.notes?`<span>${t.notes}</span>`:''}
        </div>
      </div>
      <div class="card-actions">
        <button class="btn-icon" onclick="openTaskModal('${t.id}')">\u270F\uFE0F</button>
        <button class="btn-icon" onclick="deleteTask('${t.id}')">\uD83D\uDDD1\uFE0F</button>
      </div>
    </div>`).join('')
    : '<div class="empty-state">No tasks found. Add your first task!</div>';
}

// ─── GUESTS PAGE ──────────────────────────────────────────────
function openGuestModal(id) {
  const g = id ? state.guests.find(x=>x.id===id) : null;
  document.getElementById('guest-id').value   = g?g.id:'';
  document.getElementById('g-name').value     = g?g.name:'';
  document.getElementById('g-relation').value = g?g.relation:'';
  document.getElementById('g-phone').value    = g?g.phone:'';
  document.getElementById('g-notes').value    = g?g.notes:'';
  document.getElementById('g-side').value     = g?g.side:'groom';
  document.getElementById('g-rsvp').value     = g?g.rsvp:'pending';
  document.getElementById('g-meal').value     = g?g.meal:'veg';
  openModal('guest-modal');
}
function saveGuest() {
  const id   = document.getElementById('guest-id').value;
  const name = document.getElementById('g-name').value.trim();
  if (!name) { showToast('Enter guest name','error'); return; }
  const data = { name, relation:document.getElementById('g-relation').value,
    phone:document.getElementById('g-phone').value, side:document.getElementById('g-side').value,
    rsvp:document.getElementById('g-rsvp').value, meal:document.getElementById('g-meal').value,
    notes:document.getElementById('g-notes').value };
  if (id) { const i=state.guests.findIndex(g=>g.id===id); if(i>-1) state.guests[i]={...state.guests[i],...data}; }
  else state.guests.push({ id:uid(), ...data });
  saveState(); closeModal('guest-modal'); renderGuests();
  showToast(id?'Guest updated!':'Guest added!');
}
function deleteGuest(id) {
  state.guests = state.guests.filter(g=>g.id!==id);
  saveState(); renderGuests(); showToast('Guest removed');
}
function renderGuests() {
  const search  = (document.getElementById('guest-search')?.value||'').toLowerCase();
  const rsvpF   = document.getElementById('guest-filter-rsvp')?.value||'';
  const sideF   = document.getElementById('guest-filter-side')?.value||'';
  const total   = state.guests.length;
  const conf    = state.guests.filter(g=>g.rsvp==='confirmed').length;
  const pend    = state.guests.filter(g=>g.rsvp==='pending').length;
  const decl    = state.guests.filter(g=>g.rsvp==='declined').length;
  document.getElementById('g-total').textContent     = total;
  document.getElementById('g-confirmed').textContent = conf;
  document.getElementById('g-pending').textContent   = pend;
  document.getElementById('g-declined').textContent  = decl;
  let list = state.guests.filter(g => {
    const ms = !search || g.name.toLowerCase().includes(search) || (g.relation||'').toLowerCase().includes(search);
    const mr = !rsvpF || g.rsvp===rsvpF;
    const msd= !sideF || g.side===sideF;
    return ms && mr && msd;
  });
  const mealIcon = { veg:"Veg", nonveg:"Non-Veg", vegan:"Vegan", jain:"Jain" };
  document.getElementById('guests-grid').innerHTML = list.length ? list.map(g=>`
    <div class="guest-card">
      <div class="guest-card-header">
        <div style="display:flex;gap:12px;align-items:center">
          <div class="guest-avatar">${g.name.charAt(0)}</div>
          <div><div class="guest-name">${g.name}</div><div class="guest-relation">${g.relation||''}</div></div>
        </div>
        <div class="card-actions">
          <button class="btn-icon" onclick="openGuestModal('${g.id}')">\u270F\uFE0F</button>
          <button class="btn-icon" onclick="deleteGuest('${g.id}')">\uD83D\uDDD1\uFE0F</button>
        </div>
      </div>
      <div class="guest-info">
        ${g.phone?`<span>Ph: ${g.phone}</span>`:''}
        <span>${g.side==='bride'?"Bride Side":"Groom Side"}</span>
        <span>${mealIcon[g.meal]||'\uD83C\uDF7D\uFE0F'} ${g.meal.charAt(0).toUpperCase()+g.meal.slice(1)}</span>
        ${g.notes?`<span>${g.notes}</span>`:''}
      </div>
      <div class="guest-card-footer">
        <span class="rsvp-${g.rsvp}">${g.rsvp.charAt(0).toUpperCase()+g.rsvp.slice(1)}</span>
      </div>
    </div>`).join('')
    : '<div class="empty-state" style="grid-column:1/-1;padding:48px">No guests found. Add your first guest!</div>';
}

// ─── EXPORT LOGIC ───────────────────────────────────────────
function toggleExportMenu() {
  document.getElementById('export-menu').classList.toggle('hidden');
}

function exportToExcel() {
  try {
    if (typeof XLSX === 'undefined') { showToast('Excel library loading... try again', 'error'); return; }
    const wb = XLSX.utils.book_new();
    const expData = state.expenses.map(e => {
      const cat = catById(e.categoryId);
      return { Date: e.date, Category: cat?cat.name:'Other', Description: e.desc||'', Type: e.type, Amount: e.amount };
    });
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(expData), "Expenses");
    const guestData = state.guests.map(g => ({ Name: g.name, Relation: g.relation||'', Phone: g.phone||'', Side: g.side, RSVP: g.rsvp, Meal: g.meal, Notes: g.notes||'' }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(guestData), "Guests");
    XLSX.writeFile(wb, `WedPlan_Export_${Date.now()}.xlsx`);
    showToast('Excel exported!'); toggleExportMenu();
  } catch (err) { console.error(err); showToast('Excel export failed', 'error'); }
}

async function exportToPDF() {
  try {
    const jsPDFClass = (window.jspdf && window.jspdf.jsPDF) || (window.jsPDF);
    if (!jsPDFClass || typeof html2canvas === 'undefined') { showToast('PDF libraries loading... try again', 'error'); return; }
    showToast('Preparing PDF...', 'success');
    const doc = new jsPDFClass('p', 'mm', 'a4');
    const element = document.querySelector('.main-content');
    const canvas = await html2canvas(element, { backgroundColor:'#0d0d1a', scale:2, useCORS:true, logging:false });
    const imgData = canvas.toDataURL('image/png');
    const imgWidth = 210; const imgHeight = (canvas.height * imgWidth) / canvas.width;
    doc.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    doc.save(`WedPlan_Report_${Date.now()}.pdf`);
    showToast('PDF exported!'); toggleExportMenu();
  } catch (err) { console.error(err); showToast('PDF export failed', 'error'); }
}

async function exportToImage() {
  try {
    if (typeof html2canvas === 'undefined') { showToast('Image library loading...', 'error'); return; }
    showToast('Generating image...', 'success');
    const element = document.querySelector('.main-content');
    const canvas = await html2canvas(element, { backgroundColor:'#0d0d1a', scale:2, useCORS:true });
    const link = document.createElement('a');
    link.download = `WedPlan_Snapshot_${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('Image saved!'); toggleExportMenu();
  } catch (err) { console.error(err); showToast('Image export failed', 'error'); }
}

// ─── INIT ─────────────────────────────────────────────────────
loadState();
if (state.user) bootApp();
