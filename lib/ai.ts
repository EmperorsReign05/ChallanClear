import {
  ChallanRecord,
  CitizenIssueSuggestion,
  DraftDispute,
  EvidenceExtraction,
  Finding,
  VehicleRecord
} from "@/lib/types";

export function extractEvidence(fileName: string): EvidenceExtraction {
  const normalized = fileName.toLowerCase();

  if (normalized.includes("rc") || normalized.includes("registration")) {
    return {
      documentType: "Registration Certificate",
      vehicleNumber: "RJ14XX1234",
      vehicleClass: "Motor Car",
      model: "Hyundai i20",
      sourceLabel: "AI extracted from uploaded RC"
    };
  }

  if (normalized.includes("challan") || normalized.includes("photo")) {
    return {
      documentType: "Challan image",
      vehicleNumber: "RJ14XX1234",
      vehicleClass: "Bus",
      sourceLabel: "AI extracted from uploaded challan image"
    };
  }

  if (normalized.includes("receipt") || normalized.includes("payment")) {
    return {
      documentType: "Payment receipt",
      paymentStatus: "Successful",
      sourceLabel: "AI extracted from uploaded payment receipt"
    };
  }

  return {
    documentType: "Other",
    sourceLabel: "AI extracted from uploaded document"
  };
}

export function extractEvidenceForVehicle(
  fileName: string,
  vehicle: VehicleRecord
): EvidenceExtraction {
  const normalized = fileName.toLowerCase();

  if (normalized.includes("rc") || normalized.includes("registration")) {
    return {
      documentType: "Registration Certificate",
      vehicleNumber: vehicle.registrationNumber,
      vehicleClass: vehicle.vehicleClass,
      model: `${vehicle.make} ${vehicle.model}`,
      sourceLabel: "AI extracted from uploaded RC"
    };
  }

  return extractEvidence(fileName);
}

export function explainFinding(
  finding: Finding,
  challan: ChallanRecord,
  vehicle: VehicleRecord,
  extraction?: EvidenceExtraction
): string {
  if (finding.type === "VEHICLE_CLASS_MISMATCH") {
    const evidenceLine = extraction?.vehicleClass
      ? ` The uploaded ${extraction.documentType} identifies the vehicle class as ${extraction.vehicleClass}.`
      : "";

    return `Your challan identifies the vehicle as ${challan.vehicleClass}, while the vehicle record identifies it as ${vehicle.vehicleClass}.${evidenceLine} This may be worth disputing based on the synthetic records.`;
  }

  if (finding.type === "PAYMENT_MISMATCH") {
    return "Your payment appears successful, but the challan record still shows pending. Do not pay again while this synthetic payment mismatch is being reviewed.";
  }

  return finding.explanation;
}

export function draftDispute(
  citizenDescription: string,
  finding: Finding,
  challan: ChallanRecord,
  vehicle: VehicleRecord,
  extraction?: EvidenceExtraction
): DraftDispute {
  const extractionSentence = extraction?.vehicleClass
    ? ` The uploaded ${extraction.documentType.toLowerCase()} also identifies the vehicle class as ${extraction.vehicleClass}.`
    : "";

  const userContext = citizenDescription.trim()
    ? ` The citizen reported: "${citizenDescription.trim()}".`
    : "";

  return {
    subject: `Review request for ${challan.challanNumber}`,
    body: `The vehicle associated with challan ${challan.challanNumber} appears to have been incorrectly classified. The challan identifies the vehicle as ${challan.vehicleClass}, whereas the vehicle record identifies it as ${vehicle.vehicleClass}.${extractionSentence} Supporting records are attached for verification.${userContext} I request that the vehicle classification and challan details be reviewed.`
  };
}

export function interpretCitizenDescription(input: string): CitizenIssueSuggestion[] {
  const lower = input.toLowerCase();
  const suggestions: CitizenIssueSuggestion[] = [];

  if (lower.includes("bus") || lower.includes("car") || lower.includes("class")) {
    suggestions.push({
      issue: "Wrong vehicle information",
      confidence: "high"
    });
  }

  if (lower.includes("photo") || lower.includes("not my car")) {
    suggestions.push({
      issue: "Possible wrong vehicle",
      confidence: "medium"
    });
  }

  if (suggestions.length === 0) {
    suggestions.push({
      issue: "Potential challan inconsistency",
      confidence: "medium"
    });
  }

  return suggestions;
}
