import { useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SECTORS } from "@/data/sectors";
import { careersInSector } from "@/data/catalog";
import type { Sector } from "@/data/types";

const CX = 400;
const CY = 300;
const INNER_R = 108;
const OUTER_R = 212;

interface Node {
  sector: Sector;
  x: number;
  y: number;
  ring: "inner" | "outer";
  angle: number;
}

function buildNodes(): Node[] {
  const inner = SECTORS.slice(0, 8);
  const outer = SECTORS.slice(8);
  const nodes: Node[] = [];
  inner.forEach((sector, i) => {
    const angle = (i / inner.length) * Math.PI * 2 - Math.PI / 2;
    nodes.push({ sector, x: CX + Math.cos(angle) * INNER_R, y: CY + Math.sin(angle) * INNER_R, ring: "inner", angle });
  });
  outer.forEach((sector, i) => {
    const angle = (i / outer.length) * Math.PI * 2 - Math.PI / 2 + Math.PI / outer.length;
    nodes.push({ sector, x: CX + Math.cos(angle) * OUTER_R, y: CY + Math.sin(angle) * OUTER_R, ring: "outer", angle });
  });
  return nodes;
}

export function WorldMap() {
  const nodes = useMemo(buildNodes, []);
  const [selectedId, setSelectedId] = useState<string>("government");
  const selected = SECTORS.find((s) => s.id === selectedId) ?? SECTORS[0];
  const careers = careersInSector(selected.id);
  const count = careers.length;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
      {/* Interactive constellation */}
      <div className="relative hidden overflow-hidden rounded-2xl border border-[#c9a227]/25 bg-[#0d1524]/60 md:block">
        <svg viewBox="0 0 800 620" className="h-auto w-full" role="group" aria-label="Interactive map of all 27 Career OS sectors">
          <defs>
            <radialGradient id="map-glow" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#c9a227" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0d1524" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="map-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#c9a227" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#c9a227" stopOpacity="0.02" />
            </radialGradient>
          </defs>
          <circle cx={CX} cy={CY} r={OUTER_R + 60} fill="url(#map-glow)" />
          {[INNER_R, OUTER_R, OUTER_R + 34].map((r) => (
            <circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke="#c9a227" strokeOpacity="0.14" strokeDasharray="3 6" />
          ))}

          {/* spokes from the centre */}
          {nodes.map((n) => (
            <line
              key={`spoke-${n.sector.id}`}
              x1={CX}
              y1={CY}
              x2={n.x}
              y2={n.y}
              stroke={n.sector.id === selectedId ? "#c9a227" : "#1D293B"}
              strokeOpacity={n.sector.id === selectedId ? 0.5 : 0.09}
              strokeWidth={n.sector.id === selectedId ? 1.2 : 0.7}
            />
          ))}
          {/* ring links */}
          {nodes.map((n, i) => {
            const next = nodes[(i + 1) % nodes.length];
            if (n.ring !== next.ring) return null;
            return (
              <line
                key={`ring-${n.sector.id}`}
                x1={n.x}
                y1={n.y}
                x2={next.x}
                y2={next.y}
                stroke="#1D293B"
                strokeOpacity="0.1"
                strokeWidth="0.7"
              />
            );
          })}

          <circle cx={CX} cy={CY} r={52} fill="url(#map-core)" />
          <circle cx={CX} cy={CY} r={30} fill="#101a2b" stroke="#c9a227" strokeWidth="1.2" />
          <text x={CX} y={CY + 5} textAnchor="middle" className="fill-[#F5F2EB]" style={{ fontSize: 13, letterSpacing: 3 }}>
            Career OS
          </text>

          {nodes.map((n) => {
            const active = n.sector.id === selectedId;
            const dx = n.x - CX;
            const dy = n.y - CY;
            const len = Math.hypot(dx, dy) || 1;
            const lx = n.x + (dx / len) * 17;
            const ly = n.y + (dy / len) * 17 + 3;
            return (
              <g
                key={n.sector.id}
                role="button"
                tabIndex={0}
                aria-label={`${n.sector.name}, ${careersInSector(n.sector.id).length} occupations`}
                aria-pressed={active}
                onClick={() => setSelectedId(n.sector.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(n.sector.id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                <circle cx={n.x} cy={n.y} r={16} fill="transparent" />
                {active && <circle cx={n.x} cy={n.y} r={13} fill="none" stroke="#c9a227" strokeOpacity="0.6" />}
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={active ? 8 : 5.5}
                  fill={n.sector.accent}
                  stroke={active ? "#c9a227" : "#1D293B"}
                  strokeWidth={active ? 2 : 1}
                  strokeOpacity={active ? 1 : 0.65}
                  className="transition-all duration-200"
                />
                <text
                  x={lx}
                  y={ly}
                  textAnchor={dx > 40 ? "start" : dx < -40 ? "end" : "middle"}
                  className={active ? "fill-[#F5F2EB]" : "fill-[#E2E8F0]"}
                  style={{ fontSize: 9.5, fontWeight: active ? 700 : 500, pointerEvents: "none" }}
                >
                  {n.sector.shortName}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="pointer-events-none absolute bottom-3 left-4 text-[10px] font-semibold uppercase tracking-wider text-[#E2E8F0]/70">
          Select any node to see real occupations
        </p>
      </div>

      {/* Mobile sector picker */}
      <div className="md:hidden">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#c9a227]">Choose a sector</p>
        <div className="flex max-h-56 flex-wrap gap-1.5 overflow-y-auto rounded-xl border border-[#c9a227]/20 p-2">
          {SECTORS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedId(s.id)}
              aria-pressed={s.id === selectedId}
              className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                s.id === selectedId
                  ? "border-[#c9a227] bg-[#c9a227]/20 text-[#F5F2EB]"
                  : "border-[#1D293B]/15 text-[#E2E8F0] hover:border-[#c9a227]/60"
              }`}
            >
              {s.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Selected sector panel */}
      <div className="rounded-2xl border border-[#c9a227]/25 bg-[#101a2b] p-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: selected.accent }} />
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#c9a227]">Sector in focus</p>
        </div>
        <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5F2EB]">{selected.name}</h3>
        <p className="mt-1.5 line-clamp-3 text-[12.5px] leading-relaxed text-[#E2E8F0]">{selected.description}</p>
        <p className="mt-3 text-[11px] font-semibold text-[#c9a227]">
          {count} {count === 1 ? "occupation" : "occupations"} on record
        </p>
        <ul className="mt-3 space-y-1.5">
          {careers.slice(0, 6).map((o) => (
            <li key={o.serial}>
              <Link
                href={`/career/${o.serial}`}
                className="group flex items-center justify-between gap-2 rounded-lg border border-transparent px-2 py-1.5 text-[12.5px] text-[#F5F2EB] transition hover:border-[#c9a227]/35 hover:bg-[#c9a227]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227]"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="font-mono text-[10px] text-[#c9a227]">{o.serial}</span>
                  <span className="truncate">{o.title}</span>
                </span>
                <ArrowUpRight className="h-3 w-3 shrink-0 opacity-0 transition group-hover:opacity-100" />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={`/sector/${selected.id}`}
          className="mt-4 inline-flex items-center gap-1 text-[12px] font-bold text-[#c9a227] hover:underline"
        >
          Explore all {count} in {selected.shortName} <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
