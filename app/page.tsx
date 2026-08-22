import Link from "next/link";

import { Badge } from "@/components/badge";
import { StatCard } from "@/components/stat-card";
import { Timeline } from "@/components/timeline";
import { VerificationItem } from "@/components/verification-item";
import { dashboardCases, heroTimeline } from "@/lib/mock-data";

const heroCase = dashboardCases[0];

export default function HomePage() {
  return (
    <main className="pb-16">
      <section className="border-b border-line bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-lg font-semibold text-ink">ChallanClear</p>
            <p className="text-sm text-slate-600">Understand. Verify. Resolve.</p>
          </div>
          <Badge>Prototype with synthetic data</Badge>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-16">
        <div>
          <Badge tone="warning">Citizen-side verification layer</Badge>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Received a challan? Know what to do before you pay.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">
            ChallanClear helps citizens understand challans, detect data inconsistencies,
            build evidence, and track mock dispute outcomes without navigating a maze of
            portal functions.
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
                Demo starts with a seeded case where a car was recorded as a bus.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <StatCard
              label="Active cases"
              value="1"
              helper="A dispute is currently in authority review."
            />
            <StatCard
              label="Resolved"
              value="2"
              helper="Synthetic cases already corrected or closed."
            />
            <StatCard
              label="Outstanding"
              value="₹2,000"
              helper="The hero challan is held for dispute review."
            />
          </div>
        </div>

        <aside className="rounded-[1.75rem] border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 shadow-card">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-800">
            How it works
          </p>
          <ol className="mt-6 space-y-5">
            <li>
              <p className="font-semibold text-ink">1. Check</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Look up the challan by number or vehicle number using synthetic records.
              </p>
            </li>
            <li>
              <p className="font-semibold text-ink">2. Verify</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Compare challan details with the vehicle record and supporting evidence.
              </p>
            </li>
            <li>
              <p className="font-semibold text-ink">3. Resolve</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Build a dispute, review the draft, and follow the case through mock
                resolution.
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
                <p className="text-sm font-medium text-slate-600">Hero challan</p>
                <h2 className="mt-1 text-2xl font-semibold text-ink">
                  {heroCase.challan.challanNumber}
                </h2>
              </div>
              <Badge tone="danger">Potential mismatch detected</Badge>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-surface p-4">
                <p className="text-sm font-medium text-slate-600">Challan record</p>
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
                    <dd className="font-semibold text-ink">₹{heroCase.challan.amount}</dd>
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
              <p className="text-sm font-semibold">What this means</p>
              <p className="mt-2 text-sm leading-6">
                {heroCase.challan.issueDetected} Based on the synthetic records, this may
                be worth disputing before payment. ChallanClear does not determine legal
                validity.
              </p>
            </div>
          </article>

          <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-600">Data consistency</p>
                <h2 className="mt-1 text-2xl font-semibold text-ink">
                  {heroCase.challan.dataConsistencyScore} / 10
                </h2>
              </div>
              <Badge tone="warning">Dispute before paying</Badge>
            </div>
            <ul className="mt-6 space-y-3">
              {heroCase.verification.map((item) => (
                <VerificationItem key={item.label} item={item} />
              ))}
            </ul>
            <div className="mt-6 rounded-2xl bg-slate-900 p-4 text-white">
              <p className="text-sm font-semibold">Recommended next step</p>
              <p className="mt-2 text-sm leading-6 text-slate-200">{heroCase.nextAction}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-600">My challans</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">Citizen dashboard</h2>
            </div>
            <Badge>Task-focused overview</Badge>
          </div>
          <div className="mt-6 space-y-4">
            {dashboardCases.map((entry) => (
              <article
                key={entry.challan.id}
                className="rounded-2xl border border-line bg-surface p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {entry.challan.challanNumber}
                    </p>
                    <p className="text-sm text-slate-600">{entry.challan.summary}</p>
                  </div>
                  <Badge
                    tone={
                      entry.challan.status === "Disputed"
                        ? "warning"
                        : entry.challan.status === "Paid"
                          ? "success"
                          : "neutral"
                    }
                  >
                    {entry.challan.status}
                  </Badge>
                </div>
                <div className="mt-4 grid gap-3 text-sm text-slate-700 sm:grid-cols-3">
                  <p>
                    <span className="block text-xs uppercase tracking-wide text-slate-500">
                      What happened
                    </span>
                    {entry.challan.offence}
                  </p>
                  <p>
                    <span className="block text-xs uppercase tracking-wide text-slate-500">
                      What was detected
                    </span>
                    {entry.challan.issueDetected ?? "No obvious inconsistency"}
                  </p>
                  <p>
                    <span className="block text-xs uppercase tracking-wide text-slate-500">
                      Next action
                    </span>
                    {entry.nextAction}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </article>

        <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-600">Dispute timeline</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                Authority review in progress
              </h2>
            </div>
            <Badge tone="warning">Mock workflow</Badge>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            The prototype keeps the citizen informed at each step instead of collapsing the
            case into a generic pending state.
          </p>
          <div className="mt-6">
            <Timeline events={[...heroTimeline]} />
          </div>
        </article>
      </section>
    </main>
  );
}
