import type { Metadata } from "next";
import { ClassicEnd, ClassicSide } from "@/components/ClassicInner";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = { title: "About Us" };

const CROPS = [
  { src: "/images/brand/circle-0.png", alt: "Tomatoes" },
  { src: "/images/brand/circle-crate.png", alt: "Tomatoes in CASA boxes" },
  { src: "/images/brand/circle-loose.png", alt: "Loose tomatoes" },
  { src: "/images/brand/circle-3.png", alt: "Capsicums" },
  { src: "/images/brand/circle-4.png", alt: "Courgettes" },
  { src: "/images/brand/circle-5.png", alt: "Onions" },
];

export default function AboutPage() {
  return (
    <SiteShell classic about>
      <main id="main" className="about-page">
        <div className="about-banner">
          <img
            src="/images/brand/about-banner.jpg"
            alt="Welcome to CASA, the House of Quality"
          />
        </div>

        <h1>About CASA Frutas</h1>

        <div className="about-layout">
          <ClassicSide current="/about" />

          <article className="about-story">
            <img
              src="/images/gallery/about-boxes.jpg"
              alt="CASA tomato boxes and a mesh bag of tomatoes"
            />
            <div className="about-copy">
              <p>
                Founded with a vision to connect rich agricultural origins with
                demanding UK markets, Casa Frutas Ltd brings over 12 years of
                specialised experience in importing between Morocco, Spain and
                the UK. We manage every step of the supply chain with precision,
                ensuring that quality, timing, and compliance are never
                compromised.
              </p>
              <p>
                <strong>What do we do?</strong> Well, mainly tomatoes, onions,
                capsicums and about everything in fresh produce.
              </p>
              <p>We grow, grade, pack and export it.</p>
              <p>
                We work intensively with our partner day in, day out. We have
                built up an extensive network who provide us with a refreshingly
                wide range of greenhouse and outdoor fruit and vegetable crops.
              </p>
              <p>
                We aim to be the most reliable partner to our customers all year
                round.
              </p>
              <p>
                So we have a production of over 300 hectares dedicated to
                tomatoes, capsicums and courgettes.
              </p>
              <p>
                More than 40,000 tonnes of fruits and vegetables produced each
                year.
              </p>
              <p>
                Today, we proudly serve more than 250 customers across the UK,
                365 days a year.
              </p>
            </div>
          </article>
        </div>

        <ul className="about-crops">
          {CROPS.map((crop) => (
            <li key={crop.src}>
              <img src={crop.src} alt={crop.alt} />
            </li>
          ))}
        </ul>

        <ClassicEnd />
      </main>
    </SiteShell>
  );
}
