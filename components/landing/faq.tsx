"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "¿Necesito instalar alguna app?",
    a: "No. SplitOrder funciona 100% en el navegador. Tus comensales solo necesitan escanear el QR con la cámara de su celular.",
  },
  {
    q: "¿Cuánto tiempo toma configurar SplitOrder?",
    a: "Menos de 2 minutos. Creas tu cuenta, agregas tus mesas y tu menú, y listo. Puedes empezar a recibir pedidos de inmediato.",
  },
  {
    q: "¿Funciona con mi sistema POS actual?",
    a: "SplitOrder es un sistema independiente. En el plan Enterprise ofrecemos integraciones con los principales POS del mercado.",
  },
  {
    q: "¿Puedo cancelar en cualquier momento?",
    a: "Sí, puedes cancelar tu suscripción cuando quieras. Sin contratos, sin penalizaciones. Tu data se mantiene disponible por 30 días.",
  },
  {
    q: "¿Qué pasa si mis comensales no tienen internet?",
    a: "Tu equipo siempre puede tomar pedidos manualmente desde el panel. El menú digital es un complemento, no un reemplazo del servicio tradicional.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-gray-50/50 px-6 py-20 lg:px-60 lg:py-24">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-10 flex flex-col items-center gap-4">
          <span className="rounded-full bg-teal-100 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-teal-700 uppercase">
            FAQ
          </span>
          <h2 className="text-center text-3xl font-extrabold text-slate-900 md:text-4xl lg:text-[44px]">
            Preguntas frecuentes
          </h2>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-b border-gray-200">
              <AccordionTrigger className="py-5 text-base font-semibold text-slate-900 hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-[15px] leading-relaxed text-slate-500">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
