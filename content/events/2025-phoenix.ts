import { snapshotSource } from "@/lib/data/snapshot";
import type { EventConfig } from "@/lib/events/types";
import { SNAPSHOTS } from "@/data/snapshots";

export const PHOENIX_2025: EventConfig = {
  slug: "2025-phoenix",
  name: "2025 Phoenix Wushu Nationals",
  shortName: "2025 Phoenix",
  dates: { start: "2025-03-08", end: "2025-03-09" },
  location: "Rawhide Event Center, Chandler, AZ",
  organizer: "Phoenix Wushu Nationals",
  timeZone: "America/Phoenix",
  status: "archived",
  access: "free",
  rulesetId: "open-tournament",
  views: ["standings", "athletes", "scorecards", "stats"],
  data: () => snapshotSource(SNAPSHOTS, "2025-phoenix"),
  description: "Optional taolu results with full scorecards.",
};
