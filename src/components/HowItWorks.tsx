import React from 'react';

export default function HowItWorks() {
  const steps = [
    {
      num: '1',
      title: 'Porosit Online',
      desc: 'Bëni porosinë tuaj nga Amazon ose dyqane të tjera partnere',
      img: 'https://d64gsuwffb70l.cloudfront.net/69051409feb78c7449120ec1_1761940588891_966c1b10.webp'
    },
    {
      num: '2',
      title: 'Pakoja Dërgohet',
      desc: 'Korrieri e vendos pakon në dollapin më të afërt me ju',
      img: 'https://d64gsuwffb70l.cloudfront.net/69051409feb78c7449120ec1_1761940581799_aee5592e.webp'
    },
    {
      num: '3',
      title: 'Merrni Kodin',
      desc: 'Ju merrni SMS me kodin unik të hapjes dhe vendndodhjen',
      img: 'https://d64gsuwffb70l.cloudfront.net/69051409feb78c7449120ec1_1761940591012_06c25c79.webp'
    },
    {
      num: '4',
      title: 'Merrni Pakon',
      desc: 'Shkoni te dollapi 24/7 dhe merrni pakon tuaj me kodin',
      img: 'https://d64gsuwffb70l.cloudfront.net/69051409feb78c7449120ec1_1761940584890_c53a882e.webp'
    },
  ];

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4">Si Funksionon?</h2>
        <p className="text-center text-gray-600 mb-12">Katër hapa të thjeshtë për dorëzim të sigurt</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.num} className="text-center">
              <div className="relative mb-4">
                <img src={step.img} alt={step.title} className="w-full h-48 object-cover rounded-xl" />
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#0066ff] text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                  {step.num}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
