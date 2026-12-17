import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Image from "next/image";
import { ArrowRight, BookOpen, ChevronDown, ClipboardList, CookingPot, LayoutGrid, Play, QrCode, ReceiptText, ShieldCheck, UtensilsCrossed } from "lucide-react";
import { APP_LOGIN_URL, APP_REGISTER_URL, FAVICON_URL, LOCALE, SITE_NAME, SITE_URL, SUPPORT_EMAIL } from "@/lib/seo";
import DemoMesa from "@/components/landing/demo-mesa";
import VideoLanzamiento from "@/components/landing/video-lanzamiento";

const geist = Geist({ subsets: ["latin"] });
const menuQr = { src: "/landing/menu-qr.webp", width: 780, height: 1580 };
const panelMesa = { src: "/landing/panel-mesa.webp", width: 1600, height: 1066 };
const tableroPedidos = { src: "/landing/tablero-pedidos.webp", width: 1600, height: 582 };
const tituloSitio = "Cuentas separadas y pedidos por QR para restaurantes";
const descripcionSitio = "Gestiona mesas, pedidos por QR y cuentas separadas por comensal con SplitOrder, el software para restaurantes en Chile.";
const imagenSocial = new URL(panelMesa.src, SITE_URL);

export const metadata: Metadata = {
	title: tituloSitio,
	description: descripcionSitio,
	openGraph: {
		type: "website",
		locale: LOCALE,
		url: SITE_URL,
		siteName: SITE_NAME,
		title: `${tituloSitio} | ${SITE_NAME}`,
		description: descripcionSitio,
		images: [
			{
				url: imagenSocial,
				secureUrl: imagenSocial,
				type: "image/webp",
				width: panelMesa.width,
				height: panelMesa.height,
				alt: "Panel de SplitOrder con los pedidos y las cuentas separadas de la Mesa 8",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: `${tituloSitio} | ${SITE_NAME}`,
		description: descripcionSitio,
		images: [imagenSocial],
	},
	other: {
		"og:image:secure_url": [],
		"og:image:type": [],
	},
};

const pasos = [
	{ icono: QrCode, titulo: "Tus clientes escanean el QR", texto: "Abren el menú de la mesa desde su celular y eligen su nombre. Sin descargar una app." },
	{ icono: CookingPot, titulo: "Cada pedido queda a nombre de quien lo hizo", texto: "Ya sea desde el celular o con el garzón, tu equipo ve qué preparar y para quién." },
	{
		icono: ReceiptText,
		titulo: "La cuenta ya está separada",
		texto: "Al cerrar la mesa, revisa lo que consumió cada persona y su total. ¿Quiere dejar propina? Puedes sumarla al cobrar.",
	},
];

const preguntas = [
	["¿Mis clientes tienen que instalar una app?", "Solo necesitan conexión a internet y la cámara de su celular. Al escanear el QR de la mesa, el menú se abre en el navegador."],
	[
		"¿Puede el garzón seguir tomando pedidos?",
		"Sí. El garzón puede abrir la mesa, agregar comensales y registrar los pedidos de cada persona desde el panel, incluso si algún cliente no tiene celular o conexión a internet.",
	],
	["¿Cómo se separa la cuenta?", "Cada plato o bebida se asocia al comensal que lo pidió. SplitOrder suma los consumos por persona y muestra también el total de la mesa."],
	[
		"¿Cómo configuro SplitOrder?",
		"Después de registrarte, carga tu menú, crea tus mesas y descarga el código QR de cada una. El tiempo de configuración depende de cuántas mesas y platos quieras agregar.",
	],
	["¿Funciona con mi sistema POS actual?", "Puedes seguir usando tu POS. SplitOrder funciona de forma independiente para gestionar pedidos y separar el consumo por comensal."],
	["¿Qué plan me conviene?", "Al crear tu cuenta verás los planes disponibles y sus precios. Elige según la cantidad de mesas, platos y usuarios de tu restaurante."],
	[
		"¿Puedo cancelar mi suscripción en cualquier momento?",
		"Sí. Desde tu perfil de administrador puedes gestionar tu suscripción y cancelarla en cualquier momento. Al cancelar, los datos de tu restaurante se eliminan de inmediato.",
	],
];

const datosEstructurados = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "Organization",
			"@id": `${SITE_URL}/#organization`,
			name: SITE_NAME,
			url: SITE_URL,
			logo: FAVICON_URL,
			sameAs: [APP_LOGIN_URL],
			contactPoint: {
				"@type": "ContactPoint",
				contactType: "customer support",
				email: SUPPORT_EMAIL,
				availableLanguage: ["Spanish"],
				areaServed: "CL",
			},
		},
		{ "@type": "WebSite", name: SITE_NAME, url: SITE_URL, inLanguage: "es-CL", description: descripcionSitio },
		{
			"@type": "SoftwareApplication",
			name: SITE_NAME,
			description: descripcionSitio,
			applicationCategory: "BusinessApplication",
			operatingSystem: "Web",
			provider: { "@id": `${SITE_URL}/#organization` },
			url: SITE_URL,
		},
		{
			"@type": "FAQPage",
			mainEntity: preguntas.map(([pregunta, respuesta]) => ({
				"@type": "Question",
				name: pregunta,
				acceptedAnswer: { "@type": "Answer", text: respuesta },
			})),
		},
	],
};

