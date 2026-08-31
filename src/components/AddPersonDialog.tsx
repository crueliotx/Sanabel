import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { FormEvent, useState } from "react";
import { ColorPicker } from "./ColorPicker";
import { colorPalette } from "../data/colorPalette";

type AddPersonDialogProps = {
  isOpen: boolean;
  existingNames: string[];
  onClose: () => void;
  onAdd: (name: string, color: string) => void;
};

export function AddPersonDialog({
  isOpen,
  existingNames,
  onClose,
  onAdd,
}: AddPersonDialogProps) {
  const [name, setName] = useState("");
  const [color, setColor] = useState(colorPalette[0]);
  const [error, setError] = useState("");
  const prefersReducedMotion = useReducedMotion();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("أدخل الاسم.");
      return;
    }

    if (
      existingNames.some(
        (existingName) => existingName.toLowerCase() === trimmedName.toLowerCase(),
      )
    ) {
      setError("هذا الاسم موجود بالفعل في هذه الحزمة.");
      return;
    }

    onAdd(trimmedName, color);
    setName("");
    setColor(colorPalette[0]);
    setError("");
    onClose();
  }

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-end bg-charcoal/35 p-3 backdrop-blur-sm sm:place-items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.form
            onSubmit={submit}
            role="dialog"
            dir="rtl"
            aria-modal="true"
            aria-labelledby="add-person-title"
            className="w-full max-w-xl rounded-[28px] bg-white p-5 text-right shadow-float sm:p-7"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 330, damping: 30 }}
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <h2 id="add-person-title" className="text-xl font-semibold text-charcoal">
                  إضافة شخص
                </h2>
                <p className="mt-1 text-sm text-charcoal/58">
                  اختر لون الفرشاة لهذه الحزمة.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق نافذة إضافة شخص"
                className="grid size-10 place-items-center rounded-full border border-charcoal/10 text-charcoal/70 transition hover:bg-warm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            <label className="block">
              <span className="text-sm font-semibold text-charcoal">الاسم</span>
              <input
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  setError("");
                }}
                className="mt-2 w-full rounded-2xl border border-charcoal/15 bg-warm px-4 py-3 text-base text-charcoal outline-none transition placeholder:text-charcoal/35 focus:border-sage focus:ring-4 focus:ring-sage/15"
                placeholder="اسم الشخص"
                autoFocus
              />
            </label>

            <div className="mt-5">
              <p className="mb-3 text-sm font-semibold text-charcoal">اللون</p>
              <ColorPicker selectedColor={color} onChange={setColor} />
            </div>

            {error ? <p className="mt-4 text-sm font-semibold text-rose-600">{error}</p> : null}

            <div className="mt-7 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-charcoal/10 px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:bg-warm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-charcoal/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
              >
                إضافة
              </button>
            </div>
          </motion.form>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
