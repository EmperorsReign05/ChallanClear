import { WrongVehicleFlowStage, TimelineEvent } from "@/lib/types";

export function getWrongVehicleTimeline(stage: WrongVehicleFlowStage): TimelineEvent[] {
  return [
    {
      label: "Mismatch review required",
      timestamp: "24 Aug 2026, 11:30 AM",
      description: "A mismatch between the vehicle in the challan image and the government record was detected.",
      meaning: "The system needs more evidence to verify which vehicle was actually involved.",
      action:
        stage === "REVIEW_REQUIRED"
          ? "Upload evidence showing the correct vehicle."
          : "Evidence has been identified.",
      state: "complete"
    },
    {
      label: "Evidence uploaded",
      timestamp:
        stage === "REVIEW_REQUIRED" ? "Pending" : stage === "EVIDENCE_UPLOADED" ? "Ready now" : "24 Aug 2026, 11:45 AM",
      description: "A clearer image or vehicle record was provided.",
      meaning: "The authority now has citizen-side proof clarifying the vehicle identity.",
      action:
        stage === "REVIEW_REQUIRED"
          ? "Upload evidence to continue."
          : stage === "EVIDENCE_UPLOADED"
            ? "Submit the evidence to the authority."
            : "Nothing required right now.",
      state: stage === "REVIEW_REQUIRED" ? "upcoming" : stage === "EVIDENCE_UPLOADED" ? "current" : "complete"
    },
    {
      label: "Dispute submitted",
      timestamp:
        stage === "SUBMITTED" || stage === "RESOLVED" ? "24 Aug 2026, 11:50 AM" : "Pending",
      description: "The case with the new evidence was submitted for authority review.",
      meaning: "The authority will review the case with the provided clarification.",
      action:
        stage === "SUBMITTED"
          ? "Wait for the authority to review."
          : stage === "RESOLVED"
            ? "Nothing required right now."
            : "Submit the case after uploading evidence.",
      state:
        stage === "SUBMITTED"
          ? "current"
          : stage === "RESOLVED"
            ? "complete"
            : "upcoming"
    },
    {
      label: "Case resolved",
      timestamp: stage === "RESOLVED" ? "Resolved" : "Pending",
      description: "The authority acknowledged the wrong vehicle and closed the case.",
      meaning: "You are no longer liable for this challan.",
      action:
        stage === "RESOLVED"
          ? "No further action needed."
          : "Wait for resolution.",
      state: stage === "RESOLVED" ? "current" : "upcoming"
    }
  ];
}
