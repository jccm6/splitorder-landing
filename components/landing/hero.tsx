import { ArrowRight, Play, Users } from "lucide-react";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { BorderBeam } from "@/components/ui/border-beam";
import { DotPattern } from "@/components/ui/dot-pattern";
import { APP_LOGIN_URL, APP_REGISTER_URL, SUPPORT_EMAIL } from "@/lib/seo";
import Image from "next/image";

export function Hero() {
	return (
		<section className="relative overflow-hidden bg-linear-to-b from-teal-50 via-white to-gray-50/50 px-6 pt-20 pb-16 lg:px-12 lg:pt-24 lg:pb-20">
			<DotPattern className="mask-[radial-gradient(600px_circle_at_center,white,transparent)] opacity-40" width={20} height={20} cr={1} />

			<div className="relative mx-auto flex max-w-5xl flex-col items-center gap-8">
				{/* Badge */}
				<div className="flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-100 px-4 py-1.5">
					<span className="h-2 w-2 rounded-full bg-teal-700" />
					<AnimatedGradientText colorFrom="#0F766E" colorTo="#14B8A6" speed={2} className="text-[13px] font-semibold">
						Plataforma preferida por restaurantes inteligentes
					</AnimatedGradientText>
				</div>

				{/* Headline */}
				<h1 className="max-w-4xl text-center text-5xl font-extrabold leading-[1.1] tracking-tight text-slate-900 md:text-6xl lg:text-[64px]">
					Software para dividir cuentas en restaurantes.
					<br />
					Menú digital QR para Chile.
				</h1>

				{/* Subline */}
				<p className="max-w-175 text-center text-lg leading-relaxed text-slate-500 md:text-xl">
					SplitOrder permite pedidos por QR en mesa, cuenta separada por comensal y gestión en tiempo real para restaurantes en Chile. Reduce errores y acelera cada servicio.
				</p>

				{/* CTAs */}
				<div className="flex flex-col items-center gap-4 sm:flex-row">
					<a
						href={APP_REGISTER_URL}
						className="flex items-center gap-2 rounded-[10px] bg-teal-700 px-8 py-4 text-base font-semibold text-white shadow-[0_4px_16px_rgba(15,118,110,0.25)] transition-all hover:bg-teal-800 hover:shadow-[0_6px_20px_rgba(15,118,110,0.35)]"
						data-analytics-event="cta_demo_click"
					>
						Crear cuenta
						<ArrowRight className="h-4.5 w-4.5" />
					</a>
					{/* <a
						href={APP_LOGIN_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="flex items-center gap-2 rounded-[10px] border-[1.5px] border-gray-200 bg-white px-8 py-4 text-base font-semibold text-slate-900 transition-all hover:border-gray-300 hover:bg-gray-50"
					>
						Ver plataforma
						<Play className="h-4.5 w-4.5" />
					</a> */}
				</div>

				{/* Screenshot Placeholder */}
				<div className="relative mt-4 w-full max-w-250 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_20px_60px_-10px_rgba(15,118,110,0.125),0_8px_24px_-4px_rgba(15,23,42,0.06)]">
					<div className="relative h-75 sm:h-100 md:h-125 lg:h-145">
						<picture>
							{/* <source media="(max-width: 640px)" srcSet="/dashboard-mobile.png" /> */}
							<Image
								src="/dashboard-desktop.png"
								alt="Dashboard de SplitOrder con menú digital QR, gestión de mesas y división de cuentas para restaurantes"
								fill
								className="object-cover"
								priority
							/>
						</picture>
					</div>
					<BorderBeam size={200} duration={8} colorFrom="#0F766E" colorTo="#5EEAD4" borderWidth={2} />
				</div>

				{/* Trust Row */}
				<div className="flex flex-wrap items-center justify-center gap-4 pt-5 text-sm text-slate-500">
					<div className="flex items-center gap-2">
						<Users className="h-4 w-4 text-slate-400" />
						<p>Usado por restaurantes independientes y cadenas</p>
					</div>
					<span className="hidden text-slate-300 md:inline">|</span>
					<p>Soporte: {SUPPORT_EMAIL}</p>
				</div>
			</div>
		</section>
	);
}
