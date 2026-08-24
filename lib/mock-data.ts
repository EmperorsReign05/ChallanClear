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
  },
  {
    id: "case-follow-up",
    caseNumber: "CC-41120",
    title: "No movement detected",
    summary: "The case has remained under review for 7 days without a recorded update.",
    state: "FOLLOW_UP_REQUIRED",
    ageInDays: 7,
    nextAction: "Generate follow-up",
    nextActionDetail: "Send a follow-up to the reviewing authority to ask for a status update.",
    challan: {
      id: "challan-follow-up",
      challanNumber: "CHL-41120",
      vehicleNumber: "UP32FR1008",
      vehicleClass: "Motor Car",
      offence: "Stop line violation",
      amount: 1000,
      date: "2026-08-12",
      time: "13:20",
      location: "Lucknow, Hazratganj",
      paymentStatus: "Not initiated",
      authority: "Lucknow Traffic Police",
      summary: "The case has stalled after submission."
    },
    vehicle: {
      id: "vehicle-follow-up",
      registrationNumber: "UP32FR1008",
      vehicleClass: "Motor Car",
      make: "Hyundai",
      model: "Aura",
      fuelType: "Petrol",
      state: "Uttar Pradesh",
      registrationStatus: "Active"
    },
    findings: [],
    evidence: [
      {
        id: "follow-up-record",
        name: "Government vehicle record",
        kind: "government_record",
        status: "uploaded",
        supports: "Vehicle details are available for review",
        reason: "The record is already attached to the synthetic case.",
        extractedValue: "Vehicle class = Motor Car"
      }
    ],
    evidenceStrength: "Partial"
  },
  {
    id: "case-escalation",
    caseNumber: "CC-41744",
    title: "Case needs escalation",
    summary: "A prior follow-up did not move the case, so escalation is now recommended.",
    state: "ESCALATION_REQUIRED",
    ageInDays: 14,
    nextAction: "View escalation options",
    nextActionDetail: "The case has remained unresolved after a follow-up. Review escalation options.",
    challan: {
      id: "challan-escalation",
      challanNumber: "CHL-41744",
      vehicleNumber: "TN10CE7712",
      vehicleClass: "Bus",
      offence: "Wrong Parking",
      amount: 1800,
      date: "2026-08-09",
      time: "15:05",
      location: "Chennai, T Nagar",
      paymentStatus: "Not initiated",
      authority: "Chennai Traffic Police",
      summary: "The reviewing authority has not moved the case after follow-up."
    },
    vehicle: {
      id: "vehicle-escalation",
      registrationNumber: "TN10CE7712",
      vehicleClass: "Motor Car",
      make: "Toyota",
      model: "Glanza",
      fuelType: "Petrol",
      state: "Tamil Nadu",
      registrationStatus: "Active"
    },
    findings: [],
    evidence: [
      {
        id: "escalation-record",
        name: "Government vehicle record",
        kind: "government_record",
        status: "uploaded",
        supports: "Vehicle details are available for review",
        reason: "The synthetic case already contains the original supporting record.",
        extractedValue: "Vehicle class = Motor Car"
      },
      {
        id: "escalation-follow-up",
        name: "Prior follow-up message",
        kind: "citizen_upload",
        status: "uploaded",
        supports: "Citizen already requested an update",
        reason: "This shows that the citizen already followed up on the dormant case."
      }
    ],
    evidenceStrength: "Partial"
  },
  {
    id: "case-wrong-vehicle",
    caseNumber: "CC-42881",
    title: "Wrong vehicle",
    summary: "The challan number plate does not match the vehicle shown in supporting evidence.",
    state: "MORE_EVIDENCE_REQUIRED",
    nextAction: "Review vehicle mismatch",
    nextActionDetail: "The registration in the challan appears to differ from the supporting image.",
    challan: {
      id: "challan-wrong-vehicle",
      challanNumber: "CHL-42881",
      vehicleNumber: "RJ14XX1234",
      vehicleClass: "Motor Car",
      offence: "Signal Jump",
      amount: 1100,
      date: "2026-08-19",
      time: "09:50",
      location: "Jaipur, MI Road",
      paymentStatus: "Not initiated",
      authority: "Jaipur Traffic Police",
      summary: "The supporting image appears to show a different vehicle number."
    },
    vehicle: {
      id: "vehicle-wrong-vehicle",
      registrationNumber: "RJ14XX1234",
      vehicleClass: "Motor Car",
      make: "Maruti Suzuki",
      model: "Swift",
      fuelType: "Petrol",
      state: "Rajasthan",
      registrationStatus: "Active"
    },
    findings: [],
    evidence: [
      {
        id: "wrong-vehicle-record",
        name: "Government vehicle record",
        kind: "government_record",
        status: "uploaded",
        supports: "Vehicle registration on file",
        reason: "The government vehicle record shows the registered number for the expected vehicle.",
        extractedValue: "Vehicle number = RJ14XX1234"
      },
      {
        id: "wrong-vehicle-photo",
        name: "Challan image",
        kind: "challan_record",
        status: "uploaded",
        supports: "Visible number plate in evidence",
        reason: "The challan image appears to show a different number plate than the challan record.",
        extractedValue: "Visible plate = RJ14XX1284",
        evidenceVehicleNumber: "RJ14XX1284"
      }
    ],
    evidenceStrength: "Strong"
  },
  {
    id: "case-duplicate",
    caseNumber: "CC-43510",
    title: "Potential duplicate challan",
    summary: "Two synthetic records appear to represent the same incident.",
    state: "FOLLOW_UP_REQUIRED",
    ageInDays: 5,
    nextAction: "Review duplicate records",
    nextActionDetail: "The available challan records may refer to the same offence, date, and location.",
    challan: {
      id: "challan-duplicate",
      challanNumber: "CHL-43510",
      vehicleNumber: "DL8CAF7781",
      vehicleClass: "Motor Car",
      offence: "No Parking Zone",
      amount: 800,
      date: "2026-08-14",
      time: "18:05",
      location: "New Delhi, Connaught Place",
      paymentStatus: "Not initiated",
      authority: "Delhi Traffic Police",
      summary: "A possible duplicate may have been created for the same incident."
    },
    vehicle: {
      id: "vehicle-duplicate",
      registrationNumber: "DL8CAF7781",
      vehicleClass: "Motor Car",
      make: "Maruti Suzuki",
      model: "Baleno",
      fuelType: "Petrol",
      state: "Delhi",
      registrationStatus: "Active"
    },
    findings: [],
    evidence: [
      {
        id: "duplicate-record-1",
        name: "Primary challan record",
        kind: "challan_record",
        status: "uploaded",
        supports: "Base challan for the reported incident",
        reason: "This synthetic record contains the original challan details.",
        duplicateGroupKey: "dup-delhi-2026-08-14-cp"
      },
      {
        id: "duplicate-record-2",
        name: "Secondary challan record",
        kind: "challan_record",
        status: "uploaded",
        supports: "Second challan with matching incident details",
        reason: "This second synthetic record appears to describe the same incident.",
        duplicateGroupKey: "dup-delhi-2026-08-14-cp"
      }
    ],
    evidenceStrength: "Strong"
  },
  {
    id: "case-location",
    caseNumber: "CC-44163",
    title: "Potential location conflict",
    summary: "Supporting evidence suggests the vehicle was elsewhere when the challan was issued.",
    state: "FOLLOW_UP_REQUIRED",
    ageInDays: 3,
    nextAction: "Review location evidence",
    nextActionDetail: "Compare the challan location with the uploaded supporting location record.",
    challan: {
      id: "challan-location",
      challanNumber: "CHL-44163",
      vehicleNumber: "KA05PQ2217",
      vehicleClass: "Motor Car",
      offence: "No Parking Zone",
      amount: 900,
      date: "2026-08-13",
      time: "14:10",
      location: "Jaipur, Civil Lines",
      paymentStatus: "Not initiated",
      authority: "Jaipur Traffic Police",
      summary: "The citizen submitted evidence that places the vehicle in another city."
    },
    vehicle: {
      id: "vehicle-location",
      registrationNumber: "KA05PQ2217",
      vehicleClass: "Motor Car",
      make: "Honda",
      model: "Amaze",
      fuelType: "Petrol",
      state: "Karnataka",
      registrationStatus: "Active"
    },
    findings: [],
    evidence: [
      {
        id: "location-record",
        name: "Location evidence",
        kind: "citizen_upload",
        status: "uploaded",
        supports: "Vehicle location at the relevant time",
        reason: "This synthetic evidence indicates the vehicle was elsewhere when the challan was issued.",
        extractedValue: "Recorded location = Bengaluru, Indiranagar",
        evidenceLocation: "Bengaluru, Indiranagar"
      },
      {
        id: "location-vehicle-record",
        name: "Government vehicle record",
        kind: "government_record",
        status: "uploaded",
        supports: "Vehicle registration on file",
        reason: "The registered vehicle record identifies the vehicle tied to the case."
      }
    ],
    evidenceStrength: "Partial"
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
