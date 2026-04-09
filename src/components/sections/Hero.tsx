"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const benefits = [
  "Operador Experto Incluido",
  "Costo Fijo y Transparente",
  "Logística Todo Incluido",
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-background">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-bold uppercase tracking-widest leading-none">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Disponibles desde O&apos;Higgins a Los Lagos
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-roboto uppercase tracking-tighter leading-[0.9] text-stone-900">
            Maquinaria Pesada <br />
            <span className="text-primary text-stroke text-stone-900">Lista para Trabajar</span> <br />
            Donde Otros No Llegan.
          </h1>

          <p className="text-base md:text-xl text-stone-600 max-w-xl font-medium font-inter">
            Solución integral de movimiento de tierras y logística.
            Maquinaria 100% operativa con operador experto, combustible y traslado para que tu proyecto avance sin imprevistos.
          </p>

          <div className="flex flex-wrap gap-3">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs md:text-sm font-bold text-stone-800 bg-stone-100 px-3 py-1.5 md:px-4 md:py-2 rounded-lg border border-stone-200">
                <CheckCircle2 size={14} className="text-primary" />
                {benefit}
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-5 pt-6">
            <Link href="#contacto" className="w-full sm:w-auto">
              <Button size="lg" className="h-12 md:h-14 px-8 text-base md:text-lg font-black uppercase tracking-widest bg-primary text-white hover:bg-primary/90 gap-3 shadow-2xl shadow-primary/5 transition-all hover:scale-105 active:scale-95 w-full group">
                Cotizar Hoy
                <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="#servicios" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="h-12 md:h-14 px-8 text-base md:text-lg font-black uppercase tracking-widest border-2 border-stone-200 text-stone-900 hover:bg-white hover:border-primary hover:text-primary transition-all w-full shadow-xl hover:scale-105 active:scale-95">
                Ver Catálogo
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Visual Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative mt-12 lg:mt-0"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
            <Image
              src="/images/hero--excavator.png"
              alt="Excavadora pesada Cruz de Piedra"
              width={800}
              height={600}
              priority
              className="object-cover transition-transform duration-700 hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary -z-10 rounded-lg" />
          <div className="absolute -top-6 -right-6 w-32 h-32 border-4 border-accent/30 -z-10 rounded-lg" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-stone-900/5 -z-20 blur-2xl rotate-6 scale-110" />
        </motion.div>
      </div>
    </section>
  );
}
