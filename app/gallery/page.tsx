import type { Metadata } from "next";
import { ClassicEnd, ClassicSide } from "@/components/ClassicInner";
import { GalleryFrame } from "@/components/GalleryFrame";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <SiteShell classic about>
      <main id="main" className="about-page">
        <div className="about-banner">
          <img
            src="/images/brand/services-banner.jpg?v=native"
            alt="Casa Frutas in the field, on the road, and in the warehouse"
          />
        </div>

        <h1>Our Gallery</h1>

        <div className="about-layout">
          <ClassicSide current="/gallery" />

          <article className="about-story gallery-intro">
            <div className="gallery-card">
              <h2>Explore Our Gallery</h2>
              <p>
                Take a look behind the scenes at Casa Frutas. Our gallery
                showcases the quality of our fresh produce, our trusted growers,
                modern logistics, and the dedicated team that works every day to
                deliver premium fruit and vegetables to customers across the UK.
              </p>
            </div>
            <GalleryFrame />
          </article>
        </div>

        <ClassicEnd />
      </main>
    </SiteShell>
  );
}
