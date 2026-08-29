export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-[1.75rem] border border-line bg-white p-8 shadow-card sm:p-12">
        <h1 className="text-3xl font-bold text-ink mb-6">Privacy Policy</h1>
        <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
          <p>
            <strong>Last updated: August 2026</strong>
          </p>
          <p>
            This is a mock Privacy Policy created for the BuildWhatMovesIndia Hackathon prototype. 
            In a real production environment, this document would outline how the ChallanClear system 
            collects, uses, and protects citizen data when they interact with the eChallan verification 
            and grievance resolution portal.
          </p>
          
          <h3 className="text-xl font-semibold text-ink mt-8">1. Information We Collect</h3>
          <p>
            We collect information you provide directly to us, such as when you search for a challan 
            using your Vehicle Number, Driving License (DL) Number, or Challan ID. We may also collect 
            supporting evidence documents uploaded during the grievance resolution process.
          </p>

          <h3 className="text-xl font-semibold text-ink mt-8">2. How We Use Your Information</h3>
          <p>
            The information collected is used strictly to verify traffic violations against synthetic 
            RTO databases, generate AI-assisted grievance drafts, and facilitate the resolution of 
            mismatched or incorrect challans with the issuing authority.
          </p>

          <h3 className="text-xl font-semibold text-ink mt-8">3. Data Security</h3>
          <p>
            We implement appropriate technical and organizational measures to protect your personal data 
            against unauthorized or unlawful processing, accidental loss, destruction, or damage. All 
            mock data in this prototype is ephemeral or safely contained.
          </p>

          <p className="mt-8 text-sm italic text-slate-400">
            * This page is for demonstration purposes only. *
          </p>
        </div>
      </div>
    </main>
  );
}
