"use client";

import Image from "next/image";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";
import { motion } from "framer-motion";

const services = [
  {
    title: "Rescate de Maquinaria",
    description: "Recuperamos equipos inoperativos en condiciones extremas y terrenos difíciles.",
    image: "/images/service--rescue.png"
  },
  {
    title: "Encauzamiento de Ríos",
    description: "Respuesta rápida ante emergencias hídricas y desbordes con maquinaria pesada.",
    image: "/images/service--river.png"
  },
  {
    title: "Transporte Cama Baja",
    description: "Traslado seguro de maquinaria pesada a nivel nacional (O'Higgins a Los Lagos).",
    image: "/images/service--transport.png"
  }
];

export default function Gallery() {
  return (
    <section id="servicios" className="py-24 bg-stone-100 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 text-center mb-16 space-y-4">
        <h2 className="text-sm font-black uppercase tracking-[0.3em] text-primary">Nuestras Soluciones</h2>
        <h3 className="text-4xl md:text-5xl font-black font-roboto uppercase tracking-tighter text-stone-900 leading-none mb-6">
          Llegamos Donde <br /> Otros No Llegan
        </h3>
        <p className="max-w-2xl mx-auto text-stone-600 font-inter text-lg">
          Especialistas en operaciones de alto riesgo y condiciones extremas, 
          respaldados por años de experiencia técnica.
        </p>
      </div>

      <div className="max-w-[1200px] mx-auto px-4">
        <Carousel 
          className="w-full"
          opts={{
            align: "start",
            loop: true,
          }}
        >
          <CarouselContent className="-ml-4">
            {services.map((service, index) => (
              <CarouselItem key={index} className="pl-4 basis-full md:basis-1/2 lg:basis-full">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="relative group rounded-2xl overflow-hidden shadow-xl border-4 border-white h-[350px] md:h-[450px]"
                >
                  <Image 
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 1000px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent opacity-90" />
                  <div className="absolute bottom-10 left-10 space-y-3 text-white max-w-lg pr-12">
                    <h4 className="text-3xl font-black font-roboto uppercase tracking-tighter text-primary">
                      {service.title}
                    </h4>
                    <p className="text-stone-300 font-inter text-sm md:text-base leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center mt-8 gap-4 lg:hidden">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
          <div className="hidden lg:block">
            <CarouselPrevious className="-left-16" />
            <CarouselNext className="-right-16" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
