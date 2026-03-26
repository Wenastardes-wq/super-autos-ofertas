import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { to: "/", label: "Inicio" },
    { to: "/productos", label: "Productos" },
    { to: "/servicios", label: "Taller Mecanico" },
    { to: "/agendar", label: "Cita Taller" },
    { to: "/nosotros", label: "Nosotros" },
    { to: "/testimonios", label: "Reseñas" },
    { to: "/blog", label: "Noticias" },
    { to: "/contacto", label: "Contáctenos" },
    { to: "/faq", label: "Preguntas" },
  ];

  return (
    <nav className="bg-slate-900 text-white p-4 border-b border-blue-900 flex justify-between items-center relative z-40 shadow-lg">
      <div className="flex items-center">
        {/* Logo Image */}
        <Link to="/" className="mr-4 flex items-center justify-center transition-transform hover:scale-105">
          <img src="/logo.png" alt="Logo El Rayo" className="h-12 md:h-14 w-auto object-contain drop-shadow-md" />
        </Link>
      </div>

      {/* Desktop Menu */}
      <div className="hidden lg:flex flex-wrap items-center gap-2 text-sm font-medium">
        {links.map((link, idx) => (
          <Link key={idx} to={link.to} className="hover:text-sky-300 transition-colors border border-transparent hover:border-sky-400 px-3 py-1 rounded">
            {link.label}
          </Link>
        ))}
      </div>

      {/* Mobile Hamburger Icon */}
      <div className="lg:hidden">
        <button onClick={() => setIsOpen(true)} className="text-sky-300 text-3xl focus:outline-none hover:text-white transition-colors">
          ☰
        </button>
      </div>

      {/* Mobile Fullscreen Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/95 flex flex-col items-center pt-20 overflow-y-auto pb-10 backdrop-blur-sm">
          <button 
            onClick={() => setIsOpen(false)} 
            className="absolute top-6 left-6 w-16 h-16 bg-cyan-800 hover:bg-cyan-700 rounded-full flex items-center justify-center text-white text-3xl focus:outline-none shadow-lg transition-colors"
          >
            ✕
          </button>
          
          <div className="flex flex-col gap-4 w-4/5 max-w-sm mt-10">
            {links.map((link, idx) => (
              <Link 
                key={idx} 
                to={link.to} 
                onClick={() => setIsOpen(false)}
                className="bg-blue-800 text-white text-center text-xl py-4 rounded-xl shadow-md hover:bg-blue-700 w-full transition-colors border border-blue-600"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
