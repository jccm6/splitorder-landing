export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "¿Necesito instalar alguna app?",
    answer:
      "No. SplitOrder funciona 100% en el navegador. Tus comensales solo necesitan escanear el QR con la cámara de su celular.",
  },
  {
    question: "¿Cuánto tiempo toma configurar SplitOrder?",
    answer:
      "Menos de 2 minutos. Agregas tus mesas y tu menú, y listo. Puedes empezar a recibir pedidos de inmediato.",
  },
  {
    question: "¿Funciona con mi sistema POS actual?",
    answer:
      "SplitOrder es un sistema independiente que te ayuda a gestionar pedidos y dividir cuentas por comensal.",
  },
  {
    question: "¿Puedo cancelar en cualquier momento?",
    answer:
      "Sí, puedes cancelar tu suscripción cuando quieras. Sin contratos ni penalizaciones. Tu data se mantiene disponible por 30 días.",
  },
  {
    question: "¿Qué pasa si mis comensales no tienen internet o no tienen celular?",
    answer:
      "Tu equipo siempre puede tomar pedidos manualmente y añadirlos al sistema desde el panel.",
  },
];
