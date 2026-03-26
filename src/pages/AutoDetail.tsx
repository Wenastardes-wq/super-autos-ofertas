import { useParams, Link } from 'react-router-dom';
import { AUTOS } from '../types';

export default function AutoDetail() {
  const { id } = useParams();
  const auto = AUTOS.find(a => a.id === Number(id));

  if (!auto) return <div className="text-center text-4xl text-red-500 mt-20 font-bold">NO EXISTE ESE CARRO!!!</div>;

  return (
    <div className="bg-white text-slate-800 p-6 md:p-12 min-h-screen">
      <Link to="/autos" className="text-blue-600 hover:text-blue-800 mb-8 inline-block transition-colors font-medium">← Volver Atrás</Link>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left Column: Text Lines (Desktop) */}
        <div className="flex flex-col gap-6 order-2 md:order-1">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950">{auto.name}</h1>
          <h2 className="text-2xl text-blue-800 font-semibold border-b border-blue-100 pb-2">Detalles Técnicos:</h2>
          <ul className="list-disc list-inside text-slate-600 space-y-2 text-lg">
            {auto.specs.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
          <p className="text-slate-500 leading-relaxed text-lg mt-2">{auto.description}</p>
          <p className="text-4xl font-bold mt-4 text-cyan-700">${auto.price}</p>
          
          <button className="bg-blue-600 text-white font-bold py-4 px-8 rounded-md mt-6 hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all w-full md:w-auto text-lg" onClick={() => alert('Gracias por comprar, mandanos un WhatsApp')}>
            Comprar Ya!
          </button>
        </div>

        {/* Right Column: Crossed Box Image Holder (Desktop) */}
        <div className="order-1 md:order-2 border border-sky-200 p-2 rounded-xl bg-sky-50 shadow-xl">
          <img src={auto.image} className="w-full h-auto object-cover rounded-lg border border-sky-100" alt="auto" />
        </div>
      </div>

      {/* Thumbnails */}
      <div className="mt-20 pt-8 border-t border-blue-100">
        <h3 className="text-2xl font-bold mb-6 text-blue-900">Más Fotos</h3>
        <div className="flex gap-4 overflow-x-auto pb-4">
          <img src="https://picsum.photos/seed/a1/100/100" className="w-24 h-24 md:w-32 md:h-32 object-cover rounded bg-blue-100 opacity-80 hover:opacity-100 border border-transparent hover:border-blue-400 cursor-pointer transition-all shadow-sm" alt="thumb" />
          <img src="https://picsum.photos/seed/a2/100/100" className="w-24 h-24 md:w-32 md:h-32 object-cover rounded bg-blue-100 opacity-80 hover:opacity-100 border border-transparent hover:border-blue-400 cursor-pointer transition-all shadow-sm" alt="thumb" />
          <img src="https://picsum.photos/seed/a3/100/100" className="w-24 h-24 md:w-32 md:h-32 object-cover rounded bg-blue-100 opacity-80 hover:opacity-100 border border-transparent hover:border-blue-400 cursor-pointer transition-all shadow-sm" alt="thumb" />
        </div>
      </div>
    </div>
  );
}
