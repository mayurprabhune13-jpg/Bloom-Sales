// Mock organization database
const MOCK_ORGS: Record<string, { name: string; slug: string; color: string }> = {
  'reliance': { name: 'Reliance Retail', slug: 'reliance', color: '#0066ff' },
  'itc': { name: 'ITC Limited', slug: 'itc', color: '#d4a843' },
  'hindustan': { name: 'Hindustan Unilever', slug: 'hindustan', color: '#1e3a8a' },
};

// Mock Users Database (Shared for demo)
const MOCK_USERS: Record<string, any> = {
  'admin@bloom.com': { password: 'password', role: 'SuperAdmin', redirect: '/superadmin/', org: '', orgName: 'Bloom Sales' },
  'admin@reliance.com': { password: 'password', role: 'OrgAdmin', redirect: '/orgadmin/', org: 'reliance', orgName: 'Reliance Retail' },
  'sales@reliance.com': { password: 'password', role: 'Salesperson', redirect: '/app/', org: 'reliance', orgName: 'Reliance Retail' },
  'manager@reliance.com': { password: 'password', role: 'Manager', redirect: '/dashboard/', org: 'reliance', orgName: 'Reliance Retail' },
};

export async function loginAction(formData: FormData) {
  const email = (formData.get('email') as string)?.toLowerCase()?.trim();
  const password = (formData.get('password') as string)?.trim();

  if (!email || !password) return { error: 'Email and Password are required' };

  const user = MOCK_USERS[email];

  if (!user || user.password !== password) {
    return { error: 'Invalid email or password' };
  }

  const sessionData = { 
    email, 
    role: user.role, 
    orgSlug: user.org,
    orgName: user.orgName,
    orgColor: MOCK_ORGS[user.org]?.color || '#3b82f6',
  };

  // Client-side session management
  if (typeof document !== 'undefined') {
    // 1. Cookie (for web fallback)
    document.cookie = `session=${encodeURIComponent(JSON.stringify(sessionData))}; path=/; max-age=${60 * 60 * 24 * 7}`;
    
    // 2. LocalStorage (Primary for Capacitor APK)
    localStorage.setItem('session', JSON.stringify(sessionData));
  }
  
  return { success: true, redirectPath: user.redirect };
}

export async function logoutAction() {
  if (typeof document !== 'undefined') {
    document.cookie = 'session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    localStorage.removeItem('session');
    window.location.href = '/login/';
  }
}
