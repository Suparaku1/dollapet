import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#1a2332] text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Dollapët Shqip</h3>
            <p className="text-gray-400">Infrastruktura e parë kombëtare e dollapëve inteligjentë për Shqipërinë.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Shërbime</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Gjurmimi i Pakove</a></li>
              <li><a href="#" className="hover:text-white">Vendndodhjet</a></li>
              <li><a href="#" className="hover:text-white">Çmimet</a></li>
              <li><a href="#" className="hover:text-white">API për Biznese</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Partneritete</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Propozimi për Amazon</a></li>
              <li><a href="#" className="hover:text-white">Për Investitorë</a></li>
              <li><a href="#" className="hover:text-white">Bëhu Partner</a></li>
              <li><a href="#" className="hover:text-white">Media Kit</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Kontakt</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Email: info@dollapet.al</li>
              <li>Tel: +355 69 123 4567</li>
              <li>Adresa: Elbasan, Shqipëri</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Dollapët Shqip. Të gjitha të drejtat e rezervuara.</p>
        </div>
      </div>
    </footer>
  );
}
