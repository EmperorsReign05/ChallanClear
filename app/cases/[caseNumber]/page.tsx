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
    const heroFinding = caseRecord.findings[0];
    return (
      <>
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <CaseActionCenter caseRecord={caseRecord} />
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-600">Hero case</p>
                  <h2 className="mt-1 text-2xl font-semibold text-ink">{caseRecord.caseNumber}</h2>
                  <p className="mt-1 text-sm text-slate-600">{caseRecord.title}</p>
                </div>
                <Badge tone="danger">Potential mismatch detected</Badge>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-surface p-4">
                  <p className="text-sm font-medium text-slate-600">Challan</p>
                  <dl className="mt-3 space-y-2 text-sm text-slate-700">
                    <div className="flex justify-between gap-3">
                      <dt>Vehicle number</dt>
                      <dd className="font-semibold text-ink">{caseRecord.challan.vehicleNumber}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt>Vehicle class</dt>
                      <dd className="font-semibold text-rose-700">{caseRecord.challan.vehicleClass}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt>Offence</dt>
                      <dd className="font-semibold text-ink">{caseRecord.challan.offence}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt>Amount</dt>
                      <dd className="font-semibold text-ink">Rs {caseRecord.challan.amount}</dd>
                    </div>
                  </dl>
                </div>
                <div className="rounded-2xl bg-mist p-4">
                  <p className="text-sm font-medium text-slate-600">Vehicle record</p>
                  <dl className="mt-3 space-y-2 text-sm text-slate-700">
                    <div className="flex justify-between gap-3">
                      <dt>Registration</dt>
                      <dd className="font-semibold text-ink">{caseRecord.vehicle.registrationNumber}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt>Vehicle class</dt>
                      <dd className="font-semibold text-emerald-700">{caseRecord.vehicle.vehicleClass}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt>Model</dt>
                      <dd className="font-semibold text-ink">
                        {caseRecord.vehicle.make} {caseRecord.vehicle.model}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt>Status</dt>
                      <dd className="font-semibold text-ink">{caseRecord.vehicle.registrationStatus}</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
                <p className="text-sm font-semibold">1 issue needs your attention</p>
                <p className="mt-2 text-sm leading-6">{heroFinding?.explanation}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href="#build-case"
                    className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-ink px-4 py-2 text-sm font-semibold text-white"
                  >
                    Build my case
                  </a>
                  <button className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-line px-4 py-2 text-sm font-semibold text-ink">
                    Proceed to payment
                  </button>
                </div>
              </div>
            </article>

            <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-600">Challan check</p>
                  <h2 className="mt-1 text-2xl font-semibold text-ink">
                    What we found
                  </h2>
                </div>
                <Badge tone="warning">Review dispute options</Badge>
              </div>
              <div className="mt-6 mb-6">
                <CaseSummary caseRecord={caseRecord} />
              </div>
              <ul className="mt-6 space-y-3">
                {heroVerification.map((item) => (
                  <VerificationItemComponent key={item.label} item={item} />
                ))}
              </ul>
              <div className="mt-6 rounded-2xl bg-slate-900 p-4 text-white">
                <p className="text-sm font-semibold">What this means</p>
                <p className="mt-2 text-sm leading-6 text-slate-200">
                  ChallanClear checks for concrete inconsistencies and helps you decide what
                  evidence could support the issue. It does not make a legal determination.
                </p>
              </div>
            </article>
          </div>
        </section>
        <HeroCaseExperience heroCase={caseRecord} />
      </>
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
