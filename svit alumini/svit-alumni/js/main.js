/* ==============================
   SVIT Alumni Portal – Main JS
   localStorage-based database
   ============================== */

// ── DATABASE LAYER ──────────────────────────────────────────────
const DB = {
  // Alumni users collection
  getUsers: () => JSON.parse(localStorage.getItem('svit_alumni_users') || '[]'),
  saveUsers: (users) => localStorage.setItem('svit_alumni_users', JSON.stringify(users)),

  // Registered events per user
  getRegistrations: () => JSON.parse(localStorage.getItem('svit_registrations') || '{}'),
  saveRegistrations: (r) => localStorage.setItem('svit_registrations', JSON.stringify(r)),

  // Current logged-in user (session)
  getSession: () => JSON.parse(sessionStorage.getItem('svit_session') || 'null'),
  setSession: (user) => sessionStorage.setItem('svit_session', JSON.stringify(user)),
  clearSession: () => sessionStorage.removeItem('svit_session'),

  // Find user by email
  findUser: (email) => DB.getUsers().find(u => u.email.toLowerCase() === email.toLowerCase()),

  // Register new user
  registerUser: (data) => {
    const users = DB.getUsers();
    if (DB.findUser(data.email)) return { ok: false, msg: 'Email already registered.' };
    const user = { ...data, id: Date.now(), joinedAt: new Date().toISOString() };
    users.push(user);
    DB.saveUsers(users);
    return { ok: true, user };
  },

  // Login
  loginUser: (email, password) => {
    const user = DB.findUser(email);
    if (!user) return { ok: false, msg: 'No account found with this email.' };
    if (user.password !== password) return { ok: false, msg: 'Incorrect password.' };
    DB.setSession(user);
    return { ok: true, user };
  },

  // Update user profile
  updateUser: (id, data) => {
    const users = DB.getUsers();
    const idx = users.findIndex(u => u.id === id);
    if (idx === -1) return false;
    users[idx] = { ...users[idx], ...data };
    DB.saveUsers(users);
    DB.setSession(users[idx]);
    return true;
  },

  // Event registrations
  registerEvent: (userId, eventId) => {
    const r = DB.getRegistrations();
    if (!r[userId]) r[userId] = [];
    if (!r[userId].includes(eventId)) r[userId].push(eventId);
    DB.saveRegistrations(r);
  },
  isRegistered: (userId, eventId) => {
    const r = DB.getRegistrations();
    return r[userId] ? r[userId].includes(eventId) : false;
  },
  getUserEvents: (userId) => {
    const r = DB.getRegistrations();
    return r[userId] || [];
  }
};

// Seed demo alumni if empty
(function seedDemo() {
  if (DB.getUsers().length === 0) {
    const demos = [
      { name: 'Arjun Sharma', email: 'arjun@demo.com', password: 'demo1234', batch: '2019', dept: 'Computer Science & Engineering', company: 'Google', role: 'Software Engineer', phone: '+91-9876543210', city: 'Bengaluru' },
      { name: 'Priya Nair',   email: 'priya@demo.com', password: 'demo1234', batch: '2020', dept: 'Electronics & Communication Engineering', company: 'ISRO', role: 'Research Scientist', phone: '+91-9876543211', city: 'Thiruvananthapuram' },
      { name: 'Rahul Menon',  email: 'rahul@demo.com', password: 'demo1234', batch: '2021', dept: 'Master of Business Administration', company: 'Infosys', role: 'Product Manager', phone: '+91-9876543212', city: 'Pune' },
      { name: 'Sneha Rao',    email: 'sneha@demo.com', password: 'demo1234', batch: '2018', dept: 'Information Science & Engineering', company: 'Amazon', role: 'Senior Developer', phone: '+91-9876543213', city: 'Hyderabad' },
      { name: 'Kiran Kumar',  email: 'kiran@demo.com', password: 'demo1234', batch: '2017', dept: 'Mechanical Engineering', company: 'Bosch', role: 'Design Engineer', phone: '+91-9876543214', city: 'Stuttgart' },
      { name: 'Divya S',      email: 'divya@demo.com', password: 'demo1234', batch: '2022', dept: 'CSE (Artificial Intelligence & Machine Learning)', company: 'Flipkart', role: 'ML Engineer', phone: '+91-9876543215', city: 'Bengaluru' },
    ];
    demos.forEach(d => DB.registerUser(d));
  }
})();

// ── AUTH GUARD ───────────────────────────────────────────────────
function requireAuth() {
  if (!DB.getSession()) {
    window.location.href = '../pages/login.html';
    return null;
  }
  return DB.getSession();
}

function updateNavForAuth() {
  const session = DB.getSession();
  const navActions = document.getElementById('navActions');
  if (!navActions) return;
  if (session) {
    navActions.innerHTML = `
      <span style="font-size:.85rem;color:#4a5568;">Hi, ${session.name.split(' ')[0]}!</span>
      <a href="../pages/dashboard.html" class="btn-outline">Dashboard</a>
      <button class="btn-primary" onclick="logout()" style="border:none;cursor:pointer;">Logout</button>
    `;
  }
}

function logout() {
  DB.clearSession();
  const base = window.location.pathname.includes('/pages/') ? '../' : '';
  window.location.href = base + 'index.html';
}

// ── TOAST ────────────────────────────────────────────────────────
function showToast(msg, duration = 3000) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ── NAVBAR SCROLL EFFECT ─────────────────────────────────────────
(function navScroll() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) nav.style.boxShadow = '0 4px 20px rgba(10,22,40,.12)';
    else nav.style.boxShadow = '';
  });
})();

// ── HAMBURGER ────────────────────────────────────────────────────
(function hamburger() {
  const btn = document.getElementById('hamburger');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const links = document.querySelector('.nav-links');
    const actions = document.querySelector('.nav-actions');
    if (links) links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
    if (actions) actions.style.display = actions.style.display === 'flex' ? 'none' : 'flex';
  });
})();

// ── INIT ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateNavForAuth();
});

// Export for page scripts
window.DB = DB;
window.requireAuth = requireAuth;
window.logout = logout;
window.showToast = showToast;
