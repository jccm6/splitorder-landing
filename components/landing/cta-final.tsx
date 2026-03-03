import { ArrowRight } from "lucide-react";
import { RetroGrid } from "@/components/ui/retro-grid";
import { DEMO_URL } from "@/lib/seo";

export function CTAFinal() {
	return (
		<section id="contacto" className="relative overflow-hidden bg-linear-to-b from-teal-50 via-teal-100 to-teal-50 px-6 py-20 lg:px-12 lg:py-24">
			<RetroGrid angle={65} cellSize={60} opacity={0.3} lightLineColor="#0F766E" />

			<div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6">
				<h2 className="text-center text-3xl font-extrabold text-slate-900 md:text-4xl lg:text-[44px]">Transforma tu restaurante hoy</h2>
				<p className="max-w-150 text-center text-lg leading-relaxed text-gray-700">
					Únete a los restaurantes inteligentes que ya usan SplitOrder para ofrecer una experiencia moderna a sus comensales.
				</p>
				<a
					href={DEMO_URL}
					className="flex items-center gap-2 rounded-xl bg-teal-700 px-10 py-4.5 text-lg font-bold text-white shadow-[0_6px_20px_rgba(15,118,110,0.25)] transition-all hover:bg-teal-800 hover:shadow-[0_8px_28px_rgba(15,118,110,0.35)]"
					data-analytics-event="cta_demo_click"
				>
					Agendar demo comercial
					<ArrowRight className="h-5 w-5" />
				</a>
				<p className="text-sm text-slate-600">Respuesta en menos de 24 horas habiles</p>
			</div>
		</section>
	);
}
