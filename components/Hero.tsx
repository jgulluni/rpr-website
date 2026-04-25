"use client";

import Image from "next/image";

export default function Hero() {
  const scrollToRadio = () => {
    document.querySelector("#radio")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="portada"
      className="relative h-screen w-full overflow-hidden cursor-pointer"
      onClick={scrollToRadio}
      role="button"
      aria-label="Ir al reproductor"
    >
      <Image
        src="/images/bourel-rpr-triada.png"
        alt="RPR — Matthieu Bourel"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
    </section>
  );
}
