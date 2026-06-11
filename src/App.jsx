import { useState, useEffect } from 'react';
import UserForm from './components/UserForm';

const DEFAULT_USERS = [
  {
    id: 1,
    name: 'Aarav Sharma',
    email: 'aarav.sharma@talentflow.co.in',
    role: 'Tech Lead',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=aarav',
    phone: '9876543210',
    location: 'Valsad',
    salary: 2800000,
    joined: '2024-05-20'
  },
  {
    id: 2,
    name: 'Ananya Patel',
    email: 'ananya.patel@talentflow.co.in',
    role: 'Product Manager',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=ananya',
    phone: '9123456789',
    location: 'Mumbai',
    salary: 2400000,
    joined: '2024-05-18'
  },
  {
    id: 3,
    name: 'Kabir Malhotra',
    email: 'kabir.malhotra@talentflow.co.in',
    role: 'Developer',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=kabir',
    phone: '8888877777',
    location: 'Pune',
    salary: 1850000,
    joined: '2024-05-15'
  },
  {
    id: 4,
    name: 'Diya Iyer',
    email: 'diya.iyer@talentflow.co.in',
    role: 'Designer',
    status: 'inactive',
    avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=diya',
    phone: '9900088000',
    location: 'Chennai',
    salary: 1200000,
    joined: '2024-05-10'
  },
  {
    id: 5,
    name: 'Rohan Gupta',
    email: 'rohan.gupta@talentflow.co.in',
    role: 'QA Engineer',
    status: 'inactive',
    avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=rohan',
    phone: '7777766666',
    location: 'Delhi NCR',
    salary: 950000,
    joined: '2024-05-08'
  }
];

