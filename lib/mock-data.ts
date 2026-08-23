import { groupCasesByAttention } from "@/lib/case-state";
import { verifyChallan } from "@/lib/verification";
import { CaseRecord, TimelineEvent, VerificationItem } from "@/lib/types";

const seededCases: CaseRecord[] = [
  {
    id: "case-hero",
    caseNumber: "CC-28491",
    title: "Wrong vehicle information",
    summary: "The challan lists the vehicle as a Bus, but the vehicle record says Motor Car.",
    state: "UNDER_REVIEW",
    nextAction: "Build my case",
    nextActionDetail: "Nothing required right now after submission.",
    challan: {
      id: "challan-hero",
      challanNumber: "CHL-28491",
      vehicleNumber: "RJ14XX1234",
      vehicleClass: "Bus",
      offence: "Wrong Parking",
      amount: 2000,
      date: "2026-08-18",
      time: "10:42",
      location: "Jaipur, Tonk Road",
      paymentStatus: "Not initiated",
      authority: "Jaipur Traffic Police",
      summary: "Potential mismatch detected before payment."
    },
    vehicle: {
      id: "vehicle-hero",
      registrationNumber: "RJ14XX1234",
      vehicleClass: "Motor Car",
      make: "Hyundai",
      model: "i20",
      fuelType: "Petrol",
      state: "Rajasthan",
      registrationStatus: "Active"
    },
    findings: [],
    evidence: [
      {
        id: "hero-record",
        name: "Government vehicle record",
        kind: "government_record",
        status: "uploaded",
        supports: "Vehicle is a Motor Car",
        reason: "The registered vehicle record directly supports the expected vehicle classification.",
        extractedValue: "Vehicle class = Motor Car"
      },
      {
        id: "hero-rc",
        name: "Registration Certificate",
        kind: "citizen_upload",
        status: "recommended",
        supports: "Vehicle is a Motor Car",
        reason: "Recommended because it directly supports the vehicle classification in the vehicle record."
      },
      {
        id: "hero-photo",
        name: "Challan photograph",
        kind: "challan_record",
        status: "recommended",
        supports: "Challan records vehicle as Bus",
        reason: "Recommended because it shows how the challan recorded the vehicle information."
      }
    ],
    evidenceStrength: "Partial"
  },
  {
    id: "case-evidence",
    caseNumber: "CC-39102",
    title: "More evidence requested",
    summary: "The authority requested an RC to continue reviewing the vehicle-class mismatch.",
    state: "MORE_EVIDENCE_REQUIRED",
    nextAction: "Upload your RC",
    nextActionDetail: "Add the RC so the authority can continue the review.",
    challan: {
      id: "challan-evidence",
      challanNumber: "CHL-39102",
      vehicleNumber: "KA03MN2201",
      vehicleClass: "Bus",
      offence: "No Parking Zone",
      amount: 1200,
      date: "2026-08-17",
      time: "16:30",
      location: "Bengaluru, Residency Road",
      paymentStatus: "Not initiated",
      authority: "Bengaluru Traffic Police",
      summary: "Authority needs more supporting evidence."
    },
    vehicle: {
      id: "vehicle-evidence",
      registrationNumber: "KA03MN2201",
      vehicleClass: "Motor Car",
      make: "Honda",
      model: "City",
      fuelType: "Petrol",
      state: "Karnataka",
      registrationStatus: "Active"
    },
    findings: [],
    evidence: [
      {
        id: "evidence-record",
        name: "Government vehicle record",
        kind: "government_record",
        status: "uploaded",
        supports: "Vehicle is a Motor Car",
        reason: "The government vehicle record already points to the reported mismatch.",
        extractedValue: "Vehicle class = Motor Car"
      },
      {
        id: "evidence-rc",
        name: "Registration Certificate",
        kind: "citizen_upload",
        status: "missing",
        supports: "Vehicle is a Motor Car",
        reason: "Needed because it adds citizen-side proof of the reported classification."
      }
    ],
    evidenceStrength: "Partial"
  },
  {
    id: "case-payment",
    caseNumber: "CC-30217",
    title: "Payment mismatch",
    summary: "Payment succeeded, but the challan status has not updated yet.",
    state: "RESOLVED",
    nextAction: "View resolution",
    nextActionDetail: "No further action is needed.",
    challan: {
      id: "challan-payment",
      challanNumber: "CHL-30902",
      vehicleNumber: "MH12AB4482",
      vehicleClass: "Motor Car",
      offence: "Signal Jump",
      amount: 1500,
      date: "2026-08-16",
      time: "09:15",
      location: "Pune, FC Road",
      paymentStatus: "Pending",
      authority: "Pune Traffic Police",
      summary: "Payment reconciliation completed in the mock authority workflow."
    },
    vehicle: {
      id: "vehicle-payment",
      registrationNumber: "MH12AB4482",
      vehicleClass: "Motor Car",
      make: "Tata",
      model: "Nexon",
      fuelType: "Petrol",
      state: "Maharashtra",
      registrationStatus: "Active"
    },
    findings: [],
    evidence: [
      {
        id: "payment-receipt",
        name: "Payment receipt",
        kind: "citizen_upload",
        status: "uploaded",
        supports: "Payment completed successfully",
        reason: "The receipt proves the payment status and supports reconciliation.",
        extractedValue: "Payment status = Successful"
      }
    ],
    evidenceStrength: "Strong",
    resolution: {
      title: "Payment reconciled",
      summary: "The synthetic authority updated the challan record after reviewing the payment receipt."
    }
  }
];

