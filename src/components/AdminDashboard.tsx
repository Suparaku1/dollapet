import React from 'react';

interface AdminDashboardProps {
  onClose: () => void;
}

export default function AdminDashboard({ onClose }: AdminDashboardProps) {
  const metrics = [
    { label: 'Dollapë Totale', value: '15', change: '+2 këtë muaj', trend: 'up' },
    { label: 'Dollapë Aktivë', value: '14', change: '93% disponueshmëri', trend: 'up' },
    { label: 'Paketa Sot', value: '127', change: '+18% nga dje', trend: 'up' },
    { label: 'Kohë Mesatare', value: '4.2h', change: '-0.5h nga java e kaluar', trend: 'down' },
    { label: 'Përdoruesit Aktivë', value: '1,234', change: '+89 këtë javë', trend: 'up' },
    { label: 'Të Ardhura', value: '€2,450', change: '+15% këtë muaj', trend: 'up' },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="bg-gradient-to-r from-[#1a2332] to-[#0066ff] text-white p-6 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-bold">Admin Dashboard</h2>
            <button onClick={onClose} className="text-2xl hover:bg-white/20 w-10 h-10 rounded-full">&times;</button>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {metrics.map((m, i) => (
              <div key={i} className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                <div className="text-sm text-gray-600 mb-1">{m.label}</div>
                <div className="text-3xl font-bold text-[#1a2332] mb-2">{m.value}</div>
                <div className={`text-sm ${m.trend === 'up' ? 'text-green-600' : 'text-blue-600'}`}>{m.change}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
