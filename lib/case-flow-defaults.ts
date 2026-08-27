import { CaseFlowState } from "@/lib/types";

export const defaultCaseFlows: CaseFlowState[] = [
  {
    caseNumber: "CC-28491",
    kind: "hero",
    stage: "BUILDING",
    updatedAt: "2026-08-24T10:00:00+05:30"
  },
  {
    caseNumber: "CC-39102",
    kind: "moreEvidence",
    stage: "REQUESTED",
    updatedAt: "2026-08-24T10:05:00+05:30"
  },
  {
    caseNumber: "CC-42881",
    kind: "wrongVehicle",
    stage: "REVIEW_REQUIRED",
    updatedAt: "2026-08-24T10:10:00+05:30"
  },
  {
    caseNumber: "CC-44163",
    kind: "locationConflict",
    stage: "REVIEW_REQUIRED",
    updatedAt: "2026-08-24T10:15:00+05:30"
  }
];
