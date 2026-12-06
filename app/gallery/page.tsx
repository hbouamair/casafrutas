import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageMast } from "@/components/PageMast";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <SiteShell classic>
      <main id="main">
        <PageMast
          title="The floor."
          lede="Source, pack, and the people who move it. Open any frame."
          image="/images/gallery/casa-warehouse.jpg"
          imageAlt="CASA boxes stacked in the warehouse"
        />

        <section className="manifesto" aria-label="Gallery note">
          <p>Frames from the greenhouse, the packhouse and the market floor.</p>
        </section>

        <section className="gallery-floor">
          <GalleryGrid />
        </section>
      </main>
    </SiteShell>
  );
}
