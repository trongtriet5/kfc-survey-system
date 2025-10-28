'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setToken(token);
    setLoading(false);

    if (!token && pathname !== '/admin/login' && pathname !== '/admin/register') {
      router.push('/admin/login');
    }
  }, [pathname, router]);

  if (loading) {
    return <div style={{ padding: '50px', textAlign: 'center' }}>Loading...</div>;
  }

  if (pathname === '/admin/login' || pathname === '/admin/register') {
    return <>{children}</>;
  }

  const navigation = [
    { name: 'Dashboard', href: '/admin/dashboard' },
    { name: 'Users', href: '/admin/users' },
    { name: 'Surveys', href: '/admin/surveys' },
    { name: 'Email Templates', href: '/admin/templates' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{ 
        width: '200px', 
        background: 'white', 
        boxShadow: '2px 0 4px rgba(0,0,0,0.1)',
        padding: '20px',
      }}>
        <h2 style={{ marginBottom: '30px' }}>Survey System</h2>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              style={{
                padding: '10px 15px',
                borderRadius: '4px',
                backgroundColor: pathname === item.href ? '#0070f3' : 'transparent',
                color: pathname === item.href ? 'white' : '#333',
                transition: 'all 0.3s',
              }}
            >
              {item.name}
            </a>
          ))}
        </nav>

        <button
          onClick={() => {
            localStorage.removeItem('token');
            router.push('/admin/login');
          }}
          className="btn btn-secondary"
          style={{ marginTop: '30px', width: '100%' }}
        >
          Logout
        </button>
      </aside>

      <main style={{ flex: 1, overflow: 'auto' }}>
        {children}
      </main>
    </div>
  );
}

