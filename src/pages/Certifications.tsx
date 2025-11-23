import { Filter, RefreshCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import CertificationCard from "../components/CertificationCard";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { certifications } from "../data/certifications";

export default function CertificationsPage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const lower = query.toLowerCase();
    return certifications
      .filter((c) =>
        [c.title, c.issuer, ...(c.tags ?? []), ...(c.skills ?? [])]
          .join(" ")
          .toLowerCase()
          .includes(lower)
      )
      .sort((a, b) => b.issueDate.localeCompare(a.issueDate));
  }, [query]);

  return (
    <section className="space-y-8">
      <Helmet>
        <title>Certifications — Chaibi Rachid</title>
        <meta
          name="description"
          content="Certifications AWS et CNCF attestant de l’expertise cloud, DevOps et Kubernetes."
        />
      </Helmet>

      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
            Excellence & conformité
          </p>
          <h2 className="text-3xl font-semibold">
            Certifications
          </h2>
          
        </div>

        <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
          <div className="flex min-w-[240px] items-center gap-2 rounded-2xl border border-border/60 px-3 py-2">
            <Filter className="size-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filtrer "
              aria-label="Filtrer les certifications"
              className="border-none p-0 outline-none focus-visible:ring-0"
            />
          </div>
          <Button
            variant="secondary"
            onClick={() => setQuery("")}
            className="gap-2"
          >
            <RefreshCcw className="size-4" />
            Réinitialiser
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((cert) => (
          <CertificationCard key={cert.title + cert.issueDate} c={cert} />
        ))}
        {!filtered.length && (
          <div className="rounded-3xl border border-dashed border-border/80 p-6 text-center text-sm text-muted-foreground md:col-span-2">
            Aucun résultat. Essayez un autre mot-clé.
          </div>
        )}
      </div>
    </section>
  );
}
