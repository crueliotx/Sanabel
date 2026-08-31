import type { BundleAllocation, Participant } from "../utils/allocation";
import { GRAIN_TOTAL } from "../utils/allocation";

export const defaultParticipants: Participant[] = [
  { id: "khaled", name: "خالد", color: "#2F6FC4" },
  { id: "ahmed", name: "أحمد", color: "#E13D73" },
  { id: "abdullah", name: "عبدالله", color: "#66B84F" },
];

const mainFundParticipant: Participant = {
  id: "khalil",
  name: "خليل",
  color: "#D8A100",
};

const titles = [
  "حزمة الشمال",
  "حزمة النمو",
  "حزمة الاحتياطي",
  "الرئيسي",
  "حزمة الحصاد",
  "حزمة الأثر",
  "حزمة المستقبل",
];

export const defaultBundles: BundleAllocation[] = titles.map((title, index) => {
  const isMainFund = index === 3;

  return {
    id: isMainFund ? "main-fund" : `batch-${index + 1}`,
    title,
    isMainFund,
    participants: isMainFund ? [mainFundParticipant] : defaultParticipants,
    allocations: Array.from<string | null>({ length: GRAIN_TOTAL }).fill(
      isMainFund ? mainFundParticipant.id : null,
    ),
  };
});
