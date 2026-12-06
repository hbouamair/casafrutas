import type { Metadata } from "next";
import { ClassicEnd, ClassicSide } from "@/components/ClassicInner";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = { title: "Products" };

export default function ProductsPage() {
  return (
    <SiteShell classic about>
      <main id="main" className="about-page">
        <div className="about-banner">
          <img
            src="/images/brand/products-banner.jpg?v=native"
            alt="RELAX and CASA boxes of fresh produce"
          />
        </div>

        <h1>Our Products</h1>

        <div className="about-layout">
          <ClassicSide current="/products" />

          <article className="about-story products-story">
            <img
              src="/images/gallery/products-collage.jpg"
              alt="RELAX, CASA and ELEFANT boxes of onions, tomatoes and oranges"
            />
            <img
              className="products-cycle"
              src="/images/brand/products-cycle.jpg"
              alt="Seasonal calendar for tomatoes, onions, peppers, citrus and melon"
              style={{ width: "min(500px, 100%)", maxWidth: "500px" }}
            />
          </article>
        </div>

        <ClassicEnd />
      </main>
    </SiteShell>
  );
}
