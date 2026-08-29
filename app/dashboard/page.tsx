import Link from "next/link";
import { Badge } from "@/components/badge";
import { fetchAllCases } from "@/lib/db";
import { groupCasesByAttention, getCaseStatePresentation } from "@/lib/case-state";

export default async function DashboardPage() {
  const cases = await fetchAllCases();
  const caseInbox = groupCasesByAttention(cases);

  return (
    <main className="pb-16 pt-8">
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <article className="rounded-[1.75rem] border border-line bg-white/70 backdrop-blur-xl p-6 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-600">Action Center</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                My Cases
              </h2>
            </div>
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
                      className="block rounded-2xl border border-line bg-white p-4 transition hover:border-primary-500 hover:shadow-glass shadow-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-bold text-ink">{entry.caseNumber}</p>
                          <p className="text-sm text-slate-600">{entry.title}</p>
                        </div>
                        <Badge tone={state.badgeTone}>{state.label}</Badge>
                      </div>
                      <p className="mt-3 text-sm text-slate-700">{entry.nextActionDetail}</p>
                      <div className="mt-4 flex">
                        <span className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white">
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
                      className="block rounded-2xl border border-line bg-white p-4 transition hover:border-primary-500 hover:shadow-glass shadow-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-bold text-ink">{entry.caseNumber}</p>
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
                        <span className="inline-flex items-center text-sm font-semibold text-primary-600">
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
                      className="block rounded-2xl border border-line bg-white p-4 transition hover:border-primary-500 hover:shadow-glass shadow-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-bold text-ink">{entry.caseNumber}</p>
                          <p className="text-sm text-slate-600">{entry.title}</p>
                        </div>
                        <Badge tone={state.badgeTone}>{state.label}</Badge>
                      </div>
                      <p className="mt-3 text-sm text-slate-700">
                        {entry.resolution?.summary ?? entry.nextActionDetail}
                      </p>
                      <div className="mt-4 flex">
                        <span className="inline-flex items-center text-sm font-semibold text-primary-600">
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
