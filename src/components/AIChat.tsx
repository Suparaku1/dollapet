import React, { useState } from 'react';

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{text: string, sender: 'user' | 'ai'}>>([]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { text: input, sender: 'user' }]);
    
    setTimeout(() => {
      let response = '';
      if (input.toLowerCase().includes('pakoja') || input.toLowerCase().includes('ku')) {
        response = 'Pakoja juaj është depozituar në "Dollapin e Qendrës", Lagjia 1, Elbasan. Kodi juaj i hapjes është 458792. Ju lutem paraqiteni brenda 48 orëve.';
      } else if (input.toLowerCase().includes('orari') || input.toLowerCase().includes('kur')) {
        response = 'Dollapët janë të hapur 24/7. Ju mund të merrni pakon tuaj në çdo kohë!';
      } else {
        response = 'Si mund t\'ju ndihmoj? Mund të pyesni për gjurmimin e pakove, oraret, ose vendndodhjet e dollapëve.';
      }
      setMessages(prev => [...prev, { text: response, sender: 'ai' }]);
    }, 1000);
    
    setInput('');
  };

  return (
    <>
      {!open && (
        <button onClick={() => setOpen(true)} className="fixed bottom-6 right-6 bg-[#0066ff] text-white w-16 h-16 rounded-full shadow-2xl hover:bg-[#0052cc] transition-all z-50 flex items-center justify-center text-2xl">
          💬
        </button>
      )}
      {open && (
        <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col">
          <div className="bg-gradient-to-r from-[#0066ff] to-[#0052cc] text-white p-4 rounded-t-2xl flex justify-between items-center">
            <h3 className="font-bold">Asistenti IA</h3>
            <button onClick={() => setOpen(false)} className="text-xl hover:bg-white/20 w-8 h-8 rounded-full">&times;</button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <div className="text-center text-gray-500 mt-8">
                <p>Përshëndetje! Si mund t'ju ndihmoj?</p>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg ${msg.sender === 'user' ? 'bg-[#0066ff] text-white' : 'bg-gray-100 text-gray-800'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()} placeholder="Shkruani mesazhin..." className="flex-1 border rounded-lg px-3 py-2" />
              <button onClick={handleSend} className="bg-[#0066ff] text-white px-4 py-2 rounded-lg hover:bg-[#0052cc]">Dërgo</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
