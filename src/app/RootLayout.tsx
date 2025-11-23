import { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";
import { Button } from "../components/ui/button";
import { profile } from "../data/profile";
import { cn } from "../lib/utils";

const navLinks = [
  { path: "/projects", label: "Projets" },
  { path: "/experience", label: "Expérience" },
  { path: "/education", label: "Formations" },
  { path: "/certifications", label: "Certifications" },
  { path: "/contact", label: "Contact" },
];

export default function RootLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderLink = (path: string, label: string) => (
    <NavLink
      key={path}
      to={path}
      className={({ isActive }) =>
        cn(
          "rounded-full px-3 py-1.5 text-sm font-medium transition",
          isActive
            ? "bg-foreground text-background"
            : "text-muted-foreground hover:text-foreground"
        )
      }
      onClick={() => setMobileOpen(false)}
    >
      {label}
    </NavLink>
  );

  return (
    <div className="min-h-dvh bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.12),_transparent_55%)]">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <NavLink to="/" className="text-lg font-semibold tracking-tight">
            Chaibi • Portfolio
          </NavLink>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map(({ path, label }) => renderLink(path, label))}
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <Button
              size="icon"
              variant="ghost"
              aria-label="Ouvrir le menu"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </nav>

        {mobileOpen && (
          <div className="border-t border-border/60 bg-background/95 px-4 py-3 md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map(({ path, label }) => renderLink(path, label))}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <Outlet />
      </main>

      <footer className="border-t border-border/60 bg-background/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} • {profile.name}</p>
          <div className="flex flex-wrap items-center gap-4">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-foreground transition hover:text-primary"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}