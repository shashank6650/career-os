import {
  Landmark,
  TrainFront,
  Shield,
  HardHat,
  Zap,
  Cog,
  Cpu,
  Stethoscope,
  Bus,
  Truck,
  Store,
  Sprout,
  UtensilsCrossed,
  Film,
  Music,
  Video,
  Newspaper,
  Vote,
  Scale,
  GraduationCap,
  Banknote,
  FlaskConical,
  Palette,
  Dumbbell,
  Wrench,
  Briefcase,
  Compass,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  Landmark,
  TrainFront,
  Shield,
  HardHat,
  Zap,
  Cog,
  Cpu,
  Stethoscope,
  Bus,
  Truck,
  Store,
  Sprout,
  UtensilsCrossed,
  Film,
  Music,
  Video,
  Newspaper,
  Vote,
  Scale,
  GraduationCap,
  Banknote,
  FlaskConical,
  Palette,
  Dumbbell,
  Wrench,
  Briefcase,
  Compass,
};

export function SectorIcon({
  name,
  className,
  strokeWidth = 1.7,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = MAP[name] ?? Compass;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
