import React, { useState } from 'react';
import RoleCard from './RoleCard';
import AdminDashboard from './AdminDashboard';
import ShopDashboard from './ShopDashboard';
import CourierDashboard from './CourierDashboard';
import ClientTracking from './ClientTracking';

export default function RoleSelector() {
  const [activeRole, setActiveRole] = useState<string | null>(null);

  const roles = [
    {
      title: 'Admin',
      description: 'Menaxho të gjithë sistemin, shiko raporte dhe kontrollo dollapët',
      icon: '👨‍💼',
      color: '#0066ff',
      component: 'admin'
    },
    {
      title: 'Dyqani (Amazon)',
      description: 'Ngarko paketa, cakto dollapë dhe gjurmo porositë',
      icon: '🏪',
      color: '#9333ea',
      component: 'shop'
    },
    {
      title: 'Posta / Korrieri',
      description: 'Skano paketa dhe depozito në dollapë',
      icon: '🚚',
      color: '#ff9500',
      component: 'courier'
    },
    {
      title: 'Klienti',
      description: 'Gjurmo pakon tënde dhe merr kodin e hapjes',
      icon: '👤',
      color: '#10b981',
      component: 'client'
    },
  ];

  return (
    <div id="roles" className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4">Zgjidhni Rolin Tuaj</h2>
        <p className="text-center text-gray-600 mb-12">Sistemi ynë ka 4 portale të specializuara</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role) => (
            <RoleCard
              key={role.component}
              title={role.title}
              description={role.description}
              icon={role.icon}
              color={role.color}
              onClick={() => setActiveRole(role.component)}
            />
          ))}
        </div>
      </div>
      {activeRole === 'admin' && <AdminDashboard onClose={() => setActiveRole(null)} />}
      {activeRole === 'shop' && <ShopDashboard onClose={() => setActiveRole(null)} />}
      {activeRole === 'courier' && <CourierDashboard onClose={() => setActiveRole(null)} />}
      {activeRole === 'client' && <ClientTracking onClose={() => setActiveRole(null)} />}
    </div>
  );
}
