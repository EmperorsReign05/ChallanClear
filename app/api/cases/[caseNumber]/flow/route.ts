import { NextRequest, NextResponse } from "next/server";

import { getCaseFlowState, updateCaseFlowState } from "@/lib/case-flow-store";
import { CaseFlowStage } from "@/lib/types";

type RouteContext = {
  params: Promise<{
    caseNumber: string;
  }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  const { caseNumber } = await context.params;
  const flow = getCaseFlowState(caseNumber);

  if (!flow) {
    return NextResponse.json({ error: "Case flow not found." }, { status: 404 });
  }

  return NextResponse.json(flow);
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { caseNumber } = await context.params;
  const body = (await request.json()) as { stage?: CaseFlowStage };

  if (!body.stage) {
    return NextResponse.json({ error: "Stage is required." }, { status: 400 });
  }

  const flow = updateCaseFlowState(caseNumber, body.stage);

  if (!flow) {
    return NextResponse.json({ error: "Case flow not found." }, { status: 404 });
  }

  return NextResponse.json(flow);
}
