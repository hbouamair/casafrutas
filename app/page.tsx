import { SiteShell } from "@/components/SiteShell";

export default function HomePage() {
  return (
    <SiteShell classic>
      <main id="main">
        <section className="welcome" aria-label="Welcome to Casa Frutas">
          <img
            className="welcome-photo"
            src="/images/hero-farm-1.jpg"
            alt="Crop rows running to the horizon under a clear sky"
          />
          <h1 className="welcome-lockup">
            <img
              src="/images/brand/logo-welcome.png"
              alt="Welcome to CASA, House of Quality"
            />
          </h1>
          <a className="welcome-scroll" href="#certificates">
            <span className="sr-only">Our certificates</span>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path
                d="M6 9l6 6 6-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <img
            className="welcome-tear"
            src="/images/brand/footer-tear-alt.png"
            alt=""
          />
        </section>

        <section className="trust trust--home" id="certificates">
          <img
            src="/images/brand/certificates-row.png"
            alt="Our certificates: GLOBALG.A.P., GLOBALG.A.P. GRASP, ICS, Sedex and BRCGS Food Safety"
          />
        </section>
      </main>
    </SiteShell>
  );
}
