import Link from "next/link";
import { Hammer, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-white pt-16 pb-8 border-t border-white/10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Hammer className="text-primary w-8 h-8" />
            <span className="text-2xl font-black font-roboto uppercase tracking-tighter">
              Cruz de <span className="text-primary">Piedra</span>
            </span>
          </div>
          <p className="text-stone-400 text-sm leading-relaxed">
            Expertos en soluciones integrales para movimiento de tierras, 
            rescate de maquinaria y encauzamiento de ríos. 
            Llegamos donde otros no llegan.
          </p>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-lg font-bold mb-6 border-b border-primary/30 pb-2 inline-block">Servicios</h4>
          <ul className="space-y-3 text-stone-400 text-sm">
            <li><Link href="#servicios" className="hover:text-primary transition-colors">Movimiento de Tierras</Link></li>
            <li><Link href="#rescate" className="hover:text-primary transition-colors">Rescate de Maquinaria</Link></li>
            <li><Link href="#encauzamiento" className="hover:text-primary transition-colors">Encauzamiento de Ríos</Link></li>
            <li><Link href="#transporte" className="hover:text-primary transition-colors">Transporte Cama Baja</Link></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-bold mb-6 border-b border-primary/30 pb-2 inline-block">Compañía</h4>
          <ul className="space-y-3 text-stone-400 text-sm">
            <li><Link href="#inicio" className="hover:text-primary transition-colors">Inicio</Link></li>
            <li><Link href="#beneficios" className="hover:text-primary transition-colors">Beneficios</Link></li>
            <li><Link href="#faq" className="hover:text-primary transition-colors">Preguntas Frecuentes</Link></li>
            <li><Link href="#contacto" className="hover:text-primary transition-colors">Solicitar Cotización</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-bold mb-6 border-b border-primary/30 pb-2 inline-block">Contacto</h4>
          <ul className="space-y-4 text-stone-400 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="text-primary w-5 h-5 shrink-0" />
              <span>+56 9 7764 7765</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="text-primary w-5 h-5 shrink-0" />
              <span>contacto@inversionescruzdepiedra.cl</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="text-primary w-5 h-5 shrink-0" />
              <span>Cobertura Nacional (O&apos;Higgins a Los Lagos)</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-stone-500 text-xs text-center md:text-left">
        <p>&copy; {currentYear} Inversiones Cruz de Piedra SpA. Todos los derechos reservados.</p>
        <p className="flex items-center gap-1">
          Hecho con <span className="text-red-500">❤️</span> por 
          <a href="https://darw.cl" target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary transition-colors font-bold">DARW</a>
        </p>
      </div>
    </footer>
  );
}
