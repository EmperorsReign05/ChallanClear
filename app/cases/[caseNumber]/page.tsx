import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/badge";
import { CaseActionCenter } from "@/components/case-action-center";
import { CaseSummary } from "@/components/case-summary";
import { HeroCaseExperience } from "@/components/hero-case-experience";
import { MoreEvidencePanel } from "@/components/more-evidence-panel";
import { WrongVehiclePanel } from "@/components/wrong-vehicle-panel";
import { LocationConflictPanel } from "@/components/location-conflict-panel";
import { VerificationItem as VerificationItemComponent } from "@/components/verification-item";
import { heroVerification } from "@/lib/mock-data";
import { fetchCase } from "@/lib/db";

type CasePageProps = {
  params: Promise<{
    caseNumber: string;
  }>;
};

export default async function CasePage({ params }: CasePageProps) {
  const { caseNumber } = await params;
  const caseRecord = await fetchCase(caseNumber);

  if (!caseRecord) {
    notFound();
  }

  // Render hero specific layout if it's the hero case
  if (caseRecord.id === "case-hero") {
    return (
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-16">
        <CaseActionCenter caseRecord={caseRecord} />
        
        <div className="mt-8 rounded-[1.75rem] border border-line bg-white/70 backdrop-blur-xl p-6 shadow-card">
          <div className="flex items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-ink">
                Case Timeline
              </h2>
              <p className="text-sm text-slate-600 mt-1">Track updates and follow-ups.</p>
            </div>
            <Badge tone="neutral">Tracking</Badge>
          </div>
          
          <CaseSummary caseRecord={caseRecord} />
          
          <div className="mt-10 pt-10 border-t border-line">
            <HeroCaseExperience heroCase={caseRecord} />
          </div>
        </div>
      </section>
    );
  }

  // Route specific components based on seeded case IDs
  switch (caseRecord.id) {
    case "case-evidence":
      return <MoreEvidencePanel caseRecord={caseRecord} />;
    case "case-wrong-vehicle":
      return <WrongVehiclePanel caseRecord={caseRecord} />;
    case "case-location":
      return <LocationConflictPanel caseRecord={caseRecord} />;
    case "case-follow-up":
    case "case-escalation":
    case "case-duplicate":
      return (
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <CaseActionCenter caseRecord={caseRecord} />
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
             <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
               <CaseSummary caseRecord={caseRecord} />
             </div>
          </div>
        </section>
      );
    case "case-payment":
      return (
        <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
            <div className="flex items-center justify-between gap-3">
               <div>
                  <p className="text-sm font-medium text-slate-600">Payment check</p>
                  <h1 className="mt-1 text-2xl font-bold text-ink">Potential mismatch detected</h1>
               </div>
               <Badge tone="danger">Needs review</Badge>
            </div>
            
            <div className="mt-6 rounded-2xl bg-surface p-4">
               <dl className="space-y-4 text-sm text-slate-700">
                  <div className="flex justify-between gap-3">
                    <dt>Payment</dt>
                    <dd className="font-semibold text-emerald-700">Successful</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt>Challan</dt>
                    <dd className="font-semibold text-amber-700">Pending</dd>
                  </div>
               </dl>
            </div>

            <p className="mt-6 text-sm leading-6 text-slate-700 font-semibold">
              Your payment appears successful, but the challan record has not yet reflected it.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
               <button className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-ink px-4 py-2 text-sm font-semibold text-white">
                 Review grievance options
               </button>
               <button className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-line px-4 py-2 text-sm font-semibold text-ink">
                 Proceed to payment
               </button>
            </div>
          </div>
        </section>
      );
    default:
      return (
        <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-card">
            <h1 className="text-2xl font-bold">Case {caseNumber}</h1>
            <p className="mt-2 text-slate-600">{caseRecord.summary}</p>
          </div>
        </section>
      );
  }
}
