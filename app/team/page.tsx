import type { Metadata } from "next";
import { ClassicEnd, ClassicSide } from "@/components/ClassicInner";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = { title: "Team" };

const BOARD = [
  {
    name: "Nebi Inanmis",
    role: "Procurement and Marketing",
    src: "/images/brand/team-nebi.jpg",
  },
  {
    name: "Mounir Aarab",
    role: "Business sales executive",
    src: "/images/brand/team-mounir.jpg",
  },
  {
    name: "Jose Rafael",
    role: "Logistics and distribution",
    src: "/images/brand/team-jose.jpg",
  },
];

export default function TeamPage() {
  return (
    <SiteShell classic about>
      <main id="main" className="about-page">
        <div className="about-banner">
          <img
            src="/images/brand/team-banner.jpg?v=native"
            alt="Casa Frutas team in the office, at the welcome wall, and in the warehouse"
          />
        </div>

        <h1>Meet the Board</h1>

        <div className="about-layout">
          <ClassicSide current="/team" />

          <article className="about-story team-story">
            <img
              className="team-director"
              src="/images/brand/team-director.jpg"
              alt="Othmane Ennaboulsi, Director"
            />
            <div className="team-copy">
              <p>
                Behind Casa Frutas Ltd is a dedicated team of logistics experts,
                trade specialists, and fresh produce professionals who bridge
                the gap between Morocco, Spain and the UK every single day.
                With nearly two decades of hands-on experience in cross-border
                import, our team understands every link in the supply chain,
                from crop timelines at origin to customs clearance and final
                distribution.
              </p>
              <ul className="team-board">
                {BOARD.map((person) => (
                  <li key={person.name}>
                    <img src={person.src} alt="" />
                    <strong>{person.name}</strong>
                    <span>{person.role}</span>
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
