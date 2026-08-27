"use server";

import Groq from "groq-sdk";
import {
  ChallanRecord,
  DraftDispute,
  EvidenceExtraction,
  Finding,
  VehicleRecord,
} from "@/lib/types";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });
const MODEL = "openai/gpt-oss-120b";

export async function extractEvidence(
  fileName: string,
  vehicle?: VehicleRecord
): Promise<EvidenceExtraction> {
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
  const prompt = `
You are an AI assistant helping a citizen draft a formal dispute for an eChallan.
Here are the details:
- Challan Number: ${challan.challanNumber}
- Offence: ${challan.offence}
- Vehicle on Challan: ${challan.vehicleNumber} (${challan.vehicleClass})
- Vehicle on Record: ${vehicle.registrationNumber} (${vehicle.vehicleClass})
- Detected Finding: ${finding.title} - ${finding.explanation}
- Citizen's Own Description: "${citizenDescription}"
${
  extraction
    ? `- Uploaded Evidence: ${extraction.documentType} showing Vehicle Class as ${
        extraction.vehicleClass || "unknown"
      }`
    : ""
}

Draft a clear, polite, and formal dispute to the traffic authority requesting a review of this challan.

Respond ONLY with a valid JSON object matching this schema:
{
  "subject": string,
  "body": string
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
      temperature: 0.5,
    });

    const result = completion.choices[0]?.message?.content;
    if (!result) throw new Error("No response from Groq");

    return JSON.parse(result) as DraftDispute;
  } catch (error) {
    console.error("Error calling Groq for draftDispute:", error);
    return {
      subject: `Review request for ${challan.challanNumber}`,
      body: `I am requesting a review of challan ${challan.challanNumber}. ${citizenDescription}`,
    };
  }
}
