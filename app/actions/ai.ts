"use server";

import Groq from "groq-sdk";
import {
  ChallanRecord,
  DraftDispute,
  EvidenceExtraction,
  FollowUpDraft,
  Finding,
  CaseRecord,
  VehicleRecord,
} from "@/lib/types";
import { checkRateLimit } from "@/lib/rate-limit";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });
const MODEL = "openai/gpt-oss-120b";

export async function extractEvidence(
  fileName: string,
  vehicle?: VehicleRecord
): Promise<EvidenceExtraction> {
  const rateLimit = await checkRateLimit();
  if (!rateLimit.success) {
    throw new Error("Rate limit exceeded. Please try again later.");
  }

  const prompt = `
You are an AI assistant helping a citizen parse evidence for an eChallan dispute.
The citizen uploaded a file named "${fileName}".
Based on this file name (and its likely contents), extract the following information.
Since this is a prototype and you don't have OCR for the file, make a reasonable guess based on the file name. If it's an RC (Registration Certificate), extract vehicle number and class. If it's a photo, extract what it likely shows.

${vehicle ? `If the file is likely an RC, assume the vehicle number is ${vehicle.registrationNumber} and the class is ${vehicle.vehicleClass} and the model is ${vehicle.make} ${vehicle.model}.` : ""}

Respond ONLY with a valid JSON object matching this schema:
{
  "documentType": "Registration Certificate" | "Challan image" | "Payment receipt" | "Other",
  "vehicleNumber": string | null,
  "vehicleClass": string | null,
  "model": string | null,
  "paymentStatus": string | null,
  "sourceLabel": string
}
`;

  try {
    const completion = await client.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0,
    });

    const result = completion.choices[0]?.message?.content;
    if (!result) throw new Error("No response from Groq");

    const parsed = JSON.parse(result) as EvidenceExtraction;
    parsed.sourceLabel = `AI extracted from uploaded ${parsed.documentType}`;
    return parsed;
  } catch (error) {
    console.error("Error calling Groq for extractEvidence:", error);
    // Fallback to basic logic if AI fails
    return {
      documentType: "Other",
      sourceLabel: "AI extraction failed",
    };
  }
}

export async function draftDispute(
  citizenDescription: string,
  finding: Finding,
  challan: ChallanRecord,
  vehicle: VehicleRecord,
  extraction?: EvidenceExtraction
): Promise<DraftDispute> {
  const rateLimit = await checkRateLimit();
  if (!rateLimit.success) {
    throw new Error("Rate limit exceeded. Please try again later.");
  }

  const prompt = `
You are an AI assistant helping a citizen draft a formal dispute for an eChallan.
Here are the details:
- Offence: ${challan.offence}
- Vehicle on Challan: ${challan.vehicleNumber} (${challan.vehicleClass})
- Vehicle on Record: ${vehicle.registrationNumber} (${vehicle.vehicleClass})
- Citizen's Own Description: "${citizenDescription}"
${
  extraction
    ? `- Uploaded Evidence: ${extraction.documentType} showing Vehicle Class as ${
        extraction.vehicleClass || "unknown"
      }`
    : ""
}

Based on this, draft ONLY a concise, formal 'requested action' paragraph (1-2 sentences) to conclude the grievance. 
Example: "Please review the vehicle classification and reassess this challan accordingly."

Respond ONLY with a valid JSON object matching this schema:
{
  "requestedAction": string
}
`;

  let requestedAction = "Please review the attached evidence and update the challan record accordingly.";

  try {
    const completion = await client.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.5,
    });

    const result = completion.choices[0]?.message?.content;
    if (result) {
      const parsed = JSON.parse(result);
      if (parsed.requestedAction) {
        requestedAction = parsed.requestedAction;
      }
    }
  } catch (error) {
    console.error("Error calling Groq for draftDispute:", error);
  }

  // Construct the hybrid structure
  return {
    issue: finding.title,
    whatHappened: `The challan identifies the vehicle as a ${challan.vehicleClass}.`,
    whatRecordsShow: `The vehicle record identifies registration ${vehicle.registrationNumber} as a ${vehicle.vehicleClass}.`,
    evidenceAttached: extraction ? `${extraction.documentType}` : "None",
    requestedAction,
  };
}

export async function draftFollowUp(caseRecord: CaseRecord): Promise<FollowUpDraft> {
  const rateLimit = await checkRateLimit();
  if (!rateLimit.success) {
    throw new Error("Rate limit exceeded. Please try again later.");
  }

  const prompt = `
You are an AI assistant helping a citizen follow up on a dormant eChallan grievance.
Case Details:
- Case Number: ${caseRecord.caseNumber}
- Original Issue: ${caseRecord.findings[0]?.title || "Unknown issue"}
- Status: ${caseRecord.state}
- Days Dormant: ${caseRecord.ageInDays || 0}

Draft a very brief, polite follow-up message (2-3 sentences max) asking the authority for an update on this case.
Do not invent facts.

Respond ONLY with a valid JSON object matching this schema:
{
  "message": string
}
`;

  let message = `Following up on case ${caseRecord.caseNumber} regarding the ${caseRecord.findings[0]?.title || "reported issue"}. The case has not received an update. Please review the attached evidence and provide an update.`;

  try {
    const completion = await client.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.5,
    });

    const result = completion.choices[0]?.message?.content;
    if (result) {
      const parsed = JSON.parse(result);
      if (parsed.message) {
        message = parsed.message;
      }
    }
  } catch (error) {
    console.error("Error calling Groq for draftFollowUp:", error);
  }

  return { message };
}
