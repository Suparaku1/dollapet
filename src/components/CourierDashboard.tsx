import React, { useState } from 'react';

interface CourierDashboardProps {
  onClose: () => void;
}

export default function CourierDashboard({ onClose }: CourierDashboardProps) {
  const [scanned, setScanned] = useState(false);
  const [assigned, setAssigned] = useState(false);

  const handleScan = () => {
    setScanned(true);
    setTimeout(() => setAssigned(true), 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="bg-gradient-to-r from-[#ff9500] to-[#ff6b00] text-white p-6 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-bold">Portal i Korrieres</h2>
            <button onClick={onClose} className="text-2xl hover:bg-white/20 w-10 h-10 rounded-full">&times;</button>
          </div>
        </div>
        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <img src="https://d64gsuwffb70l.cloudfront.net/69051409feb78c7449120ec1_1761940581799_aee5592e.webp" alt="Courier" className="rounded-lg w-full" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Skano Pakon</h3>
              <div className="bg-gray-100 rounded-lg p-8 text-center mb-4">
                <div className="text-6xl mb-4">📦</div>
                <button onClick={handleScan} className="bg-[#ff9500] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#ff6b00]">
                  Skano QR Code
                </button>
              </div>
              {scanned && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                  <p className="text-green-800 font-semibold">✓ Pakoja e skanuar!</p>
                  <p className="text-sm text-green-600">ID: PKG-2024-1234</p>
                </div>
              )}
              {assigned && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-blue-800 font-semibold">Dollapi i Caktuar:</p>
                  <p className="text-2xl font-bold text-[#0066ff]">Dollapi A3 - Qeliza 12</p>
                  <p className="text-sm text-gray-600 mt-2">Lagjia 1, Elbasan</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
