import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useCallback, useMemo, useState } from "react";
import { AllocationPanel } from "./components/AllocationPanel";
import { BackButton } from "./components/BackButton";
import { BundleOverview } from "./components/BundleOverview";
import { WheatBundle } from "./components/WheatBundle";
import { defaultBundles } from "./data/defaultBundles";
import type { BundleAllocation, Participant } from "./utils/allocation";
import { paintGrain } from "./utils/allocation";
import { formatArabicNumber } from "./utils/format";

const cardTransition = {
  type: "spring",
  stiffness: 360,
  damping: 34,
  mass: 0.78,
} as const;

export default function App() {
  const [bundles, setBundles] = useState<BundleAllocation[]>(defaultBundles);
  const [selectedBundleId, setSelectedBundleId] = useState<string | null>(null);
  const [activeBrushByBundle, setActiveBrushByBundle] = useState<Record<string, string>>(
    () =>
      Object.fromEntries(
        defaultBundles.map((bundle) => [bundle.id, bundle.participants[0].id]),
      ),
  );
  const prefersReducedMotion = useReducedMotion();

  const selectedBundle = useMemo(
    () => bundles.find((bundle) => bundle.id === selectedBundleId) ?? null,
    [bundles, selectedBundleId],
  );

  const activeParticipantId = selectedBundle
    ? selectedBundle.participants.some(
        (participant) => participant.id === activeBrushByBundle[selectedBundle.id],
      )
      ? activeBrushByBundle[selectedBundle.id]
      : (selectedBundle.participants[0]?.id ?? "")
    : defaultBundles[0].participants[0].id;

  const updateBundle = useCallback(
    (bundleId: string, updater: (bundle: BundleAllocation) => BundleAllocation) => {
      setBundles((currentBundles) =>
        currentBundles.map((bundle) => (bundle.id === bundleId ? updater(bundle) : bundle)),
      );
    },
    [],
  );

  const handleGrainClick = useCallback(
    (grainIndex: number) => {
      if (!selectedBundleId) {
        return;
      }
      if (!activeParticipantId) {
        return;
      }

      updateBundle(selectedBundleId, (bundle) => ({
        ...bundle,
        allocations: paintGrain(bundle.allocations, grainIndex, activeParticipantId),
      }));
    },
    [activeParticipantId, selectedBundleId, updateBundle],
  );

  function setActiveParticipant(participantId: string) {
    if (!selectedBundleId) {
      return;
    }

    setActiveBrushByBundle((current) => ({
      ...current,
      [selectedBundleId]: participantId,
    }));
  }

  function addParticipant(participant: Participant) {
    if (!selectedBundleId) {
      return;
    }

    updateBundle(selectedBundleId, (bundle) => ({
      ...bundle,
      participants: [...bundle.participants, participant],
    }));
  }

  function deleteParticipant(participantId: string) {
    if (!selectedBundleId || !selectedBundle) {
      return;
    }

    const nextParticipants = selectedBundle.participants.filter(
      (participant) => participant.id !== participantId,
    );
    if (nextParticipants.length === 0) {
      return;
    }

    updateBundle(selectedBundleId, (bundle) => ({
      ...bundle,
      participants: bundle.participants.filter((participant) => participant.id !== participantId),
      allocations: bundle.allocations.map((current) =>
        current === participantId ? null : current,
      ),
    }));

    setActiveBrushByBundle((current) => {
      if (current[selectedBundleId] !== participantId) {
        return current;
      }

      return {
        ...current,
        [selectedBundleId]: nextParticipants[0].id,
      };
    });
  }

  return (
    <LayoutGroup>
      <main className="min-h-screen overflow-hidden bg-warm text-charcoal">
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_24%,rgba(255,255,255,0.78),rgba(255,250,238,0)_42%),linear-gradient(180deg,#fffaf0_0%,#f7f0df_100%)]" />
        <div className="pointer-events-none fixed inset-x-0 bottom-0 h-44 bg-[linear-gradient(180deg,rgba(247,240,223,0),rgba(221,191,128,0.18))]" />

        <BundleOverview
          bundles={bundles}
          selectedBundleId={selectedBundleId}
          activeParticipantId={activeParticipantId}
          onSelectBundle={setSelectedBundleId}
        />

        <AnimatePresence>
          {selectedBundle ? (
            <motion.div
              key="editor"
              className="fixed inset-0 z-20 overflow-y-auto px-4 py-5 sm:px-6 lg:px-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.08 : 0.14 }}
            >
              <motion.div
                className="absolute inset-0 bg-warm/76"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0.08 : 0.14 }}
              />

              <div className="relative z-10 mx-auto flex min-h-full w-full max-w-6xl flex-col gap-5">
                <div className="flex items-center justify-between">
                  <BackButton onClick={() => setSelectedBundleId(null)} />
                  <div dir="rtl" className="rounded-full bg-white/75 px-4 py-2 text-sm font-bold text-charcoal shadow-soft">
                    {formatArabicNumber(100)} حبة · {formatArabicNumber(1)}٪ لكل حبة
                  </div>
                </div>

                <div className="grid flex-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_390px]">
                  <motion.section
                    className="rounded-[36px] border border-charcoal/10 bg-white/58 px-3 py-8 shadow-float sm:px-8 lg:min-h-[590px] lg:py-8"
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                    transition={{ duration: prefersReducedMotion ? 0.08 : 0.12 }}
                  >
                    <motion.div
                      layoutId={`bundle-art-${selectedBundle.id}`}
                      className="mx-auto flex min-h-[460px] items-center justify-center rounded-[28px] bg-warm/45 px-3 py-5 lg:min-h-[470px]"
                      transition={prefersReducedMotion ? { duration: 0.12 } : cardTransition}
                    >
                      <WheatBundle
                        bundle={selectedBundle}
                        selectedBundleId={selectedBundleId}
                        isInteractive
                        activeParticipantId={activeParticipantId}
                        onGrainClick={handleGrainClick}
                        allocations={selectedBundle.allocations}
                        participants={selectedBundle.participants}
                        sizeVariant="large"
                      />
                    </motion.div>
                    <div className="mt-6 flex justify-center">
                      <span className="rounded-full bg-charcoal px-5 py-2 text-sm font-bold text-white shadow-soft">
                        {selectedBundle.title}
                      </span>
                    </div>
                  </motion.section>

                  <AnimatePresence mode="popLayout">
                    <AllocationPanel
                      key={selectedBundle.id}
                      bundle={selectedBundle}
                      activeParticipantId={activeParticipantId}
                      onActiveParticipantChange={setActiveParticipant}
                      onAddParticipant={addParticipant}
                      onDeleteParticipant={deleteParticipant}
                    />
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>
    </LayoutGroup>
  );
}
