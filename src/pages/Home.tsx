import { ArrowUpRight, Download, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import portrait from "../assets/me.jpg";
import { profile } from "../data/profile";



export default function Home() {
  return (
    <section className="space-y-12">
      <Helmet>
        <title>{profile.name} — Portfolio</title>
        <meta
          name="description"
          content="Portfolio • IA, SIG, DevOps, Android et développement full stack."
        />
      </Helmet>

      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
            Disponible pour missions • {profile.location}
          </div>
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
              {profile.role}
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              {profile.name}
            </h1>
            <p className="text-lg text-muted-foreground">{profile.headline}</p>
          </div>


          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/projects">
                Voir les projets <ArrowUpRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/contact">
                Me contacter <Mail className="size-4" />
              </Link>
            </Button>
            {profile.resumeUrl && (
              <Button asChild variant="ghost" size="lg">
                <a href={profile.resumeUrl}>
                  Télécharger le CV <Download className="size-4" />
                </a>
              </Button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {profile.focusAreas?.map((area) => (
              <Badge
                key={area}
                variant="secondary"
                className="border border-border/80 text-sm"
              >
                {area}
              </Badge>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-card shadow-xl shadow-primary/5">
            <img
              src={portrait}
              alt={`Portrait de ${profile.name}`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-background/90 p-4 text-sm font-medium shadow-lg backdrop-blur">
              <div className="flex items-center justify-between">
                <span>{profile.location}</span>
                <span className="text-muted-foreground">{profile.email}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="rounded-2xl border border-border/60 p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Expertise
          </p>
          <p className="mt-3 text-base text-muted-foreground">
            Architecture modulaire, qualité logicielle, automatisation et data
            pipelines de bout en bout.
          </p>
        </div>
        <div className="rounded-2xl border border-border/60 p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Stack clé
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-sm text-muted-foreground">
            {profile.skills.slice(0, 8).map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-border/80 px-3 py-1 text-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-border/60 p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Disponibilité
          </p>
          <p className="mt-3 text-base text-muted-foreground">
            {profile.availability}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Missions remote ou hybrides avec interventions ponctuelles sur site.
          </p>
        </div>
      </div>
    </section>
  );
}