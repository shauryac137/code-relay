import { useState } from 'react';
import { Sprout, CloudSun, TrendingUp, Send, AlertTriangle } from 'lucide-react';
import { INITIAL_CROPS, MANDI_PRICES, WEATHER_PEST_ALERTS } from '../data/mockData';
import { speakText } from '../utils/speech';

export default function FarmerDeskView({ lang, onCreateHandoff }) {
  const [crops, setCrops] = useState(INITIAL_CROPS);
  const [cropForm, setCropForm] = useState({
    farmer: '',
    village: 'Rampur',
    crop: '',
    areaAcres: '2.5',
    stage: 'Vegetative',
    irrigation: 'Drip',
  });
  const [mandiFilter, setMandiFilter] = useState('');
  const [advisorQuery, setAdvisorQuery] = useState('');
  const [advisorResponse, setAdvisorResponse] = useState(null);

  const registerCrop = (e) => {
    e.preventDefault();
    if (!cropForm.farmer.trim() || !cropForm.crop.trim()) return;
    setCrops((prev) => [
      {
        id: `cr-${Date.now()}`,
        ...cropForm,
        areaAcres: Number(cropForm.areaAcres) || 1,
        status: 'Healthy',
      },
      ...prev,
    ]);
    setCropForm((prev) => ({ ...prev, farmer: '', crop: '' }));
  };

  const askCropAdvisor = (e) => {
    e.preventDefault();
    if (!advisorQuery.trim()) return;
    const q = advisorQuery.toLowerCase();
    const lowConfidence = q.includes('chemical') || q.includes('unknown') || q.includes('wilting');
    if (lowConfidence) {
      const msg =
        'Dosage or wilt diagnosis requires leaf/soil inspection. Escalated to KVK Agronomist in Human Handoff Queue.';
      setAdvisorResponse({ confidence: 58, escalated: true, text: msg });
      onCreateHandoff({
        resident: 'Farmer Crop Desk',
        phone: '+91 97651-88320',
        domain: 'Farming',
        expertRole: 'KVK Agronomist',
        confidence: 58,
        urgency: 'Medium',
        language: lang === 'hi' ? 'Hindi' : lang === 'mr' ? 'Marathi' : 'English',
        query: advisorQuery,
        reason: 'Chemical dosage / unknown wilt requires agronomist confirmation.',
      });
      speakText(msg, lang);
    } else {
      const msg =
        'Preventive Crop Advice: Inspect undersides of leaves early morning. Apply Neem oil (3 ml/L) for sap-sucking pests and avoid irrigating right before afternoon wind.';
      setAdvisorResponse({ confidence: 89, escalated: false, text: msg });
      speakText(msg, lang);
    }
  };

  const filteredMandi = MANDI_PRICES.filter(
    (m) =>
      m.crop.toLowerCase().includes(mandiFilter.toLowerCase()) ||
      m.mandi.toLowerCase().includes(mandiFilter.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Grid: Crop Registry + Crop AI Advisor */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-6 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Sprout className="h-6 w-6 text-[#E3914E]" />
            <div>
              <h2 className="text-lg font-bold text-[#1C3A5E] dark:text-white">
                Farmer Crop Registry Desk
              </h2>
              <p className="text-xs text-[#1C3A5E]/65 dark:text-slate-400">
                Register plots for tailored frost, pest & mandi alerts
              </p>
            </div>
          </div>

          <form onSubmit={registerCrop} className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              placeholder="Farmer Name"
              value={cropForm.farmer}
              onChange={(e) => setCropForm({ ...cropForm, farmer: e.target.value })}
              className="min-h-[44px] rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
            />
            <select
              value={cropForm.village}
              onChange={(e) => setCropForm({ ...cropForm, village: e.target.value })}
              className="min-h-[44px] rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
            >
              <option>Rampur</option>
              <option>Devgarh</option>
              <option>Sitapur</option>
              <option>Kheda</option>
              <option>Chandpur</option>
              <option>Nandgaon</option>
            </select>
            <input
              type="text"
              placeholder="Crop & Variety (e.g. Wheat Sharbati)"
              value={cropForm.crop}
              onChange={(e) => setCropForm({ ...cropForm, crop: e.target.value })}
              className="min-h-[44px] rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
            />
            <input
              type="number"
              step="0.5"
              placeholder="Area (Acres)"
              value={cropForm.areaAcres}
              onChange={(e) => setCropForm({ ...cropForm, areaAcres: e.target.value })}
              className="min-h-[44px] rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
            />
            <button
              type="submit"
              className="sm:col-span-2 min-h-[44px] rounded-xl bg-[#1C3A5E] dark:bg-[#E3914E] text-white dark:text-[#141E2B] text-sm font-bold cursor-pointer"
            >
              Register Plot
            </button>
          </form>

          <div className="space-y-2 max-h-56 overflow-y-auto">
            {crops.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between rounded-xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-[#F6F1E7]/60 dark:bg-[#141E2B] px-3.5 py-2.5 text-xs"
              >
                <div>
                  <p className="font-bold text-sm">{c.crop} — {c.areaAcres} acres</p>
                  <p className="text-[#1C3A5E]/70 dark:text-slate-400">
                    {c.farmer} ({c.village}) • {c.stage}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-bold ${
                    c.status === 'Healthy'
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                  }`}
                >
                  {c.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Crop AI Advisor + Weather/Pest Alerts */}
        <div className="xl:col-span-6 space-y-6">
          <div className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
              Crop AI Advisor (Auto-KVK Escalation)
            </h3>
            <form onSubmit={askCropAdvisor} className="flex gap-2">
              <input
                type="text"
                value={advisorQuery}
                onChange={(e) => setAdvisorQuery(e.target.value)}
                placeholder="Ask about yellow rust, aphids, or chemical dosage..."
                className="min-h-[44px] flex-1 rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
              />
              <button
                type="submit"
                className="min-h-[44px] px-4 rounded-xl bg-[#E3914E] text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="h-4 w-4" /> Advise
              </button>
            </form>
            {advisorResponse && (
              <div
                className={`rounded-xl p-3 text-xs leading-relaxed ${
                  advisorResponse.escalated
                    ? 'bg-amber-500/15 border border-amber-500/30'
                    : 'bg-emerald-500/15 border border-emerald-500/30'
                }`}
              >
                <p className="font-bold mb-1">
                  {advisorResponse.escalated ? 'Escalated to KVK Expert' : 'AI Agronomist Guidance'} ({advisorResponse.confidence}% conf)
                </p>
                <p>{advisorResponse.text}</p>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <CloudSun className="h-5 w-5 text-[#E3914E]" />
              <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
                Weather & Pest Advisories
              </h3>
            </div>
            {WEATHER_PEST_ALERTS.map((al) => (
              <div
                key={al.id}
                className="rounded-xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-[#F6F1E7]/70 dark:bg-[#141E2B] p-3 space-y-1"
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="inline-flex items-center gap-1 text-[#E3914E]">
                    <AlertTriangle className="h-3.5 w-3.5" /> {al.type} • {al.area}
                  </span>
                  <span className="text-[#1C3A5E]/60 dark:text-slate-400">{al.time}</span>
                </div>
                <p className="text-sm font-bold">{al.title}</p>
                <p className="text-xs text-[#1C3A5E]/75 dark:text-slate-300">{al.advice}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Mandi Price Lookup */}
      <div className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-[#E3914E]" />
            <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
              Live Mandi Price Lookup (₹ / Quintal)
            </h3>
          </div>
          <input
            type="text"
            value={mandiFilter}
            onChange={(e) => setMandiFilter(e.target.value)}
            placeholder="Filter crop or mandi..."
            className="min-h-[44px] w-full sm:w-64 rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#1C3A5E]/10 dark:border-slate-700 text-xs uppercase text-[#1C3A5E]/65 dark:text-slate-400">
                <th className="py-2.5 pr-3">Crop</th>
                <th className="py-2.5 px-3">Mandi</th>
                <th className="py-2.5 px-3">Min</th>
                <th className="py-2.5 px-3">Modal</th>
                <th className="py-2.5 px-3">Max</th>
                <th className="py-2.5 pl-3">24h Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1C3A5E]/10 dark:divide-slate-700/70">
              {filteredMandi.map((row) => (
                <tr key={row.crop}>
                  <td className="py-3 pr-3 font-bold">{row.crop}</td>
                  <td className="py-3 px-3 text-xs">{row.mandi}</td>
                  <td className="py-3 px-3">₹{row.min}</td>
                  <td className="py-3 px-3 font-bold text-[#1C3A5E] dark:text-[#8FB8D9]">
                    ₹{row.modal}
                  </td>
                  <td className="py-3 px-3">₹{row.max}</td>
                  <td className="py-3 pl-3">
                    <span
                      className={`font-bold text-xs ${
                        row.trend.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {row.trend}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
