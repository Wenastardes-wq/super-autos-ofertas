import React, { useState } from 'react';

export default function Contacto() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-slate-50 min-h-[calc(100vh-80px)] p-8 flex items-center justify-center font-rockwell">
        <div className="bg-white border border-blue-200 rounded-3xl p-10 md:p-14 text-center max-w-xl shadow-2xl transform transition-transform hover:scale-105">
           <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
             <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
           </div>
           <h2 className="text-3xl font-extrabold text-blue-950 mb-4">¡Mensaje Recibido, {formData.name.split(' ')[0]}!</h2>
           <p className="text-slate-600 mb-6 text-lg">Hemos registrado tu mensaje exitosamente. Te estaremos respondiendo a <strong>{formData.email}</strong> lo más pronto posible.</p>
           
           <div className="bg-sky-50 p-6 rounded-2xl text-left border-l-4 border-blue-600 mb-8 shadow-inner">
             <p className="text-sm text-sky-700 font-bold mb-2 uppercase tracking-wide">Tu Mensaje Registrado:</p>
             <p className="text-slate-700 italic border-l-2 border-sky-300 pl-4 py-1">"{formData.message}"</p>
           </div>

           <button onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', message: '' }); }} className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 font-bold transition-transform hover:-translate-y-1 shadow-md w-full sm:w-auto text-lg">
             Enviar otro mensaje
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-80px)] p-6 md:p-12 text-slate-800 font-rockwell flex items-center justify-center">
      <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row bg-white rounded-3xl shadow-xl overflow-hidden border border-sky-100">
        
        {/* Columna Izquierda: Información */}
        <div className="w-full lg:w-5/12 bg-gradient-to-br from-blue-900 to-blue-800 p-10 md:p-14 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3"></div>
          
          <div className="relative z-10">
            <h1 className="text-4xl lg:text-5xl font-extrabold mb-4 drop-shadow-md pb-2">Contáctanos Ya!</h1>
            <p className="text-sky-100 text-lg mb-10 leading-relaxed font-medium">
              ¿Tienes alguna duda sobre nuestros servicios, herramientas o precios? Escríbenos y nuestro equipo te responderá de inmediato.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="bg-blue-700/60 p-4 rounded-2xl shadow-inner text-xl">📞</div>
                <div>
                  <h3 className="font-bold text-sky-300 uppercase text-xs tracking-widest mb-1">Teléfono / WhatsApp</h3>
                  <p className="text-2xl font-bold tracking-wide">5652189129</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-blue-700/60 p-4 rounded-2xl shadow-inner text-xl">📍</div>
                <div>
                  <h3 className="font-bold text-sky-300 uppercase text-xs tracking-widest mb-1">Ubicación del Taller</h3>
                  <p className="text-lg font-bold leading-snug">
                    Francisco Villa, Luis Donaldo Colosion<br />
                    <span className="text-sky-100 text-sm font-normal">55029 Ecatepec de Morelos, Méx.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-16 bg-blue-950/40 p-6 rounded-2xl border border-blue-500/30 backdrop-blur-md relative z-10 shadow-lg">
            <h3 className="font-bold text-sky-300 text-center uppercase tracking-widest text-sm mb-2 flex items-center justify-center gap-2">⏱️ Horario de Atención</h3>
            <p className="text-center font-bold text-lg tracking-wide">Lunes a Sábado: 8:00 AM - 2:00 PM</p>
          </div>
        </div>

        {/* Columna Derecha: Formulario */}
        <div className="w-full lg:w-7/12 p-10 md:p-16 flex flex-col justify-center bg-white relative">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-10 border-b-4 border-blue-500 inline-block pb-3 drop-shadow-sm">Envíanos un Mensaje</h2>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full max-w-xl">
            {/* Input: Nombre */}
            <div className="flex flex-col gap-2 relative">
              <label className="font-bold text-slate-700 text-sm uppercase tracking-wider ml-2">Tu Nombre Completo</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                placeholder="Ej. Juan Pérez" 
                className="w-full p-4 pl-5 rounded-2xl border border-sky-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all shadow-inner text-lg font-medium text-slate-800" 
                required 
              />
            </div>

            {/* Input: Email */}
            <div className="flex flex-col gap-2 relative mt-2">
              <label className="font-bold text-slate-700 text-sm uppercase tracking-wider ml-2">Tu Correo Electrónico</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                placeholder="Ej. juan@correo.com" 
                className="w-full p-4 pl-5 rounded-2xl border border-sky-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all shadow-inner text-lg font-medium text-slate-800" 
                required 
              />
            </div>

            {/* Input: Mensaje */}
            <div className="flex flex-col gap-2 relative mt-2 flex-grow">
              <label className="font-bold text-slate-700 text-sm uppercase tracking-wider ml-2">Tu Mensaje</label>
              <textarea 
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
                placeholder="¿En qué podemos ayudarte el día de hoy con tu vehículo?" 
                rows={5}
                className="w-full p-4 pl-5 rounded-2xl border border-sky-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all shadow-inner resize-none text-lg font-medium text-slate-800" 
                required
              />
            </div>

            <button type="submit" className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-2xl shadow-lg shadow-blue-500/30 transition-transform transform hover:-translate-y-1 text-xl tracking-wide flex justify-center items-center gap-2">
              Enviar Mensaje Ahora 🚀
            </button>
          </form>
        </div>
        
      </div>
    </div>
  );
}
