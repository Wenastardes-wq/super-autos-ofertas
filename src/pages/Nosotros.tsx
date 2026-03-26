export default function Nosotros() {
  return (
    <div className="bg-white min-h-screen text-slate-800 p-8 md:p-16 flex justify-center">
      <div className="max-w-5xl w-full flex flex-col md:flex-row gap-12 lg:gap-16 items-start">
        {/* Left Column Text */}
        <div className="flex-1 space-y-6 text-lg leading-relaxed text-slate-600 font-medium">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 mb-8 border-b-4 border-blue-600 inline-block pb-2">
            ¿Quiénes somos?
          </h1>
          <p>
            Nuestra historia comenzó hace treinta años en el garaje de nuestro abuelo. Él nos enseñó a arreglar bicicletas para toda la gente del barrio. Luego, mi padre se encargó de reparar carros con el mismo cuidado. Ahora, yo me aseguro de que “El Rayo” siga adelante, incluyendo el servicio de motos porque creemos que son el futuro.
          </p>
          <p>
            Lo que empezó como un oficio familiar se ha convertido en un centro de servicio para autos y motos. Estamos adaptados a las nuevas tecnologías y a lo que necesitan nuestros clientes.
          </p>
          <p>
            En “El Rayo", no nos importa tener certificados caros. Lo que nos importa es el trabajo diario que hemos hecho durante treinta años. También nos importa que miles de conductores confíen en nosotros para encontrar soluciones que funcionen bien y no cuesten demasiado. Sabemos que tu vehículo es importante para ti, ya sea para trabajar o para vivir. Así que nuestra prioridad es que funcione perfectamente cuando salga de nuestro taller.
          </p>
        </div>

        {/* Right Column (Misión y Visión) */}
        <div className="w-full md:w-5/12 flex-shrink-0 flex flex-col gap-8 md:mt-16">
          {/* Misión */}
          <div className="bg-sky-50 border-l-4 border-blue-600 p-6 md:p-8 rounded-r-2xl shadow-md hover:shadow-lg transition-shadow">
            <h2 className="text-3xl font-bold text-blue-900 mb-4 flex items-center gap-3">
              Misión
            </h2>
            <p className="text-slate-700 leading-relaxed">
              Ofrecemos soluciones mecánicas completas para autos y motos. Esto es posible gracias a nuestros 30 años de experiencia que han pasado de generación en generación. Lo más importante para nosotros es asegurarnos de que los medios de transporte de nuestra comunidad sigan en funcionamiento. Queremos brindar un servicio que sea honesto, que funcione bien y que tenga un precio razonable. De esta manera, podemos garantizar que todo funcione correctamente sin que tengas que gastar demasiado dinero.
            </p>
          </div>

          {/* Visión */}
          <div className="bg-slate-50 border-l-4 border-indigo-600 p-6 md:p-8 rounded-r-2xl shadow-md hover:shadow-lg transition-shadow">
            <h2 className="text-3xl font-bold text-indigo-900 mb-4 flex items-center gap-3">
              Visión
            </h2>
            <div className="text-slate-700 space-y-4 leading-relaxed">
              <p>
                Queremos usar nuestros 30 años de experiencia para crecer de manera sostenible y profesional. Para ello, invertimos constantemente en modernizar nuestras herramientas y optimizar nuestros procesos técnicos. Nuestro objetivo es ser un ejemplo a seguir en el sector como una empresa familiar. Queremos demostrar que se puede ofrecer calidad técnica, precios justos y un trato humano en un mismo servicio.
              </p>
              <p>
                Aspiramos a ser el taller de confianza que se adapta a las nuevas tecnologías de movilidad, tanto para autos como para motos. Queremos asegurarnos de que la honestidad que nos caracterizó desde nuestros inicios en un garage hace tres décadas siga siendo nuestra mayor fortaleza. Mientras nos expandimos para servir a más conductores de nuestra comunidad, nos esforzamos por mantener este legado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
