import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-stone-50">

      {/* HERO */}
      <section className="bg-stone-100">
        {/* HEADER */}
<header className="bg-white border-b">
  <div className="max-w-7xl mx-auto px-6 py-6">

    <div className="flex justify-center">
      <Image
        src="/logo.png"
        alt="Barriguita y Corazón Contento"
        width={350}
        height={350}
        priority
      />
    </div>

    <nav className="mt-6 flex justify-center gap-8 text-gray-700 font-medium">
      <a href="#productos" className="hover:text-green-700">
        Productos
      </a>

      <a href="#planes" className="hover:text-green-700">
        Planes
      </a>

      <a href="#consulta" className="hover:text-green-700">
        Consulta Veterinaria
      </a>

      <a href="#faq" className="hover:text-green-700">
        Preguntas Frecuentes
      </a>

      <a
        href="https://wa.me/573102553651"
        target="_blank"
        className="text-green-700 font-bold"
      >
        WhatsApp
      </a>
    </nav>

  </div>
</header>
      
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
                Alimentación natural y personalizada para perros que ya no toleran
                concentrado, tienen requerimientos especiales o cuyos cuidadores
                desean una alternativa más saludable y práctica.
              </p>

              <div className="mt-8 space-y-2">
                <p>✓ Ingredientes naturales</p>
                <p>✓ Sin preservantes</p>
                <p>✓ Sin trigo</p>
                <p>✓ Elaborado según indicaciones veterinarias</p>
              </div>

              <div className="mt-10">
                <a
                  href="https://wa.me/573102553651"
                  target="_blank"
                  className="bg-green-700 text-white px-8 py-4 rounded-xl font-semibold inline-block"
                >
                  Solicitar información por WhatsApp
                </a>
              </div>
            </div>

            <div>
              <Image
                src="/empaque.jpg"
                alt="Barriguita y Corazón Contento"
                width={1200}
                height={900}
                className="rounded-3xl shadow-xl"
              />
            </div>

          </div>
        </div>
      </section>

      {/* SOLUCION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">
              ¿Somos la solución para tu perro?
            </h2>

            <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
              Si tu perro ya no puede comer concentrado, tiene requerimientos especiales
              o te consume demasiado tiempo preparar su comida, podemos ayudarte.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">

            <div className="bg-green-50 p-6 rounded-2xl">
              <h3 className="font-bold mb-3">
                Ya no puede comer concentrado
              </h3>
              <p>
                Alternativas naturales adaptadas a sus necesidades.
              </p>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl">
              <h3 className="font-bold mb-3">
                Problemas digestivos
              </h3>
              <p>
                Alimentación más amigable para perros sensibles.
              </p>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl">
              <h3 className="font-bold mb-3">
                Patologías especiales
              </h3>
              <p>
                Preparaciones basadas en indicaciones veterinarias.
              </p>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl">
              <h3 className="font-bold mb-3">
                Te ahorramos tiempo
              </h3>
              <p>
                Nosotros cocinamos para que disfrutes más tiempo con tu perro.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* PRODUCTOS */}
      <section id="productos" className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-14">
            Nuestros Productos
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">

            <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
              <Image
                src="/galletas.jpeg"
                alt="Galletas nutricionales"
                width={800}
                height={600}
              />
              <div className="p-6">
                <h3 className="font-bold text-xl">
                  Galletas Nutricionales
                </h3>

                <p className="mt-3 text-gray-600">
                  Nuestra presentación principal. Elaboradas artesanalmente y
                  congeladas para conservar su calidad.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
              <Image
                src="/comida-humeda.jpg"
                alt="Comida húmeda"
                width={800}
                height={600}
              />
              <div className="p-6">
                <h3 className="font-bold text-xl">
                  Comida Húmeda
                </h3>

                <p className="mt-3 text-gray-600">
                  Ideal para perros senior o con necesidades especiales.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
              <Image
                src="/consulta-veterinaria.jpg"
                alt="Consulta veterinaria"
                width={800}
                height={600}
              />
              <div className="p-6">
                <h3 className="font-bold text-xl">
                  Alimentación Personalizada
                </h3>

                <p className="mt-3 text-gray-600">
                  Adaptada a edad, peso, tamaño y condiciones especiales.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PLANES */}
      <section id="planes" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Planes y Descuentos
          </h2>

          <div className="bg-green-700 text-white rounded-3xl p-10 text-center mb-10">
            <p className="text-lg">Precio Base</p>
            <h3 className="text-5xl font-bold mt-2">
              $53 COP por gramo
            </h3>
          </div>

          <div className="grid md:grid-cols-4 gap-6">

            <div className="border rounded-2xl p-6 text-center">
              <h3 className="font-bold text-xl">Mensual</h3>
              <p className="mt-2">Sin descuento</p>
            </div>

            <div className="border rounded-2xl p-6 text-center">
              <h3 className="font-bold text-xl">Trimestral</h3>
              <p className="mt-2 text-green-700 font-bold">
                5% descuento
              </p>
            </div>

            <div className="border rounded-2xl p-6 text-center">
              <h3 className="font-bold text-xl">Semestral</h3>
              <p className="mt-2 text-green-700 font-bold">
                10% descuento
              </p>
            </div>

            <div className="border rounded-2xl p-6 text-center">
              <h3 className="font-bold text-xl">Anual</h3>
              <p className="mt-2 text-green-700 font-bold">
                15% descuento
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CONSULTA */}
      <section id="consulta" className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-10 items-center">

            <Image
              src="/consulta-veterinaria.jpg"
              alt="Consulta veterinaria"
              width={1200}
              height={900}
              className="rounded-3xl shadow-xl"
            />

            <div>
              <h2 className="text-4xl font-bold">
                Consulta Veterinaria Online
              </h2>

              <p className="mt-6 text-lg text-gray-700">
                Nuestro veterinario puede formular la alimentación de tu perro
                según edad, peso, tamaño, estilo de vida y patologías.
              </p>

              <div className="mt-8 bg-white rounded-2xl p-6 shadow">
                <h3 className="text-3xl font-bold text-green-700">
                  $40.000
                </h3>

                <p className="mt-3">
                  Evaluación completa para plan nutricional personalizado.
                </p>
              </div>

              <div className="mt-6">
                <p>✓ Videollamada</p>
                <p>✓ Revisión de historial clínico</p>
                <p>✓ Evaluación nutricional</p>
                <p>✓ 50% descuento para planes semestrales y anuales</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-14">
            Casos Reales
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">

            <div className="bg-stone-100 p-8 rounded-3xl">
              <h3 className="font-bold text-xl">Yorkie</h3>
              <p className="mt-3">
                Problemas gastrointestinales y episodios de colitis asociados al concentrado.
              </p>
            </div>

            <div className="bg-stone-100 p-8 rounded-3xl">
              <h3 className="font-bold text-xl">Schnauzer</h3>
              <p className="mt-3">
                Alimentación especial para problemas cardíacos y control de sodio.
              </p>
            </div>

            <div className="bg-stone-100 p-8 rounded-3xl">
              <h3 className="font-bold text-xl">French Poodle Senior</h3>
              <p className="mt-3">
                Dieta blanda adaptada para una etapa avanzada de vida.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-stone-100">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-14">
            Preguntas Frecuentes
          </h2>

          <div className="space-y-6">

            <div className="bg-white rounded-2xl p-6">
              <h3 className="font-bold">
                ¿Las galletas se entregan congeladas?
              </h3>
              <p className="mt-2">
                Sí. Son productos naturales y deben mantenerse congelados.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6">
              <h3 className="font-bold">
                ¿La comida húmeda se entrega congelada?
              </h3>
              <p className="mt-2">
                Sí. Debe conservarse congelada para garantizar su calidad.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6">
              <h3 className="font-bold">
                ¿Puedo presentar la fórmula de mi veterinario?
              </h3>
              <p className="mt-2">
                Claro. Podemos seguir las indicaciones de tu veterinario de confianza.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <footer className="bg-green-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-3xl font-bold">
            Barriguita y Corazón Contento
          </h2>

          <p className="mt-4">
            Bogotá, Colombia
          </p>

          <p className="mt-2">
            WhatsApp: 310 255 3651
          </p>

          <p>
            barriguitaycorazoncontento@gmail.com
          </p>

          <div className="mt-8">
            <h3 className="font-bold mb-3">
              Métodos de pago
            </h3>

            <p>
              Nequi • Daviplata • Bancolombia • Mercado Pago • Wompi • Efectivo
            </p>
          </div>

        </div>
      </footer>

    </main>
  );
}