import React, { useState } from 'react';

type Answer = { user: string; text: string; date: string };
type Question = {
  id: number;
  user: string;
  question: string;
  answers: Answer[];
  date: string;
};

const INITIAL_QA: Question[] = [
  {
    id: 1,
    user: "Mateo R.",
    question: "¿Tienen algún servicio de grúa en caso de que mi auto se quede tirado a mitad de la noche?",
    date: "Ayer",
    answers: [
      { user: "El Rayo (Admin)", text: "¡Hola Mateo! Por el momento nuestro horario es de 8:00 AM a 2:00 PM, por lo que no tenemos grúa 24/7. Sin embargo, si tu auto se queda tirado de día cerca de la zona, llámanos y te damos la mano.", date: "Ayer" }
    ]
  },
  {
    id: 2,
    user: "Sofía L.",
    question: "¿Es necesario agendar cita para un simple cambio de aceite de mi moto, o puedo llegar directo?",
    date: "Hace 3 días",
    answers: [
      { user: "Carlos (Cliente)", text: "Yo siempre llego directo y me atienden rápido, pero igual agendar por la página o teléfono te asegura no esperar nada.", date: "Hace 2 días" },
      { user: "El Rayo (Admin)", text: "Así es Sofía, puedes llegar directo. Aunque siempre recomendamos agendar en la pestaña 'Cita Taller' para tener tu espacio listo.", date: "Hace 1 día" }
    ]
  },
  {
    id: 3,
    user: "Daniel P.",
    question: "¿Venden refacciones sueltas o solo las incluyen si hacen el servicio ahí mismo en el taller?",
    date: "Hace 1 semana",
    answers: []
  }
];

