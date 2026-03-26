import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AUTOS, MOTOS } from '../types';

export default function Productos() {
  const [categoria, setCategoria] = useState<'autos' | 'motos'>('autos');

  const data = categoria === 'autos' ? AUTOS : MOTOS;
  const linkPrefix = categoria === 'autos' ? '/autos' : '/motos';

  return (
    <div className="bg-white min-h-screen p-8 text-slate-800">
      <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 text-center mb-8">Nuestros Productos</h1>
      
      {/* Selector de Categoría */}
      <div className="flex justify-center gap-4 md:gap-8 mb-12">
        <button 
          onClick={() => setCategoria('autos')}
          className={`px-6 py-3 md:px-10 md:py-4 rounded-full font-bold text-lg transition-all shadow-md ${
            categoria === 'autos' 
              ? 'bg-blue-600 text-white shadow-blue-500/50 hover:bg-blue-700' 
              : 'bg-sky-50 text-blue-800 hover:bg-sky-100 border border-blue-200'
          }`}
        >
          Autos
        </button>
        <button 
          onClick={() => setCategoria('motos')}
          className={`px-6 py-3 md:px-10 md:py-4 rounded-full font-bold text-lg transition-all shadow-md ${
            categoria === 'motos' 
              ? 'bg-blue-600 text-white shadow-blue-500/50 hover:bg-blue-700' 
              : 'bg-sky-50 text-blue-800 hover:bg-sky-100 border border-blue-200'
          }`}
        >
          Motocicletas
        </button>
      </div>

      {/* Grid de Productos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {data.map(item => (
          <div key={item.id} className="bg-sky-50 border border-blue-200 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:border-sky-300 flex flex-col group">
            <div className="overflow-hidden">
              <img src={item.image} alt={item.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="p-5 flex flex-col flex-1">
              <h2 className="text-xl font-bold text-blue-900 mb-2">{item.name}</h2>
              <p className="text-slate-600 flex-1 line-clamp-2 md:text-sm">{item.description}</p>
              <div className="mt-4 pt-4 border-t border-blue-100 flex items-center justify-between">
                <span className="text-2xl font-bold text-cyan-700">${item.price}</span>
                <Link to={`${linkPrefix}/${item.id}`} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm">
                  Ver Detalles
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
