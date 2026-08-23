import { HeroCaseFlowStage, TimelineEvent } from "@/lib/types";

export function getHeroTimeline(stage: HeroCaseFlowStage): TimelineEvent[] {
  const submittedState = stage === "BUILDING" || stage === "REVIEW" ? "upcoming" : "complete";
  const evidenceState =
    stage === "BUILDING"
      ? "upcoming"
      : stage === "REVIEW"
        ? "current"
        : "complete";
  const forwardedState =
    stage === "BUILDING" || stage === "REVIEW" || stage === "SUBMITTED"
      ? "upcoming"
      : "complete";
  const authorityState = stage === "UNDER_REVIEW" ? "current" : stage === "RESOLVED" ? "complete" : "upcoming";
  const decisionState = stage === "RESOLVED" ? "complete" : "upcoming";

  return [
    {
      label: "Submitted",
      timestamp: submittedState === "upcoming" ? "Pending" : "23 Aug 2026, 11:42 AM",
      description: "Your case was submitted to the prototype authority workflow.",
      meaning: "The authority has received your structured dispute and attached evidence.",
      action:
        submittedState === "upcoming"
          ? "Submit the case after reviewing the dispute draft."
          : "Nothing required right now.",
      state: submittedState
    },
    {
      label: "Evidence received",
      timestamp:
        evidenceState === "upcoming"
          ? "Pending"
          : evidenceState === "current"
            ? "Ready now"
            : "23 Aug 2026, 11:43 AM",
      description: "The RC and challan image were attached to the case.",
      meaning: "The authority can compare the uploaded evidence with the challan details.",
      action:
        evidenceState === "current"
          ? "Review the extracted evidence and confirm the dispute draft."
          : evidenceState === "upcoming"
            ? "Upload and review supporting evidence."
            : "Nothing required right now.",
      state: evidenceState
    },
    {
      label: "Forwarded for review",
      timestamp: forwardedState === "upcoming" ? "Pending" : "23 Aug 2026, 11:44 AM",
      description: "The case was routed to the issuing authority for review.",
      meaning: "The responsible authority now has the evidence and reported discrepancy.",
      action:
        forwardedState === "upcoming"
          ? "Submit the case so it can move to authority review."
          : "Nothing required right now.",
      state: forwardedState
    },
    {
      label: "Authority review",
      timestamp:
        authorityState === "current"
          ? "In progress"
          : authorityState === "complete"
            ? "23 Aug 2026, 11:48 AM"
            : "Pending",
      description:
        authorityState === "complete"
          ? "The issuing authority reviewed the discrepancy between the challan and vehicle record."
          : "The issuing authority is reviewing the discrepancy between the challan and vehicle record.",
      meaning:
        authorityState === "complete"
          ? "The review is complete and the case can move to a final outcome."
          : "The case is still active and has not reached a final decision.",
      action:
        authorityState === "current"
          ? "Nothing required. We will let you know when the case changes."
          : authorityState === "complete"
            ? "Nothing required right now."
            : "Your case will enter review after submission.",
      state: authorityState
    },
    {
      label: "Decision",
      timestamp: decisionState === "complete" ? "23 Aug 2026, 11:52 AM" : "Pending",
      description:
        decisionState === "complete"
          ? "The synthetic authority corrected the vehicle classification and closed the case."
          : "A final response will appear here once the review is complete.",
      meaning:
        decisionState === "complete"
          ? "The authority accepted the mismatch and updated the synthetic challan outcome."
          : "The case has not reached a final outcome yet.",
      action:
        decisionState === "complete"
          ? "No further action is needed."
          : "No action until the authority responds.",
      state: decisionState
    }
  ];
}
