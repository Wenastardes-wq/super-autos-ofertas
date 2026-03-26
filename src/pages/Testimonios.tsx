import React, { useState } from 'react';

const INITIAL_REVIEWS = [
  { id: 1, name: "Carlos Ramírez", text: "Llevé mi auto a hojalatería después de un golpe en la defensa. Quedó como nuevo y el precio fue muy justo. Excelente atención.", stars: 5, date: "Hace 2 semanas" },
  { id: 2, name: "María Fernanda", text: "Muy buen servicio para el mantenimiento de mi moto. Fueron rápidos y me explicaron todo a detalle.", stars: 5, date: "Hace 1 mes" },
  { id: 3, name: "Roberto Gómez", text: "Precios accesibles, aunque me hubiera gustado que entregaran el coche un día antes. Aún así el trabajo técnico fue impecable.", stars: 4, date: "Hace 3 meses" },
];

export default function Testimonios() {
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      alert("Por favor selecciona una puntuación de estrellas antes de enviar tu comentario.");
      return;
    }
    
    // Agregamos la reseña localmente para una buena UX
    const newReview = {
      id: Date.now(),
      name: "Tú",
      text: comment,
      stars: rating,
      date: "Justo ahora"
    };
    
    setReviews([newReview, ...reviews]);
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-80px)] p-6 md:p-12 text-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-start">
        
        {/* Columna Izquierda: Revisiones Existentes */}
        <div className="w-full lg:w-1/2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 mb-8 border-b-4 border-blue-600 inline-block pb-2 drop-shadow-sm">
            Reseñas de Clientes
          </h1>
          <div className="flex flex-col gap-6">
            {reviews.map((r) => (
              <div key={r.id} className="bg-white border border-sky-100 p-6 md:p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow animate-fade-in">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-bold text-blue-900">{r.name}</h3>
                  <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">{r.date}</span>
                </div>
                <div className="flex text-2xl text-yellow-400 mb-4 drop-shadow-sm tracking-widest">
                  {"★".repeat(r.stars)}
                  <span className="text-slate-200">{"★".repeat(5 - r.stars)}</span>
                </div>
                <p className="text-slate-600 leading-relaxed text-lg break-words">"{r.text}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Columna Derecha: Formulario */}
        <div className="w-full lg:w-1/2 sticky top-12 mt-4 lg:mt-0">
          {submitted ? (
            <div className="bg-white border border-blue-200 rounded-3xl p-10 md:p-14 text-center shadow-2xl transform transition-all hover:scale-[1.02]">
               <div className="mb-6 text-7xl animate-pulse">⭐</div>
               <h2 className="text-3xl font-extrabold text-blue-950 mb-4">¡Gracias por tu reseña!</h2>
               <p className="text-slate-600 mb-8 text-lg font-medium">Tu opinión acaba de ser publicada a la izquierda. Nos ayuda a seguir mejorando.</p>
               <button onClick={() => { setSubmitted(false); setRating(0); setComment(""); }} className="bg-blue-100 text-blue-800 px-8 py-4 rounded-2xl hover:bg-blue-200 font-bold transition-colors w-full sm:w-auto shadow-sm">
                 Dejar otro comentario
               </button>
            </div>
          ) : (
            <div className="bg-white border border-sky-100 rounded-3xl shadow-2xl overflow-hidden p-8 md:p-10">
              <h2 className="text-3xl font-extrabold text-blue-950 text-center mb-8 drop-shadow-sm">Deja tu comentario</h2>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                {/* Sistema de Estrellas */}
                <div className="flex flex-col items-center gap-4 bg-sky-50/50 p-6 rounded-2xl border border-sky-50 shadow-inner">
                  <span className="text-xl font-bold text-slate-700">Tu Puntuación:</span>
                  <div className="flex gap-2 sm:gap-3 text-5xl sm:text-6xl cursor-pointer">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className={`transition-colors duration-200 focus:outline-none transform hover:scale-110 ${
                          (hoverRating || rating) >= star ? 'text-yellow-400 drop-shadow-lg' : 'text-slate-200'
                        }`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                {/* Área de comentario */}
                <div className="flex flex-col gap-3">
                  <label className="font-bold text-slate-700 text-lg px-2">Escribe tu opinión:</label>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Cuéntanos brevemente tu experiencia en el taller..."
                    className="w-full p-5 rounded-2xl border border-sky-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:outline-none resize-none shadow-inner bg-slate-50 text-slate-700 text-lg transition-all"
                    rows={5}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-2xl shadow-lg shadow-blue-500/30 transition-transform transform hover:-translate-y-1 text-xl md:text-2xl">
                  Publicar Reseña
                </button>
              </form>
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}
