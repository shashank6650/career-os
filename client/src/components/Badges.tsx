import type { SourceQuality } from "@/data/types";

const SOURCE_STYLES: Record<SourceQuality, string> = {
  "Official government source": "bg-[#064E3B] text-[#D1FAE5] border-[#065F46] whitespace-nowrap",
  "Official employer source": "bg-[#122430] text-[#8FC3E0] border-[#2A465A]",
  "Verified training provider": "bg-[#1E2536] text-[#E0B44C] border-[#3A4A63]",
  "Established job platform": "bg-[#241B33] text-[#C9A6E0] border-[#4A3A5C]",
  "Unverified external source": "bg-[#2E1B18] text-[#E39A88] border-[#5C352D]",
};

export function SourceBadge({ source }: { source?: SourceQuality }) {
  const s = source ?? "Unverified external source";
  return (
    <span className={`inline-flex whitespace-nowrap items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${SOURCE_STYLES[s]}`}>
      {s}
    </span>
  );
}

export function CoverageBadge({ coverage }: { coverage: string }) {
  const detailed = coverage === "Detailed profile";
  return (
    <span
      className={`inline-flex whitespace-nowrap items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
        detailed
          ? "border-[#2A5040] bg-[#132A21] text-[#7FD1A8]"
          : "border-[#3A4A63] bg-[#172233] text-[#E0B44C]"
      }`}
    >
      {detailed ? "Detailed profile" : "Catalogue entry · verify"}
    </span>
  );
}

export function SerialBadge({ serial, prefix = "" }: { serial: string; prefix?: string }) {
  return (
    <span className="serial-badge" title={`Catalogue serial ${prefix}${serial}`}>
      {prefix}
      {serial}
    </span>
  );
}
