import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, FAVICON_URL, KEYWORDS, LOCALE, OG_IMAGE_URL, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: DEFAULT_TITLE,
		template: `%s | ${SITE_NAME}`,
	},
	description: DEFAULT_DESCRIPTION,
	keywords: KEYWORDS,
	applicationName: SITE_NAME,
	category: "Restaurant SaaS",
	alternates: {
		canonical: "/",
		languages: {
			"es-CL": "/",
		},
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-image-preview": "large",
			"max-snippet": -1,
			"max-video-preview": -1,
		},
	},
	openGraph: {
		type: "website",
		locale: LOCALE,
		url: SITE_URL,
		siteName: SITE_NAME,
		title: DEFAULT_TITLE,
		description: DEFAULT_DESCRIPTION,
		images: [
			{
				url: FAVICON_URL,
				width: 256,
				height: 245,
				alt: "SplitOrder dashboard para restaurantes",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: DEFAULT_TITLE,
		description: DEFAULT_DESCRIPTION,
		images: [OG_IMAGE_URL],
	},
	icons: {
		icon: [{ url: FAVICON_URL }],
		shortcut: [FAVICON_URL],
		apple: [{ url: FAVICON_URL }],
	},
	other: {
		"og:image:secure_url": OG_IMAGE_URL,
		"og:image:type": "image/png",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="es-CL" className="scroll-smooth">
			<body className={`${inter.variable} font-sans antialiased`}>{children}</body>
		</html>
	);
}
