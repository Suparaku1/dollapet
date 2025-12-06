import React from 'react';

export default function Hero() {
  const scrollToRoles = () => {
    document.getElementById('roles')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative bg-gradient-to-br from-[#1a2332] via-[#0f1621] to-[#1a2332] text-white overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <img 
          src="https://d64gsuwffb70l.cloudfront.net/69051409feb78c7449120ec1_1761940576105_11ff49e1.webp" 
          alt="Network" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 py-24 sm:py-32">
        <div className="text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">
            Dollapët Shqip
          </h1>
          <p className="text-2xl sm:text-3xl mb-4 text-[#ff9500]">
            Sjellja e Amazon në Shqipëri
          </p>
          <p className="text-xl mb-8 max-w-3xl mx-auto text-gray-300">
            Infrastruktura e parë kombëtare e dollapëve inteligjentë për dorëzim 24/7. 
            Logjistikë moderne, e sigurt, dhe e shpejtë për të gjithë Shqipërinë.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={scrollToRoles}
              className="bg-[#0066ff] hover:bg-[#0052cc] px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105"
            >
              Filloni Tani
            </button>
            <button 
              onClick={() => document.getElementById('network')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/10 hover:bg-white/20 px-8 py-4 rounded-lg text-lg font-semibold border border-white/30 transition-all"
            >
              Shiko Rrjetin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
