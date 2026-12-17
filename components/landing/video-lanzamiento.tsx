"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

const videoUrl = "/video/splitorder-launch.mp4";

export default function VideoLanzamiento() {
	const video = useRef<HTMLVideoElement>(null);
	const [estado, setEstado] = useState<"portada" | "cargando" | "reproductor" | "error">("portada");
	const iniciado = estado === "reproductor";

	async function reproducir(boton: HTMLButtonElement) {
		const reproductor = video.current;
		if (!reproductor || estado === "cargando") return;

		setEstado("cargando");
		try {
			await reproductor.play();
			setEstado("reproductor");
			if (document.activeElement === boton) reproductor.focus();
		} catch {
			setEstado("error");
		}
	}

	return (
		<div className="mt-6 sm:mt-8">
			<div className="relative">
				<video
					ref={video}
					controls={iniciado}
					tabIndex={iniciado ? 0 : -1}
					playsInline
					preload="none"
					poster="/landing/portada-video.webp"
					aria-labelledby="video-lanzamiento video-titulo"
					aria-describedby="video-descripcion"
					onError={() => setEstado("error")}
					className="block aspect-video w-full rounded-xl border border-teal-900/10 bg-[#e4f3f1] shadow-lg sm:rounded-2xl"
				>
					<source src={videoUrl} type="video/mp4" />
					<a href={videoUrl}>Abrir video de lanzamiento</a>
				</video>
				{!iniciado && (
					<button
						type="button"
						onClick={(evento) => void reproducir(evento.currentTarget)}
						aria-busy={estado === "cargando"}
						className="absolute bottom-2 left-1/2 z-10 inline-flex min-h-11 -translate-x-1/2 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#073e3b] px-4 text-xs font-semibold whitespace-nowrap text-white shadow-lg hover:bg-[#0f766e] sm:bottom-5 sm:px-5 sm:text-sm"
					>
						<Play size={15} fill="currentColor" aria-hidden="true" />
						{estado === "cargando" ? "Cargando video…" : "Ver cómo funciona · 30 s"}
					</button>
				)}
			</div>
			{estado === "error" && (
				<p role="status" className="mt-3 text-sm text-slate-700">
					No se pudo reproducir. <a href={videoUrl} className="font-semibold underline underline-offset-4">Abre el video directamente</a>.
				</p>
			)}
		</div>
	);
}
