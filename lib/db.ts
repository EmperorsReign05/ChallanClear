import { PrismaClient } from "@prisma/client";
import { CaseRecord, CaseState, EvidenceStrength, VehicleClass, PaymentStatus, FindingType, FindingSeverity, FindingStatus, VerificationStatus } from "./types";
import { verifyChallan } from "./verification";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

/**
 * Fetches all cases from Prisma and maps them to the CaseRecord type expected by the UI.
 */
export async function fetchAllCases(): Promise<CaseRecord[]> {
  const dbCases = await prisma.caseRecord.findMany({
    include: {
      challan: true,
      vehicle: true,
      findings: true,
      evidence: true,
    },
    orderBy: {
      createdAt: 'asc'
    }
  });

  return dbCases.map(mapPrismaToCaseRecord);
}

/**
 * Fetches a single case from Prisma and maps it to the CaseRecord type expected by the UI.
 */
export async function fetchCase(caseNumber: string): Promise<CaseRecord | null> {
  const dbCase = await prisma.caseRecord.findUnique({
    where: { caseNumber },
    include: {
      challan: true,
      vehicle: true,
      findings: true,
      evidence: true,
    },
  });

  if (!dbCase) return null;

  return mapPrismaToCaseRecord(dbCase);
}

function mapPrismaToCaseRecord(dbCase: any): CaseRecord {
  const mapped: CaseRecord = {
    id: dbCase.flowKind === 'hero' ? 'case-hero' : 
        dbCase.flowKind === 'moreEvidence' ? 'case-evidence' : 
        dbCase.flowKind === 'wrongVehicle' ? 'case-wrong-vehicle' : 
        dbCase.flowKind === 'locationConflict' ? 'case-location' : 
        dbCase.id, // For fallback matching with mock ID logic if needed
    caseNumber: dbCase.caseNumber,
    title: dbCase.title,
    summary: dbCase.summary,
    state: dbCase.state as CaseState,
    ageInDays: dbCase.ageInDays ?? 0,
    nextAction: dbCase.nextAction,
    nextActionDetail: dbCase.nextActionDetail,
    evidenceStrength: dbCase.evidenceStrength as EvidenceStrength,
    challan: {
      id: dbCase.challan.id,
      challanNumber: dbCase.challan.challanNumber,
      vehicleNumber: dbCase.challan.vehicleNumber,
      vehicleClass: dbCase.challan.vehicleClass as VehicleClass,
      offence: dbCase.challan.offence,
      amount: dbCase.challan.amount,
      date: dbCase.challan.date,
      time: dbCase.challan.time,
      location: dbCase.challan.location,
      paymentStatus: dbCase.challan.paymentStatus as PaymentStatus,
      authority: dbCase.challan.authority,
      summary: dbCase.challan.summary,
    },
    vehicle: {
      id: dbCase.vehicle.id,
      registrationNumber: dbCase.vehicle.registrationNumber,
      vehicleClass: dbCase.vehicle.vehicleClass as VehicleClass,
      make: dbCase.vehicle.make,
      model: dbCase.vehicle.model,
      fuelType: dbCase.vehicle.fuelType,
      state: dbCase.vehicle.state,
      registrationStatus: dbCase.vehicle.registrationStatus as "Active" | "Expired",
    },
    findings: dbCase.findings.map((f: any) => ({
      id: f.id,
      type: f.type as FindingType,
      severity: f.severity as FindingSeverity,
      title: f.title,
      explanation: f.explanation,
      status: f.status as FindingStatus,
      fieldLabel: f.fieldLabel,
      fieldStatus: f.fieldStatus as VerificationStatus,
      evidenceRequired: f.evidenceRequired,
    })),
    evidence: dbCase.evidence.map((e: any) => ({
      id: e.id,
      name: e.name,
      kind: e.kind,
      status: e.status,
      supports: e.supports,
      reason: e.reason,
      extractedValue: e.extractedValue ?? undefined,
      evidenceVehicleNumber: e.evidenceVehicleNumber ?? undefined,
      evidenceLocation: e.evidenceLocation ?? undefined,
      duplicateGroupKey: e.duplicateGroupKey ?? undefined,
    })),
  };

  if (dbCase.resolutionTitle && dbCase.resolutionSummary) {
    mapped.resolution = {
      title: dbCase.resolutionTitle,
      summary: dbCase.resolutionSummary,
    };
  }

  // To ensure the verification findings are correctly formatted based on UI logic
  // (In case the DB findings aren't perfectly synced with verification logic)
  mapped.findings = verifyChallan(mapped.challan, mapped.vehicle, mapped.evidence);
  
  // We use the findings from verification logic to overwrite DB findings 
  // because verification logic dynamically generates field status based on evidence.
  
  return mapped;
}
