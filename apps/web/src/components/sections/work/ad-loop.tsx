import { CurvedLoop } from "@/components/ui/curved-loop";
import { workAds } from "@/data/work";

const items = workAds.map(({ kind, ...ad }) => ({ ...ad, text: kind }));

/** The ads we made, in an endless row. */
export function AdLoop() {
  return <CurvedLoop items={items} thing="ad" />;
}
