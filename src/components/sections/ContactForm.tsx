"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Loader2, Send } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(8, "Teléfono inválido"),
  service: z.string().min(2, "Por favor indica el servicio o maquinaria"),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
});

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simular envío
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log(values);
    setIsSubmitting(false);
    toast.success("¡Mensaje enviado correctamente!", {
      description: "Nos pondremos en contacto contigo a la brevedad.",
    });
    form.reset();
  }

  return (
    <section id="contacto" className="py-12 md:py-24 bg-stone-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-stone-200">
          {/* Info Side */}
          <div className="md:w-1/3 bg-secondary p-8 md:p-10 text-white space-y-6 md:space-y-8 flex flex-col justify-center text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-black font-roboto uppercase tracking-tighter leading-none">
              ¿Listo para <br /> <span className="text-primary">Empezar?</span>
            </h3>
            <p className="text-stone-400 text-xs md:text-sm font-inter">
              Completa el formulario y uno de nuestros expertos se pondrá en contacto para una asesoría técnica sin costo.
            </p>
            <div className="space-y-4 pt-2 md:pt-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-[10px] font-bold uppercase tracking-widest mx-auto md:mx-0">
                Respuesta en menos de 2h
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="md:w-2/3 p-6 md:p-10">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 md:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold text-[10px] md:text-xs uppercase tracking-widest text-stone-500">Nombre Completo</FormLabel>
                        <FormControl>
                          <Input placeholder="Ej: Juan Pérez" className="h-11 md:h-12 bg-stone-50 border-stone-200 focus:border-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold text-[10px] md:text-xs uppercase tracking-widest text-stone-500">Email Corporativo</FormLabel>
                        <FormControl>
                          <Input placeholder="juan@empresa.com" className="h-11 md:h-12 bg-stone-50 border-stone-200 focus:border-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold text-[10px] md:text-xs uppercase tracking-widest text-stone-500">Teléfono / WhatsApp</FormLabel>
                        <FormControl>
                          <Input placeholder="+56 9 1234 5678" className="h-11 md:h-12 bg-stone-50 border-stone-200 focus:border-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold text-[10px] md:text-xs uppercase tracking-widest text-stone-500">Servicio o Maquinaria</FormLabel>
                        <FormControl>
                          <Input placeholder="Ej: Retroexcavadora / Rescate" className="h-11 md:h-12 bg-stone-50 border-stone-200 focus:border-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-bold text-[10px] md:text-xs uppercase tracking-widest text-stone-500">Detalles del Proyecto</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Cuéntanos brevemente sobre tu obra y los plazos estimativos." 
                          className="bg-stone-50 border-stone-200 focus:border-primary min-h-[100px] md:min-h-[120px]" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full h-14 bg-stone-900 hover:bg-black text-primary font-black uppercase tracking-[0.2em] text-base md:text-lg gap-2 transition-all active:scale-[0.98]"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <Loader2 className="animate-spin w-6 h-6" />
                  ) : (
                    <>
                      Enviar Cotización <Send size={20} />
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
