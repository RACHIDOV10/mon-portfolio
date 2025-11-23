import { Mail, MapPin, UserRound } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Button } from "../components/ui/button";
import { profile } from "../data/profile";

export default function Contact() {
  return (
    <section className="space-y-10">
      <Helmet>
        <title>Contact — Chaibi Rachid</title>
        <meta
          name="description"
          content="Discutons de votre prochain projet IA, cloud ou mobile."
        />
      </Helmet>

      <div className="space-y-3 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
          Contact
        </p>
        <h2 className="text-4xl font-semibold">Travaillons ensemble</h2>
        <p className="text-muted-foreground">
          Retrouvez ici toutes mes coordonnées et liens professionnels.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-1">
        <div className="space-y-6 rounded-3xl border border-border/60 bg-card/80 p-6 shadow-sm">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Coordonnées
            </p>
            <h3 className="text-xl font-semibold mt-2">{profile.name}</h3>
            <p className="text-sm text-muted-foreground">{profile.role}</p>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <Mail className="size-4 text-primary" />
              <a
                href={`mailto:${profile.email}`}
                className="text-foreground underline-offset-4 hover:underline"
              >
                {profile.email}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="size-4 text-primary" />
              <span className="text-muted-foreground">{profile.location}</span>
            </div>
            <div className="flex items-center gap-3">
              <UserRound className="size-4 text-primary" />
              <span className="text-muted-foreground">
                {profile.availability}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Réseaux
            </p>
            <div className="flex flex-wrap gap-3">
              {profile.socials.map((social) => (
                <Button key={social.label} asChild variant="outline" size="sm">
                  <a href={social.href} target="_blank" rel="noreferrer">
                    {social.label}
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
