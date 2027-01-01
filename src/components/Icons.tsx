import {
  Briefcase,
  Building2,
  FileCheck2,
  HeartHandshake,
  Landmark,
  Scale,
  ScrollText,
  ShieldAlert,
  type LucideProps,
} from "lucide-react";
import type { PracticeArea } from "../data/practiceAreas";

const ICON_MAP: Record<PracticeArea["iconName"], React.ComponentType<LucideProps>> = {
  Scale,
  ShieldAlert,
  HeartHandshake,
  Landmark,
  Briefcase,
  ScrollText,
  Building2,
  FileCheck2,
};

export function PracticeIcon({
  name,
  className = "h-5 w-5",
  strokeWidth = 1.5,
}: {
  name: PracticeArea["iconName"];
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = ICON_MAP[name] ?? Scale;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
