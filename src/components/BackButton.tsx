import { ArrowRight } from "lucide-react";

type BackButtonProps = {
  onClick: () => void;
};

export function BackButton({ onClick }: BackButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      dir="rtl"
      className="group inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-white/85 px-4 py-2 text-sm font-semibold text-charcoal shadow-soft backdrop-blur transition hover:-translate-y-0.5 hover:border-charcoal/25 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
    >
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition group-hover:translate-x-0.5"
      />
      العودة
    </button>
  );
}
