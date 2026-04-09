"use client";

import { ShieldCheck, Zap, Truck, Users, HardHat, CircleDollarSign } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  {
    icon: <Users className="w-10 h-10" />,
    title: "Operador Profesional",
    description: "Personal calificado para garantizar máxima eficiencia y seguridad en terreno sin que tengas que buscar externamente."
  },
  {
    icon: <CircleDollarSign className="w-10 h-10" />,
    title: "Costo Fijo Transparente",
    description: "Sin sorpresas. La cotización incluye combustible y gastos operacionales desde el primer día."
  },
  {
    icon: <Truck className="w-10 h-10" />,
    title: "Logística Integral",
    description: "Nos encargamos del traslado de ida y vuelta de la maquinaria. Tú te enfocas 100% en tu proyecto."
  },
  {
    icon: <ShieldCheck className="w-10 h-10" />,
    title: "Maquinaria 100% Operativa",
    description: "Equipos con mantenimiento riguroso para minimizar fallas y evitar retrasos en tu cronograma."
  },
  {
    icon: <HardHat className="w-10 h-10" />,
    title: "Supervisión en Terreno",
    description: "Ofrecemos supervisión profesional para asegurar el cumplimiento de plazos y calidad del trabajo."
  },
  {
    icon: <Zap className="w-10 h-10" />,
    title: "Respuesta Rápida",
    description: "Entendemos la urgencia. Nuestra agilidad logística nos permite movilizar equipos en tiempo récord."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1
  }
};

export default function Benefits() {
  return (
    <section id="beneficios" className="py-12 md:py-24 bg-stone-50">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-4">
          <h2 className="text-sm font-black uppercase tracking-[0.3em] text-primary">Ventajas Reales</h2>
          <h3 className="text-3xl md:text-5xl font-black font-roboto uppercase tracking-tighter text-stone-900 leading-none">
            Beneficios que Blindan <br className="hidden md:block" /> tu Proyecto contra Imprevistos
          </h3>
          <p className="text-stone-600 font-inter text-base md:text-lg">
            Más que un arriendo, somos tu socio estratégico. Entregamos soluciones completas 
            para que tu obra avance sin contratiempos.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className="bg-white p-8 rounded-2xl border border-stone-200 shadow-sm hover:shadow-xl hover:border-primary/50 transition-all group"
            >
              <div className="mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>
              <h4 className="text-xl font-bold mb-3 font-roboto uppercase tracking-tight text-stone-900">
                {benefit.title}
              </h4>
              <p className="text-stone-600 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
