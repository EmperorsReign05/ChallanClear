import { CaseRecord, EscalationOption, FollowUpDraft } from "@/lib/types";

export function generateFollowUp(caseRecord: CaseRecord): FollowUpDraft {
  return {
    subject: `Follow-up for case ${caseRecord.caseNumber}`,
    body: `I am following up on case ${caseRecord.caseNumber}, which was raised regarding challan ${caseRecord.challan.challanNumber}. The case has remained under review in this synthetic workflow, and I have not yet received an update. Please review the submitted evidence and share the current status of the case.`
  };
}

export function getEscalationOptions(caseRecord: CaseRecord): EscalationOption[] {
  return [
    {
      title: "Send a final written follow-up",
      description:
        "Use a final follow-up when the case has remained unresolved after the first reminder.",
      nextStep: `Reference case ${caseRecord.caseNumber} and ask for a status update on the pending review.`
    },
    {
      title: "Escalate to the supervising authority",
      description:
        "If the reviewing authority has not acted, the next step in the prototype is a higher-level escalation.",
      nextStep: "Escalate with the case number, challan number, and the submitted evidence summary."
    },
    {
      title: "Review official channel details",
      description:
        "Use the official status and escalation information before taking any real-world action.",
      nextStep: "Confirm the correct grievance or appellate route in the official portal or notice."
    }
  ];
}
