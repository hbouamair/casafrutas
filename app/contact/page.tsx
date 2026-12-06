import type { Metadata } from "next";
import { ClassicEnd, ClassicSide } from "@/components/ClassicInner";
import { ContactForm } from "@/components/ContactForm";
import { SiteShell } from "@/components/SiteShell";
import { COMPANY } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(COMPANY.mapQuery)}&z=14&output=embed`;

  return (
    <SiteShell classic about>
      <main id="main" className="about-page">
        <div className="about-banner">
          <img
            src="/images/brand/contact-banner.jpg?v=native"
            alt="CASA at New Spitalfields Market, Allen House, City of London"
          />
        </div>

        <h1>Contact Us</h1>

        <div className="about-layout">
          <ClassicSide current="/contact" />

          <section className="contact-board" aria-label="Contact Casa Frutas">
            <iframe title="Casa Frutas on Google Maps" src={mapSrc} loading="lazy" />
            <ContactForm classic />
            <img
              className="contact-stamp"
              src="/images/brand/contact-stamp.png"
              alt="CASA"
            />
            <address className="contact-details">
              <strong>{COMPANY.legalName}</strong>
              <p>
                {COMPANY.addressLines[0]}
                <br />
                {COMPANY.addressLines[1]} {COMPANY.addressLines[2]}
              </p>
              <p className="contact-lines">
                Tel: <a href="tel:+442085566919">{COMPANY.phone}</a>
                <br />
                Fax: {COMPANY.fax}
                <br />
                Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </p>
            </address>
          </section>
        </div>

        <ClassicEnd />
      </main>
    </SiteShell>
  );
}
