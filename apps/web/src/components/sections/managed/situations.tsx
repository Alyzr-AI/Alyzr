import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { SoftGlass } from "@/components/ui/soft-glass";
import { situations } from "@/data/managed-service";
import { formatUsd, plans } from "@/data/pricing";

/** Three starting points, each matched to the plan that fits. Prices come from the pricing data. */
export function Situations() {
  return (
    <section className="ms-sec ms-fits" aria-labelledby="fit-h">
      <SoftGlass className="wrap">
        <h2 id="fit-h" className="big-h">
          Which one sounds like you?
        </h2>
        <ul className="ms-fit">
          {situations.map((s) => {
            const plan = plans.find((p) => p.id === s.plan)!;
            return (
              <li key={s.plan}>
                <Link className={`glass ms-fit__card ms-fit__card--${s.plan}`} href="/#pricing">
                  {/* More ads as the plan grows. */}
                  <div className="ms-fit__art" aria-hidden="true">
                    {s.pictures.map((ad, n) => (
                      <div key={ad} className="ms-fit__pic" style={{ "--n": n - (s.pictures.length - 1) / 2 } as CSSProperties}>
                        <Image src={`/assets/ads/${ad}.webp`} alt="" width={864} height={1152} sizes="240px" draggable={false} />
                      </div>
                    ))}
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="ms-fit__plan">
                    <span>
                      <b>{plan.name}</b> {formatUsd(plan.price)}/month
                    </span>
                    <ArrowIcon />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="ms-fits__note">The ads shown are concepts for example brands.</p>
      </SoftGlass>
    </section>
  );
}
