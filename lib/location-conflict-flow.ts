import { LocationConflictFlowStage, TimelineEvent } from "@/lib/types";

export function getLocationConflictTimeline(stage: LocationConflictFlowStage): TimelineEvent[] {
  return [
    {
      label: "Location conflict review",
      timestamp: "24 Aug 2026, 12:15 PM",
      description: "Evidence suggests the vehicle was in a different location at the time of the offence.",
      meaning: "The authority needs proof of location to resolve the conflict.",
      action:
        stage === "REVIEW_REQUIRED"
          ? "Upload proof of location (e.g., toll receipt, GPS log)."
          : "Proof of location uploaded.",
      state: "complete"
    },
    {
      label: "Proof of location uploaded",
      timestamp:
        stage === "REVIEW_REQUIRED" ? "Pending" : stage === "EVIDENCE_UPLOADED" ? "Ready now" : "24 Aug 2026, 12:30 PM",
      description: "Proof of the vehicle's alternative location was provided.",
      meaning: "The authority can verify that the vehicle was not at the challan location.",
      action:
        stage === "REVIEW_REQUIRED"
          ? "Upload proof of location to continue."
          : stage === "EVIDENCE_UPLOADED"
            ? "Submit the proof to the authority."
            : "Nothing required right now.",
      state: stage === "REVIEW_REQUIRED" ? "upcoming" : stage === "EVIDENCE_UPLOADED" ? "current" : "complete"
    },
    {
      label: "Dispute submitted",
      timestamp:
        stage === "SUBMITTED" || stage === "RESOLVED" ? "24 Aug 2026, 12:40 PM" : "Pending",
      description: "The case with the location proof was submitted for review.",
      meaning: "The authority will review the provided proof.",
      action:
        stage === "SUBMITTED"
          ? "Wait for the authority to review the location conflict."
          : stage === "RESOLVED"
            ? "Nothing required right now."
            : "Submit the case after uploading proof.",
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
      description: "The authority confirmed the location conflict and cancelled the challan.",
      meaning: "You are no longer liable for this challan.",
      action:
        stage === "RESOLVED"
          ? "No further action needed."
          : "Wait for resolution.",
      state: stage === "RESOLVED" ? "current" : "upcoming"
    }
  ];
}
