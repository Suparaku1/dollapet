import React from 'react';

export default function Features() {
  const features = [
    { icon: '🔒', title: 'E Sigurt', desc: 'Kamera sigurie dhe sistem enkriptimi' },
    { icon: '⏰', title: '24/7', desc: 'Hapur çdo ditë, çdo orë' },
    { icon: '📍', title: 'Pranë Jush', desc: '15 vendndodhje në Elbasan' },
    { icon: '📱', title: 'Gjurmim Live', desc: 'Ndiqni pakon në kohë reale' },
    { icon: '💳', title: 'Pa Kosto Shtesë', desc: 'Shërbim falas për klientët' },
    { icon: '🌍', title: 'Ndërkombëtar', desc: 'Pranojmë paketa nga gjithë bota' },
  ];

  return (
    <div className="bg-gradient-to-br from-[#1a2332] to-[#0f1621] text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Përfitimet Tona</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-300">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
