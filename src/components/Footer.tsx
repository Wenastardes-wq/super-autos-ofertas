export default function Footer() {
  return (
    <footer className="bg-blue-900 text-sky-100 py-16 md:py-20 font-rockwell border-t-8 border-yellow-400">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Logo / Descripción Corta */}
        <div className="flex flex-col items-start">
          <img src="/logo.png" alt="El Rayo Logo" className="h-16 mb-6 brightness-0 invert opacity-90" />
          <p className="text-sky-200 leading-relaxed text-sm">
            Taller mecánico de confianza para autos y motos con más de 30 años de experiencia comprobada.
          </p>
        </div>

        {/* Dirección */}
        <div>
          <h3 className="text-white font-extrabold text-lg mb-4 tracking-wide border-b-2 border-blue-700 pb-2 inline-block">Nuestra Dirección</h3>
          <p className="text-sm leading-loose">
            Francisco Villa, Luis Donaldo Colosion,<br />
            55029 Ecatepec de Morelos, Méx.
          </p>
        </div>

        {/* Contacto */}
        <div>
          <h3 className="text-white font-extrabold text-lg mb-4 tracking-wide border-b-2 border-blue-700 pb-2 inline-block">Contacto</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><span>📞</span> 5652189129</li>
            <li className="flex items-center gap-2"><span>⏱️</span> Lunes a Sábado: 8AM - 2PM</li>
          </ul>
        </div>

      </div>

      {/* Copy */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-blue-800 text-center flex flex-col items-center gap-2">
        <p className="text-xs text-blue-400">
          © {new Date().getFullYear()} Taller Automotriz El Rayo. Todos los derechos reservados.
        </p>
        <p className="text-[10px] text-blue-500 max-w-2xl mx-auto">
          Los servicios prestados están sujetos a diagnóstico previo. Todo es bajo la supervisión de nuestros técnicos capacitados.
        </p>
      </div>
    </footer>
  );
}
