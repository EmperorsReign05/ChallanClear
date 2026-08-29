"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CaseRecord } from "@/lib/types";
import { HeroCaseWorkbench } from "@/components/hero-case-workbench";
import { motion } from "framer-motion";

type Props = {
  caseRecord: CaseRecord;
};

export function GrievanceFormWrapper({ caseRecord }: Props) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmission() {
    setIsSubmitting(true);
    try {
      await fetch(`/api/cases/${caseRecord.caseNumber}/flow`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage: "SUBMITTED" })
      });
      router.push(`/cases/${caseRecord.caseNumber}`);
    } catch (e) {
      console.error(e);
      setIsSubmitting(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <HeroCaseWorkbench 
         heroCase={caseRecord} 
         onSubmitted={handleSubmission}
         isSubmitting={isSubmitting}
      />
    </motion.div>
  );
}
