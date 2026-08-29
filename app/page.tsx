"use client";

import { useState } from "react";
import { Search, FileText, CreditCard, Download, ShieldAlert, Car, UserCircle2 } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"challan" | "vehicle" | "dl">("challan");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);

  return (
    <main className="flex min-h-screen flex-col bg-slate-50 pb-20">
      
      {/* Hero Banner Section */}
      <section className="relative w-full h-[400px] bg-slate-900">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
          style={{ backgroundImage: 'url("/highway.png")' }}
        />
        {/* Gradient overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-transparent" />
        
        <div className="relative h-full mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-2xl leading-tight">
            Seamless travel,<br/>
            <span className="text-primary-500">stress-free resolutions.</span>
          </h1>
          <p className="mt-4 text-lg md:text-xl text-slate-200 max-w-xl">
            The official portal for viewing, verifying, and resolving traffic violations securely.
          </p>
        </div>
      </section>

      {/* Floating Search Card */}
      <section className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 -mt-24 z-10 w-full" id="search-section">
        <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white overflow-hidden">
          
          {/* Tabs */}
          <div className="flex border-b border-line bg-slate-50/50">
            <button 
              onClick={() => setActiveTab("challan")}
              className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-bold uppercase tracking-wider transition-all ${activeTab === "challan" ? "border-b-2 border-primary-600 text-primary-700 bg-white" : "border-b-2 border-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-700"}`}
            >
              <FileText className="h-4 w-4" />
              Challan Number
            </button>
            <button 
              onClick={() => setActiveTab("vehicle")}
              className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-bold uppercase tracking-wider transition-all ${activeTab === "vehicle" ? "border-b-2 border-primary-600 text-primary-700 bg-white" : "border-b-2 border-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-700"}`}
            >
              <Car className="h-4 w-4" />
              Vehicle Number
            </button>
            <button 
              onClick={() => setActiveTab("dl")}
              className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-bold uppercase tracking-wider transition-all ${activeTab === "dl" ? "border-b-2 border-primary-600 text-primary-700 bg-white" : "border-b-2 border-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-700"}`}
            >
              <UserCircle2 className="h-4 w-4" />
              DL Number
            </button>
          </div>

          <div className="p-6 sm:p-10">
            <form action="/cases/CC-28491/verify">
              <div className="flex flex-col sm:flex-row gap-6 items-end">
                <div className="flex-1 w-full">
                    <label className="block text-sm font-semibold text-slate-700 mb-2 uppercase tracking-wider">
                      {activeTab === "challan" && "Enter Challan Number"}
                      {activeTab === "vehicle" && "Enter Vehicle Number (e.g. MH01AB1234)"}
                      {activeTab === "dl" && "Enter Driving License Number"}
                    </label>
                    <div className="relative group w-full">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                        <Search className="h-5 w-5 text-slate-400 group-focus-within:text-primary-600 transition-colors" />
                      </div>
                      <input
                        type="text"
                        name="query"
                        required
                        defaultValue={activeTab === "challan" ? "CC-28491" : ""}
                        placeholder={activeTab === "challan" ? "e.g. RJ142023..." : "Enter details..."}
                        className="block w-full rounded-xl border border-line bg-white py-4 pl-12 pr-4 text-lg text-ink shadow-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all"
                      />
                      <div className="absolute inset-y-2 right-2 sm:hidden">
                        <button
                          type="submit"
                          className="flex h-full items-center justify-center rounded-lg bg-primary-600 px-4 font-semibold text-white hover:bg-primary-700 transition-colors"
                        >
                          Search
                        </button>
                      </div>
                    </div>
                </div>
                
                <div className="hidden sm:block">
                      <button
                        type="submit"
                        className="flex h-[60px] items-center justify-center gap-2 rounded-xl bg-primary-600 px-8 font-bold text-white text-lg hover:bg-primary-700 transition-colors shadow-md hover:shadow-lg"
                      >
                        <Search className="h-5 w-5" />
                        Get Details
                      </button>
                </div>
              </div>
              
              <div className="mt-6 flex items-center gap-2 text-sm text-slate-500 bg-slate-50 p-3 rounded-lg border border-line">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Demo mode: Click <strong>Get Details</strong> to proceed with mock case CC-28491.</span>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Notice Board & Quick Actions Section */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mt-16 w-full grid grid-cols-1 lg:grid-cols-[1fr_2.5fr] gap-8">
         
         {/* Notice Board Sidebar */}
         <aside className="bg-white rounded-2xl shadow-sm border border-line p-6 h-fit">
            <h2 className="text-lg font-bold text-ink border-b border-line pb-3 mb-4 flex items-center gap-2">
               <ShieldAlert className="h-5 w-5 text-alert" />
               Notice Board
            </h2>
            <div className="space-y-4">
               <div className="bg-slate-50 p-3 rounded-lg border border-line">
                  <span className="text-xs font-bold text-primary-600 uppercase tracking-wide">New Feature</span>
                  <p className="text-sm text-slate-700 mt-1">AI-assisted Grievance Drafting is now live. Resolve mismatched challans instantly.</p>
               </div>
               <div className="bg-slate-50 p-3 rounded-lg border border-line">
                  <span className="text-xs font-bold text-rose-600 uppercase tracking-wide">Alert</span>
                  <p className="text-sm text-slate-700 mt-1">Beware of fraudulent SMS links asking for challan payments. Always verify here.</p>
               </div>
            </div>
         </aside>

         {/* Quick Actions Grid */}
         <div>
           <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-ink">Services & Actions</h2>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button 
                onClick={() => {
                  document.getElementById('search-section')?.scrollIntoView({ behavior: 'smooth' });
                  setActiveTab("vehicle");
                }} 
                className="group flex items-start gap-4 text-left bg-white p-6 rounded-2xl shadow-sm border border-line hover:border-primary-200 hover:shadow-md transition-all"
              >
                 <div className="flex shrink-0 h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:scale-110 transition-transform">
                    <FileText className="h-6 w-6" />
                 </div>
                 <div>
                   <h3 className="font-semibold text-ink">Check Pending Status</h3>
                   <p className="text-sm text-slate-500 mt-1">View active violations by vehicle</p>
                 </div>
              </button>
              
              <button 
                onClick={() => setShowPaymentModal(true)}
                className="group flex items-start gap-4 text-left bg-white p-6 rounded-2xl shadow-sm border border-line hover:border-primary-200 hover:shadow-md transition-all"
              >
                 <div className="flex shrink-0 h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 group-hover:scale-110 transition-transform">
                    <CreditCard className="h-6 w-6" />
                 </div>
                 <div>
                   <h3 className="font-semibold text-ink">Pay Challan</h3>
                   <p className="text-sm text-slate-500 mt-1">Secure online payment gateway</p>
                 </div>
              </button>
              
              <button 
                onClick={() => setShowReceiptModal(true)}
                className="group flex items-start gap-4 text-left bg-white p-6 rounded-2xl shadow-sm border border-line hover:border-primary-200 hover:shadow-md transition-all"
              >
                 <div className="flex shrink-0 h-12 w-12 items-center justify-center rounded-full bg-purple-50 text-purple-600 group-hover:scale-110 transition-transform">
                    <Download className="h-6 w-6" />
                 </div>
                 <div>
                   <h3 className="font-semibold text-ink">Download Receipt</h3>
                   <p className="text-sm text-slate-500 mt-1">Get payment confirmation PDF</p>
                 </div>
              </button>
              
              <Link 
                href="/cases/CC-28491/verify" 
                className="group flex items-start gap-4 text-left bg-white p-6 rounded-2xl shadow-sm border border-line hover:border-primary-200 hover:shadow-md transition-all"
              >
                 <div className="flex shrink-0 h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600 group-hover:scale-110 transition-transform">
                    <ShieldAlert className="h-6 w-6" />
                 </div>
                 <div>
                   <h3 className="font-semibold text-ink">Raise Grievance</h3>
                   <p className="text-sm text-slate-500 mt-1">Dispute incorrect records instantly</p>
                 </div>
              </Link>
           </div>
         </div>
      </section>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 backdrop-blur-sm px-4">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl relative animate-in fade-in zoom-in-95">
             <button onClick={() => setShowPaymentModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-ink">✕</button>
             <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 mb-4">
                <CreditCard className="h-6 w-6" />
             </div>
             <h3 className="text-xl font-bold text-ink">Simulate Payment Gateway</h3>
             <p className="text-sm text-slate-600 mt-2">
               In a production environment, this would open the official Razorpay or BillDesk gateway to securely pay the fine.
             </p>
             <div className="mt-6 flex justify-end gap-3">
               <button onClick={() => setShowPaymentModal(false)} className="px-4 py-2 rounded-lg font-medium text-slate-600 hover:bg-slate-50">Close</button>
               <button onClick={() => setShowPaymentModal(false)} className="px-4 py-2 rounded-lg font-medium text-white bg-primary-600 hover:bg-primary-700">Proceed to Mock Pay</button>
             </div>
          </div>
        </div>
      )}

      {/* Receipt Modal */}
      {showReceiptModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 backdrop-blur-sm px-4">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl relative animate-in fade-in zoom-in-95">
             <button onClick={() => setShowReceiptModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-ink">✕</button>
             <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-50 text-purple-600 mb-4">
                <Download className="h-6 w-6" />
             </div>
             <h3 className="text-xl font-bold text-ink">Download Receipt</h3>
             <p className="text-sm text-slate-600 mt-2">
               Please enter your Challan Number or Transaction ID to retrieve your payment receipt.
             </p>
             <div className="mt-4">
                <input type="text" placeholder="Transaction ID or Challan No" className="w-full rounded-lg border border-line p-3 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none" />
             </div>
             <div className="mt-6 flex justify-end gap-3">
               <button onClick={() => setShowReceiptModal(false)} className="px-4 py-2 rounded-lg font-medium text-slate-600 hover:bg-slate-50">Cancel</button>
               <button onClick={() => setShowReceiptModal(false)} className="px-4 py-2 rounded-lg font-medium text-white bg-primary-600 hover:bg-primary-700">Download PDF</button>
             </div>
          </div>
        </div>
      )}

    </main>
  );
}