export default function App() {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('talentflow_users');
    return saved ? JSON.parse(saved) : DEFAULT_USERS;
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('talentflow_theme') || 'light';
  });

  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [editingUser, setEditingUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [activePage, setActivePage] = useState('users');

  useEffect(() => {
    localStorage.setItem('talentflow_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('talentflow_theme', theme);
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // CRUD handlers
  const handleToggleStatus = (id) => {
    const user = users.find(u => u.id === id);
    if (!user) return;
    const newStatus = user.status === 'active' ? 'inactive' : 'active';
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: newStatus } : u));
    if (editingUser && editingUser.id === id) {
      setEditingUser(prev => ({ ...prev, status: newStatus }));
    }
    addToast(`${user.name} is now ${newStatus}`, 'warning');
  };

  const handleDeleteUser = (id) => {
    const user = users.find(u => u.id === id);
    if (!user) return;
    setUsers(prev => prev.filter(u => u.id !== id));
    if (editingUser && editingUser.id === id) setEditingUser(null);
    addToast(`Removed ${user.name}`, 'danger');
  };

  const handleAddUser = (newUser) => {
    const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    const finalUser = {
      ...newUser,
      id: newId,
      joined: new Date().toISOString().split('T')[0]
    };
    setUsers(prev => [...prev, finalUser]);
    setShowForm(false);
    addToast(`Registered ${newUser.name}`, 'success');
  };

  const handleUpdateUser = (updatedUser) => {
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    setEditingUser(null);
    setShowForm(false);
    addToast(`Updated ${updatedUser.name}`, 'info');
  };

  const handleStartEdit = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
    setShowForm(false);
  };

  const handleResetUsers = () => {
    setUsers(DEFAULT_USERS);
    setEditingUser(null);
    addToast('Database reset to default', 'info');
  };

  // Filter + Search + Sort
  const filteredUsers = users.filter(user => {
    const matchesFilter = filter === 'all' ||
      (filter === 'active' && user.status === 'active') ||
      (filter === 'inactive' && user.status === 'inactive');
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = user.name.toLowerCase().includes(q) ||
      user.email.toLowerCase().includes(q) ||
      user.role.toLowerCase().includes(q) ||
      (user.location && user.location.toLowerCase().includes(q));
    return matchesFilter && matchesSearch;
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (sortBy === 'newest') return (b.joined || '').localeCompare(a.joined || '');
    if (sortBy === 'oldest') return (a.joined || '').localeCompare(b.joined || '');
    if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
    if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
    return 0;
  });

  // Stats
  const totalCount = users.length;
  const activeCount = users.filter(u => u.status === 'active').length;
  const inactiveCount = totalCount - activeCount;

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="app-layout">
      {/* ═══ SIDEBAR ═══ */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A11.386 11.386 0 0 1 10.089 21c-2.243 0-4.32-.647-6.073-1.758v-.1a11.386 11.386 0 0 1 4.908-1.761M15 3.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6.25 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
            </svg>
          </div>
          <span className="sidebar-brand-text">User List App</span>
        </div>

        <nav className="sidebar-nav">
          <button className={`sidebar-link ${activePage === 'users' ? 'active' : ''}`} onClick={() => setActivePage('users')}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A11.386 11.386 0 0 1 10.089 21c-2.243 0-4.32-.647-6.073-1.758v-.1a11.386 11.386 0 0 1 4.908-1.761M15 3.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            </svg>
            Users
          </button>
          <button className="sidebar-link" onClick={() => setActivePage('users')}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
            </svg>
            Dashboard
          </button>
          <button className="sidebar-link" onClick={() => setShowForm(true)}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add User
          </button>
          <button className="sidebar-link" onClick={handleResetUsers}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.43l-1.003.828c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.43l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            </svg>
            Settings
          </button>
          <button className="sidebar-link">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 1 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.852l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
            </svg>
            About
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-avatar">AD</div>
          <div className="sidebar-user-info">
            <div className="sidebar-user-name">Admin</div>
            <div className="sidebar-user-email">admin@talentflow.co.in</div>
          </div>
          <button className="btn-sm-icon" onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')} aria-label="Toggle theme" title="Toggle theme" style={{ width: '28px', height: '28px', marginLeft: 'auto', border: 'none', background: 'transparent' }}>
            {theme === 'light' ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2"><path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" /></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21m8.966-8.966h-2.25m-13.5 0h-2.25m15.364-6.364-1.591 1.591M6.3 17.7l-1.591 1.591m12.728 0-1.591-1.591M6.3 6.3L4.71 4.71M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z" /></svg>
            )}
          </button>
        </div>
      </aside>

      {/* ═══ MAIN CONTENT ═══ */}
      <main className="main-content">
        {/* Toast notifications */}
        <div className="toasts-container">
          {toasts.map(t => (
            <div key={t.id} className={`toast-item ${t.type}`}>
              <div className="toast-body">
                {t.type === 'success' && <svg className="toast-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>}
                {t.type === 'danger' && <svg className="toast-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" /></svg>}
                {(t.type === 'info' || t.type === 'warning') && <svg className="toast-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 1 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.852l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" /></svg>}
                <span className="toast-message">{t.message}</span>
              </div>
              <button className="toast-dismiss" onClick={() => setToasts(p => p.filter(x => x.id !== t.id))}>&times;</button>
            </div>
          ))}
        </div>

        {/* Page Header */}
        <div className="page-header">
          <div>
            <h1>Users</h1>
            <p className="page-subtitle">Manage and view all users in your system.</p>
          </div>
          <div className="header-actions">
            <button className="btn-primary-main" onClick={() => { setEditingUser(null); setShowForm(true); }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
              Add User
            </button>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-icon-circle primary">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A11.386 11.386 0 0 1 10.089 21c-2.243 0-4.32-.647-6.073-1.758v-.1a11.386 11.386 0 0 1 4.908-1.761M15 3.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
            </div>
            <div className="metric-info">
              <div className="metric-label">Total Users</div>
              <div className="metric-value">{totalCount}</div>
              <div className="metric-subtext">All registered users</div>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon-circle success">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
            </div>
            <div className="metric-info">
              <div className="metric-label">Active Users</div>
              <div className="metric-value">{activeCount}</div>
              <div className="metric-subtext">Currently active</div>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon-circle danger">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" /></svg>
            </div>
            <div className="metric-info">
              <div className="metric-label">Inactive Users</div>
              <div className="metric-value">{inactiveCount}</div>
              <div className="metric-subtext">Currently inactive</div>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon-circle warning">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A11.386 11.386 0 0 1 10.089 21c-2.243 0-4.32-.647-6.073-1.758v-.1a11.386 11.386 0 0 1 4.908-1.761M15 3.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6.25 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" /></svg>
            </div>
            <div className="metric-info">
              <div className="metric-label">New This Month</div>
              <div className="metric-value">{totalCount}</div>
              <div className="metric-subtext">Joined recently</div>
            </div>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="controls-bar">
          <div className="search-wrapper">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.602 10.602Z" />
            </svg>
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <select className="control-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Users</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <select className="control-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="newest">Sort by: Newest</option>
            <option value="oldest">Sort by: Oldest</option>
            <option value="name-asc">Sort by: Name A-Z</option>
            <option value="name-desc">Sort by: Name Z-A</option>
          </select>
        </div>

        {/* Users Table */}
        {sortedUsers.length > 0 ? (
          <div className="users-table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortedUsers.map(user => (
                  <tr key={user.id}>
                    <td>
                      <div className="user-cell">
                        <div className="user-cell-avatar">
                          {user.avatar ? (
                            <img src={user.avatar} alt={user.name} onError={(e) => { e.target.style.display = 'none'; }} />
                          ) : (
                            <div className="user-cell-avatar-placeholder">{user.name.charAt(0).toUpperCase()}</div>
                          )}
                        </div>
                        <div className="user-cell-info">
                          <div className="user-cell-name">{user.name}</div>
                          <div className="user-cell-email">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge ${user.status}`}>
                        <span className="status-badge-dot"></span>
                        {user.status === 'active' ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                      {formatDate(user.joined)}
                    </td>
                    <td>
                      <div className="actions-cell">
                        <button className="view-btn" onClick={() => handleStartEdit(user)} title="View / Edit">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
                          View
                        </button>
                        <label className="toggle-switch" title={`Toggle ${user.name} status`}>
                          <input
                            type="checkbox"
                            checked={user.status === 'active'}
                            onChange={() => handleToggleStatus(user.id)}
                          />
                          <span className="toggle-slider"></span>
                        </label>
                        <button className="delete-btn-table" onClick={() => { if (window.confirm(`Remove ${user.name}?`)) handleDeleteUser(user.id); }} title="Delete">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="table-footer">
              <span className="table-footer-text">
                Showing {sortedUsers.length} of {totalCount} users
              </span>
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-illustration">📂</div>
            {users.length === 0 ? (
              <>
                <h3>No users available</h3>
                <p>Your directory is empty. Add a user or reset the database.</p>
                <button className="btn-primary-main" onClick={handleResetUsers}>Load Demo Database</button>
              </>
            ) : (
              <>
                <h3>No matches found</h3>
                <p>No users match the current search or filters.</p>
                <button className="btn-secondary-main" onClick={() => { setSearchQuery(''); setFilter('all'); }}>Clear Filters</button>
              </>
            )}
          </div>
        )}
      </main>

      {/* ═══ MODAL FORM ═══ */}
      {showForm && (
        <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) handleCancelEdit(); }}>
          <div className="modal-panel">
            <UserForm
              key={editingUser ? `edit-${editingUser.id}` : 'add-form'}
              onAddUser={handleAddUser}
              onUpdateUser={handleUpdateUser}
              editingUser={editingUser}
              onCancelEdit={handleCancelEdit}
            />
          </div>
        </div>
      )}
    </div>
  );
}
