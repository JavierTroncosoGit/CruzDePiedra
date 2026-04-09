"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
  const phoneNumber = "56977647765";
  const message = encodeURIComponent("Hola, me gustaría cotizar un servicio");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0, x: 20 }}
        animate={{ scale: 1, opacity: 1, x: 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex items-center gap-0 sm:gap-3 bg-white p-2 sm:pr-6 rounded-full shadow-2xl border border-stone-200 hover:border-green-500 transition-all duration-300"
      >
        <div className="flex items-center justify-center w-12 h-12 bg-green-500 text-white rounded-full shadow-lg group-hover:bg-green-600 transition-colors">
          <MessageCircle size={28} fill="currentColor" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500"></span>
          </span>
        </div>
        <div className="hidden sm:flex flex-col">
          <span className="text-[10px] font-black uppercase tracking-widest text-stone-400 leading-none mb-1">Contacto Directo</span>
          <span className="text-sm font-bold text-stone-800 leading-none">WhatsApp</span>
        </div>
        
        {/* Tooltip detail */}
        <div className="absolute -top-12 right-0 bg-stone-900 text-white text-[10px] font-bold py-2 px-4 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap uppercase tracking-widest shadow-xl">
          ¿En qué podemos ayudarte?
          <div className="absolute -bottom-1 right-5 w-2 h-2 bg-stone-900 rotate-45" />
        </div>
      </motion.a>
    </div>
  );
}
