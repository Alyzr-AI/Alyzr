import { ApproveScreen, BriefScreen, CallScreen, MakingScreen, ReviewScreen } from "@/components/sections/how/screens";
import { GlassSteps } from "@/components/ui/glass-steps";
import { serviceSteps } from "@/data/managed-service";

/** The five steps from the first call to the first post, each with its own glass screen. */
export function ServiceSteps() {
  return (
    <GlassSteps
      id="how"
      title="From first call to first post"
      words={126}
      steps={serviceSteps}
      screens={[
        <CallScreen key="call" />,
        <BriefScreen key="brief" recording />,
        <MakingScreen key="making" team={false} />,
        <ReviewScreen key="review" />,
        <ApproveScreen key="approve" />,
      ]}
    />
  );
}
