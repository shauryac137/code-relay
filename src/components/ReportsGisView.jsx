import { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { MapPin, BarChart3 } from 'lucide-react';
import { REPORT_SERIES, GIS_PINS } from '../data/mockData';

export default function ReportsGisView() {
  const [selectedPin, setSelectedPin] = useState(GIS_PINS[0]);

  return (
    <div className="space-y-6">
      {/* Interactive Clickable Village Resource GIS Map */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[#E3914E]" />
              <h2 className="text-lg font-bold text-[#1C3A5E] dark:text-white">
                Interactive Village Resource GIS Map
              </h2>
            </div>
            <span className="text-xs text-[#1C3A5E]/65 dark:text-slate-400">
              Click any resource pin
            </span>
          </div>

          <div className="relative h-80 w-full overflow-hidden rounded-2xl border border-[#1C3A5E]/15 dark:border-slate-700 bg-[#EFE7D6] dark:bg-[#141E2B]">
            {/* Stylized SVG Village Terrain */}
            <svg viewBox="0 0 800 400" className="h-full w-full" preserveAspectRatio="none">
              <path
                d="M0,120 Q160,40 330,110 T640,80 L800,110 L800,0 L0,0 Z"
                fill="#8FB8D9"
                opacity="0.25"
              />
              <path
                d="M0,250 Q240,210 420,260 T800,220"
                fill="none"
                stroke="#8FB8D9"
                strokeWidth="16"
                opacity="0.45"
              />
              <path
                d="M60,360 L260,150 L540,240 L750,80"
                fill="none"
                stroke="#1C3A5E"
                strokeWidth="3"
                strokeDasharray="6 6"
                opacity="0.3"
              />
              <text x="160" y="130" fill="#1C3A5E" opacity="0.45" fontSize="14" fontWeight="bold">
                RAMPUR
              </text>
              <text x="350" y="75" fill="#1C3A5E" opacity="0.45" fontSize="14" fontWeight="bold">
                DEVGARH HILLS
              </text>
              <text x="530" y="210" fill="#1C3A5E" opacity="0.45" fontSize="14" fontWeight="bold">
                SITAPUR BASIN
              </text>
            </svg>

            {GIS_PINS.map((pin) => {
              const active = selectedPin.id === pin.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setSelectedPin(pin)}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 min-h-[40px] rounded-full px-3 py-1.5 text-xs font-bold shadow-md transition-transform cursor-pointer ${
                    pin.status === 'Alert'
                      ? 'bg-rose-600 text-white'
                      : active
                      ? 'bg-[#E3914E] text-white scale-110'
                      : 'bg-[#1C3A5E] text-white hover:scale-105'
                  }`}
                >
                  {pin.type}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Pin Telemetry */}
        <div className="xl:col-span-4 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <span
              className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                selectedPin.status === 'Alert'
                  ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                  : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              }`}
            >
              {selectedPin.type} • {selectedPin.status}
            </span>
            <h3 className="text-lg font-bold text-[#1C3A5E] dark:text-white">
              {selectedPin.name}
            </h3>
            <p className="text-sm font-semibold text-[#E3914E]">{selectedPin.metric}</p>
            <p className="text-sm text-[#1C3A5E]/80 dark:text-slate-300 leading-relaxed">
              {selectedPin.detail}
            </p>
          </div>

          <div className="rounded-xl bg-[#F6F1E7] dark:bg-[#141E2B] p-3 text-xs space-y-1">
            <p className="font-bold">Cluster GIS Coverage</p>
            <p className="text-[#1C3A5E]/70 dark:text-slate-400">
              5 mapped community assets synced every 15 minutes via LoRa / 2G telemetry.
            </p>
          </div>
        </div>
      </div>

      {/* 4 Live Village Report Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <BarChart3 className="h-5 w-5 text-[#E3914E]" />
            <h3 className="text-base font-bold">Seasonal Rainfall (mm)</h3>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REPORT_SERIES.rainfall}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="actual" name="Actual mm" fill="#1C3A5E" radius={[6, 6, 0, 0]} />
                <Bar dataKey="normal" name="10-Yr Normal" fill="#8FB8D9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm">
          <h3 className="text-base font-bold mb-3">Groundwater Depth (Meters Below Surface)</h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REPORT_SERIES.groundwater}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="village" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="depthM" name="Current Depth (m)" fill="#E3914E" radius={[6, 6, 0, 0]} />
                <Bar dataKey="safeLimit" name="Critical Limit (m)" fill="#8FB8D9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm">
          <h3 className="text-base font-bold mb-3">Crop Yield Comparison (Quintal / Hectare)</h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REPORT_SERIES.cropYield}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="crop" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="lastYear" name="Last Year" fill="#8FB8D9" radius={[6, 6, 0, 0]} />
                <Bar dataKey="thisYear" name="This Season" fill="#1C3A5E" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm">
          <h3 className="text-base font-bold mb-3">School Attendance Trend (%)</h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={REPORT_SERIES.attendance}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis domain={[70, 100]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="pct"
                  name="Attendance %"
                  stroke="#E3914E"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
