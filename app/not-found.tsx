import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
	title: { absolute: "Página no encontrada | SplitOrder" },
	robots: { index: false, follow: false },
};

export default function NotFound() {
	return (
		<main className={`${geist.className} grid min-h-dvh place-items-center bg-[#f5f8fb] px-5 py-12 text-[#0f172a]`}>
			<div className="w-full max-w-lg rounded-[28px] border border-teal-100 bg-[#f1faf7] px-6 py-10 text-center shadow-sm sm:px-12 sm:py-12">
				<div className="flex items-center justify-center gap-2 text-xl font-bold tracking-tight">
					<Image src="/favicon.ico" alt="" width={32} height={31} unoptimized />
					SplitOrder
				</div>
				<p className="mt-8 inline-block rounded-full bg-[#def3ee] px-3 py-1.5 text-sm font-semibold text-[#09665d]">
					Error 404
				</p>
				<h1 className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">No encontramos esta página</h1>
				<p className="mt-4 leading-relaxed text-slate-600">Es posible que el enlace haya cambiado o que la dirección esté incompleta.</p>
				<Link
					href="/"
					className="mt-7 inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#0f766e] px-5 font-semibold text-white shadow-sm hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 motion-safe:transition-colors sm:px-7"
				>
					<ArrowLeft size={19} aria-hidden="true" />
					Volver al inicio
				</Link>
			</div>
		</main>
	);
}
