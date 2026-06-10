import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-stone-100">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
              Alimentación personalizada para perros
            </span>

            <h1 className="text-5xl md:text-6xl font-bold mt-6 text-gray-900">
              Barriguita y Corazón Contento
            </h1>

            <p className="text-2xl text-green-700 mt-6">
              Porque una barriguita llena también alegra el corazón.
            </p>

            <p className="mt-8 text-lg text-gray-700 leading-relaxed">
              Alimentación natural y personalizada para perros que ya no
              toleran concentrado, tienen requerimientos especiales o cuyos
              cuidadores desean una alternativa más saludable y práctica.
            </p>

            <ul className="mt-8 space-y-3 text-gray-700">
              <li>✓ Ingredientes naturales</li>
              <li>✓ Sin preservantes</li>
              <li>✓ Sin trigo</li>
              <li>✓ Elaborado según indicaciones veterinarias</li>
            </ul>

            <div className="flex gap-4 mt-10">
              <a
                href="https://wa.me/573102553651"
                target="_blank"
                className="bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-xl font-semibold"
              >
                Solicitar Información
              </a>

              <a
                href="#productos"
                className="border border-gray-300 px-8 py-4 rounded-xl font-semibold"
              >
                Ver Productos
              </a>
            </div>
          </div>

          <div>
            <Image
              src="/hero-principal.jpg"
              alt="Alimentación personalizada para perros"
              width={900}
              height={900}
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}