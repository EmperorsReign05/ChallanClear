export type VehicleClass =
  | "Motor Car"
  | "Bus"
  | "Motorcycle"
  | "Goods Carrier";

export type PaymentStatus = "Pending" | "Successful" | "Not initiated";

export type VerificationStatus = "match" | "mismatch" | "review";

export type TimelineState = "complete" | "current" | "upcoming";

export type CaseState =
  | "DRAFT"
  | "SUBMITTED"
  | "EVIDENCE_RECEIVED"
  | "FORWARDED"
  | "UNDER_REVIEW"
  | "MORE_EVIDENCE_REQUIRED"
  | "RESOLVED"
  | "UPHELD"
  | "FOLLOW_UP_REQUIRED"
  | "ESCALATION_REQUIRED"
  | "CLOSED";

export type FindingType =
  | "REGISTRATION_MISMATCH"
  | "VEHICLE_CLASS_MISMATCH"
  | "VEHICLE_MISMATCH"
  | "LOCATION_CONFLICT"
  | "DUPLICATE_CHALLAN"
  | "PAYMENT_MISMATCH";

export type FindingSeverity = "info" | "warning" | "critical";

export type FindingStatus = "detected" | "resolved" | "needs_review";

export type Finding = {
  id: string;
  type: FindingType;
  severity: FindingSeverity;
  title: string;
  explanation: string;
  status: FindingStatus;
  fieldLabel: string;
  fieldStatus: VerificationStatus;
  evidenceRequired?: string[];
};

export type VerificationItem = {
  label: string;
  status: VerificationStatus;
  detail: string;
};

export type VehicleRecord = {
  id: string;
  registrationNumber: string;
  vehicleClass: VehicleClass;
  make: string;
  model: string;
  fuelType: string;
  state: string;
  registrationStatus: "Active" | "Expired";
};

export type ChallanRecord = {
  id: string;
  challanNumber: string;
  vehicleNumber: string;
  vehicleClass: VehicleClass;
  offence: string;
  amount: number;
  date: string;
  time: string;
  location: string;
  paymentStatus: PaymentStatus;
  authority: string;
  summary: string;
};

export type EvidenceStrength = "Strong" | "Partial";

export type EvidenceItem = {
  id: string;
  name: string;
  kind: "government_record" | "citizen_upload" | "challan_record";
  status: "recommended" | "uploaded" | "optional" | "missing";
  supports: string;
  reason: string;
  extractedValue?: string;
  evidenceVehicleNumber?: string;
  evidenceLocation?: string;
  duplicateGroupKey?: string;
};

export type CitizenIssueSuggestion = {
  issue: string;
  confidence: "high" | "medium";
};

export type EvidenceExtraction = {
  documentType: "Registration Certificate" | "Challan image" | "Payment receipt" | "Other";
  vehicleNumber?: string;
  vehicleClass?: string;
  model?: string;
  paymentStatus?: string;
  sourceLabel: string;
};

export type DraftDispute = {
  issue: string;
  whatHappened: string;
  whatRecordsShow: string;
  evidenceAttached: string;
  requestedAction: string;
};

export type HeroCaseFlowStage =
  | "BUILDING"
  | "REVIEW"
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "RESOLVED";

export type MoreEvidenceFlowStage =
  | "REQUESTED"
  | "UPLOADED"
  | "RESUBMITTED"
  | "BACK_IN_REVIEW";

export type WrongVehicleFlowStage =
  | "REVIEW_REQUIRED"
  | "EVIDENCE_UPLOADED"
  | "SUBMITTED"
  | "RESOLVED";

export type LocationConflictFlowStage =
  | "REVIEW_REQUIRED"
  | "EVIDENCE_UPLOADED"
  | "SUBMITTED"
  | "RESOLVED";

export type CaseFlowKind = "hero" | "moreEvidence" | "wrongVehicle" | "locationConflict";

export type CaseFlowStage = HeroCaseFlowStage | MoreEvidenceFlowStage | WrongVehicleFlowStage | LocationConflictFlowStage;

export type CaseFlowState = {
  caseNumber: string;
  kind: CaseFlowKind;
  stage: CaseFlowStage;
  updatedAt: string;
};

export type CaseResolution = {
  title: string;
  summary: string;
};

export type FollowUpDraft = {
  message: string;
};

export type EscalationOption = {
  title: string;
  description: string;
  nextStep: string;
};

export type CaseRecord = {
  id: string;
  caseNumber: string;
  title: string;
  summary: string;
  state: CaseState;
  ageInDays?: number;
  nextAction: string;
  nextActionDetail: string;
  challan: ChallanRecord;
  vehicle: VehicleRecord;
  findings: Finding[];
  evidence: EvidenceItem[];
  evidenceStrength: EvidenceStrength;
  resolution?: CaseResolution;
};

export type TimelineEvent = {
  label: string;
  timestamp: string;
  description: string;
  meaning: string;
  action: string;
  state: TimelineState;
};
