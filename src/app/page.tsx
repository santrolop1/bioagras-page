import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileWhatsAppBar } from "@/components/MobileWhatsAppBar";
import { About } from "@/components/sections/About";
import { Benefits } from "@/components/sections/Benefits";
import { Clients } from "@/components/sections/Clients";
import { Contact } from "@/components/sections/Contact";
import { Coverage } from "@/components/sections/Coverage";
import { Faq } from "@/components/sections/Faq";
import { FinalDisposal } from "@/components/sections/FinalDisposal";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { KeyFacts } from "@/components/sections/KeyFacts";
import { FAQS, MUNICIPALITIES, PHONES, SITE_URL, whatsappUrl } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#organizacion`,
      name: "BIOAGRAS",
      url: SITE_URL,
      image: `${SITE_URL}/images/bioagras-personaje.png`,
      description:
        "Recolección de aceite de cocina usado para establecimientos en Bucaramanga y su Área Metropolitana.",
      telephone: PHONES.map((p) => p.tel),
      areaServed: MUNICIPALITIES.map((name) => ({ "@type": "City", name })),
      contactPoint: {
        "@type": "ContactPoint",
        telephone: PHONES[0].tel,
        contactType: "customer service",
        availableLanguage: "es",
        url: whatsappUrl(),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido" className="flex-1">
        <Hero />
        <Benefits />
        <About />
        <Clients />
        <HowItWorks />
        <Coverage />
        <KeyFacts />
        <FinalDisposal />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileWhatsAppBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
