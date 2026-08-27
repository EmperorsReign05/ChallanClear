import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { defaultCaseFlows } from "@/lib/case-flow-defaults";
import { CaseFlowState } from "@/lib/types";

const dataDirectory = path.join(process.cwd(), "data");
const flowFilePath = path.join(dataDirectory, "case-flows.json");

async function ensureFlowFile() {
  await mkdir(dataDirectory, { recursive: true });

  try {
    await readFile(flowFilePath, "utf8");
  } catch {
    await writeFile(flowFilePath, JSON.stringify(defaultCaseFlows, null, 2), "utf8");
  }
}

async function readFlows() {
  await ensureFlowFile();
  const raw = await readFile(flowFilePath, "utf8");
  return JSON.parse(raw) as CaseFlowState[];
}

async function writeFlows(flows: CaseFlowState[]) {
  await writeFile(flowFilePath, JSON.stringify(flows, null, 2), "utf8");
}

export async function ensureDefaultCaseFlows() {
  const existingFlows = await readFlows();
  const merged = [...existingFlows];

  for (const defaultFlow of defaultCaseFlows) {
    if (!merged.some((entry) => entry.caseNumber === defaultFlow.caseNumber)) {
      merged.push(defaultFlow);
    }
  }

  if (merged.length !== existingFlows.length) {
    await writeFlows(merged);
  }
}

export async function getCaseFlowState(caseNumber: string) {
  await ensureDefaultCaseFlows();
  const flows = await readFlows();
  return flows.find((entry) => entry.caseNumber === caseNumber) ?? null;
}

export async function updateCaseFlowState(
  caseNumber: string,
  stage: CaseFlowState["stage"]
) {
  await ensureDefaultCaseFlows();
  const flows = await readFlows();
  const index = flows.findIndex((entry) => entry.caseNumber === caseNumber);

  if (index === -1) {
    return null;
  }

  const next: CaseFlowState = {
    ...flows[index],
    stage,
    updatedAt: new Date().toISOString()
  };

  flows[index] = next;
  await writeFlows(flows);

  return next;
}
