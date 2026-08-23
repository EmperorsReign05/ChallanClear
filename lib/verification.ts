import { ChallanRecord, EvidenceItem, Finding, VehicleRecord } from "@/lib/types";

export function verifyChallan(
  challan: ChallanRecord,
  vehicle: VehicleRecord,
  evidence: EvidenceItem[]
): Finding[] {
  const findings: Finding[] = [];

  if (challan.vehicleClass !== vehicle.vehicleClass) {
    findings.push({
      id: `${challan.id}-vehicle-class`,
      type: "VEHICLE_CLASS_MISMATCH",
      severity: "critical",
      title: "Wrong vehicle information",
      explanation:
        "The challan records this vehicle as a Bus, while the vehicle record identifies it as a Motor Car.",
      status: "detected",
      fieldLabel: "Vehicle class",
      fieldStatus: "mismatch",
      evidenceRequired: ["Registration Certificate", "Challan photograph"]
    });
  }

  if (
    challan.paymentStatus === "Pending" &&
    evidence.some((item) => item.name === "Payment receipt" && item.status === "uploaded")
  ) {
    findings.push({
      id: `${challan.id}-payment`,
      type: "PAYMENT_MISMATCH",
      severity: "warning",
      title: "Payment mismatch",
      explanation:
        "Your payment appears successful, but the challan record has not yet reflected it.",
      status: "needs_review",
      fieldLabel: "Payment",
      fieldStatus: "review",
      evidenceRequired: ["Payment receipt"]
    });
  }

  return findings;
}
