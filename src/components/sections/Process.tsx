"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Cotiza",
    description: "Evaluamos los detalles técnicos de tu obra y logística necesaria."
  },
  {
    step: "02",
    title: "Presupuesto Fijo",
    description: "Recibes una oferta real y transparente, sin sobrecostos ocultos."
  },
  {
    step: "03",
    title: "Despliegue",
    description: "Movilizamos equipo y operador experto al punto exacto de trabajo."
  },
  {
    step: "04",
    title: "Ejecución",
    description: "Tu proyecto avanza con maquinaria 100% operativa y supervisión."
  }
];

export default function Process() {
  return (
    <section id="proceso" className="py-24 bg-secondary text-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-sm font-black uppercase tracking-[0.3em] text-primary">Flujo de Trabajo</h2>
          <h3 className="text-4xl md:text-5xl font-black font-roboto uppercase tracking-tighter leading-none mb-6">
            Tu Obra en Marcha <br /> en 4 Pasos Simples
          </h3>
          <p className="max-w-xl mx-auto text-stone-300 font-inter text-lg">
            Garantizamos una logística rápida y sin fricciones para que 
            puedas enfocarte exclusivamente en dirigir tu proyecto.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Connector line (Desktop only) */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-white/10 -z-0 translate-y-1/2" />

          {steps.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="relative z-10 space-y-6"
            >
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 rounded-full bg-stone-800 border-4 border-primary flex items-center justify-center text-4xl font-black font-roboto text-primary mb-6 group-hover:bg-primary group-hover:text-stone-900 transition-all">
                  {item.step}
                </div>
                <div className="text-center">
                  <h4 className="text-2xl font-black font-roboto uppercase mb-3 tracking-tighter">
                    {item.title}
                  </h4>
                  <p className="text-stone-400 text-sm leading-relaxed max-w-xs mx-auto">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
