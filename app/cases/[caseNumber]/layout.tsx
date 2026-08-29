"use client";

import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { Check } from "lucide-react";

type CaseLayoutProps = {
  children: ReactNode;
};

const steps = [
  { id: "verify", name: "Verify", match: "/verify" },
  { id: "evidence", name: "Build Grievance", match: "/grievance/new" },
  { id: "track", name: "Timeline", match: "" }
];

export default function CaseLayout({ children }: CaseLayoutProps) {
  const pathname = usePathname();
  
  // Determine current step index based on pathname
  let currentStepIdx = 2; // Default to Track Status
  if (pathname.endsWith("/verify")) currentStepIdx = 0;
  if (pathname.includes("/grievance/new")) currentStepIdx = 1;

  return (
    <div className="flex-1 flex flex-col w-full">
      <div className="bg-white border-b border-line shadow-sm">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <nav aria-label="Progress">
            <ol role="list" className="flex items-center justify-between">
              {steps.map((step, stepIdx) => (
                <li key={step.name} className={`relative ${stepIdx !== steps.length - 1 ? 'w-full' : ''}`}>
                  <div className="flex items-center">
                    <div
                      className={`relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-500 ${
                        stepIdx < currentStepIdx
                          ? "border-primary-600 bg-primary-600"
                          : stepIdx === currentStepIdx
                          ? "border-primary-600 bg-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {stepIdx < currentStepIdx ? (
                        <Check className="h-5 w-5 text-white" aria-hidden="true" />
                      ) : (
                        <span
                          className={`text-sm font-bold ${
                            stepIdx === currentStepIdx ? "text-primary-600" : "text-slate-500"
                          }`}
                        >
                          {stepIdx + 1}
                        </span>
                      )}
                    </div>
                    {stepIdx !== steps.length - 1 ? (
                      <div className="relative w-full h-1 mx-2 sm:mx-4 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                           className="absolute inset-0 bg-primary-600 transition-all duration-700 ease-in-out origin-left"
                           style={{ transform: stepIdx < currentStepIdx ? 'scaleX(1)' : 'scaleX(0)' }}
                        />
                      </div>
                    ) : null}
                  </div>
                  <div className="absolute top-12 left-1/2 -translate-x-1/2 mt-1 sm:left-5 sm:-translate-x-1/2 w-max text-center">
                     <span className={`text-sm font-semibold transition-colors duration-500 ${
                        stepIdx <= currentStepIdx ? "text-ink" : "text-slate-500"
                     }`}>{step.name}</span>
                  </div>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
      <div className="flex-1 py-8">
        {children}
      </div>
    </div>
  );
}
