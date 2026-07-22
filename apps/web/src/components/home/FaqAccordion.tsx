import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FAQS = [
  {
    question: "¿Cómo reservo un alojamiento, excursión, viaje grupal o paquete?",
    answer:
      "Elegís las fechas y la cantidad de pasajeros en la página del producto y tocás \"Consultar por WhatsApp\". Se abre WhatsApp con un mensaje ya armado para que coordinemos la reserva con vos directamente.",
  },
  {
    question: "¿Puedo pagar online desde la web?",
    answer:
      "Todavía no. Por ahora coordinamos el pago y los detalles finales por WhatsApp una vez confirmada la disponibilidad.",
  },
  {
    question: "¿Necesito crear una cuenta para buscar o guardar favoritos?",
    answer:
      "No. Podés buscar, filtrar y guardar favoritos sin registrarte; los favoritos se guardan en tu navegador.",
  },
  {
    question: "¿Cómo sé si hay disponibilidad en las fechas que quiero?",
    answer:
      "Cada producto muestra un calendario de disponibilidad. Si tenés dudas sobre una fecha puntual, consultanos por WhatsApp y te confirmamos al instante.",
  },
  {
    question: "¿Los precios publicados son finales?",
    answer:
      "Los precios pueden variar según temporada, cantidad de pasajeros o promociones vigentes. El precio final te lo confirmamos por WhatsApp antes de reservar.",
  },
];

export function FaqAccordion() {
  return (
    <Accordion>
      {FAQS.map((faq, index) => (
        <AccordionItem key={faq.question} value={`faq-${index}`}>
          <AccordionTrigger>{faq.question}</AccordionTrigger>
          <AccordionContent>{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
