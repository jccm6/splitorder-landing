"use client";

import { useState } from "react";
import { ArrowRight, Check, Plus, ReceiptText, RotateCcw, UsersRound } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { APP_REGISTER_URL } from "@/lib/seo";

const pesos = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP" });

export default function DemoMesa() {
	const [paso, setPaso] = useState(0);
	const reducirMovimiento = useReducedMotion();
	const separadas = paso === 2;
	const comensales = [
		{ nombre: "Ana", pedido: paso ? "Hamburguesa y limonada" : "Hamburguesa", monto: 8900 + (paso ? 3000 : 0), color: "bg-[#d6f5eb] text-[#09665d]" },
		{ nombre: "Diego", pedido: "Papas fritas y cerveza", monto: 9200, color: "bg-[#ffebd5] text-[#9c4c15]" },
		{ nombre: "Martín", pedido: "Ceviche", monto: 10700, color: "bg-[#eae5ff] text-[#6246a5]" },
	];
	const total = comensales.reduce((suma, persona) => suma + persona.monto, 0);

	return (
		<section
			id="demo"
			tabIndex={-1}
			aria-label="Demo interactiva de la Mesa 8"
			className="relative mx-auto w-[min(100%,25rem)] scroll-mt-24 rounded-t-2xl bg-white px-5 pt-6 pb-5 shadow-[0_24px_50px_-12px_#154c4840,0_6px_16px_#143c3c17] focus:[&_button]:ring-2 focus:[&_button]:ring-teal-700 focus:[&_button]:ring-offset-2 sm:px-7 sm:pt-7 sm:pb-6"
		>
			<div className="flex items-center gap-3 border-b border-dashed border-slate-300 pb-5">
				<span className="grid size-12 place-items-center rounded-xl bg-[#def3ee] text-teal-800">
					<ReceiptText size={25} aria-hidden="true" />
				</span>
				<div>
					<h2 className="text-[22px] leading-tight font-bold tracking-tight">Mesa 8</h2>
					<p className="mt-1 flex items-center gap-1.5 text-[13px] text-slate-600">
						<UsersRound size={15} aria-hidden="true" />3 comensales
					</p>
				</div>
				<span className="ml-auto flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
					<span className="size-1.5 rounded-full bg-amber-500" />Ocupada
				</span>
			</div>

			<div aria-live="polite" aria-atomic="true">
				{separadas && (
					<p className="mt-4 flex items-center gap-2 text-sm font-semibold text-teal-800">
						<Check size={17} aria-hidden="true" /> Cuentas separadas
					</p>
				)}
				<ul key={separadas ? "cuentas" : "pedidos"} className={separadas ? "space-y-2 py-3" : "divide-y divide-slate-100 py-1.5"}>
					{comensales.map(({ nombre, pedido, monto, color }, index) => (
						<motion.li
							key={nombre}
							initial={separadas && !reducirMovimiento ? { opacity: 0, y: 10 } : false}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.2, delay: index * 0.07 }}
							className={`flex items-center gap-2.5 sm:gap-3 ${separadas ? "rounded-xl border border-teal-100 bg-teal-50/60 px-2 py-2" : "py-3.5"}`}
						>
							<span aria-hidden="true" className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold sm:size-10 ${color}`}>{nombre[0]}</span>
							<div>
								<p className="text-[15px] font-semibold">{nombre}</p>
								<p className="text-xs text-slate-600 sm:text-[13px]">{pedido}</p>
							</div>
							<motion.span
								key={monto}
								initial={paso === 1 && index === 0 && !reducirMovimiento ? { scale: 1.18 } : false}
								animate={{ scale: 1 }}
								className={`ml-auto text-[15px] font-semibold tabular-nums sm:text-base ${paso && index === 0 ? "text-teal-700" : ""}`}
							>
								{pesos.format(monto)}
							</motion.span>
						</motion.li>
					))}
				</ul>
				<div className="flex items-center justify-between border-t border-dashed border-slate-300 py-4">
					<span className="font-semibold">Total mesa</span>
					<strong className="text-2xl tracking-tight tabular-nums">{pesos.format(total)}</strong>
				</div>
			</div>

			<div className="flex flex-wrap gap-2">
				<button
					type="button"
					onClick={() => setPaso(separadas ? 0 : paso + 1)}
					className="flex min-h-12 flex-auto cursor-pointer items-center justify-center gap-2 rounded-xl border border-teal-700/25 bg-[#e5f7f2] px-2 text-sm font-semibold text-[#09665d] hover:bg-teal-100 motion-safe:transition-colors"
				>
					{paso === 0 && <><Plus size={18} aria-hidden="true" /> Agregar limonada a Ana</>}
					{paso === 1 && <>Ver cuentas separadas <ArrowRight size={17} aria-hidden="true" /></>}
					{separadas && <><RotateCcw size={16} aria-hidden="true" /> Reiniciar demo</>}
				</button>
				{separadas && (
					<a href={APP_REGISTER_URL} data-analytics-event="cta_demo_click" className="grid min-h-12 flex-auto place-items-center rounded-xl bg-[#0f766e] px-2 text-sm font-semibold text-white hover:bg-teal-800">
						Crear cuenta
					</a>
				)}
			</div>
			<div aria-hidden="true" className="absolute inset-x-0 top-[calc(100%-1px)] h-3 bg-white [mask:conic-gradient(from_-45deg_at_bottom,black_90deg,transparent_0)_center/16px_100%]" />
		</section>
	);
}
