'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Layout } from '../components/Layout';
import { Dashboard } from '../components/Dashboard';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'passenger' | 'driver';
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('tmis_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      } else {
        router.push('/');
      }
    }
  }, [router]);

  if (!user) return <div className="flex items-center justify-center h-screen">Loading...</div>;

  return (
    <Layout>
      <Dashboard user={user} />
    </Layout>
  );
}
