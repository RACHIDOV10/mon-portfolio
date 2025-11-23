import type { Certification } from "../data/certifications";
import { cn } from "../lib/utils";
import { Badge } from "./ui/badge";
import { useState } from "react";
import ImageModal from "./ImageModal";


const formatMonthYear = (value: string) => {
  const [year, month] = value.split("-");
  return `${month}/${year}`;
};

export default function CertificationCard({ c }: { c: Certification }) {
  const isExpired =
    c.status === "expired" || (c.expiryDate && c.expiryDate < c.issueDate);

  const [open, setOpen] = useState(false);

  return (
    <>
      <article
        className={cn(
          "rounded-3xl border border-border/60 bg-card/70 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg",
          isExpired && "opacity-80"
        )}
        aria-label={`Certification ${c.title}`}
      >
        {c.image && (
          <img
            src={c.image}
            alt={c.imageAlt ?? c.title}
            width={128}
            height={128}
            loading="lazy"
            className="mb-4 h-20 w-20 rounded-xl object-contain"
          />
        )}

        <h3 className="text-lg font-semibold leading-snug">{c.title}</h3>
        <p className="text-sm text-muted-foreground">
          {c.issuer} • {formatMonthYear(c.issueDate)}
          {c.expiryDate ? ` → ${formatMonthYear(c.expiryDate)}` : ""}
          {c.credentialId ? ` • ID ${c.credentialId}` : ""}
        </p>

        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {c.tags?.map((tag) => (
            <Badge key={`${c.title}-${tag}`} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>

        {c.skills?.length ? (
          <p className="mt-4 text-sm text-muted-foreground">
            Compétences : {c.skills.join(", ")}
          </p>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          {c.image && (
            <button
              onClick={() => setOpen(true)}
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Voir le certificat
            </button>
          )}

          {isExpired && <Badge variant="secondary">Expirée</Badge>}
          {c.status === "revoked" && (
            <Badge variant="destructive">Révoquée</Badge>
          )}
        </div>
      </article>

      {open && (
        <ImageModal
          image={c.image ?? ""}
          alt={c.imageAlt ?? c.title}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
