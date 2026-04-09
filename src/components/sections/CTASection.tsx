"use client";

import { MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function CTASection() {
  const phoneNumber = "56977647765";
  const message = encodeURIComponent("Hola, me gustaría cotizar un servicio");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <section className="py-24 bg-secondary overflow-hidden relative">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-5 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] rotate-12 border-[40px] border-primary border-dashed rounded-full" />
      </div>

      <div className="max-w-[1200px] mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="text-sm font-black uppercase tracking-[0.4em] text-primary">Cierre de Éxito</h2>
            <h3 className="text-5xl md:text-7xl font-black font-roboto uppercase tracking-tighter text-white leading-[0.85]">
              No dejes tu <br /> <span className="text-primary leading-none">Cronograma</span> al azar.
            </h3>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-stone-400 text-xl font-inter max-w-2xl mx-auto leading-relaxed"
          >
            Asegura el éxito de tu obra con el respaldo técnico y la logística experta 
            de <span className="text-white font-bold">Cruz de Piedra</span>. 
            Llegamos donde otros se rinden.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row justify-center gap-6 pt-6"
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button size="lg" className="h-20 px-10 text-xl font-black uppercase tracking-widest bg-primary text-secondary hover:bg-primary/90 gap-3 w-full sm:w-auto shadow-2xl shadow-primary/20 transition-all hover:scale-105 active:scale-95">
                <MessageCircle size={32} />
                Hablar con un Experto
              </Button>
            </a>
            <a href="#contacto" className="w-full sm:w-auto">
              <Button size="lg" className="h-20 px-10 text-xl font-black uppercase tracking-widest bg-white text-secondary hover:bg-stone-100 gap-3 w-full sm:w-auto transition-all hover:scale-105 active:scale-95 shadow-xl">
                Llenar Formulario <ArrowRight size={24} />
              </Button>
            </a>
          </motion.div>

          <div className="pt-12 flex items-center justify-center gap-8 text-stone-500 text-xs font-bold uppercase tracking-[0.2em]">
            <span className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-primary rounded-full" />
              Cobertura 100% Nacional
            </span>
            <span className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
              Respuesta Rápida
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
