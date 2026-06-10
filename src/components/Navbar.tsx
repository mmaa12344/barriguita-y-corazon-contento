import Image from "next/image";

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <Image
            src="/logo.png"
            alt="Barriguita y Corazón Contento"
            width={60}
            height={60}
          />

          <div>
            <h1 className="font-bold text-lg text-stone-800">
              Barriguita y Corazón Contento
            </h1>

            <p className="text-sm text-stone-500">
              Alimentación personalizada para perros
            </p>
          </div>

        </div>

        <a
          href="https://wa.me/573102553651"
          target="_blank"
          className="bg-green-700 text-white px-5 py-2 rounded-full hover:bg-green-800"
        >
          WhatsApp
        </a>

      </div>
    </header>
  );
}