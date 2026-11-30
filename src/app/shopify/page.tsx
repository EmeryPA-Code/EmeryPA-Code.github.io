import Header from '@/components/shopify/Header';
import FloatingNav from '@/components/shopify/FloatingNav';
import Footer from '@/components/shopify/Footer';
import { JsonLd, landingSchema } from '@/components/shopify/JsonLd';
import {
  Hero,
  TrustBar,
  Problems,
  Services,
  Portfolio,
  Difference,
  Process,
  Engagement,
  LeadSection,
  Faq,
  Resources,
  FinalCta,
} from '@/components/shopify/Landing';

export default function ShopifyPage() {
  return (
    <div className="shopify-landing font-sans text-[#F5F5F3]">
      <Header />
      <FloatingNav />
      <main id="contenido">
        <Hero />
        <TrustBar />
        <Problems />
        <Services />
        <Portfolio />
        <Difference />
        <Process />
        <Engagement />
        <LeadSection />
        <Faq />
        <Resources />
        <FinalCta />
      </main>
      <Footer />
      <JsonLd data={landingSchema()} />
    </div>
  );
}
