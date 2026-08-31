import { useMemo } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import wheatBundleSvg from "../assets/Sanabel.svg?raw";
import type { BundleAllocation, Participant } from "../utils/allocation";
import { getParticipantById } from "../utils/allocation";
import { formatArabicNumber } from "../utils/format";

type WheatBundleProps = {
  bundle: BundleAllocation;
  selectedBundleId: string | null;
  isInteractive: boolean;
  activeParticipantId: string;
  onGrainClick: (grainIndex: number) => void;
  allocations: Array<string | null>;
  participants: Participant[];
  sizeVariant: "small" | "main" | "large";
};

const sizeClasses = {
  small: "w-[112px] sm:w-[132px] lg:w-[118px] 2xl:w-[145px]",
  main: "w-[160px] sm:w-[190px] lg:w-[196px] 2xl:w-[226px]",
  large: "w-[min(86vw,440px)] lg:w-[min(36vw,420px)]",
};

const selectedFillFallback = "#FFFDF6";

type ParsedSvg = {
  stalksMarkup: string;
  grainAttributes: Array<Record<string, string>>;
};

function parseSvg(svgText: string): ParsedSvg {
  if (typeof DOMParser === "undefined") {
    return { stalksMarkup: "", grainAttributes: [] };
  }

  const document = new DOMParser().parseFromString(svgText, "image/svg+xml");
  const stalks = document.querySelector("#stalks");
  const grainPaths = Array.from(document.querySelectorAll("#grains path")).slice(0, 100);

  return {
    stalksMarkup: stalks?.innerHTML ?? "",
    grainAttributes: grainPaths.map((path) => {
      const attributes: Record<string, string> = {};

      Array.from(path.attributes).forEach((attribute) => {
        if (attribute.name !== "fill" && attribute.name !== "class" && attribute.name !== "style") {
          attributes[attribute.name] = attribute.value;
        }
      });

      return attributes;
    }),
  };
}

export function WheatBundle({
  bundle,
  selectedBundleId,
  isInteractive,
  activeParticipantId,
  onGrainClick,
  allocations,
  participants,
  sizeVariant,
}: WheatBundleProps) {
  const { grainAttributes, stalksMarkup } = useMemo(() => parseSvg(wheatBundleSvg), []);

  return (
    <div
      className={[
        "mx-auto flex items-center justify-center",
        sizeClasses[sizeVariant],
        selectedBundleId && selectedBundleId !== bundle.id ? "opacity-35" : "",
      ].join(" ")}
    >
      <svg
        viewBox="0 0 515.285 638.495"
        xmlns="http://www.w3.org/2000/svg"
        aria-label={`${bundle.title}، حزمة قمح للتوزيع`}
        className="wheat-graphic h-auto w-full overflow-visible drop-shadow-wheat"
      >
        <g
          id="stalks"
          className="decorative-stalks"
          pointerEvents="none"
          dangerouslySetInnerHTML={{ __html: stalksMarkup }}
        />
        <g
          id="grains"
          // Paste your final SVG in src/assets/Sanabel.svg. Keep the 100 grain
          // paths inside <g id="grains">. Every path in DOM order maps to one
          // 1% slot: 1-25 = ear 1, 26-50 = ear 2, 51-75 = ear 3, 76-100 = ear 4.
          // The allocation state below drives only each grain path's fill;
          // every original stroke/path attribute from the SVG is preserved.
        >
          {grainAttributes.map((attributes, index) => {
            const participantId = allocations[index];
            const participant = getParticipantById(participants, participantId);
            const grainNumber = index + 1;
            const earNumber = Math.floor(index / 25) + 1;
            const assignedName = participant?.name ?? "غير مخصص";

            return (
              <path
                // The SVG file determines order; this index is the 1% allocation slot.
                key={index}
                {...attributes}
                className="grain"
                data-active-brush={activeParticipantId}
                fill={participant?.color ?? selectedFillFallback}
                role={isInteractive ? "button" : undefined}
                tabIndex={isInteractive ? 0 : undefined}
                aria-label={
                  isInteractive
                    ? `حبة ${formatArabicNumber(grainNumber)}، سنبلة ${formatArabicNumber(
                        earNumber,
                      )}، مخصصة إلى ${assignedName}`
                    : undefined
                }
                style={{
                  cursor: isInteractive ? "pointer" : "default",
                  pointerEvents: isInteractive ? "auto" : "none",
                }}
                onClick={isInteractive ? () => onGrainClick(index) : undefined}
                onKeyDown={
                  isInteractive
                    ? (event: ReactKeyboardEvent<SVGPathElement>) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          onGrainClick(index);
                        }
                      }
                    : undefined
                }
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}
