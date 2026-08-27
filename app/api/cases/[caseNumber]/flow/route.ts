import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { CaseFlowStage } from "@/lib/types";

const prisma = new PrismaClient();

type RouteContext = {
  params: Promise<{
    caseNumber: string;
  }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  const { caseNumber } = await context.params;
  const dbCase = await prisma.caseRecord.findUnique({
    where: { caseNumber },
    select: { caseNumber: true, flowKind: true, flowStage: true, updatedAt: true }
  });

  if (!dbCase || !dbCase.flowKind || !dbCase.flowStage) {
    return NextResponse.json({ error: "Case flow not found." }, { status: 404 });
  }

  return NextResponse.json({
    caseNumber: dbCase.caseNumber,
    kind: dbCase.flowKind,
    stage: dbCase.flowStage,
    updatedAt: dbCase.updatedAt.toISOString(),
  });
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { caseNumber } = await context.params;
  const body = (await request.json()) as { stage?: CaseFlowStage };

  if (!body.stage) {
    return NextResponse.json({ error: "Stage is required." }, { status: 400 });
  }

  const dataToUpdate: any = { flowStage: body.stage };
  
  if (body.stage === "RESOLVED") {
    dataToUpdate.state = "RESOLVED";
  } else if (body.stage === "SUBMITTED") {
    dataToUpdate.state = "UNDER_REVIEW";
  }

  try {
    const updatedCase = await prisma.caseRecord.update({
      where: { caseNumber },
      data: dataToUpdate,
      select: { caseNumber: true, flowKind: true, flowStage: true, updatedAt: true }
    });

    return NextResponse.json({
      caseNumber: updatedCase.caseNumber,
      kind: updatedCase.flowKind,
      stage: updatedCase.flowStage,
      updatedAt: updatedCase.updatedAt.toISOString(),
    });
  } catch (error) {
    return NextResponse.json({ error: "Case flow not found or could not be updated." }, { status: 404 });
  }
}
