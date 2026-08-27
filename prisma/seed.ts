import { PrismaClient } from '@prisma/client';
import { cases } from '../lib/mock-data';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  // Clear existing data
  await prisma.evidenceItem.deleteMany({});
  await prisma.finding.deleteMany({});
  await prisma.caseRecord.deleteMany({});
  await prisma.challanRecord.deleteMany({});
  await prisma.vehicleRecord.deleteMany({});
  
  for (const caseData of cases) {
    // 1. Create Vehicle
    const vehicle = await prisma.vehicleRecord.upsert({
      where: { registrationNumber: caseData.vehicle.registrationNumber },
      update: {},
      create: {
        registrationNumber: caseData.vehicle.registrationNumber,
        vehicleClass: caseData.vehicle.vehicleClass,
        make: caseData.vehicle.make,
        model: caseData.vehicle.model,
        fuelType: caseData.vehicle.fuelType,
        state: caseData.vehicle.state,
        registrationStatus: caseData.vehicle.registrationStatus,
      },
    });

    // 2. Create Challan
    const challan = await prisma.challanRecord.upsert({
      where: { challanNumber: caseData.challan.challanNumber },
      update: {},
      create: {
        challanNumber: caseData.challan.challanNumber,
        vehicleNumber: caseData.challan.vehicleNumber,
        vehicleClass: caseData.challan.vehicleClass,
        offence: caseData.challan.offence,
        amount: caseData.challan.amount,
        date: caseData.challan.date,
        time: caseData.challan.time,
        location: caseData.challan.location,
        paymentStatus: caseData.challan.paymentStatus,
        authority: caseData.challan.authority,
        summary: caseData.challan.summary,
      },
    });

    // 3. Create Case
    const dbCase = await prisma.caseRecord.upsert({
      where: { caseNumber: caseData.caseNumber },
      update: {},
      create: {
        caseNumber: caseData.caseNumber,
        title: caseData.title,
        summary: caseData.summary,
        state: caseData.state,
        ageInDays: caseData.ageInDays ?? 0,
        nextAction: caseData.nextAction,
        nextActionDetail: caseData.nextActionDetail,
        evidenceStrength: caseData.evidenceStrength,
        resolutionTitle: caseData.resolution?.title,
        resolutionSummary: caseData.resolution?.summary,
        challanId: challan.id,
        vehicleId: vehicle.id,
        flowKind: caseData.id === 'case-hero' ? 'hero' : 
                  caseData.id === 'case-evidence' ? 'moreEvidence' :
                  caseData.id === 'case-wrong-vehicle' ? 'wrongVehicle' :
                  caseData.id === 'case-location' ? 'locationConflict' : null,
        flowStage: caseData.id === 'case-hero' ? 'BUILDING' : 
                   caseData.id === 'case-evidence' ? 'REQUESTED' :
                   caseData.id === 'case-wrong-vehicle' ? 'REVIEW_REQUIRED' :
                   caseData.id === 'case-location' ? 'REVIEW_REQUIRED' : null,
      },
    });

    // 4. Create Findings
    for (const finding of caseData.findings) {
      await prisma.finding.create({
        data: {
          type: finding.type,
          severity: finding.severity,
          title: finding.title,
          explanation: finding.explanation,
          status: finding.status,
          fieldLabel: finding.fieldLabel,
          fieldStatus: finding.fieldStatus,
          evidenceRequired: finding.evidenceRequired || [],
          caseId: dbCase.id,
        }
      });
    }

    // 5. Create Evidence
    for (const evidence of caseData.evidence) {
      await prisma.evidenceItem.create({
        data: {
          name: evidence.name,
          kind: evidence.kind,
          status: evidence.status,
          supports: evidence.supports,
          reason: evidence.reason,
          extractedValue: evidence.extractedValue,
          evidenceVehicleNumber: evidence.evidenceVehicleNumber,
          evidenceLocation: evidence.evidenceLocation,
          duplicateGroupKey: evidence.duplicateGroupKey,
          caseId: dbCase.id,
        }
      });
    }
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
