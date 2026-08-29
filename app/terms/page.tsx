export default function TermsOfServicePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-[1.75rem] border border-line bg-white p-8 shadow-card sm:p-12">
        <h1 className="text-3xl font-bold text-ink mb-6">Terms of Service</h1>
        <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
          <p>
            <strong>Effective Date: August 2026</strong>
          </p>
          <p>
            Welcome to ChallanClear. These Terms of Service govern your use of the ChallanClear prototype 
            developed for the BuildWhatMovesIndia Hackathon.
          </p>
          
          <h3 className="text-xl font-semibold text-ink mt-8">1. Acceptance of Terms</h3>
          <p>
            By accessing and using this portal, you accept and agree to be bound by the terms and provision 
            of this agreement. If you do not agree to abide by the above, please do not use this service.
          </p>

          <h3 className="text-xl font-semibold text-ink mt-8">2. Description of Service</h3>
          <p>
            ChallanClear is a mock digital resolution layer designed to help citizens verify eChallans 
            and draft grievances for incorrect traffic violations using synthetic data. It does not connect 
            to real government databases or process real payments.
          </p>

          <h3 className="text-xl font-semibold text-ink mt-8">3. User Conduct</h3>
          <p>
            Users are expected to use this prototype responsibly. Any attempt to abuse the synthetic data 
            endpoints or disrupt the service functionality is strictly prohibited.
          </p>
          
          <h3 className="text-xl font-semibold text-ink mt-8">4. Limitation of Liability</h3>
          <p>
            The creator (Mohammad Alman Farooqui) assumes no responsibility or liability for any errors 
            or omissions in the content of this prototype site. The information contained in this site is 
            provided on an &quot;as is&quot; basis with no guarantees of completeness, accuracy, usefulness or timeliness.
          </p>

          <p className="mt-8 text-sm italic text-slate-400">
            * This page is for demonstration purposes only. *
          </p>
        </div>
      </div>
    </main>
  );
}
