import { Link } from "wouter";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SectorIcon } from "./Icon";
import { SerialBadge, CoverageBadge } from "./Badges";
import type { Business, Occupation, Sector } from "@/data/types";

export function SectorCard({ sector, count }: { sector: Sector; count: number }) {
  return (
    <Link
      href={`/sector/${sector.id}`}
      className="atlas-card group flex h-full flex-col p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A4E] focus-visible:ring-offset-2 sm:p-5"
      style={{ ["--sector-accent" as string]: sector.accent }}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
          style={{ background: `${sector.accent}18`, color: sector.accent }}
        >
          <SectorIcon name={sector.icon} className="h-5 w-5" />
        </span>
        <span className="rounded-full border border-border bg-secondary/60 px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
          {count} {count === 1 ? "role" : "roles"}
        </span>
      </div>
      <h3 className="mt-3 font-display text-[17px] font-semibold leading-snug group-hover:text-primary">
        {sector.name}
      </h3>
      <p className="mt-1.5 line-clamp-3 flex-1 text-[12.5px] leading-relaxed text-muted-foreground">
        {sector.description}
      </p>
      <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-primary">
        Explore sector{" "}
        <ArrowUpRight className="h-3 w-3 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export function OccupationCard({ occupation }: { occupation: Occupation }) {
  return (
    <Link href={`/career/${occupation.serial}`} className="atlas-card group flex h-full flex-col p-4">
      <div className="flex items-center justify-between gap-2">
        <SerialBadge serial={occupation.serial} />
        <CoverageBadge coverage={occupation.coverage} />
      </div>
      <h3 className="mt-2.5 font-display text-[16px] font-semibold leading-snug group-hover:text-primary">
        {occupation.title}
      </h3>
      <p className="mt-1 line-clamp-2 flex-1 text-[12.5px] leading-relaxed text-muted-foreground">
        {occupation.summary}
      </p>
      <div className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
        <MapPin className="h-3 w-3" /> {occupation.sectorName}
      </div>
    </Link>
  );
}

export function BusinessCard({ business }: { business: Business }) {
  return (
    <Link href={`/business/${business.id}`} className="atlas-card group flex h-full flex-col p-4">
      <div className="flex items-center justify-between gap-2">
        <SerialBadge serial={business.id.replace("B", "")} prefix="B" />
        <span className="rounded-full border border-border bg-secondary/60 px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
          {business.group}
        </span>
      </div>
      <h3 className="mt-2.5 font-display text-[16px] font-semibold leading-snug group-hover:text-primary">
        {business.title}
      </h3>
      <p className="mt-1 line-clamp-3 flex-1 text-[12.5px] leading-relaxed text-muted-foreground">
        {business.summary}
      </p>
      <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-primary opacity-0 transition group-hover:opacity-100">
        Open roadmap <ArrowUpRight className="h-3 w-3" />
      </span>
    </Link>
  );
}
