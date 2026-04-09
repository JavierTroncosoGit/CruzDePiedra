"use client";

import Image from "next/image";

const logos = [
  { src: "/images/marque-logo1.webp", alt: "CLEMSA" },
  { src: "/images/marque-logo2.webp", alt: "Hidronor" },
  { src: "/images/marque-logo3.png", alt: "San Vicente Terminal Internacional" },
  { src: "/images/marque-logo4.webp", alt: "Mecanotubo Chile" },
  { src: "/images/marque-logo5.webp", alt: "SENAPRED" },
  { src: "/images/marque-logo6.webp", alt: "Sociedad Constructora Global" },
];

export default function LogoMarquee() {
  return (
    <section className="py-10 md:py-14 bg-white border-y border-stone-100 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 mb-6">
        <p className="text-center text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-stone-400">
          Empresas que confían en nosotros
        </p>
      </div>

      {/* Marquee container */}
      <div className="relative w-full">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Scrolling track */}
        <div className="flex animate-marquee">
          {/* First set */}
          <div className="flex shrink-0 items-center gap-16 md:gap-24 px-8">
            {logos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center h-12 md:h-14 w-32 md:w-40 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={160}
                  height={56}
                  className="object-contain max-h-full w-auto"
                />
              </div>
            ))}
          </div>
          {/* Duplicate set for seamless loop */}
          <div className="flex shrink-0 items-center gap-16 md:gap-24 px-8">
            {logos.map((logo, index) => (
              <div
                key={`dup-${index}`}
                className="flex items-center justify-center h-12 md:h-14 w-32 md:w-40 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={160}
                  height={56}
                  className="object-contain max-h-full w-auto"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
