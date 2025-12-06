import React from 'react';

export default function StatsBar() {
  const stats = [
    { label: 'Dollapë Aktivë', value: '15', color: 'text-[#0066ff]' },
    { label: 'Paketa të Dorëzuara', value: '2,847', color: 'text-[#ff9500]' },
    { label: 'Klientë Aktivë', value: '1,234', color: 'text-green-500' },
    { label: 'Kohë Mesatare Marrje', value: '4.2h', color: 'text-purple-500' },
  ];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className={`text-3xl font-bold ${stat.color} mb-1`}>
                {stat.value}
              </div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
