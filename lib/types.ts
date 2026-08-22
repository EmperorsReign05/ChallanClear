export type VehicleClass =
  | "Motor Car"
  | "Bus"
  | "Motorcycle"
  | "Goods Carrier";

export type ChallanStatus = "Unpaid" | "Disputed" | "Resolved" | "Paid";

export type PaymentStatus = "Pending" | "Successful" | "Not initiated";

export type VerificationStatus = "match" | "mismatch" | "review";

export type DisputeStatus =
  | "Submitted"
  | "Evidence received"
  | "Forwarded for review"
  | "Authority review"
  | "Decision"
  | "Resolved";

export type TimelineState = "complete" | "current" | "upcoming";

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
  status: ChallanStatus;
  paymentStatus: PaymentStatus;
  authority: string;
  summary: string;
  dataConsistencyScore: number;
  issueDetected?: string;
};

export type DashboardCase = {
  challan: ChallanRecord;
  vehicle: VehicleRecord;
  verification: VerificationItem[];
  nextAction: string;
};

export type TimelineEvent = {
  label: string;
  timestamp: string;
  description: string;
  state: TimelineState;
};
