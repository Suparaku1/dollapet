import React, { useState } from 'react';

interface ShopDashboardProps {
  onClose: () => void;
}

export default function ShopDashboard({ onClose }: ShopDashboardProps) {
  const [packages, setPackages] = useState([
    { id: 'PKG-001', client: 'Arjan M.', locker: 'A1-05', status: 'Depozituar' },
    { id: 'PKG-002', client: 'Elona K.', locker: 'B2-12', status: 'Në transit' },
    { id: 'PKG-003', client: 'Besnik S.', locker: 'A1-08', status: 'Marrë' },
  ]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        <div className="bg-gradient-to-r from-purple-600 to-purple-500 text-white p-6 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-bold">Portal i Dyqanit (Amazon)</h2>
            <button onClick={onClose} className="text-2xl hover:bg-white/20 w-10 h-10 rounded-full">&times;</button>
          </div>
        </div>
        <div className="p-6">
          <div className="mb-6">
            <button className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700">
              + Ngarko Pako të Re
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left">ID Pakoje</th>
                  <th className="px-4 py-3 text-left">Klient</th>
                  <th className="px-4 py-3 text-left">Dollap</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left">Veprime</th>
                </tr>
              </thead>
              <tbody>
                {packages.map((pkg) => (
                  <tr key={pkg.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono">{pkg.id}</td>
                    <td className="px-4 py-3">{pkg.client}</td>
                    <td className="px-4 py-3 font-semibold">{pkg.locker}</td>
                    <td className="px-4 py-3">
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        pkg.status === 'Depozituar' ? 'bg-green-100 text-green-800' :
                        pkg.status === 'Në transit' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {pkg.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button className="text-purple-600 hover:underline">Detaje</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
