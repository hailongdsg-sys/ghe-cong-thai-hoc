import {
  Bone,
  Heartbeat,
  TrendUp,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";

export const benefitIconMap: Record<string, Icon> = {
  spine: Bone,
  heartbeat: Heartbeat,
  "trend-up": TrendUp,
  "shield-check": ShieldCheck,
};
