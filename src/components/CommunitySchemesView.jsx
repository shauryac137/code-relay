import { useState } from 'react';
import { Landmark, CheckCircle2, Megaphone, MessageSquareWarning } from 'lucide-react';
import { GOVT_SCHEMES, INITIAL_NOTICES, INITIAL_GRIEVANCES } from '../data/mockData';

export default function CommunitySchemesView() {
  const [profile, setProfile] = useState({
    ownsLand: true,
    hasRationCard: true,
    annualIncome: 120000,
    hasGirlChildUnder10: false,
  });
  const [grievances, setGrievances] = useState(INITIAL_GRIEVANCES);
  const [grievanceForm, setGrievanceForm] = useState({
    resident: '',
    category: 'Water Supply',
    description: '',
  });

  const eligibleSchemes = GOVT_SCHEMES.filter((s) => s.criteria(profile));

  const submitGrievance = (e) => {
    e.preventDefault();
    if (!grievanceForm.resident.trim() || !grievanceForm.description.trim()) return;
    setGrievances((prev) => [
      {
        id: `GRV-${210 + prev.length}`,
        ...grievanceForm,
        status: 'Submitted',
        date: '2026-12-01',
      },
      ...prev,
    ]);
    setGrievanceForm({ resident: '', category: 'Water Supply', description: '' });
  };

  return (
    <div className="space-y-6">
      {/* Govt Schemes Eligibility Checker */}
      <div className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Landmark className="h-6 w-6 text-[#E3914E]" />
          <div>
            <h2 className="text-lg font-bold text-[#1C3A5E] dark:text-white">
              Government Scheme Eligibility Checker
            </h2>
            <p className="text-xs text-[#1C3A5E]/65 dark:text-slate-400">
              Toggle household details to see matching welfare schemes & required documents
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#F6F1E7] dark:bg-[#141E2B] px-3.5 text-sm font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={profile.ownsLand}
              onChange={(e) => setProfile({ ...profile, ownsLand: e.target.checked })}
              className="h-4 w-4 accent-[#E3914E]"
            />
            Owns Agricultural Land
          </label>
          <label className="flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#F6F1E7] dark:bg-[#141E2B] px-3.5 text-sm font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={profile.hasRationCard}
              onChange={(e) => setProfile({ ...profile, hasRationCard: e.target.checked })}
              className="h-4 w-4 accent-[#E3914E]"
            />
            BPL / Ration Card Holder
          </label>
          <label className="flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#F6F1E7] dark:bg-[#141E2B] px-3.5 text-sm font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={profile.hasGirlChildUnder10}
              onChange={(e) =>
                setProfile({ ...profile, hasGirlChildUnder10: e.target.checked })
              }
              className="h-4 w-4 accent-[#E3914E]"
            />
            Girl Child Under Age 10
          </label>
          <div className="flex items-center justify-between rounded-xl bg-[#F6F1E7] dark:bg-[#141E2B] px-3.5 py-2 text-xs">
            <span className="font-semibold">Annual Income:</span>
            <select
              value={profile.annualIncome}
              onChange={(e) =>
                setProfile({ ...profile, annualIncome: Number(e.target.value) })
              }
              className="rounded-lg bg-white dark:bg-[#1E2A3A] px-2 py-1 font-bold"
            >
              <option value={90000}>Under ₹1.0 Lakh</option>
              <option value={140000}>₹1.0 – 1.5 Lakh</option>
              <option value={220000}>Above ₹2.0 Lakh</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {eligibleSchemes.map((s) => (
            <div
              key={s.id}
              className="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-300">
                  {s.category}
                </span>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              </div>
              <h3 className="text-sm font-bold text-[#1C3A5E] dark:text-white">{s.name}</h3>
              <p className="text-xs font-semibold text-[#E3914E]">{s.benefit}</p>
              <p className="text-xs text-[#1C3A5E]/75 dark:text-slate-300">
                <strong>Docs:</strong> {s.docs}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Notice Board + Grievance Box */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-5 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-[#E3914E]" />
            <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
              Gram Panchayat Notice Board
            </h3>
          </div>
          {INITIAL_NOTICES.map((n) => (
            <div
              key={n.id}
              className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-[#F6F1E7]/70 dark:bg-[#141E2B] p-4 space-y-1"
            >
              <div className="flex justify-between text-xs text-[#E3914E] font-bold">
                <span>{n.author}</span>
                <span>{n.date}</span>
              </div>
              <h4 className="text-sm font-bold">{n.title}</h4>
              <p className="text-xs text-[#1C3A5E]/75 dark:text-slate-300">{n.details}</p>
            </div>
          ))}
        </div>

        <div className="xl:col-span-7 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <MessageSquareWarning className="h-5 w-5 text-[#E3914E]" />
            <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
              Community Grievance Box
            </h3>
          </div>

          <form onSubmit={submitGrievance} className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              placeholder="Your Name & Village"
              value={grievanceForm.resident}
              onChange={(e) =>
                setGrievanceForm({ ...grievanceForm, resident: e.target.value })
              }
              className="min-h-[44px] rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
            />
            <select
              value={grievanceForm.category}
              onChange={(e) =>
                setGrievanceForm({ ...grievanceForm, category: e.target.value })
              }
              className="min-h-[44px] rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
            >
              <option>Water Supply</option>
              <option>Solar Streetlight</option>
              <option>Road / Drainage</option>
              <option>Ration / PDS</option>
            </select>
            <input
              type="text"
              placeholder="Describe issue briefly..."
              value={grievanceForm.description}
              onChange={(e) =>
                setGrievanceForm({ ...grievanceForm, description: e.target.value })
              }
              className="sm:col-span-2 min-h-[44px] rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
            />
            <button
              type="submit"
              className="sm:col-span-2 min-h-[44px] rounded-xl bg-[#1C3A5E] dark:bg-[#E3914E] text-white dark:text-[#141E2B] text-sm font-bold cursor-pointer"
            >
              Submit Grievance Ticket
            </button>
          </form>

          <div className="space-y-2">
            {grievances.map((g) => (
              <div
                key={g.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3.5 py-2.5 text-xs"
              >
                <div>
                  <span className="font-bold text-[#1C3A5E] dark:text-white">
                    {g.id} • {g.category}
                  </span>
                  <p className="text-[#1C3A5E]/75 dark:text-slate-300">
                    {g.resident}: {g.description}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-bold ${
                    g.status === 'Resolved'
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                  }`}
                >
                  {g.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
