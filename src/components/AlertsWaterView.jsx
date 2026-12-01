import { useState } from 'react';
import { Droplets, ShieldAlert, PlusCircle } from 'lucide-react';
import { INITIAL_WATER_SOURCES, WEATHER_PEST_ALERTS } from '../data/mockData';

export default function AlertsWaterView() {
  const [sources, setSources] = useState(INITIAL_WATER_SOURCES);
  const [form, setForm] = useState({
    name: '',
    village: 'Rampur',
    ph: '7.2',
    tds: '260',
    turbidity: '1.5',
  });

  const computeStatus = (ph, tds, turbidity) => {
    if (tds > 600 || turbidity > 5 || ph < 6.5 || ph > 8.5) return 'Unsafe';
    if (tds > 450 || turbidity > 2.5) return 'Warning';
    return 'Safe';
  };

  const addReading = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const ph = Number(form.ph);
    const tds = Number(form.tds);
    const turbidity = Number(form.turbidity);
    const status = computeStatus(ph, tds, turbidity);

    setSources((prev) => [
      {
        id: `wp-${Date.now()}`,
        name: form.name,
        village: form.village,
        ph,
        tds,
        turbidity,
        status,
        lastTested: 'Just now',
      },
      ...prev,
    ]);
    setForm((prev) => ({ ...prev, name: '' }));
  };

  return (
    <div className="space-y-6">
      {/* Flood / Drought / Frost Advisories */}
      <div className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-6 w-6 text-[#E3914E]" />
          <div>
            <h2 className="text-lg font-bold text-[#1C3A5E] dark:text-white">
              Disaster, Flood, Drought & Frost Advisories
            </h2>
            <p className="text-xs text-[#1C3A5E]/65 dark:text-slate-400">
              Auto-broadcast via Voice IVR and 2G SMS alerts
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {WEATHER_PEST_ALERTS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-[#F6F1E7]/70 dark:bg-[#141E2B] p-4 space-y-1.5"
            >
              <span className="inline-block rounded-full bg-[#E3914E]/20 px-2.5 py-0.5 text-xs font-bold text-[#B45309] dark:text-[#F4B17A]">
                {item.severity} • {item.type}
              </span>
              <h3 className="text-sm font-bold">{item.title}</h3>
              <p className="text-xs text-[#1C3A5E]/70 dark:text-slate-300">{item.advice}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Borewell & Handpump Water Quality Tracker */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Droplets className="h-6 w-6 text-[#8FB8D9]" />
            <div>
              <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
                Borewell & Handpump Water Quality (pH, TDS, Turbidity)
              </h3>
              <p className="text-xs text-[#1C3A5E]/65 dark:text-slate-400">
                Safe thresholds: pH 6.5–8.5 • TDS ≤ 450 ppm • Turbidity ≤ 2.5 NTU
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {sources.map((s) => (
              <div
                key={s.id}
                className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-[#F6F1E7]/70 dark:bg-[#141E2B] p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-bold text-sm">{s.name}</h4>
                    <p className="text-xs text-[#1C3A5E]/60 dark:text-slate-400">
                      {s.village} • {s.lastTested}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      s.status === 'Safe'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : s.status === 'Warning'
                        ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                        : 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {s.status}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center pt-1">
                  <div className="rounded-xl bg-white dark:bg-[#1E2A3A] p-2">
                    <p className="text-[10px] uppercase text-[#1C3A5E]/60 dark:text-slate-400">pH</p>
                    <p className="text-sm font-bold">{s.ph}</p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#1E2A3A] p-2">
                    <p className="text-[10px] uppercase text-[#1C3A5E]/60 dark:text-slate-400">TDS</p>
                    <p className="text-sm font-bold">{s.tds} ppm</p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#1E2A3A] p-2">
                    <p className="text-[10px] uppercase text-[#1C3A5E]/60 dark:text-slate-400">Turbidity</p>
                    <p className="text-sm font-bold">{s.turbidity} NTU</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Log New Field Test */}
        <div className="xl:col-span-4 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <PlusCircle className="h-5 w-5 text-[#E3914E]" />
            <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
              Log FTK Water Test Reading
            </h3>
          </div>
          <form onSubmit={addReading} className="space-y-2.5">
            <input
              type="text"
              placeholder="Source Name (e.g. Handpump #3)"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="min-h-[44px] w-full rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
            />
            <select
              value={form.village}
              onChange={(e) => setForm({ ...form, village: e.target.value })}
              className="min-h-[44px] w-full rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
            >
              <option>Rampur</option>
              <option>Sitapur</option>
              <option>Devgarh</option>
              <option>Kheda</option>
              <option>Chandpur</option>
              <option>Nandgaon</option>
            </select>
            <div className="grid grid-cols-3 gap-2">
              <label className="text-xs space-y-1">
                <span>pH</span>
                <input
                  type="number"
                  step="0.1"
                  value={form.ph}
                  onChange={(e) => setForm({ ...form, ph: e.target.value })}
                  className="min-h-[44px] w-full rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-2 text-sm"
                />
              </label>
              <label className="text-xs space-y-1">
                <span>TDS (ppm)</span>
                <input
                  type="number"
                  value={form.tds}
                  onChange={(e) => setForm({ ...form, tds: e.target.value })}
                  className="min-h-[44px] w-full rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-2 text-sm"
                />
              </label>
              <label className="text-xs space-y-1">
                <span>NTU</span>
                <input
                  type="number"
                  step="0.1"
                  value={form.turbidity}
                  onChange={(e) => setForm({ ...form, turbidity: e.target.value })}
                  className="min-h-[44px] w-full rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-2 text-sm"
                />
              </label>
            </div>
            <button
              type="submit"
              className="min-h-[44px] w-full rounded-xl bg-[#1C3A5E] dark:bg-[#E3914E] text-white dark:text-[#141E2B] text-sm font-bold cursor-pointer"
            >
              Save Field Reading
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
