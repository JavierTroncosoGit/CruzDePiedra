"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "¿Qué incluye el servicio de arriendo?",
    answer: "Nuestra solución es integral e incluye la maquinaria 100% operativa, un operador certificado con vasta experiencia, el combustible necesario para la jornada y el traslado (según cotización técnica)."
  },
  {
    question: "¿Cuáles son sus zonas de cobertura?",
    answer: "Brindamos servicios de movimiento de tierras y traslado de maquinaria en todo el territorio nacional comprendido desde la Región de O'Higgins hasta la Región de Los Lagos."
  },
  {
    question: "¿Cuentan con servicio de emergencias?",
    answer: "Sí, reaccionamos con rapidez ante desbordes o emergencias hídricas. Contamos con equipo especializado y personal capacitado para rescate de maquinaria atrapada o inoperativa en condiciones extremas."
  },
  {
    question: "¿Tienen costos fijos o variables?",
    answer: "Nuestras cotizaciones son transparentes y con costo fijo acordado desde el inicio. Esto incluye combustible y gastos operacionales para que no tengas sorpresas ni sobrecostos imprevistos."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-12 md:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-start">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-4 md:space-y-6 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-bold uppercase tracking-widest leading-none">
            Preguntas Frecuentes
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-roboto uppercase tracking-tighter text-stone-900 leading-[0.9]">
            Resolvemos <br /> tus <span className="text-primary">Dudas</span>
          </h2>
          <p className="text-stone-600 font-inter text-base md:text-lg max-w-md mx-auto lg:mx-0">
            Si no encuentras lo que buscas, puedes contactarnos directamente por WhatsApp para una asesoría personalizada.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-8 lg:mt-0"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-stone-200 py-1 md:py-2">
                <AccordionTrigger className="text-left font-roboto uppercase tracking-tighter text-lg md:text-xl font-bold hover:text-primary transition-colors hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-stone-600 font-inter text-base leading-relaxed pt-2">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
