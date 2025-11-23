import { ArrowUpRight, Github } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section className="space-y-8">
      <Helmet>
        <title>Projets — Chaibi Rachid</title>
        <meta
          name="description"
          content="Sélection de projets en IA, web, mobile et cloud livrés par Chaibi Rachid."
        />
      </Helmet>

      <div className="space-y-3">
        
        <h2 className="text-3xl font-semibold">Projets réalisés</h2>
        <p className="text-muted-foreground">
          Solutions livrées dans des contextes académiques, freelances..
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="flex flex-col rounded-3xl border border-border/60 bg-card/70 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {project.period ?? "Continu"}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.slice(0, 3).map((tag) => (
                  <Badge
                    key={`${project.title}-${tag}`}
                    variant="outline"
                    className="text-xs"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <h3 className="mt-4 text-xl font-semibold">{project.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {project.summary}
            </p>

           

            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              {project.link && (
                <Button asChild variant="outline">
                  <a href={project.link} target="_blank" rel="noreferrer">
                    Voir la démo <ArrowUpRight className="size-4" />
                  </a>
                </Button>
              )}

              {project.repo && (
                <Button asChild variant="ghost">
                  <a href={project.repo} target="_blank" rel="noreferrer">
                    Code source <Github className="size-4" />
                  </a>
                </Button>
              )}

             
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}