import Link from "next/link";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { GlassSteps } from "@/components/ui/glass-steps";
import { howSteps } from "@/data/make";
import { howItWorksHref } from "@/data/navigation";
import { ApproveScreen, BriefScreen, MakingScreen } from "./screens";

/** How it works, in three short steps. */
export function How() {
  return (
    <GlassSteps
      id="how"
      title="How it works"
      steps={howSteps}
      screens={[<BriefScreen key="brief" />, <MakingScreen key="making" />, <ApproveScreen key="approve" />]}
    >
      <Link className="btn btn--secondary how__more" href={howItWorksHref}>
        See every step
        <ArrowIcon />
      </Link>
    </GlassSteps>
  );
}
