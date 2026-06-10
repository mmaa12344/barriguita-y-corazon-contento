import Image from "next/image";

export default function Solution() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-900">
            ¿Somos la solución para tu perro?
          </h2>

          <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
            Diseñamos alimentación personalizada para perros que necesitan algo
            más que un concentrado tradicional.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <Image
              src="/hero-principal.jpg"
              alt="Alimentación personalizada"
              width={1000}
              height={1000}
              className="rounded-3xl shadow-xl"
            />
          </div>

          <div className="space-y-6">

            <div className="p-6 rounded-2xl bg-green-50">
              <h3 className="font-bold text-xl mb-2">
                Ya no puede comer concentrado
              </h3>
              <p>
                Algunos perros presentan intolerancias, problemas digestivos o
                simplemente requieren una alimentación diferente.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-green-50">
              <h3 className="font-bold text-xl mb-2">
                Tiene requerimientos especiales
              </h3>
              <p>
                Trabajamos siguiendo indicaciones veterinarias para adaptar la
                alimentación a cada necesidad.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-green-50">
              <h3 className="font-bold text-xl mb-2">
                No tienes tiempo para cocinar
              </h3>
              <p>
                Nosotros nos encargamos de la preparación para que puedas
                dedicar más tiempo a disfrutar con tu perro.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-green-50">
              <h3 className="font-bold text-xl mb-2">
                Elaboración artesanal
              </h3>
              <p>
                Ingredientes naturales y preparación personalizada según cada
                caso.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}