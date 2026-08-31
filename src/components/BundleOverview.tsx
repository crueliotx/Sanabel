import { motion, useReducedMotion } from "motion/react";
import { WheatBundle } from "./WheatBundle";
import type { BundleAllocation } from "../utils/allocation";
import { countUnassignedGrains } from "../utils/allocation";
import { formatArabicPercent } from "../utils/format";

type BundleOverviewProps = {
  bundles: BundleAllocation[];
  selectedBundleId: string | null;
  activeParticipantId: string;
  onSelectBundle: (bundleId: string) => void;
};

const cardTransition = {
  type: "spring",
  stiffness: 360,
  damping: 34,
  mass: 0.78,
} as const;

const noopGrainClick = () => undefined;

type BundleCardProps = {
  bundle: BundleAllocation;
  selectedBundleId: string | null;
  activeParticipantId: string;
  onSelectBundle: (bundleId: string) => void;
  prefersReducedMotion: boolean | null;
};

function BundleCard({
  bundle,
  selectedBundleId,
  activeParticipantId,
  onSelectBundle,
  prefersReducedMotion,
}: BundleCardProps) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelectBundle(bundle.id)}
      disabled={Boolean(selectedBundleId)}
      aria-label={`${bundle.title}، ${formatArabicPercent(
        countUnassignedGrains(bundle.allocations),
      )} غير مخصص`}
      className={[
        "group flex min-w-[184px] shrink-0 snap-center flex-col justify-end rounded-[28px] border border-charcoal/10 bg-white/85 p-4 text-center shadow-soft outline-none transition-[border-color,background-color,box-shadow] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage sm:min-w-0 lg:shrink-0",
        "hover:border-charcoal/20 hover:bg-white/95 hover:shadow-float",
        bundle.isMainFund
          ? "lg:h-[438px] lg:w-[218px] lg:p-5 2xl:w-[250px]"
          : "lg:h-[326px] lg:w-[142px] 2xl:w-[172px]",
      ].join(" ")}
      transition={cardTransition}
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      whileFocus={prefersReducedMotion ? undefined : { y: -4 }}
    >
      {bundle.isMainFund ? (
        <div
          dir="rtl"
          className="mb-4 font-huwiya text-2xl font-normal leading-none text-wheatLabel lg:text-[28px]"
        >
          الرئيسي
        </div>
      ) : null}
      <motion.div
        layoutId={`bundle-art-${bundle.id}`}
        className={[
          "flex w-full items-center justify-center rounded-[24px] bg-warm/80 px-3 py-4 transition-colors duration-200 group-hover:bg-warm",
          bundle.isMainFund ? "lg:h-[286px]" : "lg:h-[204px]",
        ].join(" ")}
        transition={cardTransition}
      >
        <WheatBundle
          bundle={bundle}
          selectedBundleId={selectedBundleId}
          isInteractive={false}
          activeParticipantId={activeParticipantId}
          onGrainClick={noopGrainClick}
          allocations={bundle.allocations}
          participants={bundle.participants}
          sizeVariant={bundle.isMainFund ? "main" : "small"}
        />
      </motion.div>
      <p
        className={
          bundle.isMainFund
            ? "mt-4 text-xs font-semibold text-charcoal/48"
            : "mt-5 text-xs font-semibold text-charcoal/48"
        }
      >
        {formatArabicPercent(countUnassignedGrains(bundle.allocations))} غير مخصص
      </p>
    </motion.button>
  );
}

function GroupHeading({ children }: { children: string }) {
  return (
    <div className="mb-5 hidden flex-col items-center lg:flex">
      <div dir="rtl" className="font-huwiya text-2xl font-normal leading-none text-wheatLabel">
        {children}
      </div>
      <div className="mt-5 h-[44px] w-full border-x-2 border-t-2 border-wheatLabel" />
    </div>
  );
}

export function BundleOverview({
  bundles,
  selectedBundleId,
  activeParticipantId,
  onSelectBundle,
}: BundleOverviewProps) {
  const prefersReducedMotion = useReducedMotion();
  const leftBundles = bundles.slice(0, 3);
  const mainBundle = bundles.find((bundle) => bundle.isMainFund);
  const rightBundles = bundles.slice(4);

  return (
    <motion.section
      className="relative z-10 mx-auto flex w-full max-w-[1900px] flex-col px-4 pb-10 pt-8 sm:px-6 lg:min-h-[690px] lg:justify-center lg:px-8"
      initial={false}
      animate={{ opacity: selectedBundleId ? 0.32 : 1 }}
      transition={{ duration: prefersReducedMotion ? 0.12 : 0.24 }}
      aria-hidden={selectedBundleId ? "true" : undefined}
    >
      <div className="mb-5 flex flex-row-reverse flex-wrap items-end justify-between gap-4 lg:mb-8">
        <div dir="rtl" className="text-right">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sage">
            توزيع سنابل
          </p>
          <h1 className="mt-2 text-4xl font-semibold text-charcoal sm:text-5xl">
            توزيع حزم القمح
          </h1>
        </div>
        <p dir="rtl" className="max-w-md text-right text-sm leading-6 text-charcoal/60">
          اختر حزمة، ثم لوّن الحبوب كوحدات توزيع بنسبة ١٪.
        </p>
      </div>

      <div className="flex snap-x gap-4 overflow-x-auto pb-8 pt-5 sm:grid sm:grid-cols-2 sm:overflow-visible md:grid-cols-4 lg:flex lg:h-[520px] lg:items-end lg:justify-center lg:gap-5 2xl:gap-7">
        <div className="flex min-w-max shrink-0 snap-center gap-4 lg:flex-col lg:gap-0">
          <GroupHeading>المساهمين</GroupHeading>
          <div className="flex gap-4 lg:items-end lg:gap-2 2xl:gap-3">
            {leftBundles.map((bundle) => (
              <BundleCard
                key={bundle.id}
                bundle={bundle}
                selectedBundleId={selectedBundleId}
                activeParticipantId={activeParticipantId}
                onSelectBundle={onSelectBundle}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </div>

        {mainBundle ? (
          <BundleCard
            bundle={mainBundle}
            selectedBundleId={selectedBundleId}
            activeParticipantId={activeParticipantId}
            onSelectBundle={onSelectBundle}
            prefersReducedMotion={prefersReducedMotion}
          />
        ) : null}

        <div className="flex min-w-max shrink-0 snap-center gap-4 lg:flex-col lg:gap-0">
          <GroupHeading>المؤسسين</GroupHeading>
          <div className="flex gap-4 lg:items-end lg:gap-2 2xl:gap-3">
            {rightBundles.map((bundle) => (
              <BundleCard
                key={bundle.id}
                bundle={bundle}
                selectedBundleId={selectedBundleId}
                activeParticipantId={activeParticipantId}
                onSelectBundle={onSelectBundle}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
