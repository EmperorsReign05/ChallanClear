import { ChallanRecord, EvidenceItem, Finding, VehicleRecord } from "@/lib/types";

export function verifyChallan(
  challan: ChallanRecord,
  vehicle: VehicleRecord,
  evidence: EvidenceItem[]
): Finding[] {
  const findings: Finding[] = [];
  const supportingVehicleEvidence = evidence.find(
    (item) =>
      typeof item.evidenceVehicleNumber === "string" &&
      item.status === "uploaded"
  );
  const locationEvidence = evidence.find(
    (item) => typeof item.evidenceLocation === "string" && item.status === "uploaded"
  );
  const duplicateEvidence = evidence.filter(
    (item) => typeof item.duplicateGroupKey === "string" && item.status === "uploaded"
  );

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
    supportingVehicleEvidence?.evidenceVehicleNumber &&
    supportingVehicleEvidence.evidenceVehicleNumber !== challan.vehicleNumber
  ) {
    findings.push({
      id: `${challan.id}-registration`,
      type: "REGISTRATION_MISMATCH",
      severity: "critical",
      title: "Wrong vehicle",
      explanation: `The challan references vehicle ${challan.vehicleNumber}, but the supporting evidence points to ${supportingVehicleEvidence.evidenceVehicleNumber}.`,
      status: "detected",
      fieldLabel: "Registration",
      fieldStatus: "mismatch",
      evidenceRequired: ["Challan image", "Vehicle photograph"]
    });
  }

  if (duplicateEvidence.length >= 2) {
    findings.push({
      id: `${challan.id}-duplicate`,
      type: "DUPLICATE_CHALLAN",
      severity: "warning",
      title: "Potential duplicate challan",
      explanation:
        "The available records suggest two challans may refer to the same incident, so this case may need duplicate review.",
      status: "needs_review",
      fieldLabel: "Duplicate check",
      fieldStatus: "review",
      evidenceRequired: ["Duplicate challan records"]
    });
  }

  if (
    locationEvidence?.evidenceLocation &&
    locationEvidence.evidenceLocation !== challan.location
  ) {
    findings.push({
      id: `${challan.id}-location`,
      type: "LOCATION_CONFLICT",
      severity: "warning",
      title: "Potential location conflict",
      explanation: `The challan records the incident location as ${challan.location}, but the supporting evidence points to ${locationEvidence.evidenceLocation}.`,
      status: "needs_review",
      fieldLabel: "Location",
      fieldStatus: "review",
      evidenceRequired: ["Location evidence", "Travel or parking record"]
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
