import Link from "next/link";
import { SocialIcons } from "@/components/SocialIcons";

export const CLASSIC_SIDE = [
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/team", label: "Team" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
  { href: "/join-us", label: "Join Us" },
] as const;

export function ClassicSide({ current }: { current: string }) {
  return (
    <nav className="about-side" aria-label="Pages">
      <span className="about-side__bar" aria-hidden="true" />
      <div className="about-side__links">
        {CLASSIC_SIDE.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={item.href === current ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function ClassicEnd() {
  return (
    <footer className="about-end">
      <svg className="about-end__art" viewBox="0 0 1024 73" aria-hidden="true">
        <path
          fill="#bfc1be"
          d="M0 10 L4 8 L8 6 L12 6 L16 6 L20 6 L24 6 L28 6 L32 6 L36 6 L40 6 L44 6 L48 7 L52 8 L56 8 L60 8 L64 11 L68 8 L72 8 L76 7 L80 9 L84 6 L88 8 L92 6 L96 6 L100 7 L104 16 L108 18 L112 23 L116 38 L120 34 L124 35 L128 32 L132 32 L136 27 L140 27 L144 25 L148 26 L152 27 L156 25 L160 21 L164 23 L168 29 L172 27 L176 28 L180 30 L184 28 L188 13 L192 35 L196 34 L200 31 L204 29 L208 27 L212 26 L216 25 L220 24 L224 23 L228 21 L232 21 L236 19 L240 20 L244 23 L248 22 L252 21 L256 21 L260 21 L264 19 L268 17 L272 15 L276 15 L280 11 L284 13 L288 9 L292 6 L296 6 L300 6 L304 6 L308 6 L312 6 L316 6 L320 6 L324 6 L328 6 L332 9 L336 10 L340 13 L344 12 L348 16 L352 14 L356 14 L360 15 L364 12 L368 12 L372 11 L376 16 L380 14 L384 15 L388 21 L392 19 L396 16 L400 14 L404 12 L408 9 L412 7 L416 6 L420 6 L424 6 L428 8 L432 6 L436 9 L440 7 L444 7 L448 6 L452 6 L456 9 L460 6 L464 15 L468 14 L472 11 L476 9 L480 6 L484 6 L488 6 L492 8 L496 6 L500 6 L504 6 L508 8 L512 8 L516 8 L520 8 L524 9 L528 10 L532 12 L536 13 L540 10 L544 16 L548 17 L552 20 L556 24 L560 30 L564 30 L568 29 L572 31 L576 32 L580 32 L584 26 L588 32 L592 29 L596 29 L600 27 L604 28 L608 29 L612 28 L616 31 L620 25 L624 25 L628 43 L632 45 L636 44 L640 31 L644 31 L648 49 L652 40 L656 37 L660 36 L664 40 L668 41 L672 41 L676 37 L680 36 L684 37 L688 33 L692 28 L696 28 L700 35 L704 28 L708 34 L712 36 L716 34 L720 37 L724 30 L728 33 L732 28 L736 29 L740 30 L744 29 L748 28 L752 26 L756 24 L760 23 L764 24 L768 22 L772 20 L776 19 L780 16 L784 16 L788 19 L792 19 L796 18 L800 16 L804 14 L808 17 L812 20 L816 17 L820 18 L824 25 L828 27 L832 26 L836 27 L840 28 L844 26 L848 24 L852 22 L856 22 L860 21 L864 27 L868 32 L872 32 L876 32 L880 36 L884 42 L888 30 L892 30 L896 39 L900 33 L904 36 L908 34 L912 33 L916 32 L920 36 L924 33 L928 34 L932 33 L936 32 L940 32 L944 32 L948 30 L952 26 L956 24 L960 22 L964 19 L968 17 L972 14 L976 12 L980 10 L984 8 L988 6 L992 6 L996 6 L1000 6 L1004 7 L1008 15 L1012 13 L1016 11 L1020 11 L1024 11 L1024 73 L0 73 Z"
        />
      </svg>
      <span className="about-end__mark" aria-hidden="true" />
      <div className="about-end__social">
        <SocialIcons />
      </div>
    </footer>
  );
}
