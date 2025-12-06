import React, { useState } from 'react';

export default function LockerMap() {
  const [selected, setSelected] = useState<number | null>(null);
  
  const lockers = [
    { id: 1, name: 'Dollapi Qendror', location: 'Rruga Qemal Stafa, Elbasan', capacity: '24/30', status: 'active', img: 'https://d64gsuwffb70l.cloudfront.net/69051409feb78c7449120ec1_1761940576963_0c27e29f.webp' },
    { id: 2, name: 'Dollapi Universiteti', location: 'Universiteti i Elbasanit', capacity: '18/20', status: 'active', img: 'https://d64gsuwffb70l.cloudfront.net/69051409feb78c7449120ec1_1761940579233_c1fe4a60.webp' },
    { id: 3, name: 'Dollapi Plaza', location: 'Elbasani Plaza', capacity: '30/40', status: 'active', img: 'https://d64gsuwffb70l.cloudfront.net/69051409feb78c7449120ec1_1761940580970_7027b156.webp' },
    { id: 4, name: 'Dollapi Lagjia 1', location: 'Lagjia 1, Elbasan', capacity: '15/20', status: 'active', img: 'https://d64gsuwffb70l.cloudfront.net/69051409feb78c7449120ec1_1761940576963_0c27e29f.webp' },
    { id: 5, name: 'Dollapi Lagjia 5', location: 'Lagjia 5, Elbasan', capacity: '12/15', status: 'active', img: 'https://d64gsuwffb70l.cloudfront.net/69051409feb78c7449120ec1_1761940579233_c1fe4a60.webp' },
    { id: 6, name: 'Dollapi Stacioni', location: 'Stacioni i Autobusave', capacity: '20/25', status: 'active', img: 'https://d64gsuwffb70l.cloudfront.net/69051409feb78c7449120ec1_1761940580970_7027b156.webp' },
  ];

  return (
    <div id="network" className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4">Rrjeti i Dollapëve në Elbasan</h2>
        <p className="text-center text-gray-600 mb-12">15 vendndodhje strategjike në të gjithë qytetin</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lockers.map((locker) => (
            <div key={locker.id} onClick={() => setSelected(locker.id)} className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl transition-all transform hover:-translate-y-1">
              <img src={locker.img} alt={locker.name} className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-bold mb-2">{locker.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{locker.location}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Kapaciteti:</span>
                  <span className="font-semibold text-[#0066ff]">{locker.capacity}</span>
                </div>
                <div className="mt-3 pt-3 border-t">
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Aktiv</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
