import React, { useState } from 'react';

interface ClientTrackingProps {
  onClose: () => void;
}

export default function ClientTracking({ onClose }: ClientTrackingProps) {
  const [clientId, setClientId] = useState('');
  const [packageId, setPackageId] = useState('');
  const [tracking, setTracking] = useState<any>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (clientId && packageId) {
      setTracking({
        status: 'Depozituar',
        location: 'Dollapi Qendror, Lagjia 1, Elbasan',
        code: '458792',
        qr: 'QR-458792',
        deadline: '48 orë',
        steps: [
          { label: 'Porositur', done: true },
          { label: 'Në Transit', done: true },
          { label: 'Në Qendër', done: true },
          { label: 'Depozituar', done: true },
          { label: 'Marrë', done: false },
        ]
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-6 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-bold">Gjurmimi i Pakos</h2>
            <button onClick={onClose} className="text-2xl hover:bg-white/20 w-10 h-10 rounded-full">&times;</button>
          </div>
        </div>
        <div className="p-6">
          <form onSubmit={handleTrack} className="mb-6">
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <input type="text" placeholder="ID e Klientit" value={clientId} onChange={(e) => setClientId(e.target.value)} className="border border-gray-300 rounded-lg px-4 py-3" />
              <input type="text" placeholder="ID e Pakos" value={packageId} onChange={(e) => setPackageId(e.target.value)} className="border border-gray-300 rounded-lg px-4 py-3" />
            </div>
            <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700">Gjurmo Pakon</button>
          </form>
          {tracking && (
            <div>
              <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6 mb-6">
                <h3 className="text-2xl font-bold text-green-800 mb-2">{tracking.status}</h3>
                <p className="text-gray-700 mb-4">{tracking.location}</p>
                <div className="bg-white rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Kodi i Hapjes:</p>
                  <p className="text-4xl font-bold text-[#0066ff]">{tracking.code}</p>
                </div>
              </div>
              <div className="flex justify-between items-center mb-2">
                {tracking.steps.map((step: any, i: number) => (
                  <div key={i} className="flex flex-col items-center flex-1">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step.done ? 'bg-green-500 text-white' : 'bg-gray-300'}`}>
                      {step.done ? '✓' : i + 1}
                    </div>
                    <p className="text-xs mt-2 text-center">{step.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
