import { MoreEvidenceFlowStage, TimelineEvent } from "@/lib/types";

export function getMoreEvidenceTimeline(stage: MoreEvidenceFlowStage): TimelineEvent[] {
  return [
    {
      label: "More evidence requested",
      timestamp: "24 Aug 2026, 09:20 AM",
      description: "The reviewing authority asked for a Registration Certificate to continue the case.",
      meaning: "The current evidence was not enough to complete the review.",
      action:
        stage === "REQUESTED"
          ? "Upload the requested RC."
          : "The requested evidence has been identified.",
      state: "complete"
    },
    {
      label: "RC uploaded",
      timestamp:
        stage === "REQUESTED" ? "Pending" : stage === "UPLOADED" ? "Ready now" : "24 Aug 2026, 10:05 AM",
      description: "The citizen uploaded an RC to support the reported vehicle-class mismatch.",
      meaning: "The authority now has citizen-side proof that can support the case.",
      action:
        stage === "REQUESTED"
          ? "Upload the RC to continue."
          : stage === "UPLOADED"
            ? "Review the extracted RC details and continue the case."
            : "Nothing required right now.",
      state: stage === "REQUESTED" ? "upcoming" : stage === "UPLOADED" ? "current" : "complete"
    },
    {
      label: "Evidence resubmitted",
      timestamp:
        stage === "RESUBMITTED" || stage === "BACK_IN_REVIEW" ? "24 Aug 2026, 10:12 AM" : "Pending",
      description: "The updated evidence bundle was sent back into the synthetic authority workflow.",
      meaning: "The case can now move forward with the newly attached evidence.",
      action:
        stage === "RESUBMITTED"
          ? "The authority will receive the updated evidence next."
          : stage === "BACK_IN_REVIEW"
            ? "Nothing required right now."
            : "Continue the case after reviewing the RC details.",
      state:
        stage === "RESUBMITTED"
          ? "current"
          : stage === "BACK_IN_REVIEW"
            ? "complete"
            : "upcoming"
    },
    {
      label: "Back in authority review",
      timestamp: stage === "BACK_IN_REVIEW" ? "In progress" : "Pending",
      description: "The authority is reviewing the case again with the newly provided RC.",
      meaning: "The case is active again and no longer blocked on missing evidence.",
      action:
        stage === "BACK_IN_REVIEW"
          ? "Nothing required. We will let you know when the case changes."
          : "Upload and continue the case first.",
      state: stage === "BACK_IN_REVIEW" ? "current" : "upcoming"
    }
  ];
}
