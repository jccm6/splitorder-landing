import * as React from "react";

type Props = {
	phone?: string;
	message?: string;
};

export function WhatsAppButton({ phone, message }: Props) {
	const number = phone ?? process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "56912345678";
	const text = encodeURIComponent(message ?? "Hola! Me interesa SplitOrder, ¿pueden ayudarme?");
	const href = `https://wa.me/${number}?text=${text}`;

	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			aria-label="Abrir WhatsApp"
			className="fixed bottom-6 right-6 z-50 flex items-center justify-center h-14 w-14 rounded-full bg-[#25D366] shadow-lg hover:scale-105 transition-transform"
		>
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="h-7 w-7" aria-hidden>
				<path d="M20.52 3.48A11.88 11.88 0 0012 0C5.37 0 .18 4.96.03 11.42a11.9 11.9 0 002.23 6.2L0 24l6.6-2.18a11.86 11.86 0 005.4 1.32h.01c6.63 0 11.82-4.96 11.97-11.42a11.88 11.88 0 00-3.49-8.24zM12 21.45c-1.72 0-3.4-.46-4.86-1.33l-.35-.2-3.93 1.3 1.32-3.82-.23-.4A8.47 8.47 0 013.5 11.42c.15-4.64 4.12-8.4 8.5-8.4 2.27 0 4.4.88 6 2.48a8.37 8.37 0 012.47 6c-.15 4.64-4.12 8.41-8.49 8.41z" />
				<path d="M17.66 14.1c-.28-.14-1.66-.82-1.92-.92-.26-.1-.45-.14-.64.14-.18.28-.69.92-.85 1.12-.15.2-.3.22-.56.07-.27-.15-1.14-.42-2.17-1.34-.8-.71-1.34-1.58-1.5-1.85-.16-.28-.02-.43.12-.57.12-.12.27-.3.4-.45.13-.14.18-.24.28-.4.09-.15.05-.29-.02-.43-.07-.14-.64-1.54-.88-2.1-.23-.55-.47-.48-.64-.49-.17-.01-.36-.01-.55-.01-.18 0-.46.07-.7.33-.24.26-.91.89-.91 2.18 0 1.28.93 2.52 1.06 2.7.13.18 1.83 2.92 4.45 3.98 2.63 1.06 2.63.71 3.1.66.48-.05 1.56-.64 1.78-1.26.22-.62.22-1.15.15-1.26-.07-.11-.25-.18-.53-.31z" />
			</svg>
		</a>
	);
}

export default WhatsAppButton;
