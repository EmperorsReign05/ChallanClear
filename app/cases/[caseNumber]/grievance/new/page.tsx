import { notFound } from "next/navigation";
import { fetchCase } from "@/lib/db";
import { FileSearch } from "lucide-react";
import { GrievanceFormWrapper } from "./form-wrapper";

type GrievancePageProps = {
  params: Promise<{
    caseNumber: string;
  }>;
};

export default async function GrievancePage({ params }: GrievancePageProps) {
  const { caseNumber } = await params;
  const caseRecord = await fetchCase(caseNumber);

  if (!caseRecord || caseRecord.id !== "case-hero") {
    notFound();
  }

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-16">
      <div className="flex flex-col items-center text-center mb-10">
         <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 mb-6 shadow-sm">
            <FileSearch className="h-8 w-8" />
         </div>
         <h1 className="text-3xl font-bold text-ink sm:text-4xl">Build your grievance</h1>
         <p className="mt-4 text-lg text-slate-600 max-w-2xl">
           Provide supporting evidence. We will help you structure the facts for the authority.
         </p>
      </div>

      <GrievanceFormWrapper caseRecord={caseRecord} />
    </section>
  );
}
