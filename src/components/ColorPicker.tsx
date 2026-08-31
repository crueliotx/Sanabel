import { Check } from "lucide-react";
import { colorPalette } from "../data/colorPalette";

type ColorPickerProps = {
  selectedColor: string;
  onChange: (color: string) => void;
};

const colorNames = [
  "سماوي",
  "فيروزي",
  "أزرق داكن",
  "أزرق",
  "أزرق فاتح",
  "أزرق سماوي",
  "برتقالي",
  "برتقالي فاتح",
  "ذهبي فاتح",
  "ذهبي",
  "بني رمادي",
  "بني",
  "أحمر",
  "وردي قوي",
  "مرجاني",
  "وردي",
  "عنابي",
  "بنفسجي",
  "أرجواني",
  "لافندر",
  "أخضر مزرق",
  "تركواز",
  "نعناعي",
  "أخضر",
  "أخضر متوسط",
  "أخضر ليموني",
  "فحمي",
  "أزرق رمادي",
  "رمادي فاتح",
  "رمادي داكن",
  "رمادي مزرق",
  "رمادي هادئ",
];

export function ColorPicker({ selectedColor, onChange }: ColorPickerProps) {
  return (
    <div className="grid grid-cols-6 gap-3" role="radiogroup" aria-label="لون الشخص">
      {colorPalette.map((color, index) => {
        const selected = color === selectedColor;

        return (
          <button
            key={color}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={`اختيار ${colorNames[index] ?? color}`}
            onClick={() => onChange(color)}
            className="relative size-10 rounded-full border border-charcoal/10 shadow-inner transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage sm:size-11"
            style={{ backgroundColor: color }}
          >
            {selected ? (
              <span className="absolute inset-[-5px] rounded-full border-2 border-charcoal/80">
                <Check
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 text-white drop-shadow"
                />
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
