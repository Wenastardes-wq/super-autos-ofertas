import React, { useState } from 'react';

export default function Blog() {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const tips = [
    {
      title: "Revisa la presión de tus llantas",
      subtitle: "Mantenimiento Básico",
      category: "Auto y Moto",
      content: "Mantener la presión correcta en tus neumáticos no solo alarga su vida útil, sino que también mejora el rendimiento de combustible y garantiza un frenado seguro en pista mojada.",
      icon: "🚗"
    },
    {
      title: "Cambia tu aceite a tiempo",
      subtitle: "Prevención de Motor",
      category: "Auto y Moto",
      content: "El aceite es la sangre de tu motor. Realizar el cambio en los kilómetros indicados evitará la fricción excesiva y el desgaste prematuro de las piezas internas vitales.",
      icon: "🛢️"
    },
    {
      title: "Lubrica la cadena periódicamente",
      subtitle: "Cuidado Específico",
      category: "Motocicletas",
      content: "Si tienes moto, debes limpiar y lubricar tu cadena cada 500-1000 km. Esto previene que se oxide, se rompa o dañe el kit de arrastre completo mientras vas a alta velocidad.",
      icon: "⛓️"
    },
    {
      title: "Cuidado de batería clima extremo",
      subtitle: "Sistema Eléctrico",
      category: "Auto y Moto",
      content: "Tanto el frío intenso como el calor extremo reducen la vida de tu batería. Revisa que las terminales no estén sulfatadas y que mantenga el voltaje correcto para encender siempre a la primera.",
      icon: "🔋"
    },
    {
      title: "Inspecciona tus frenos",
      subtitle: "Seguridad Vial",
      category: "Auto y Moto",
      content: "Si escuchas chirridos al frenar o sientes el pedal/palanca muy esponjoso, es urgente revisar las balatas y el líquido de frenos. Nunca escatimes en tu seguridad.",
      icon: "🛑"
    },
    {
      title: "Anticongelante vs Agua",
      subtitle: "Sistema de Enfriamiento",
      category: "Automóviles",
      content: "Nunca uses agua de la llave para tu radiador, sus minerales oxidan el motor por dentro. Utiliza siempre anticongelante adecuado para mantener la temperatura ideal sin dañar el sistema.",
      icon: "❄️"
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen p-8 md:p-12 text-slate-800 font-rockwell">
      <div className="max-w-7xl mx-auto">
        
        {/* Encabezado */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 mb-4 inline-block drop-shadow-sm">
            Noticias y Tips del Rayo
          </h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto mt-4">
            Aprende a alargar la vida útil de tus vehículos con los mejores consejos profesionales de nuestros expertos mecánicos.
          </p>
        </div>

        {/* Cuadrícula de Tips */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tips.map((tip, i) => (
            <div key={i} className="bg-white rounded-3xl p-8 border border-sky-100 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full group">
              <div className="flex justify-between items-start mb-6">
                <span className="text-4xl filter drop-shadow-md group-hover:scale-110 transition-transform duration-300">{tip.icon}</span>
                <span className="bg-blue-100 text-blue-800 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                  {tip.category}
                </span>
              </div>
              
              <h2 className="text-2xl font-bold text-blue-900 mb-2 leading-tight">{tip.title}</h2>
              <p className="text-sm text-sky-600 font-bold mb-4 uppercase tracking-wide">{tip.subtitle}</p>
              
              <p className="text-slate-600 text-lg leading-relaxed flex-grow">
                {tip.content}
              </p>
            </div>
          ))}
        </div>

        {/* Sección de Suscripción */}
        <div className="mt-20 bg-gradient-to-r from-blue-900 to-blue-700 rounded-3xl p-10 md:p-14 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full translate-y-1/3 -translate-x-1/2"></div>
          
          {isSubscribed ? (
            <div className="relative z-10 animate-fade-in py-6">
              <div className="text-6xl mb-6">✅</div>
              <h3 className="text-3xl font-extrabold text-white mb-4">¡Suscripción Exitosa!</h3>
              <p className="text-sky-100 max-w-2xl mx-auto text-lg leading-relaxed">
                Gracias por unirte a la familia de El Rayo. Muy pronto estarás recibiendo nuestros mejores consejos y promociones exclusivas del taller directamente en tu bandeja de entrada.
              </p>
            </div>
          ) : (
            <>
              <h3 className="text-3xl font-extrabold text-white mb-4 relative z-10">¿Quieres más tips exclusivos?</h3>
              <p className="text-sky-100 mb-8 max-w-2xl mx-auto text-lg relative z-10">Suscríbete a nuestro boletín para recibir mensualmente los mejores consejos de mantenimiento directamente en tu correo.</p>
              
              <form 
                className="flex flex-col sm:flex-row gap-4 justify-center max-w-xl mx-auto relative z-10" 
                onSubmit={(e) => { e.preventDefault(); setIsSubscribed(true); }}
              >
                <input 
                  type="email" 
                  placeholder="Ingresa tu correo electrónico" 
                  className="flex-grow p-4 rounded-xl text-slate-800 focus:outline-none focus:ring-4 focus:ring-blue-400 shadow-inner text-lg"
                  required
                />
                <button type="submit" className="bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-extrabold px-8 py-4 rounded-xl shadow-lg transition-transform hover:scale-105 text-lg whitespace-nowrap">
                  ¡Suscríbeme!
                </button>
              </form>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