export const cases: CaseRecord[] = seededCases.map((entry) => ({
  ...entry,
  findings: verifyChallan(entry.challan, entry.vehicle, entry.evidence)
}));

export const heroCase = cases[0];

export const caseInbox = groupCasesByAttention(cases);

export const heroVerification: VerificationItem[] = [
  {
    label: "Registration",
    status: "match",
    detail: "The registration number matches the vehicle record."
  },
  {
    label: "Vehicle class",
    status: "mismatch",
    detail: "Challan says Bus, but the vehicle record says Motor Car."
  },
  {
    label: "Offence",
    status: "match",
    detail: "The offence is recognized and formatted correctly."
  },
  {
    label: "Evidence",
    status: "review",
    detail: "A Registration Certificate would strengthen the case."
  }
];

export const heroTimeline: TimelineEvent[] = [
  {
    label: "Submitted",
    timestamp: "22 Aug 2026, 11:42 AM",
    description: "Your case was submitted to the prototype authority workflow.",
    meaning: "The authority has received your structured dispute and attached evidence.",
    action: "Nothing required right now.",
    state: "complete"
  },
  {
    label: "Evidence received",
    timestamp: "22 Aug 2026, 11:43 AM",
    description: "The RC and challan image were attached to the case.",
    meaning: "The authority can now compare the uploaded evidence with the challan details.",
    action: "Nothing required right now.",
    state: "complete"
  },
  {
    label: "Forwarded for review",
    timestamp: "22 Aug 2026, 11:44 AM",
    description: "The case was routed to the issuing authority for review.",
    meaning: "The responsible authority now has the evidence and reported discrepancy.",
    action: "Nothing required right now.",
    state: "complete"
  },
  {
    label: "Authority review",
    timestamp: "In progress",
    description: "The issuing authority is reviewing the discrepancy between the challan and vehicle record.",
    meaning: "The case is still active and has not reached a final decision.",
    action: "Nothing required. We will let you know when the case changes.",
    state: "current"
  },
  {
    label: "Decision",
    timestamp: "Pending",
    description: "A final response will appear here once the review is complete.",
    meaning: "The case has not reached a final outcome yet.",
    action: "No action until the authority responds.",
    state: "upcoming"
  }
];
