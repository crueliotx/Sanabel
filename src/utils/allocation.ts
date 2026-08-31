export type Participant = {
  id: string;
  name: string;
  color: string;
};

export type BundleAllocation = {
  id: string;
  title: string;
  isMainFund: boolean;
  participants: Participant[];
  allocations: Array<string | null>;
};

export const GRAIN_TOTAL = 100;

export function countParticipantGrains(
  allocations: Array<string | null>,
  participantId: string,
) {
  return allocations.filter((id) => id === participantId).length;
}

export function countUnassignedGrains(allocations: Array<string | null>) {
  return allocations.filter((id) => id === null).length;
}

export function paintGrain(
  allocations: Array<string | null>,
  grainIndex: number,
  participantId: string,
) {
  return allocations.map((current, index) => {
    if (index !== grainIndex) {
      return current;
    }

    return current === participantId ? null : participantId;
  });
}

export function getParticipantById(
  participants: Participant[],
  participantId: string | null,
) {
  return participants.find((participant) => participant.id === participantId);
}

export function makeParticipantId(name: string) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
