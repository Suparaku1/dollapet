import React from 'react';

interface RoleCardProps {
  title: string;
  description: string;
  icon: string;
  color: string;
  onClick: () => void;
}

export default function RoleCard({ title, description, icon, color, onClick }: RoleCardProps) {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all cursor-pointer transform hover:-translate-y-2 border-t-4"
      style={{ borderTopColor: color }}
    >
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-2xl font-bold mb-3" style={{ color }}>{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
      <button 
        className="mt-4 w-full py-2 rounded-lg font-semibold transition-all"
        style={{ backgroundColor: color, color: 'white' }}
      >
        Hyr në Portal
      </button>
    </div>
  );
}
