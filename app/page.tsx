import Link from "next/link";

import { Badge } from "@/components/badge";
import { StatCard } from "@/components/stat-card";
import { Timeline } from "@/components/timeline";
import { VerificationItem } from "@/components/verification-item";
import { caseInbox, cases, heroCase, heroTimeline, heroVerification } from "@/lib/mock-data";
import { getCaseStatePresentation } from "@/lib/case-state";

const heroFinding = heroCase.findings[0];

export default function HomePage() {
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
            Received a challan?
          </h1>
          <p className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Understand it. Check it. Resolve it.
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
                href="#hero-case"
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
              label="In progress"
              value={String(caseInbox.inProgress.length)}
              helper="Cases that are currently with the reviewing authority."
            />
            <StatCard
              label="Resolved"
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
              <p className="font-semibold text-ink">3. Build your case</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Structure the issue, attach the right documents, and follow what happens next.
              </p>
            </li>
          </ol>
        </aside>
      </section>

      <section id="hero-case" className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-600">Hero case</p>
                <h2 className="mt-1 text-2xl font-semibold text-ink">{heroCase.caseNumber}</h2>
                <p className="mt-1 text-sm text-slate-600">{heroCase.title}</p>
              </div>
              <Badge tone="danger">Potential mismatch detected</Badge>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-surface p-4">
                <p className="text-sm font-medium text-slate-600">Challan</p>
                <dl className="mt-3 space-y-2 text-sm text-slate-700">
                  <div className="flex justify-between gap-3">
                    <dt>Vehicle number</dt>
                    <dd className="font-semibold text-ink">{heroCase.challan.vehicleNumber}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt>Vehicle class</dt>
                    <dd className="font-semibold text-rose-700">{heroCase.challan.vehicleClass}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt>Offence</dt>
                    <dd className="font-semibold text-ink">{heroCase.challan.offence}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt>Amount</dt>
                    <dd className="font-semibold text-ink">Rs {heroCase.challan.amount}</dd>
                  </div>
                </dl>
              </div>
              <div className="rounded-2xl bg-mist p-4">
                <p className="text-sm font-medium text-slate-600">Vehicle record</p>
                <dl className="mt-3 space-y-2 text-sm text-slate-700">
                  <div className="flex justify-between gap-3">
                    <dt>Registration</dt>
                    <dd className="font-semibold text-ink">
                      {heroCase.vehicle.registrationNumber}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt>Vehicle class</dt>
                    <dd className="font-semibold text-emerald-700">
                      {heroCase.vehicle.vehicleClass}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt>Model</dt>
                    <dd className="font-semibold text-ink">
                      {heroCase.vehicle.make} {heroCase.vehicle.model}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt>Status</dt>
                    <dd className="font-semibold text-ink">
                      {heroCase.vehicle.registrationStatus}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
              <p className="text-sm font-semibold">1 issue needs your attention</p>
              <p className="mt-2 text-sm leading-6">{heroFinding?.explanation}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="#build-case"
                  className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-ink px-4 py-2 text-sm font-semibold text-white"
                >
                  Build my case
                </Link>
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
                  Explicit findings, not a score
                </h2>
              </div>
              <Badge tone="warning">Review dispute options</Badge>
            </div>
            <ul className="mt-6 space-y-3">
              {heroVerification.map((item) => (
                <VerificationItem key={item.label} item={item} />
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

      <section
        id="build-case"
        className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8"
      >
        <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-600">Let&apos;s build your case</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                Evidence should support a claim
              </h2>
            </div>
            <Badge>Prototype guidance</Badge>
          </div>

          <div className="mt-6 rounded-2xl border border-line bg-surface p-4">
            <p className="text-sm font-semibold text-ink">Claim</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              The vehicle class on the challan is incorrect.
            </p>
          </div>

          <div className="mt-4 space-y-3">
            {heroCase.evidence.map((item) => (
              <article key={item.id} className="rounded-2xl border border-line p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink">{item.name}</p>
                    <p className="mt-1 text-sm text-slate-600">{item.reason}</p>
                  </div>
                  <Badge
                    tone={
                      item.status === "uploaded"
                        ? "success"
                        : item.status === "recommended"
                          ? "warning"
                          : "neutral"
                    }
                  >
                    {item.status === "uploaded"
                      ? "Ready"
                      : item.status === "recommended"
                        ? "Recommended"
                        : item.status === "missing"
                          ? "Missing"
                          : "Optional"}
                  </Badge>
                </div>
                <p className="mt-3 text-sm text-slate-700">
                  <span className="font-semibold">Supports:</span> {item.supports}
                </p>
                {item.extractedValue ? (
                  <p className="mt-2 text-sm text-slate-700">
                    <span className="font-semibold">Available now:</span> {item.extractedValue}
                  </p>
                ) : null}
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
            <p className="text-sm font-semibold">Evidence coverage: {heroCase.evidenceStrength}</p>
            <p className="mt-2 text-sm leading-6">
              Adding the Registration Certificate would strengthen the case by providing
              citizen-side proof that the vehicle is recorded as a Motor Car.
            </p>
          </div>
        </article>

        <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-600">My cases</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                What needs your attention?
              </h2>
            </div>
            <Badge>Case inbox</Badge>
          </div>

          <div className="mt-6 space-y-6">
            <section>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-ink">
                  You have {caseInbox.needsAttention.length} case needing attention
                </h3>
              </div>
              <div className="mt-3 space-y-3">
                {caseInbox.needsAttention.map((entry) => {
                  const state = getCaseStatePresentation(entry.state);
                  return (
                    <article
                      key={entry.id}
                      className="rounded-2xl border border-line bg-surface p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-ink">{entry.caseNumber}</p>
                          <p className="text-sm text-slate-600">{entry.title}</p>
                        </div>
                        <Badge tone={state.badgeTone}>{state.label}</Badge>
                      </div>
                      <p className="mt-3 text-sm text-slate-700">{entry.nextActionDetail}</p>
                    </article>
                  );
                })}
              </div>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-ink">In progress</h3>
              <div className="mt-3 space-y-3">
                {caseInbox.inProgress.map((entry) => {
                  const state = getCaseStatePresentation(entry.state);
                  return (
                    <article
                      key={entry.id}
                      className="rounded-2xl border border-line bg-surface p-4"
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
                    </article>
                  );
                })}
              </div>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-ink">Resolved</h3>
              <div className="mt-3 space-y-3">
                {caseInbox.resolved.map((entry) => {
                  const state = getCaseStatePresentation(entry.state);
                  return (
                    <article
                      key={entry.id}
                      className="rounded-2xl border border-line bg-surface p-4"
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
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
        </article>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
        <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-600">Case timeline</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">Authority review</h2>
            </div>
            <Badge tone="warning">Mock workflow</Badge>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Each case event explains what happened, what it means, and what you need to do
            next so the citizen is not left guessing.
          </p>
          <div className="mt-6">
            <Timeline events={heroTimeline} />
          </div>
        </article>
      </section>
    </main>
  );
}
