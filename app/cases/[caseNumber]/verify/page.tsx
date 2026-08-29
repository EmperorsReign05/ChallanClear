import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/badge";
import { fetchCase } from "@/lib/db";
import { ArrowRight, FileSearch } from "lucide-react";

type VerifyPageProps = {
  params: Promise<{
    caseNumber: string;
  }>;
};

export default async function VerifyPage({ params }: VerifyPageProps) {
  const { caseNumber } = await params;
  const caseRecord = await fetchCase(caseNumber);

  if (!caseRecord || caseRecord.id !== "case-hero") {
    notFound();
  }

  const finding = caseRecord.findings[0];

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-16">
      <div className="flex flex-col items-center text-center mb-10">
         <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 mb-6 shadow-sm">
            <FileSearch className="h-8 w-8" />
         </div>
         <h1 className="text-3xl font-bold text-ink sm:text-4xl">We found a discrepancy</h1>
         <p className="mt-4 text-lg text-slate-600 max-w-2xl">
           We&apos;ve analyzed your challan against official vehicle records. Here is what we found.
         </p>
      </div>

      <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-alert via-primary-500 to-alert" />
        
        <div className="flex flex-wrap items-center justify-between gap-3 mt-2">
          <div>
            <h2 className="text-xl font-bold text-ink">Challan vs. Vehicle Record</h2>
          </div>
          <Badge tone="warning">Data Mismatch</Badge>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 relative">
          {/* Subtle connecting line for desktop */}
          <div className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-px bg-slate-300 z-0" />
          
          <div className="rounded-2xl border border-line bg-surface p-5 relative z-10 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">On the Challan</p>
            <dl className="space-y-4 text-sm text-slate-700">
              <div>
                <dt className="text-xs text-slate-500 mb-1">Vehicle number</dt>
                <dd className="font-semibold text-ink text-base">{caseRecord.challan.vehicleNumber}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 mb-1">Vehicle class</dt>
                <dd className="font-bold text-rose-600 text-base">{caseRecord.challan.vehicleClass}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 mb-1">Offence</dt>
                <dd className="font-semibold text-ink">{caseRecord.challan.offence}</dd>
              </div>
            </dl>
          </div>
          
          <div className="rounded-2xl border border-primary-100 bg-primary-50 p-5 relative z-10 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary-700 mb-4">Official Record</p>
            <dl className="space-y-4 text-sm text-slate-700">
              <div>
                <dt className="text-xs text-slate-500 mb-1">Registration</dt>
                <dd className="font-semibold text-ink text-base">{caseRecord.vehicle.registrationNumber}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 mb-1">Vehicle class</dt>
                <dd className="font-bold text-emerald-600 text-base">{caseRecord.vehicle.vehicleClass}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 mb-1">Model</dt>
                <dd className="font-semibold text-ink">
                  {caseRecord.vehicle.make} {caseRecord.vehicle.model}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="text-base font-bold text-amber-900">Why it matters</h3>
          <p className="mt-2 text-sm leading-6 text-amber-950 font-medium">
            Traffic violations and fine amounts are often calculated based on the vehicle classification. 
            If your {caseRecord.vehicle.make} {caseRecord.vehicle.model} was incorrectly classified as a {caseRecord.challan.vehicleClass}, 
            the challan may be invalid or the fine amount may be incorrect.
          </p>
        </div>
        
        <div className="mt-8 pt-6 border-t border-line flex justify-end">
          <Link
            href={`/cases/${caseNumber}/grievance/new` as any}
            className="group flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-base font-semibold text-white transition-all hover:bg-primary-500 hover:shadow-md"
          >
            Proceed to File Grievance
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </article>
    </section>
  );
}
