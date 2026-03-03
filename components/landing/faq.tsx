"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQ_ITEMS } from "@/lib/faq";

export function FAQ() {
	return (
		<section id="faq" className="bg-gray-50/50 px-6 py-20 lg:px-60 lg:py-24">
			<div className="mx-auto max-w-3xl">
				{/* Header */}
				<div className="mb-10 flex flex-col items-center gap-4">
					<span className="rounded-full bg-teal-100 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-teal-700 uppercase">FAQ</span>
					<h2 className="text-center text-3xl font-extrabold text-slate-900 md:text-4xl lg:text-[44px]">Preguntas frecuentes</h2>
				</div>

				{/* Accordion */}
				<Accordion type="single" collapsible className="w-full">
					{FAQ_ITEMS.map((faq, i) => (
						<AccordionItem key={i} value={`item-${i}`} className="border-b border-gray-200">
							<AccordionTrigger className="py-5 text-base font-semibold text-slate-900 hover:no-underline">{faq.question}</AccordionTrigger>
							<AccordionContent className="text-[15px] leading-relaxed text-slate-500">{faq.answer}</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</div>
		</section>
	);
}
