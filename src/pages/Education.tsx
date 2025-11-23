import { GraduationCap } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { education } from "./../data/education";

function fmt(s?: string) {
  if (!s) return "Présent";
  const [y, m] = s.split("-");
  return `${m}/${y}`;
}

export default function EducationPage() {
  return (
    <section className="space-y-8">
      <Helmet>
        <title>Formations — Chaibi Rachid</title>
        <meta
          name="description"
          content="Master TEE, Licence Informatique et parcours scientifique autour des technologies émergentes."
        />
      </Helmet>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
            Apprentissage continu
          </p>
          <h2 className="text-3xl font-semibold">Formations & diplômes</h2>
          
        </div>
        <Button asChild variant="secondary">
          <a href="/certifications">Voir les certifications</a>
        </Button>
      </div>

      <ol className="relative border-s border-border/60 ps-6">
        {education.map((e) => (
          <li key={e.school + e.start} className="mb-10 ms-2">
            <span className="absolute -start-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow">
              <GraduationCap className="size-4" />
            </span>
            <div className="rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-semibold">
                  {e.degree}
                  {e.field ? ` — ${e.field}` : ""}
                </h3>
                {e.location ? (
                  <Badge variant="outline">{e.location}</Badge>
                ) : null}
              </div>
              <p className="text-sm text-muted-foreground"> {e.school}</p>
              <p className="text-sm text-muted-foreground">
                {fmt(e.start)} — {fmt(e.end)}{" "}
              </p>

              {e.courses?.length ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {e.courses.slice(0, 6).map((course) => (
                    <span
                      key={course}
                      className="rounded-full border border-border/60 px-3 py-1 text-xs text-muted-foreground"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              ) : null}

              {e.highlights?.length ? (
                <ul className="mt-3 list-disc space-y-1 ps-5 text-sm text-muted-foreground">
                  {e.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}