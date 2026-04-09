"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Hammer, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Inicio", href: "#" },
  { name: "Servicios", href: "#servicios" },
  { name: "Beneficios", href: "#beneficios" },
  { name: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/80 dark:bg-stone-900/80 backdrop-blur-md shadow-md py-3" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <Hammer className={`w-8 h-8 transition-colors ${isScrolled ? "text-primary" : "text-primary"}`} />
          <span className="text-xl md:text-2xl font-black font-roboto uppercase tracking-tighter leading-none">
            Cruz de <span className="text-primary">Piedra</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors font-inter"
            >
              {link.name}
            </Link>
          ))}
          <Link href="#contacto">
            <Button size="sm" className="font-bold uppercase tracking-widest px-6 bg-primary text-secondary hover:bg-primary/90">
              Cotizar
            </Button>
          </Link>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Abrir menú de navegación">
                <Menu className="w-8 h-8" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-secondary text-white border-white/10">
              <SheetTitle className="text-white sr-only">Menú de Navegación</SheetTitle>
              <div className="flex flex-col gap-8 mt-12 px-10">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-2xl font-black font-roboto uppercase tracking-tighter hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                <Link href="#contacto">
                  <Button className="w-full font-bold uppercase tracking-widest bg-primary text-secondary">
                    Cotizar Ahora
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
