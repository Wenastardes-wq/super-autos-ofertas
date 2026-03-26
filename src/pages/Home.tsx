import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="relative w-full h-[calc(100vh-80px)] min-h-[600px] overflow-hidden flex bg-black">
      {/* Background Images Split */}
      <div className="absolute inset-0 flex">
        {/* Car Image */}
        <div className="w-1/2 h-full">
          <img 
            src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1080&q=80" 
            alt="Auto real deportivo" 
            className="w-full h-full object-cover opacity-60 md:opacity-80"
          />
        </div>
        {/* Motorcycle Image */}
        <div className="w-1/2 h-full">
          <img 
            src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1080&q=80" 
            alt="Motocicleta real" 
            className="w-full h-full object-cover opacity-60 md:opacity-80"
          />
        </div>
      </div>
      
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 z-10">
        <h1 className="text-6xl md:text-8xl font-extrabold text-white mb-6 drop-shadow-2xl font-rockwell tracking-wide">
          Bienvenido a El Rayo
        </h1>
        <p className="text-2xl md:text-4xl text-sky-100 mb-12 drop-shadow-lg font-medium">
          Dele clic en empezar
        </p>
        <Link 
          to="/productos" 
          className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-2xl md:text-3xl py-5 px-16 rounded-full shadow-[0_0_30px_rgba(37,99,235,0.6)] transition-all transform hover:scale-105 border-2 border-blue-400"
        >
          Empezar
        </Link>
      </div>
    </div>
  );
}
