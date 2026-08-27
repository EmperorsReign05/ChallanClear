"use server";

import { prisma } from "@/lib/db";
import { FollowUpDraft } from "@/lib/types";
import { revalidatePath } from "next/cache";

export async function sendFollowUp(caseNumber: string, draft: FollowUpDraft) {
  try {
    await prisma.caseRecord.update({
      where: { caseNumber },
      data: {
        state: "UNDER_REVIEW", // Simulates the case going back to authority review
        ageInDays: 0, // Reset the stall counter
        // Optionally, in a real system we would save the draft text in a message history
      },
    });

    // Revalidate paths so the UI updates immediately
    revalidatePath(`/cases/${caseNumber}`);
    revalidatePath("/");

    return { success: true };
  } catch (error) {
    console.error("Error sending follow-up:", error);
    return { success: false, error: "Failed to send follow-up." };
  }
}

export async function escalateCase(caseNumber: string, optionTitle: string) {
  try {
    // If escalated, transition state to FORWARDED or similar
    await prisma.caseRecord.update({
      where: { caseNumber },
      data: {
        state: "FORWARDED", // Simulates moving up to a higher authority
        nextActionDetail: `Escalated via: ${optionTitle}`,
      },
    });

    revalidatePath(`/cases/${caseNumber}`);
    revalidatePath("/");

    return { success: true };
  } catch (error) {
    console.error("Error escalating case:", error);
    return { success: false, error: "Failed to escalate case." };
  }
}
