import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { BentoFeatures } from "@/components/landing/bento-features";
import { Testimonials } from "@/components/landing/testimonials";
import { Pricing } from "@/components/landing/pricing";
import { FAQ } from "@/components/landing/faq";
import { CTAFinal } from "@/components/landing/cta-final";
import { Footer } from "@/components/landing/footer";
import { WhatsAppButton } from "@/components/landing/whatsapp-button";
import { FAQ_ITEMS } from "@/lib/faq";
import { APP_LOGIN_URL, DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL, SUPPORT_EMAIL } from "@/lib/seo";

const organizationSchema = {
	"@context": "https://schema.org",
	"@type": "Organization",
	name: SITE_NAME,
	url: SITE_URL,
	logo: `${SITE_URL}/favicon.ico`,
	sameAs: [APP_LOGIN_URL],
	contactPoint: [
		{
			"@type": "ContactPoint",
			contactType: "customer support",
			email: SUPPORT_EMAIL,
			availableLanguage: ["Spanish"],
			areaServed: "CL",
		},
	],
};

const softwareApplicationSchema = {
	"@context": "https://schema.org",
	"@type": "SoftwareApplication",
	name: SITE_NAME,
	description: DEFAULT_DESCRIPTION,
	applicationCategory: "BusinessApplication",
	operatingSystem: "Web",
	offers: {
		"@type": "Offer",
		price: "0",
		priceCurrency: "CLP",
	},
	provider: {
		"@type": "Organization",
		name: SITE_NAME,
		url: SITE_URL,
	},
	url: SITE_URL,
};

const websiteSchema = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	name: SITE_NAME,
	url: SITE_URL,
	inLanguage: "es-CL",
	description: DEFAULT_DESCRIPTION,
};

const faqSchema = {
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: FAQ_ITEMS.map((item) => ({
		"@type": "Question",
		name: item.question,
		acceptedAnswer: {
			"@type": "Answer",
			text: item.answer,
		},
	})),
};

export default function Home() {
	return (
		<div className="min-h-screen">
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(softwareApplicationSchema),
				}}
			/>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

			<Header />
			<Hero />
			<HowItWorks />
			<BentoFeatures />
			{/* <Testimonials /> */}
			{/* <Pricing /> */}
			<FAQ />
			<CTAFinal />
			<Footer />
			{/* <WhatsAppButton /> */}
		</div>
	);
}
