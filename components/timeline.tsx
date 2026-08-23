import { TimelineEvent } from "@/lib/types";

type TimelineProps = {
  events: TimelineEvent[];
};

const eventClasses: Record<TimelineEvent["state"], string> = {
  complete: "border-emerald-200 bg-emerald-50 text-emerald-800",
  current: "border-blue-200 bg-blue-50 text-blue-800",
  upcoming: "border-slate-200 bg-slate-50 text-slate-600"
};

const markerClasses: Record<TimelineEvent["state"], string> = {
  complete: "bg-emerald-600",
  current: "bg-blue-700",
  upcoming: "bg-slate-300"
};

export function Timeline({ events }: TimelineProps) {
  return (
    <ol className="space-y-4">
      {events.map((event) => (
        <li
          key={event.label}
          className={`rounded-2xl border p-4 ${eventClasses[event.state]}`}
        >
          <div className="flex items-start gap-3">
            <span
              className={`mt-1 h-3 w-3 shrink-0 rounded-full ${markerClasses[event.state]}`}
              aria-hidden="true"
            />
            <div>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-semibold">{event.label}</p>
                <p className="text-sm">{event.timestamp}</p>
              </div>
              <div className="mt-2 space-y-2 text-sm">
                <p>{event.description}</p>
                <p>
                  <span className="font-semibold">What this means:</span> {event.meaning}
                </p>
                <p>
                  <span className="font-semibold">Your action:</span> {event.action}
                </p>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
