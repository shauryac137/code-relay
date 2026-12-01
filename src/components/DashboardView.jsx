import { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';
import {
  ArrowUpDown,
  Search,
  UserCheck,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles,
  PhoneCall,
} from 'lucide-react';
import {
  INITIAL_KPIS,
  CATEGORY_DATA,
  WEEKLY_ENGAGEMENT_DATA,
  VILLAGE_STATUS_DATA,
} from '../data/mockData';

export default function DashboardView({
  t,
  handoffs,
  onOpenHandoffs,
  onResolveHandoff,
  onNavigate,
}) {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('queriesToday');
  const [sortDir, setSortDir] = useState('desc');

  const pendingHandoffs = handoffs.filter((h) => h.status === 'pending');

  const kpis = INITIAL_KPIS.map((item) =>
    item.id === 'pending-handoffs'
      ? { ...item, value: String(pendingHandoffs.length) }
      : item
  );

  const sortedVillages = useMemo(() => {
    const filtered = VILLAGE_STATUS_DATA.filter(
      (v) =>
        v.village.toLowerCase().includes(search.toLowerCase()) ||
        v.block.toLowerCase().includes(search.toLowerCase())
    );
    return [...filtered].sort((a, b) => {
      const valA = a[sortBy];
      const valB = b[sortBy];
      if (typeof valA === 'string') {
        return sortDir === 'asc'
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      }
      return sortDir === 'asc' ? valA - valB : valB - valA;
    });
  }, [search, sortBy, sortDir]);

  const toggleSort = (col) => {
    if (sortBy === col) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(col);
      setSortDir('desc');
    }
  };

  // 92% AI Resolution / Handoff Accuracy gauge geometry
  const accuracy = 92;
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (accuracy / 100) * circumference;

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#1C3A5E] dark:bg-[#1E2A3A] p-6 text-white shadow-md border border-white/10">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 140"
          preserveAspectRatio="none"
          className="pointer-events-none absolute right-0 bottom-0 h-32 w-full opacity-20"
        >
          <path
            fill="#8FB8D9"
            d="M0,140 L0,90 L160,40 L310,95 L490,30 L680,88 L880,25 L1060,82 L1200,45 L1200,140 Z"
          />
          <path
            fill="#E3914E"
            d="M0,140 L0,110 L210,70 L410,115 L620,62 L810,108 L1020,68 L1200,104 L1200,140 Z"
          />
        </svg>
        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#8FB8D9]">
              <Sparkles className="h-3.5 w-3.5 text-[#E3914E]" />
              Cluster Command Center • 6 Gram Panchayats
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
              {t.dashboard.title}
            </h2>
            <p className="mt-1 text-sm text-slate-200 max-w-2xl">
              {t.dashboard.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('health')}
              className="min-h-[44px] rounded-xl bg-white/15 hover:bg-white/25 px-4 text-sm font-semibold transition cursor-pointer"
            >
              Health Triage
            </button>
            <button
              type="button"
              onClick={() => onNavigate('farmer')}
              className="min-h-[44px] rounded-xl bg-[#E3914E] hover:bg-[#d27f3c] px-4 text-sm font-semibold text-white transition cursor-pointer"
            >
              Mandi & Crop Desk
            </button>
          </div>
        </div>
      </div>

      {/* 5 KPI Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {kpis.map((kpi) => (
          <div
            key={kpi.id}
            className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#1C3A5E]/65 dark:text-slate-400">
                {kpi.label}
              </p>
              <span
                className={`whitespace-nowrap shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${
                  kpi.trend === 'warn'
                    ? 'bg-[#E3914E]/20 text-[#B45309] dark:text-[#F4B17A]'
                    : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {kpi.delta}
              </span>
            </div>
            <p className="mt-2 text-3xl font-bold text-[#1C3A5E] dark:text-white">
              {kpi.value}
            </p>
            <p className="mt-1 text-xs text-[#1C3A5E]/65 dark:text-slate-400">
              {kpi.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Charts + AI Accuracy Gauge + Pending Human Handoffs */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Queries by Category Donut */}
        <div className="xl:col-span-4 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm">
          <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
            {t.dashboard.queriesByCategory}
          </h3>
          <p className="text-xs text-[#1C3A5E]/65 dark:text-slate-400 mb-3">
            Voice + SMS + Kiosk breakdown today
          </p>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CATEGORY_DATA}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={82}
                  paddingAngle={3}
                >
                  {CATEGORY_DATA.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {CATEGORY_DATA.map((item) => (
              <div key={item.name} className="flex items-center gap-2 text-xs">
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="truncate text-[#1C3A5E]/80 dark:text-slate-300">
                  {item.name}
                </span>
                <span className="ml-auto font-bold text-[#1C3A5E] dark:text-white">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Engagement Bar Chart */}
        <div className="xl:col-span-5 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm">
          <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
            {t.dashboard.weeklyEngagement}
          </h3>
          <p className="text-xs text-[#1C3A5E]/65 dark:text-slate-400 mb-3">
            Voice conversations vs 2G SMS fallback queries
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEEKLY_ENGAGEMENT_DATA}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="voice" name="Voice AI" fill="#1C3A5E" radius={[6, 6, 0, 0]} />
                <Bar dataKey="sms" name="2G SMS" fill="#E3914E" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 92% AI Resolution Circular Gauge */}
        <div className="xl:col-span-3 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm flex flex-col items-center justify-between text-center">
          <div>
            <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
              {t.dashboard.aiAccuracy}
            </h3>
            <p className="text-xs text-[#1C3A5E]/65 dark:text-slate-400 mt-1">
              Auto-handoff triggered below 75% certainty
            </p>
          </div>

          <div className="relative my-4 flex items-center justify-center">
            <svg className="h-36 w-36 -rotate-90" viewBox="0 0 140 140">
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                className="text-[#F6F1E7] dark:text-slate-700"
              />
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="#E3914E"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-3xl font-bold text-[#1C3A5E] dark:text-white">
                {accuracy}%
              </span>
              <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                +2.4% vs last wk
              </p>
            </div>
          </div>

          <div className="w-full rounded-xl bg-[#F6F1E7] dark:bg-[#141E2B] p-3 text-xs text-left space-y-1">
            <div className="flex justify-between">
              <span className="text-[#1C3A5E]/70 dark:text-slate-400">AI Resolved:</span>
              <span className="font-bold text-[#1C3A5E] dark:text-white">1,181 queries</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#1C3A5E]/70 dark:text-slate-400">Safe Escalations:</span>
              <span className="font-bold text-[#E3914E]">103 handoffs</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Village Table + Pending Human Handoffs Side Panel */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Village-wise Status Overview Sortable Table */}
        <div className="xl:col-span-7 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
                {t.dashboard.villageStatus}
              </h3>
              <p className="text-xs text-[#1C3A5E]/65 dark:text-slate-400">
                Click column headers to sort cluster telemetry
              </p>
            </div>
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#1C3A5E]/50 dark:text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.dashboard.searchVillage}
                className="min-h-[44px] w-full sm:w-60 rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] pl-9 pr-3 text-sm text-[#1C3A5E] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E3914E]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#1C3A5E]/10 dark:border-slate-700 text-xs uppercase text-[#1C3A5E]/65 dark:text-slate-400">
                  <th className="py-3 pr-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('village')}
                      className="inline-flex items-center gap-1 font-bold cursor-pointer"
                    >
                      Village <ArrowUpDown className="h-3.5 w-3.5" />
                    </button>
                  </th>
                  <th className="py-3 px-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('queriesToday')}
                      className="inline-flex items-center gap-1 font-bold cursor-pointer"
                    >
                      Queries <ArrowUpDown className="h-3.5 w-3.5" />
                    </button>
                  </th>
                  <th className="py-3 px-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('aiResolution')}
                      className="inline-flex items-center gap-1 font-bold cursor-pointer"
                    >
                      AI % <ArrowUpDown className="h-3.5 w-3.5" />
                    </button>
                  </th>
                  <th className="py-3 px-3">Water</th>
                  <th className="py-3 pl-3">ASHA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C3A5E]/10 dark:divide-slate-700/70">
                {sortedVillages.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-[#F6F1E7]/60 dark:hover:bg-[#141E2B]/50 transition-colors"
                  >
                    <td className="py-3 pr-3">
                      <div className="font-semibold text-[#1C3A5E] dark:text-white">
                        {row.village}
                      </div>
                      <div className="text-xs text-[#1C3A5E]/60 dark:text-slate-400">
                        {row.block}
                      </div>
                    </td>
                    <td className="py-3 px-3 font-semibold">{row.queriesToday}</td>
                    <td className="py-3 px-3">
                      <span className="font-bold text-emerald-700 dark:text-emerald-300">
                        {row.aiResolution}%
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          row.waterStatus === 'Safe'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : row.waterStatus === 'Advisory'
                            ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                            : 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                        }`}
                      >
                        {row.waterStatus}
                      </span>
                    </td>
                    <td className="py-3 pl-3">
                      {row.ashaOnline ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Online
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                          <Clock className="h-3.5 w-3.5" /> Field Visit
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pending Human Handoffs Side Panel */}
        <div className="xl:col-span-5 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-[#E3914E]" />
              <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
                {t.dashboard.pendingHandoffs} ({pendingHandoffs.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={onOpenHandoffs}
              className="min-h-[38px] rounded-xl bg-[#F6F1E7] dark:bg-[#141E2B] px-3 text-xs font-bold text-[#1C3A5E] dark:text-[#8FB8D9] hover:bg-[#E3914E]/20 cursor-pointer"
            >
              {t.actions.viewAll}
            </button>
          </div>

          <div className="space-y-3 flex-1">
            {pendingHandoffs.length === 0 ? (
              <div className="rounded-2xl bg-emerald-500/10 p-6 text-center">
                <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
                <p className="mt-2 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                  All human handoffs resolved!
                </p>
              </div>
            ) : (
              pendingHandoffs.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-[#F6F1E7]/70 dark:bg-[#141E2B] p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#1C3A5E] dark:text-white">
                      {item.resident}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        item.urgency === 'High'
                          ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                          : 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                      }`}
                    >
                      <AlertTriangle className="h-3 w-3" />
                      {item.confidence}% AI conf
                    </span>
                  </div>
                  <p className="text-xs text-[#1C3A5E]/85 dark:text-slate-200 line-clamp-2">
                    “{item.query}”
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] font-medium text-[#1C3A5E]/60 dark:text-slate-400">
                      → {item.expertRole} • {item.timestamp}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={onOpenHandoffs}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#1C3A5E]/15 dark:border-slate-600 px-2.5 text-xs font-semibold cursor-pointer hover:bg-white dark:hover:bg-slate-800"
                      >
                        <PhoneCall className="h-3 w-3" /> Call
                      </button>
                      <button
                        type="button"
                        onClick={() => onResolveHandoff(item.id)}
                        className="min-h-[34px] rounded-lg bg-[#1C3A5E] dark:bg-[#E3914E] px-2.5 text-xs font-semibold text-white dark:text-[#141E2B] cursor-pointer"
                      >
                        {t.actions.resolve}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
