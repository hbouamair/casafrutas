import type { Metadata } from "next";
import Link from "next/link";
import { ClassicEnd, ClassicSide } from "@/components/ClassicInner";
import { SiteShell } from "@/components/SiteShell";
import { COMPANY } from "@/lib/site";

export const metadata: Metadata = { title: "Join Us" };

const ROLES = [
  { title: "Business Sales Executive", icon: "sales" },
  { title: "Forklift Driver", icon: "forklift" },
  { title: "Quality & Stock Controller", icon: "quality" },
] as const;

function RoleIcon({ icon }: { icon: (typeof ROLES)[number]["icon"] }) {
  if (icon === "sales") {
    return (
      <svg viewBox="0 0 46 46" aria-hidden="true">
        <circle cx="23" cy="23" r="23" fill="#6d28d0" />
        <circle cx="23" cy="16" r="5" fill="#fff" />
        <path
          fill="#fff"
          d="M14 33.5c1.2-5 4.4-7.5 9-7.5s7.8 2.5 9 7.5v1.2H14v-1.2z"
        />
        <path fill="#6d28d0" d="M21.2 22.2h3.6l-.6 4.2h-2.4l-.6-4.2z" />
      </svg>
    );
  }

  if (icon === "forklift") {
    return (
      <svg viewBox="0 0 46 46" aria-hidden="true">
        <circle cx="23" cy="23" r="23" fill="#6d28d0" />
        <path
          fill="#fff"
          d="M14 28h8.5V21H19v-3.2h-2V21h-3V28zm8.5-1.4h1.8V18.2h1.7v-2h1.6V28h-5.1v-1.4z"
        />
        <path fill="#fff" d="M27.6 17.6h6.2v1.5h-6.2zm0 2.8h6.2v1.5h-6.2z" />
        <circle cx="17.2" cy="30.4" r="1.8" fill="#6d28d0" stroke="#fff" strokeWidth="1.3" />
        <circle cx="23.4" cy="30.4" r="1.8" fill="#6d28d0" stroke="#fff" strokeWidth="1.3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 46 46" aria-hidden="true">
      <circle cx="23" cy="23" r="23" fill="#6d28d0" />
      <circle cx="23" cy="23" r="9" fill="none" stroke="#fff" strokeWidth="2.4" />
      <path
        fill="none"
        stroke="#fff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M18.6 23.2l2.8 2.8 6.2-6.4"
      />
    </svg>
  );
}

export default function JoinUsPage() {
  return (
    <SiteShell classic about>
      <main id="main" className="about-page">
        <div className="about-banner">
          <img
            src="/images/brand/join-banner.jpg?v=native"
            alt="Casa Frutas team in the office and with fresh produce"
          />
        </div>

        <h1>Join Our team</h1>

        <div className="about-layout">
          <ClassicSide current="/join-us" />

          <article className="about-story join-story">
            <img
              src="/images/brand/join-collage.jpg"
              alt="ELEFANT onion boxes, the Casa Frutas team, and packed tomatoes"
            />
            <div className="join-copy">
              <p>
                At <Link href="/">Casa Frutas</Link>, we believe our people are
                at the heart of our success. We are committed to supporting
                career development and creating opportunities for our team to
                learn, grow, and progress within the fresh produce industry.
                Through training, mentoring, and hands-on experience, we help
                our employees develop their skills and build rewarding careers.
                We aim to create the right environment where everyone can
                contribute, thrive, and grow with <Link href="/">Casa Frutas</Link>.
              </p>
              <p className="join-hiring">We are Hiring :</p>
              <ul className="join-roles">
                {ROLES.map((role) => (
                  <li key={role.title}>
                    <a href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(role.title)}`}>
                      <RoleIcon icon={role.icon} />
                      {role.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        <ClassicEnd />
      </main>
    </SiteShell>
  );
}
