import { Briefcase } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Badge } from "../components/ui/badge";
import { experiences } from "../data/experience";

const formatPeriod = (start: string, end?: string) => {
  const [startYear, startMonth] = start.split("-");
  const label = `${startMonth}/${startYear}`;
  if (!end) return `${label} — Aujourd’hui`;
  const [endYear, endMonth] = end.split("-");
  return `${label} — ${endMonth}/${endYear}`;
};

export default function Experience() {
  return (
    <section className="space-y-8">
      <Helmet>
        <title>Expérience — Chaibi Rachid</title>
        <meta
          name="description"
          content="Parcours professionnel : freelance, laboratoires de recherche et projets industriels."
        />
      </Helmet>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
            Parcours
          </p>
          <h2 className="text-3xl font-semibold">Expériences</h2>
        </div>
        
      </div>

      <ol className="relative border-s border-border/60 ps-6">
        {experiences.map((experience) => (
          <li key={`${experience.company}-${experience.start}`} className="mb-10 ms-2">
            <span className="absolute -start-1.5 mt-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow">
              <Briefcase className="size-3.5" />
            </span>
            <div className="rounded-2xl border border-border/60 bg-card/80 p-6 shadow-sm">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-semibold">{experience.role}</h3>
                <Badge variant="secondary">{experience.contract ?? "Mission"}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {experience.company} • {experience.location}
              </p>
              <p className="text-sm text-muted-foreground">
                {formatPeriod(experience.start, experience.end)}
              </p>
              

              <ul className="mt-4 list-disc space-y-2 ps-5 text-sm text-muted-foreground">
                {experience.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}