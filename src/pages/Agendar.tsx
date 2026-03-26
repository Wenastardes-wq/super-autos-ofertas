import React, { useState } from 'react';

export default function Agendar() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const today = new Date().toISOString().split('T')[0];

  if (sent) return (
    <div className="bg-white min-h-[calc(100vh-80px)] p-8 flex items-center justify-center">
      <div className="bg-sky-50 border border-blue-200 rounded-3xl p-10 md:p-16 shadow-xl text-center max-w-lg transform hover:scale-105 transition-transform duration-300">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <h2 className="text-3xl font-extrabold text-blue-950 mb-4">¡Petición Enviada!</h2>
        <p className="text-slate-600 text-lg mb-8 leading-relaxed">Hemos recibido tu solicitud de cita. Uno de nuestros expertos mecánicos se pondrá en contacto contigo a través de llamada o WhatsApp a la brevedad para confirmar tu lugar exacto. ¡Gracias por confiar en <strong>El Rayo</strong>!</p>
        <button onClick={() => setSent(false)} className="px-8 py-3 bg-blue-100 text-blue-700 hover:bg-blue-200 hover:shadow-md rounded-xl font-bold transition-all w-full md:w-auto">Agendar otra cita</button>
      </div>
    </div>
  );

  return (
    <div className="bg-white min-h-screen p-8 text-slate-800 flex justify-center py-12 md:py-20">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-sky-100">
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 p-8 md:p-10 text-white text-center shadow-inner">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 drop-shadow-md">Agendar Cita de Servicio</h1>
          <p className="text-sky-100 text-lg font-medium drop-shadow-sm">Déjanos tus datos y el problema de tu vehículo. Será un placer atenderte rápidamente.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 md:p-12 flex flex-col gap-6 bg-slate-50">
          <div className="flex flex-col gap-2">
            <label className="font-bold text-blue-950 text-lg">Nombre Completo:</label>
            <input type="text" className="w-full p-4 rounded-xl border border-sky-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow shadow-sm" placeholder="Por ejemplo: Juan Pérez" required />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="font-bold text-blue-950 text-lg">Número de Celular:</label>
            <input type="tel" className="w-full p-4 rounded-xl border border-sky-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow shadow-sm" placeholder="Contacto directo (ej. 555-123-4567)" required />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="font-bold text-blue-950 text-lg">Fecha para la revisión:</label>
            <input type="date" min={today} className="w-full p-4 rounded-xl border border-sky-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow shadow-sm text-slate-700" required />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-bold text-blue-950 text-lg">¿Qué le pasa a tu auto o moto?</label>
            <textarea rows={4} className="w-full p-4 rounded-xl border border-sky-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow shadow-sm resize-none" placeholder="Describe brevemente en detalle el problema, sonido extraño o el mantenimiento que buscas..." required></textarea>
          </div>

          <button type="submit" className="mt-8 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl py-4 px-6 rounded-2xl shadow-lg shadow-blue-500/40 transition-all transform hover:-translate-y-1">
            Enviar Petición de Cita
          </button>
          
          <p className="text-center text-sm text-slate-500 mt-4 font-medium px-4">* Sujeto a disponibilidad. Nos estaremos comunicando a la brevedad para confirmar la hora de recepción definitiva.</p>
        </form>
      </div>
    </div>
  );
}
