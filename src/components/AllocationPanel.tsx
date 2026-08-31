import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { AddPersonDialog } from "./AddPersonDialog";
import type { BundleAllocation, Participant } from "../utils/allocation";
import {
  countParticipantGrains,
  countUnassignedGrains,
  makeParticipantId,
} from "../utils/allocation";
import { formatArabicNumber, formatArabicPercent } from "../utils/format";

type AllocationPanelProps = {
  bundle: BundleAllocation;
  activeParticipantId: string;
  onActiveParticipantChange: (participantId: string) => void;
  onAddParticipant: (participant: Participant) => void;
  onDeleteParticipant: (participantId: string) => void;
};

export function AllocationPanel({
  bundle,
  activeParticipantId,
  onActiveParticipantChange,
  onAddParticipant,
  onDeleteParticipant,
}: AllocationPanelProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<Participant | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const activeParticipant = bundle.participants.find(
    (participant) => participant.id === activeParticipantId,
  );
  const unassigned = countUnassignedGrains(bundle.allocations);

  function addParticipant(name: string, color: string) {
    const baseId = makeParticipantId(name) || "person";
    let id = baseId;
    let suffix = 2;

    while (bundle.participants.some((participant) => participant.id === id)) {
      id = `${baseId}-${suffix}`;
      suffix += 1;
    }

    onAddParticipant({ id, name, color });
    onActiveParticipantChange(id);
  }

  return (
    <>
      <motion.aside
        dir="rtl"
        className="w-full rounded-[28px] border border-charcoal/10 bg-white/84 p-5 text-right shadow-float backdrop-blur sm:p-6 lg:max-w-[390px]"
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 28 }}
        animate={{ opacity: 1, x: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.06 }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sage">
              التوزيع
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-charcoal">{bundle.title}</h2>
          </div>
          <div className="rounded-full bg-warm px-4 py-2 text-sm font-semibold text-charcoal">
            {formatArabicPercent(unassigned)} متاح
          </div>
        </div>

        <div className="mt-5 rounded-3xl bg-warm/75 p-3">
          <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/45">
            الفرشاة النشطة
          </p>
          <div className="flex items-center gap-3 rounded-full bg-white px-4 py-3 shadow-soft">
            <span
              className="size-4 rounded-full"
              style={{ backgroundColor: activeParticipant?.color }}
            />
            <span className="font-semibold text-charcoal">
              {activeParticipant?.name ?? "اختر شخصًا"}
            </span>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {bundle.participants.map((participant) => {
            const grainCount = countParticipantGrains(bundle.allocations, participant.id);
            const selected = participant.id === activeParticipantId;
            const canDelete = bundle.participants.length > 1;

            return (
              <div
                key={participant.id}
                className={[
                  "flex w-full items-center gap-2 rounded-full border px-2 py-2 shadow-soft transition",
                  selected
                    ? "border-charcoal bg-charcoal text-white"
                    : "border-charcoal/10 bg-white text-charcoal hover:-translate-y-0.5 hover:border-charcoal/20",
                ].join(" ")}
              >
                <button
                  type="button"
                  onClick={() => onActiveParticipantChange(participant.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 rounded-full px-2 py-1 text-right focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
                >
                  <span
                    className="size-4 shrink-0 rounded-full ring-2 ring-white/70"
                    style={{ backgroundColor: participant.color }}
                  />
                  <span className="min-w-0 flex-1 truncate font-semibold">
                    {participant.name}
                  </span>
                  <span className={selected ? "text-white/78" : "text-charcoal/58"}>
                    {formatArabicPercent(grainCount)} · {formatArabicNumber(grainCount)} حبة
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPendingDelete(participant)}
                  disabled={!canDelete}
                  aria-label={`حذف ${participant.name}`}
                  className={[
                    "grid size-9 shrink-0 place-items-center rounded-full transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage",
                    selected
                      ? "text-white/78 hover:bg-white/12 hover:text-white"
                      : "text-charcoal/45 hover:bg-rose-50 hover:text-rose-600",
                    canDelete ? "" : "cursor-not-allowed opacity-35",
                  ].join(" ")}
                >
                  <Trash2 aria-hidden="true" className="size-4" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-5 rounded-3xl border border-dashed border-charcoal/16 bg-white/55 p-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-charcoal/65">
              غير مخصص: {formatArabicPercent(unassigned)} · {formatArabicNumber(unassigned)} حبة
            </span>
            <button
              type="button"
              onClick={() => setIsDialogOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-honey px-4 py-2 text-sm font-bold text-charcoal shadow-soft transition hover:-translate-y-0.5 hover:bg-honey/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
            >
              <Plus aria-hidden="true" className="size-4" />
              إضافة شخص
            </button>
          </div>
        </div>
      </motion.aside>

      <AddPersonDialog
        isOpen={isDialogOpen}
        existingNames={bundle.participants.map((participant) => participant.name)}
        onClose={() => setIsDialogOpen(false)}
        onAdd={addParticipant}
      />

      <AnimatePresence>
        {pendingDelete ? (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-charcoal/35 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="delete-person-title"
              aria-describedby="delete-person-description"
              className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-float"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 330, damping: 30 }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 id="delete-person-title" className="text-xl font-semibold text-charcoal">
                    حذف {pendingDelete.name}؟
                  </h2>
                  <p id="delete-person-description" className="mt-2 text-sm leading-6 text-charcoal/62">
                    سيؤدي هذا إلى إزالة الشخص من هذه الحزمة وإرجاع الحبوب المخصصة له إلى غير مخصص.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPendingDelete(null)}
                  aria-label="إغلاق تأكيد الحذف"
                  className="grid size-10 place-items-center rounded-full border border-charcoal/10 text-charcoal/70 transition hover:bg-warm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setPendingDelete(null)}
                  className="rounded-full border border-charcoal/10 px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:bg-warm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
                >
                  إلغاء
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDeleteParticipant(pendingDelete.id);
                    setPendingDelete(null);
                  }}
                  className="rounded-full bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-rose-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
                >
                  حذف
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
