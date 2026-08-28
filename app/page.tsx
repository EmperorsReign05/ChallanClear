import Link from "next/link";

import { Badge } from "@/components/badge";
import { StatCard } from "@/components/stat-card";
import { fetchAllCases } from "@/lib/db";
import { groupCasesByAttention, getCaseStatePresentation } from "@/lib/case-state";

export default async function HomePage() {
  const cases = await fetchAllCases();
  const caseInbox = groupCasesByAttention(cases);
  const heroCase = cases.find(c => c.caseNumber === "CC-28491") || cases[0];

  return (
    <main className="pb-16">
      <section className="border-b border-line bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-lg font-semibold text-ink">ChallanClear</p>
            <p className="text-sm text-slate-600">Understand. Verify. Build your case. Resolve.</p>
          </div>
          <Badge>Prototype with synthetic data</Badge>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-16">
        <div>
          <Badge tone="warning">Citizen-side verification layer</Badge>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            From "Something is wrong"
          </h1>
          <p className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            to "Here's what happens next."
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">
            ChallanClear helps citizens identify inconsistencies, build evidence, raise
            structured disputes, and stay informed until the issue is resolved.
          </p>

          <div className="mt-8 rounded-[1.5rem] border border-line bg-white p-5 shadow-card sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row">
              <label className="flex-1">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  Challan number
                </span>
                <input
                  defaultValue={heroCase.challan.challanNumber}
                  className="w-full rounded-2xl border border-line px-4 py-3 text-base text-ink outline-none ring-0 transition focus:border-blue-500"
                  placeholder="Enter challan number"
                />
              </label>
              <label className="flex-1">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  Vehicle number
                </span>
                <input
                  defaultValue={heroCase.challan.vehicleNumber}
                  className="w-full rounded-2xl border border-line px-4 py-3 text-base text-ink outline-none ring-0 transition focus:border-blue-500"
                  placeholder="Enter vehicle number"
                />
              </label>
            </div>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/cases/CC-28491"
                className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-950"
              >
                Check my challan
              </Link>
              <p className="text-sm text-slate-600">
                Demo starts with the seeded family-inspired case where a car was recorded
                as a bus.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <StatCard
              label="Cases needing attention"
              value={String(caseInbox.needsAttention.length)}
              helper="Evidence and follow-up requests are prioritized first."
            />
            <StatCard
              label="Waiting for authority"
              value={String(caseInbox.inProgress.length)}
              helper="Cases that are currently under review."
            />
            <StatCard
              label="Recently resolved"
              value={String(caseInbox.resolved.length)}
              helper="Synthetic cases already corrected or reconciled."
            />
          </div>
        </div>

        <aside className="rounded-[1.75rem] border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 shadow-card">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-800">
            How it works
          </p>
          <ol className="mt-6 space-y-5">
            <li>
              <p className="font-semibold text-ink">1. Understand</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Start with the challan, then see what looks unusual in plain language.
              </p>
            </li>
            <li>
              <p className="font-semibold text-ink">2. Verify</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Compare the challan with vehicle records and supporting evidence.
              </p>
            </li>
            <li>
              <p className="font-semibold text-ink">3. Build your grievance</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Structure the issue, attach evidence, submit, and track what happens next.
              </p>
            </li>
          </ol>
        </aside>
      </section>



      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-600">Action Center</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                Your cases
              </h2>
            </div>
            <Badge>Dashboard</Badge>
          </div>

          <div className="mt-6 space-y-6">
            <section>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-ink">
                  You have {caseInbox.needsAttention.length} case needing attention
                </h3>
              </div>
              <div className="mt-3 space-y-3">
                {caseInbox.needsAttention.length > 0 ? caseInbox.needsAttention.map((entry) => {
                  const state = getCaseStatePresentation(entry.state);
                  return (
                    <Link
                      key={entry.id}
                      href={`/cases/${entry.caseNumber}`}
                      className="block rounded-2xl border border-line bg-surface p-4 transition hover:border-blue-200"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-ink">{entry.caseNumber}</p>
                          <p className="text-sm text-slate-600">{entry.title}</p>
                        </div>
                        <Badge tone={state.badgeTone}>{state.label}</Badge>
                      </div>
                      <p className="mt-3 text-sm text-slate-700">{entry.nextActionDetail}</p>
                      <div className="mt-4 flex">
                        <span className="inline-flex min-h-11 items-center justify-center rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-white">
                          Continue &rarr;
                        </span>
                      </div>
                    </Link>
                  );
                }) : (
                  <p className="text-sm text-slate-600">No cases currently need your attention.</p>
                )}
              </div>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-ink">Waiting for authority</h3>
              <div className="mt-3 space-y-3">
                {caseInbox.inProgress.length > 0 ? caseInbox.inProgress.map((entry) => {
                  const state = getCaseStatePresentation(entry.state);
                  return (
                    <Link
                      key={entry.id}
                      href={`/cases/${entry.caseNumber}`}
                      className="block rounded-2xl border border-line bg-surface p-4 transition hover:border-blue-200"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-ink">{entry.caseNumber}</p>
                          <p className="text-sm text-slate-600">{entry.summary}</p>
                        </div>
                        <Badge tone={state.badgeTone}>{state.label}</Badge>
                      </div>
                      <div className="mt-3 grid gap-3 text-sm text-slate-700 sm:grid-cols-3">
                        <p>
                          <span className="block text-xs uppercase tracking-wide text-slate-500">
                            What happened
                          </span>
                          {entry.challan.offence}
                        </p>
                        <p>
                          <span className="block text-xs uppercase tracking-wide text-slate-500">
                            What we found
                          </span>
                          {entry.findings[0]?.explanation ?? "Authority still reviewing the case."}
                        </p>
                        <p>
                          <span className="block text-xs uppercase tracking-wide text-slate-500">
                            Next action
                          </span>
                          {entry.nextActionDetail}
                        </p>
                      </div>
                      <div className="mt-4 flex">
                        <span className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800">
                          View case &rarr;
                        </span>
                      </div>
                    </Link>
                  );
                }) : (
                  <p className="text-sm text-slate-600">No active cases under review.</p>
                )}
              </div>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-ink">Recently resolved</h3>
              <div className="mt-3 space-y-3">
                {caseInbox.resolved.length > 0 ? caseInbox.resolved.map((entry) => {
                  const state = getCaseStatePresentation(entry.state);
                  return (
                    <Link
                      key={entry.id}
                      href={`/cases/${entry.caseNumber}`}
                      className="block rounded-2xl border border-line bg-surface p-4 transition hover:border-blue-200"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-ink">{entry.caseNumber}</p>
                          <p className="text-sm text-slate-600">{entry.title}</p>
                        </div>
                        <Badge tone={state.badgeTone}>{state.label}</Badge>
                      </div>
                      <p className="mt-3 text-sm text-slate-700">
                        {entry.resolution?.summary ?? entry.nextActionDetail}
                      </p>
                      <div className="mt-4 flex">
                        <span className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800">
                          View resolution &rarr;
                        </span>
                      </div>
                    </Link>
                  );
                }) : (
                  <p className="text-sm text-slate-600">No resolved cases.</p>
                )}
              </div>
            </section>
          </div>
        </article>
      </section>
    </main>
  );
}
