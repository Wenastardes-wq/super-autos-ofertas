import { SERVICES } from '../types';
import { Link } from 'react-router-dom';

export default function Servicios() {
  const bgColors = ['bg-sky-600', 'bg-blue-700', 'bg-slate-800']; // 3 tonos de azul/marino

  return (
    <div className="bg-white min-h-screen p-8 text-slate-800">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 text-center mb-4">Taller Mecánico El Rayo</h1>
        <p className="text-xl text-slate-500 text-center mb-12 font-medium">Soluciones profesionales para mantener tu vehículo en óptimas condiciones</p>
        
        {/* Servicios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {SERVICES.map((s, index) => (
            <div key={s.id} className={`${bgColors[index % 3]} text-white rounded-2xl shadow-xl p-8 flex flex-col transform transition duration-300 hover:scale-105 hover:shadow-2xl`}>
              <h2 className="text-2xl font-bold mb-4 drop-shadow-md">{s.title}</h2>
              <p className="flex-1 text-sky-50 text-base leading-relaxed mb-6">{s.description}</p>
              <div className="mt-auto pt-4 border-t border-white/20">
                <p className="font-bold text-xl drop-shadow-sm text-sky-200">Inversión: {s.price}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Sección de Cita */}
        <div className="text-center bg-sky-50 rounded-2xl p-10 shadow-inner border border-sky-100 mb-16">
          <h2 className="text-3xl font-bold text-blue-900 mb-6 drop-shadow-sm">¡No Esperes Más! Agenda tu Visita</h2>
          <Link to="/agendar" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl py-4 px-10 rounded-full shadow-lg shadow-blue-500/50 transition-all transform hover:scale-105">
            Agendar Cita Ahora
          </Link>
        </div>

        {/* Herramientas Visuales */}
        <div className="border border-sky-200 bg-white shadow-sm rounded-xl p-8">
          <h3 className="text-2xl font-bold text-blue-950 mb-6 text-center">Nuestras Herramientas de Vanguardia</h3>
          <div className="flex flex-wrap justify-center gap-6">
            <img src="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=200&q=80" alt="Herramienta 1" className="w-32 h-32 object-cover rounded-lg shadow-md border border-sky-100" />
            <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=200&q=80" alt="Herramienta 2" className="w-32 h-32 object-cover rounded-lg shadow-md border border-sky-100" />
            <img src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=200&q=80" alt="Herramienta 3" className="w-32 h-32 object-cover rounded-lg shadow-md border border-sky-100" />
            <img src="https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=200&q=80" alt="Herramienta 4" className="w-32 h-32 object-cover rounded-lg shadow-md border border-sky-100" />
          </div>
        </div>
      </div>
    </div>
  );
}
