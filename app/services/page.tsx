import type { Metadata } from "next";
import { ClassicEnd, ClassicSide } from "@/components/ClassicInner";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = { title: "Services" };

const SECTIONS = [
  {
    title: "Quality You Can Trust",
    text: "At Casa Frutas, quality is at the heart of everything we do. We work closely with trusted growers and suppliers to ensure every product meets the highest standards before it reaches our customers.",
  },
  {
    title: "Reliable Supply Chain",
    text: "From sourcing to delivery, we provide a dependable and efficient service. By working with long-term partners and carefully managing every stage of the supply chain, we ensure consistent quality and reliable availability throughout the season.",
  },
  {
    title: "Fast & Flexible Logistics",
    text: "Our experienced logistics team works with trusted transport partners to deliver fresh produce quickly and efficiently across the UK. We pride ourselves on reliable deliveries, flexibility, and outstanding customer service.",
  },
  {
    title: "Long-Term Partnerships",
    text: "We believe in building lasting relationships based on trust, transparency, and mutual success. Whether you're a grower or a customer, we are committed to providing a professional and dependable service tailored to your needs.",
  },
];

export default function ServicesPage() {
  return (
    <SiteShell classic about>
      <main id="main" className="about-page">
        <div className="about-banner">
          <img
            src="/images/brand/services-banner.jpg?v=native"
            alt="Casa Frutas in the field, on the road, and in the warehouse"
          />
        </div>

        <h1>Our Services</h1>

        <div className="about-layout">
          <ClassicSide current="/services" />

          <article className="about-story services-story">
            <img
              src="/images/gallery/services-collage.jpg"
              alt="CASA teams checking tomatoes in the greenhouse and packing boxes"
            />
            <div>
              <div className="services-copy">
                {SECTIONS.map((section) => (
                  <section key={section.title}>
                    <h2>{section.title}</h2>
                    <p>{section.text}</p>
                  </section>
                ))}
              </div>
              <img
                className="services-certs"
                src="/images/brand/certificates-row.png"
                alt="GLOBALG.A.P., GLOBALG.A.P. GRASP, ICS, Sedex and BRCGS Food Safety"
              />
            </div>
          </article>
        </div>

        <ClassicEnd />
      </main>
    </SiteShell>
  );
}