export default function FAQ() {
  const [qaList, setQaList] = useState<Question[]>(INITIAL_QA);
  
  // State for new question
  const [newQUser, setNewQUser] = useState("");
  const [newQText, setNewQText] = useState("");
  
  // State for replying
  const [activeReplyId, setActiveReplyId] = useState<number | null>(null);
  const [replyUser, setReplyUser] = useState("");
  const [replyText, setReplyText] = useState("");

  const handleAskQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if(!newQUser.trim() || !newQText.trim()) return;

    const newQuestion: Question = {
      id: Date.now(),
      user: newQUser,
      question: newQText,
      answers: [],
      date: "Justo ahora"
    };

    setQaList([newQuestion, ...qaList]);
    setNewQUser("");
    setNewQText("");
  };

  const handleSubmitReply = (e: React.FormEvent, questionId: number) => {
    e.preventDefault();
    if(!replyUser.trim() || !replyText.trim()) return;

    const updatedList = qaList.map(q => {
      if(q.id === questionId) {
        return {
          ...q,
          answers: [...q.answers, { user: replyUser, text: replyText, date: "Justo ahora" }]
        };
      }
      return q;
    });

    setQaList(updatedList);
    setActiveReplyId(null);
    setReplyUser("");
    setReplyText("");
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-80px)] p-6 md:p-12 text-slate-800 font-rockwell">
      <div className="max-w-5xl mx-auto">
        
        {/* Encabezado */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 mb-4 inline-block drop-shadow-sm">
            Comunidad de Preguntas
          </h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto mt-2">
            ¿Tienes alguna duda sobre nuestros servicios o herramientas? Pregunta aquí y recibe respuestas de nuestros expertos o de la comunidad.
          </p>
        </div>

        {/* Sección de Hacer Pregunta */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-3xl p-8 mb-12 shadow-xl text-white">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span>✋</span> Haz una nueva pregunta
          </h3>
          <form onSubmit={handleAskQuestion} className="flex flex-col gap-4">
            <input 
              type="text" 
              placeholder="Tu nombre o seudónimo" 
              value={newQUser}
              onChange={(e) => setNewQUser(e.target.value)}
              className="p-4 rounded-xl text-slate-800 bg-white/95 focus:outline-none focus:ring-4 focus:ring-sky-400"
              required
            />
            <div className="flex flex-col md:flex-row gap-4">
              <input 
                type="text" 
                placeholder="Escribe tu pregunta aquí..." 
                value={newQText}
                onChange={(e) => setNewQText(e.target.value)}
                className="flex-grow p-4 rounded-xl text-slate-800 bg-white/95 focus:outline-none focus:ring-4 focus:ring-sky-400"
                required
              />
              <button type="submit" className="bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-extrabold px-8 py-4 rounded-xl shadow-lg transition-transform hover:scale-105 whitespace-nowrap">
                Publicar Pregunta
              </button>
            </div>
          </form>
        </div>

        {/* Lista de Preguntas */}
        <div className="space-y-8">
          {qaList.map((q) => (
            <div key={q.id} className="bg-white rounded-3xl shadow-lg border border-sky-100 overflow-hidden animate-fade-in">
              <div className="p-6 md:p-8">
                {/* Pregunta */}
                <div className="flex gap-4">
                  <div className="hidden sm:flex w-12 h-12 bg-blue-100 text-blue-600 rounded-full items-center justify-center font-bold text-xl flex-shrink-0">
                    {q.user.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-blue-900 text-lg">{q.user}</span>
                      <span className="text-sm text-slate-400 bg-slate-100 px-3 py-1 rounded-full">{q.date}</span>
                    </div>
                    <p className="text-xl text-slate-700 font-medium mb-4">{q.question}</p>
                    
                    {/* Botón Abrir Responder */}
                    {activeReplyId !== q.id && (
                      <button 
                        onClick={() => { setActiveReplyId(q.id); setReplyUser(""); setReplyText(""); }}
                        className="text-blue-600 font-bold text-sm hover:text-blue-800 flex items-center gap-1 transition-colors"
                      >
                        ↩️ Responder a esta pregunta
                      </button>
                    )}
                  </div>
                </div>

                {/* Formulario de Respuesta en Línea */}
                {activeReplyId === q.id && (
                  <form onSubmit={(e) => handleSubmitReply(e, q.id)} className="mt-6 ml-0 sm:ml-16 bg-sky-50 p-6 rounded-2xl border border-sky-200">
                    <h4 className="font-bold text-blue-900 mb-4 text-sm uppercase tracking-wider">Tu Respuesta</h4>
                    <div className="flex flex-col gap-3">
                      <input 
                        type="text" 
                        placeholder="Tu Nombre" 
                        value={replyUser}
                        onChange={(e) => setReplyUser(e.target.value)}
                        className="p-3 rounded-lg border border-sky-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                      />
                      <textarea 
                        placeholder="Escribe tu respuesta..." 
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        rows={3}
                        className="p-3 rounded-lg border border-sky-200 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                        required
                      />
                      <div className="flex gap-3 justify-end mt-2">
                        <button type="button" onClick={() => setActiveReplyId(null)} className="px-4 py-2 text-slate-500 font-bold hover:text-slate-700">Cancelar</button>
                        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-lg shadow-md transition-transform hover:-translate-y-0.5">Publicar Respuesta</button>
                      </div>
                    </div>
                  </form>
                )}
              </div>

              {/* Respuestas Existentes */}
              {q.answers.length > 0 && (
                <div className="bg-slate-50 px-6 py-6 md:px-8 border-t border-sky-100">
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 ml-0 sm:ml-16">Respuestas ({q.answers.length})</h4>
                  <div className="space-y-6">
                    {q.answers.map((ans, idx) => {
                      const isAdmin = ans.user.includes("Admin") || ans.user.includes("Rayo");
                      return (
                        <div key={idx} className={`ml-0 sm:ml-16 flex gap-4 p-5 rounded-2xl ${isAdmin ? 'bg-blue-100/50 border border-blue-200' : 'bg-white border border-slate-200'}`}>
                          <div className={`hidden sm:flex w-10 h-10 rounded-full items-center justify-center font-bold text-sm flex-shrink-0 ${isAdmin ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                            {ans.user.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex-grow">
                            <div className="flex justify-between items-center mb-1">
                              <span className={`font-bold text-sm ${isAdmin ? 'text-blue-800' : 'text-slate-700'}`}>
                                {ans.user} {isAdmin && <span className="ml-1 text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full">Oficial</span>}
                              </span>
                              <span className="text-xs text-slate-400">{ans.date}</span>
                            </div>
                            <p className="text-slate-600">{ans.text}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
