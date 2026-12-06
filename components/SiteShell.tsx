import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export function SiteShell({
  children,
  overlay = false,
  classic = false,
  about = false,
}: {
  children: React.ReactNode;
  overlay?: boolean;
  classic?: boolean;
  about?: boolean;
}) {
  const shell = [
    "flex min-h-screen flex-col",
    classic ? "shell shell--classic" : "",
    about ? "shell--about" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={shell}>
      <SiteHeader overlay={overlay} classic={classic} showNav={!about} />
      {children}
      {about ? null : <SiteFooter />}
    </div>
  );
}