const contenedor = "mx-auto w-[90%] max-w-[1240px]";
const boton =
	"inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#0f766e] px-5 font-semibold text-white shadow-sm hover:bg-teal-800 motion-safe:transition-colors sm:px-7";
const etiqueta = "text-xs font-bold tracking-[0.16em] text-[#0f766e] uppercase";
const titulo = "text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.045em] text-balance";

export default function Home() {
	return (
		<div
			id="inicio"
			className={`${geist.className} bg-white text-[#0f172a] selection:bg-teal-100 [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-teal-600`}
		>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados).replace(/</g, "\\u003c") }} />
			<style>{`@media (prefers-reduced-motion: reduce) {
				html:has(#inicio #demo) { scroll-behavior: auto; }
			}`}</style>
			<header className="border-b border-slate-200/70 bg-white">
				<div className={`${contenedor} flex flex-wrap items-center justify-between gap-x-2 pt-3 lg:min-h-20 lg:pt-0`}>
					<a href="#inicio" className="flex items-center gap-2 text-xl font-bold tracking-[-0.045em] sm:gap-2.5 sm:text-2xl">
						<Image src="/favicon.ico" width={38} height={36} alt="" unoptimized className="w-8 sm:w-[38px]" /> SplitOrder
					</a>
					<nav
						aria-label="Secciones"
						className="order-last flex w-full items-center justify-between text-xs font-medium text-slate-700 sm:justify-center sm:gap-8 sm:text-[15px] lg:order-none lg:w-auto [&_a]:py-3.5"
					>
						<a href="#como-funciona" className="hover:text-teal-700">
							Cómo funciona
						</a>
						<a href="#funcionalidades" className="hover:text-teal-700">
							Funcionalidades
						</a>
						<a href="#preguntas" className="hover:text-teal-700">
							Preguntas<span className="hidden sm:inline"> frecuentes</span>
						</a>
						<a href={APP_LOGIN_URL} className="text-teal-800 sm:hidden">
							Ingresar
						</a>
					</nav>
					<div className="flex items-center gap-6 text-sm font-semibold">
						<a href={APP_LOGIN_URL} className="hidden hover:text-teal-700 sm:block">
							Iniciar sesión
						</a>
						<a
							href={APP_REGISTER_URL}
							data-analytics-event="cta_demo_click"
							className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0f766e] px-3 text-white hover:bg-teal-800 sm:px-5"
						>
							Crear cuenta <ArrowRight size={17} aria-hidden="true" />
						</a>
					</div>
				</div>
			</header>

			<main>
				<section className="relative isolate overflow-hidden bg-[linear-gradient(115deg,#fff_15%,#f4fcfa_52%,#c8f2e7_100%)]">
					<div
						aria-hidden="true"
						className="absolute inset-0 -z-10 bg-[radial-gradient(#0f766e29_1px,transparent_1px)] bg-size-[20px_20px] mask-[linear-gradient(120deg,transparent_42%,black)]"
					/>
					<div className={`${contenedor} grid items-center gap-12 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:grid-cols-[48%_52%] lg:gap-0 lg:py-[clamp(5rem,7vw,7rem)]`}>
						<div className="mx-auto max-w-[600px] text-center lg:mx-0 lg:text-left">
							<p className="inline-flex items-center gap-2 rounded-full border border-[#c8e9df] bg-[#e9f8f3] px-3.5 py-1.5 text-[13px] font-semibold text-[#09665d]">
								<UtensilsCrossed size={15} aria-hidden="true" /> Software para restaurantes
							</p>
							<h1 className="mt-6 text-[clamp(2.45rem,10vw,4.5rem)] leading-[1.035] font-bold tracking-[-0.058em] lg:text-[clamp(3.45rem,5.2vw,4.6rem)]">
								La cuenta se
								<br /> separa desde el
								<br />
								<span className="relative inline-block text-[#0f766e]">
									primer pedido.
									<svg aria-hidden="true" viewBox="0 0 435 16" fill="none" className="absolute top-full left-0 w-full text-[#4ecfb0]">
										<path d="M2 13C89 -1 308 -5 433 10C337 5 132 5 6 16Z" fill="currentColor" />
									</svg>
								</span>
							</h1>
							<p className="mx-auto mt-9 max-w-[495px] text-base leading-[1.6] text-slate-600 sm:text-[19px] lg:mx-0 lg:mr-7">
								Tus clientes piden desde el celular o con el garzón. SplitOrder organiza cada consumo por persona para que tu equipo pueda cobrar sin confusiones.
							</p>
							<div className="mt-8 flex flex-wrap justify-center gap-3 text-sm sm:text-base lg:justify-start">
								<a href={APP_REGISTER_URL} data-analytics-event="cta_demo_click" className={boton}>
									Crear cuenta <ArrowRight size={19} aria-hidden="true" />
								</a>
								<a
									href="#demo"
									className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 font-semibold shadow-xs hover:bg-slate-50 sm:px-6"
								>
									<Play size={16} fill="currentColor" aria-hidden="true" /> Probar demo
								</a>
							</div>
						</div>

						<div className="relative isolate mx-auto grid w-full max-w-[650px] place-items-center sm:min-h-[510px] lg:min-h-[clamp(29rem,36vw,32rem)]">
							<div
								aria-hidden="true"
								className="absolute -z-10 aspect-square w-[120%] rounded-full bg-[radial-gradient(circle_at_47%_44%,#fafefd_54%,#dfebe9_59%,#fff_65%,#f8fbfa_68%,#dfebe9_70%)] shadow-[inset_2px_4px_5px_#fff,inset_-3px_-4px_8px_#bbd5cf,3px_9px_13px_#24524b24,9px_27px_48px_#14584f21] sm:w-[84%]"
							/>
							<svg aria-hidden="true" viewBox="0 0 660 420" className="absolute -z-10 hidden w-[106%] overflow-visible drop-shadow-[4px_7px_4px_#134e4a45] sm:block">
								<defs>
									<linearGradient id="acero">
										<stop stopColor="#889a9b" />
										<stop offset=".09" stopColor="#f9ffff" />
										<stop offset=".28" stopColor="#d7e3e2" />
										<stop offset=".66" stopColor="#ffffff" />
										<stop offset=".91" stopColor="#a5b8b6" />
										<stop offset="1" stopColor="#738988" />
									</linearGradient>
								</defs>
								<g fill="url(#acero)" stroke="#8fa6a4" strokeWidth=".65">
									<path d="M4 9Q6 5 7 10L9 88Q12 96 14 88L17 9Q19 5 20 10L22 88Q25 96 27 88L29 10Q30 5 32 9L35 88Q38 96 40 88L42 10Q43 5 45 9L48 99C49 129 30 127 30 156C30 229 38 355 39 392Q39 408 25 409Q10 408 10 392C11 355 19 229 19 156C19 127 0 129 1 99Z" />
									<path d="M644 8Q649 5 649 13L651 393Q651 408 637 409Q623 408 623 393L630 226Q631 218 623 217L611 215C610 102 620 27 644 8Z" />
								</g>
							</svg>
							<DemoMesa />
						</div>
					</div>
				</section>

				<section
					id="como-funciona"
					className={`${contenedor} grid scroll-mt-6 gap-10 py-16 sm:py-24 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center lg:py-28 xl:gap-14`}
				>
					<div className="min-w-0 rounded-[28px] border border-teal-100 bg-[#f1faf7] px-3 py-8 text-center sm:px-7 sm:py-10">
						<p id="video-lanzamiento" className={etiqueta}>
							Video de lanzamiento
						</p>
						<h2 id="video-titulo" className={`${titulo} mt-4`}>
							Así funciona SplitOrder
						</h2>
						<p id="video-descripcion" className="mx-auto mt-4 max-w-[48ch] px-2 leading-relaxed text-slate-600 sm:text-lg">
							Mira cómo tus clientes piden por QR, tu equipo recibe los pedidos y la cuenta queda separada por comensal.
						</p>
						<VideoLanzamiento />
					</div>
					<div className="min-w-0 text-center">
						<h3 className="text-2xl leading-tight font-bold tracking-tight text-balance sm:text-3xl">Del primer pedido al último cobro.</h3>
						<ol className="mx-auto mt-5 grid max-w-xl gap-3">
							{pasos.map(({ icono: Icono, titulo, texto }) => (
								<li key={titulo} className="grid justify-items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-xs sm:px-6">
									<span className="grid size-10 place-items-center rounded-xl bg-[#def3ee] text-teal-800">
										<Icono size={21} aria-hidden="true" />
									</span>
									<h4 className="text-lg leading-snug font-semibold tracking-tight">{titulo}</h4>
									<p className="max-w-[44ch] text-sm leading-relaxed text-slate-600">{texto}</p>
								</li>
							))}
						</ol>
					</div>
				</section>

				<div id="caracteristicas" aria-hidden="true" />
				<section id="funcionalidades" className="bg-[#f5f8fb] py-16 sm:py-24">
					<div className={contenedor}>
						<p className={`${etiqueta} text-center`}>Funcionalidades</p>
						<h2 className={`${titulo} mt-4 text-center`}>Tu restaurante, bajo control.</h2>
						<p className="mx-auto mt-5 max-w-[58ch] text-center leading-relaxed text-slate-600 sm:text-lg">
							Las herramientas que usa tu equipo desde que abre una mesa hasta que cobra.
						</p>
						<article className="mt-9 grid items-center gap-6 rounded-3xl border border-teal-100 bg-[#e5f5f0] p-6 shadow-sm sm:mt-10 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-12 xl:px-10">
							<div>
								<span className="grid size-12 place-items-center rounded-xl bg-white text-teal-800 shadow-xs">
									<ReceiptText size={25} aria-hidden="true" />
								</span>
								<h3 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">Cuenta por comensal</h3>
								<p className="mt-3 max-w-[48ch] leading-relaxed text-slate-700">
									Consulta los pedidos y el consumo de cada persona junto con el total de la mesa. Cada comensal puede realizar su pedido a través del menú QR.
								</p>
							</div>
							<div className="w-full max-w-sm rounded-2xl border border-teal-100 bg-white px-5 py-4 shadow-xs sm:px-6 lg:justify-self-end">
								<div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
									<p className="font-semibold">Mesa 8</p>
									<p className="text-xs font-medium text-teal-800">Cuenta por persona</p>
								</div>
								<dl className="text-sm tabular-nums">
									{[
										["Ana", "$11.900"],
										["Diego", "$9.200"],
										["Martín", "$10.700"],
									].map(([comensal, monto]) => (
										<div key={comensal} className="flex justify-between gap-3 py-1.5">
											<dt className="text-slate-600">{comensal}</dt>
											<dd className="font-semibold">{monto}</dd>
										</div>
									))}
									<div className="mt-2 flex justify-between gap-3 border-t border-dashed border-teal-200 pt-3 font-bold">
										<dt>Total mesa</dt>
										<dd className="text-teal-800">$31.800</dd>
									</div>
								</dl>
							</div>
						</article>
						<div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
							{[
								{
									icono: LayoutGrid,
									nombre: "Gestión de mesas",
									detalle: "Consulta qué mesas están libres u ocupadas. Abre una mesa y agrega comensales desde el panel.",
									vista: (
										<div className="grid grid-cols-2 gap-2">
											{[5, 6, 7, 8].map((numero) => {
												const ocupada = numero === 6 || numero === 8;
												return (
													<div
														key={numero}
														className={`rounded-xl border px-1 py-2 text-center ${ocupada ? "border-amber-200 bg-amber-50 text-amber-800" : "border-teal-100 bg-teal-50 text-teal-800"}`}
													>
														<p className="font-semibold text-slate-900">Mesa {numero}</p>
														<p className="mt-1 text-[11px]">{ocupada ? "Ocupada" : "Disponible"}</p>
													</div>
												);
											})}
										</div>
									),
								},
								{
									icono: BookOpen,
									nombre: "Menú digital con QR",
									detalle: "Comparte tu carta por QR con fotos, descripciones y precios. Edita los platos y su disponibilidad desde el panel.",
									vista: (
										<div className="divide-y divide-slate-100">
											{[
												["Hamburguesa", "$8.900"],
												["Ceviche", "$10.700"],
												["Limonada", "$3.000"],
											].map(([plato, precio]) => (
												<div key={plato} className="flex items-center justify-between gap-2 py-1.5 font-semibold">
													<div>
														{plato}
														<p className="text-[11px] font-medium text-teal-700">Disponible</p>
													</div>
													{precio}
												</div>
											))}
										</div>
									),
								},
								{
									icono: ClipboardList,
									nombre: "Tablero de pedidos",
									detalle: "Consulta los pedidos agrupados por estado y actualízalos a medida que avanzan.",
									vista: (
										<div className="space-y-2">
											{[
												["Ceviche", "Recibido", "bg-slate-100 text-slate-700"],
												["Hamburguesa", "En preparación", "bg-amber-50 text-amber-800"],
												["Papas fritas", "Listo", "bg-teal-50 text-teal-800"],
											].map(([plato, estado, color]) => (
												<div key={plato} className="flex flex-wrap items-center justify-between gap-1 rounded-xl border border-slate-200 p-2">
													<span className="font-semibold">{plato}</span>
													<span className={`rounded-full px-2 py-1 text-[11px] font-medium ${color}`}>{estado}</span>
												</div>
											))}
										</div>
									),
								},
								{
									icono: ShieldCheck,
									nombre: "Roles y seguridad",
									detalle: "Asigna y cambia el rol de cada integrante del equipo según las tareas que realiza.",
									vista: (
										<dl className="divide-y divide-slate-100">
											<div className="py-1.5">
												<dt className="font-semibold">Admin</dt>
												<dd className="text-xs text-slate-600">Gestiona el local y su equipo.</dd>
											</div>
											<div className="py-1.5">
												<dt className="font-semibold">Operador</dt>
												<dd className="text-xs text-slate-600">Gestiona mesas y pedidos durante el servicio.</dd>
											</div>
											<div className="py-1.5">
												<dt className="font-semibold">Acceso a pedidos</dt>
												<dd className="text-xs text-slate-600">Consulta pedidos y actualiza su estado.</dd>
											</div>
										</dl>
									),
								},
							].map(({ icono: Icono, nombre, detalle, vista }) => (
								<article key={nombre} className="flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:row-span-2 md:grid md:grid-rows-subgrid">
									<div>
										<Icono className="text-teal-700" size={24} aria-hidden="true" />
										<h3 className="mt-4 text-xl font-bold tracking-tight">{nombre}</h3>
										<p className="mt-2 text-sm leading-relaxed text-slate-600">{detalle}</p>
									</div>
									<div className="border-t border-slate-100 pt-3 text-sm">{vista}</div>
								</article>
							))}
						</div>
					</div>
				</section>

				<section aria-labelledby="menu-qr-titulo" className={`${contenedor} grid items-center gap-8 py-14 sm:py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-10 xl:gap-14`}>
					<div>
						<h2 id="menu-qr-titulo" className={titulo}>
							Cuando la mesa quiere otra ronda
						</h2>
						<ul className="mt-7 space-y-5">
							<li className="flex items-start gap-3">
								<span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#def3ee] text-teal-800">
									<QrCode size={20} aria-hidden="true" />
								</span>
								<div>
									<p className="font-semibold">Los clientes pueden pedir en el momento</p>
									<p className="mt-1 leading-relaxed text-slate-600">
										Mientras el garzón atiende otras mesas, los clientes pueden escanear el QR y hacer su pedido desde el celular.
									</p>
								</div>
							</li>
							<li className="flex items-start gap-3">
								<span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#def3ee] text-teal-800">
									<ReceiptText size={20} aria-hidden="true" />
								</span>
								<div>
									<p className="font-semibold">El garzón también puede tomarlo</p>
									<p className="mt-1 leading-relaxed text-slate-600">
										Si alguien prefiere pedirle al garzón, él puede registrar el pedido desde el panel con el nombre de esa persona.
									</p>
								</div>
							</li>
						</ul>
					</div>
					<figure className="min-w-0 rounded-[28px] border border-teal-100 bg-[#f1faf7] p-4 sm:p-6">
						<Image
							{...menuQr}
							alt="Menú móvil de la Mesa 8. Ana tiene una hamburguesa y una limonada en su pedido por $11.900."
							sizes="(min-width: 640px) 280px, 75vw"
							className="mx-auto h-auto w-full max-w-[260px] rounded-[20px] border border-slate-200 shadow-sm sm:max-w-[280px]"
						/>
						<figcaption className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-sm text-slate-600">
							<span>Menú de SplitOrder</span>
							<a href={menuQr.src} className="font-semibold text-teal-700 underline underline-offset-4">
								Ampliar menú
							</a>
						</figcaption>
					</figure>
				</section>

				<section
					aria-labelledby="tablero-pedidos-titulo"
					className={`${contenedor} grid items-center gap-8 border-t border-slate-200 py-14 sm:py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-10 xl:gap-14`}
				>
					<div className="lg:col-start-2 lg:row-start-1">
						<h2 id="tablero-pedidos-titulo" className={titulo}>
							Cuando se juntan los pedidos en hora punta
						</h2>
						<ul className="mt-7 space-y-5">
							<li className="flex items-start gap-3">
								<span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#def3ee] text-teal-800">
									<CookingPot size={20} aria-hidden="true" />
								</span>
								<div>
									<p className="font-semibold">El equipo sabe qué queda pendiente</p>
									<p className="mt-1 leading-relaxed text-slate-600">De un vistazo, tu equipo ve qué acaba de entrar, qué se está preparando y qué puede llevar a la mesa.</p>
								</div>
							</li>
							<li className="flex items-start gap-3">
								<span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#def3ee] text-teal-800">
									<ClipboardList size={20} aria-hidden="true" />
								</span>
								<div>
									<p className="font-semibold">El pedido va a la persona indicada</p>
									<p className="mt-1 leading-relaxed text-slate-600">Las papas están listas. Antes de salir de cocina, el garzón ve que son para Diego, de la Mesa 8.</p>
								</div>
							</li>
						</ul>
					</div>
					<figure className="min-w-0 rounded-[28px] border border-slate-200 bg-[#f5f8fb] p-2 shadow-sm sm:p-3 lg:col-start-1 lg:row-start-1">
						<Image
							{...tableroPedidos}
							alt="Tablero de la Mesa 8 con el ceviche de Martín recibido, la hamburguesa de Ana en preparación y las papas de Diego listas."
							sizes="(min-width: 1380px) 730px, (min-width: 1024px) 55vw, 90vw"
							className="h-auto w-full rounded-[20px]"
						/>
						<figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-2 pt-3 pb-1 text-sm text-slate-600">
							<span>Tablero de SplitOrder</span>
							<a href={tableroPedidos.src} className="font-semibold text-teal-700 underline underline-offset-4">
								Ampliar tablero
							</a>
						</figcaption>
					</figure>
				</section>

				<section
					aria-labelledby="panel-mesa-titulo"
					className={`${contenedor} grid items-center gap-8 border-t border-slate-200 py-14 sm:py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-10 xl:gap-14`}
				>
					<div>
						<h2 id="panel-mesa-titulo" className={titulo}>
							Cuando todos quieren pagar por separado
						</h2>
						<ul className="mt-7 space-y-5">
							<li className="flex items-start gap-3">
								<span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#def3ee] text-teal-800">
									<ClipboardList size={20} aria-hidden="true" />
								</span>
								<div>
									<p className="font-semibold">Cada consumo se suma desde el pedido</p>
									<p className="mt-1 leading-relaxed text-slate-600">A medida que entra un pedido, lo que pidió cada persona queda registrado en su cuenta.</p>
								</div>
							</li>
							<li className="flex items-start gap-3">
								<span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#def3ee] text-teal-800">
									<ReceiptText size={20} aria-hidden="true" />
								</span>
								<div>
									<p className="font-semibold">Los montos están listos al cobrar</p>
									<p className="mt-1 leading-relaxed text-slate-600">En la Mesa 8, tu equipo ya sabe que a Ana le corresponden $11.900 y que el total de la mesa es $31.800.</p>
								</div>
							</li>
						</ul>
					</div>
					<figure className="min-w-0 rounded-[28px] border border-slate-200 bg-[#f5f8fb] p-2 shadow-sm sm:p-3">
						<Image
							{...panelMesa}
							alt="Detalle de la Mesa 8 con los pedidos de Ana, Diego y Martín, sus cuentas individuales y un total de $31.800."
							sizes="(min-width: 1380px) 730px, (min-width: 1024px) 55vw, 90vw"
							className="h-auto w-full rounded-[20px]"
						/>
						<figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-2 pt-3 pb-1 text-sm text-slate-600">
							<span>Panel de SplitOrder</span>
							<a href={panelMesa.src} className="font-semibold text-teal-700 underline underline-offset-4">
								Ampliar captura
							</a>
						</figcaption>
					</figure>
				</section>

				<div id="faq" aria-hidden="true" className="scroll-mt-6" />
				<section id="preguntas" className={`${contenedor} grid scroll-mt-6 items-start gap-10 py-16 sm:py-24 lg:grid-cols-[36%_1fr] lg:gap-20`}>
					<div>
						<h2 className={titulo}>Preguntas frecuentes</h2>
						<p className="mt-5 text-slate-600">
							¿Tienes otra duda?{" "}
							<a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-teal-700 underline underline-offset-4">
								Escríbenos
							</a>
						</p>
					</div>
					<div className="divide-y divide-slate-200 border-y border-slate-200">
						{preguntas.map(([pregunta, respuesta]) => (
							<details key={pregunta} className="group">
								<summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-lg font-semibold tracking-tight hover:text-teal-700 [&::-webkit-details-marker]:hidden">
									{pregunta} <ChevronDown aria-hidden="true" className="shrink-0 text-teal-700 group-open:rotate-180 motion-safe:transition-transform" size={20} />
								</summary>
								<p className="max-w-prose pb-6 leading-relaxed text-slate-600">{respuesta}</p>
							</details>
						))}
					</div>
				</section>

				<section id="contacto" className={`${contenedor} mb-8 rounded-[28px] border border-teal-100 bg-[#f1faf7] px-5 py-14 text-center sm:mb-12 sm:px-10 sm:py-20`}>
					<h2 className={titulo}>¿Listo para tu próxima mesa?</h2>
					<p className="mx-auto mt-5 max-w-lg text-lg text-slate-600">Crea tu cuenta, carga el menú y genera los QR de tus mesas.</p>
					<a href={APP_REGISTER_URL} data-analytics-event="cta_demo_click" className={`${boton} mt-8`}>
						Crear cuenta <ArrowRight size={19} aria-hidden="true" />
					</a>
				</section>
			</main>

			<footer className={`${contenedor} flex flex-wrap items-center justify-between gap-5 py-8 text-sm text-slate-600`}>
				<a href="#inicio" className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900">
					<Image src="/favicon.ico" width={28} height={27} alt="" unoptimized /> SplitOrder
				</a>
				<a href={APP_LOGIN_URL} className="font-semibold hover:text-teal-700">
					Iniciar sesión
				</a>
				<a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-teal-700">
					{SUPPORT_EMAIL}
				</a>
			</footer>
		</div>
	);
}
