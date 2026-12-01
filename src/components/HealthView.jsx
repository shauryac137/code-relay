import { useState } from 'react';
import {
  HeartPulse,
  MapPin,
  Syringe,
  CalendarCheck,
  QrCode,
  AlertTriangle,
  CheckCircle2,
  Volume2,
  Phone,
} from 'lucide-react';
import { CLINICS_DATA, INITIAL_VACCINES } from '../data/mockData';
import { speakText } from '../utils/speech';

export default function HealthView({ lang, onCreateHandoff }) {
  const [symptoms, setSymptoms] = useState('');
  const [ageGroup, setAgeGroup] = useState('Adult');
  const [triageResult, setTriageResult] = useState(null);
  const [vaccines, setVaccines] = useState(INITIAL_VACCINES);
  const [appointments, setAppointments] = useState([
    {
      id: 'APT-301',
      patient: 'Savita Devi',
      clinic: 'Rampur Primary Health Centre (PHC)',
      date: '2026-12-03',
      slot: '10:30 AM',
    },
  ]);
  const [aptForm, setAptForm] = useState({
    patient: '',
    clinic: CLINICS_DATA[0].name,
    date: '2026-12-04',
    slot: '11:00 AM',
  });
  const [showCardBack, setShowCardBack] = useState(false);

  const runTriage = (e) => {
    e.preventDefault();
    if (!symptoms.trim()) return;
    const text = symptoms.toLowerCase();
    const isCritical =
      ageGroup === 'Infant' ||
      text.includes('chest') ||
      text.includes('breath') ||
      text.includes('bleed') ||
      text.includes('snake') ||
      text.includes('unconscious') ||
      text.includes('103') ||
      text.includes('104');

    if (isCritical) {
      const result = {
        level: 'Urgent Escalation',
        confidence: 46,
        escalated: true,
        advice:
          'Red-flag indicators detected. Automatically escalated to PHC Medical Officer & ASHA supervisor. Keep patient calm and proceed to Rampur PHC or call 108.',
      };
      setTriageResult(result);
      onCreateHandoff({
        resident: `Health Triage (${ageGroup})`,
        phone: '+91 98230-44112',
        domain: 'Health',
        expertRole: 'PHC Medical Officer',
        confidence: 46,
        urgency: 'High',
        language: lang === 'hi' ? 'Hindi' : lang === 'mr' ? 'Marathi' : 'English',
        query: `[${ageGroup}] ${symptoms}`,
        reason: 'Health triage flagged critical symptoms / vulnerable age group.',
      });
      speakText(result.advice, lang);
    } else {
      const result = {
        level: 'Primary Care Advice',
        confidence: 87,
        escalated: false,
        advice:
          'Likely mild viral or dehydration symptoms. Give clean boiled water or ORS, rest in shade, and monitor temperature every 4 hours. Book a PHC checkup if symptoms persist over 48 hours.',
      };
      setTriageResult(result);
      speakText(result.advice, lang);
    }
  };

  const toggleVaccine = (id) => {
    setVaccines((prev) =>
      prev.map((v) => (v.id === id ? { ...v, completed: !v.completed } : v))
    );
  };

  const handleBookAppointment = (e) => {
    e.preventDefault();
    if (!aptForm.patient.trim()) return;
    setAppointments((prev) => [
      { id: `APT-${302 + prev.length}`, ...aptForm },
      ...prev,
    ]);
    setAptForm((prev) => ({ ...prev, patient: '' }));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* AI Symptom Triage */}
        <div className="xl:col-span-7 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <HeartPulse className="h-6 w-6 text-[#E3914E]" />
            <div>
              <h2 className="text-lg font-bold text-[#1C3A5E] dark:text-white">
                Health Worker Assistant & AI Symptom Triage
              </h2>
              <p className="text-xs text-[#1C3A5E]/65 dark:text-slate-400">
                Low-confidence or critical cases escalate directly to the PHC Doctor / ASHA queue
              </p>
            </div>
          </div>

          <form onSubmit={runTriage} className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {['Infant', 'Child', 'Adult', 'Senior / Maternal'].map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setAgeGroup(grp)}
                  className={`min-h-[44px] rounded-xl px-3.5 text-xs font-semibold cursor-pointer transition ${
                    ageGroup === grp
                      ? 'bg-[#1C3A5E] text-white dark:bg-[#E3914E] dark:text-[#141E2B]'
                      : 'bg-[#F6F1E7] dark:bg-[#141E2B] text-[#1C3A5E] dark:text-slate-200'
                  }`}
                >
                  {grp}
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="Describe symptoms (e.g., mild fever and cough since yesterday, or infant rapid breathing)..."
              className="w-full rounded-2xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] p-3.5 text-sm text-[#1C3A5E] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E3914E]"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSymptoms('Mild fever 100F and sore throat since morning')}
                  className="text-xs rounded-lg bg-[#F6F1E7] dark:bg-[#141E2B] px-2.5 py-1.5 font-medium cursor-pointer"
                >
                  Sample: Mild Fever
                </button>
                <button
                  type="button"
                  onClick={() => setSymptoms('Difficulty breathing and chest tightness')}
                  className="text-xs rounded-lg bg-rose-500/10 text-rose-700 dark:text-rose-300 px-2.5 py-1.5 font-medium cursor-pointer"
                >
                  Sample: Critical Escalation
                </button>
              </div>
              <button
                type="submit"
                className="min-h-[44px] rounded-xl bg-[#E3914E] hover:bg-[#d27f3c] px-5 text-sm font-bold text-white cursor-pointer"
              >
                Assess & Speak Guidance
              </button>
            </div>
          </form>

          {triageResult && (
            <div
              className={`rounded-2xl border p-4 space-y-2 ${
                triageResult.escalated
                  ? 'border-rose-500/40 bg-rose-500/10'
                  : 'border-emerald-500/30 bg-emerald-500/10'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold">
                  {triageResult.escalated ? (
                    <AlertTriangle className="h-4 w-4 text-rose-600" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  )}
                  {triageResult.level} ({triageResult.confidence}% AI Confidence)
                </span>
                <button
                  type="button"
                  onClick={() => speakText(triageResult.advice, lang)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#E3914E] cursor-pointer"
                >
                  <Volume2 className="h-4 w-4" /> Replay Voice
                </button>
              </div>
              <p className="text-sm leading-relaxed">{triageResult.advice}</p>
            </div>
          )}
        </div>

        {/* ABHA-style Digital Health Card */}
        <div className="xl:col-span-5 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
              Digital Rural Health Card (ABHA)
            </h3>
            <button
              type="button"
              onClick={() => setShowCardBack(!showCardBack)}
              className="min-h-[38px] rounded-xl bg-[#F6F1E7] dark:bg-[#141E2B] px-3 text-xs font-bold text-[#1C3A5E] dark:text-[#8FB8D9] cursor-pointer"
            >
              {showCardBack ? 'Front View' : 'Medical Summary'}
            </button>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-[#1C3A5E] via-[#244B78] to-[#17304E] p-5 text-white shadow-md">
            {!showCardBack ? (
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <span className="inline-block rounded-md bg-[#E3914E] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                    Ayushman Bharat • Village Sync
                  </span>
                  <h4 className="text-lg font-bold">Savita Devi</h4>
                  <p className="text-xs text-slate-200">ABHA ID: 91-4821-7730-1904</p>
                  <p className="text-xs text-slate-300">Village: Rampur • Ward 4 • Age 29</p>
                  <div className="flex gap-3 pt-1 text-xs">
                    <span className="rounded-lg bg-white/15 px-2.5 py-1 font-semibold">
                      Blood: B+
                    </span>
                    <span className="rounded-lg bg-white/15 px-2.5 py-1 font-semibold">
                      ASHA: Kavita J.
                    </span>
                  </div>
                </div>
                <div className="rounded-xl bg-white p-2 text-[#1C3A5E] shrink-0">
                  <QrCode className="h-16 w-16" />
                </div>
              </div>
            ) : (
              <div className="space-y-2 text-xs">
                <p className="font-bold text-[#8FB8D9] uppercase tracking-wider">
                  Offline Emergency Record
                </p>
                <p><strong>Known Allergies:</strong> Penicillin (Mild rash)</p>
                <p><strong>Last Visit:</strong> Rampur PHC — Nov 18, 2026 (Hemoglobin 11.4 g/dL)</p>
                <p><strong>Active Supplements:</strong> Iron & Folic Acid (IFA)</p>
                <p><strong>Emergency Contact:</strong> Ramesh Kumar (+91 98230-44112)</p>
              </div>
            )}
          </div>

          <p className="text-xs text-[#1C3A5E]/65 dark:text-slate-400">
            Works offline via QR scan at PHC, Anganwadi, and District CHC pharmacies.
          </p>
        </div>
      </div>

      {/* Clinics + Vaccines + Booking */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Nearest Clinics */}
        <div className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-[#E3914E]" />
            <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
              Nearest Clinics & PHCs
            </h3>
          </div>
          {CLINICS_DATA.map((c) => (
            <div
              key={c.id}
              className="rounded-xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-[#F6F1E7]/60 dark:bg-[#141E2B] p-3 space-y-1"
            >
              <div className="flex justify-between gap-2 text-sm font-bold">
                <span>{c.name}</span>
                <span className="text-[#E3914E] shrink-0">{c.distance}</span>
              </div>
              <p className="text-xs text-[#1C3A5E]/75 dark:text-slate-300">
                {c.doctor} • {c.hours}
              </p>
              <div className="flex justify-between text-xs pt-1">
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  {c.bedsAvailable} beds free
                </span>
                <span className="inline-flex items-center gap-1 font-semibold">
                  <Phone className="h-3 w-3" /> {c.phone}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Vaccination Reminders */}
        <div className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <Syringe className="h-5 w-5 text-[#E3914E]" />
            <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
              Vaccination Reminders
            </h3>
          </div>
          {vaccines.map((v) => (
            <div
              key={v.id}
              className="flex items-start justify-between gap-3 rounded-xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-[#F6F1E7]/60 dark:bg-[#141E2B] p-3"
            >
              <div>
                <p className="text-sm font-bold">{v.childOrPatient}</p>
                <p className="text-xs text-[#1C3A5E]/75 dark:text-slate-300">{v.vaccine}</p>
                <p className="text-[11px] text-[#1C3A5E]/60 dark:text-slate-400 mt-1">
                  Due: {v.dueDate} • {v.centre}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleVaccine(v.id)}
                className={`min-h-[40px] rounded-xl px-3 text-xs font-bold cursor-pointer shrink-0 ${
                  v.completed
                    ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                    : 'bg-[#1C3A5E] text-white dark:bg-[#E3914E] dark:text-[#141E2B]'
                }`}
              >
                {v.completed ? 'Done ✓' : 'Mark Done'}
              </button>
            </div>
          ))}
        </div>

        {/* Appointment Booking */}
        <div className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <CalendarCheck className="h-5 w-5 text-[#E3914E]" />
            <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
              Book Clinic Appointment
            </h3>
          </div>
          <form onSubmit={handleBookAppointment} className="space-y-2.5">
            <input
              type="text"
              value={aptForm.patient}
              onChange={(e) => setAptForm({ ...aptForm, patient: e.target.value })}
              placeholder="Patient Name"
              className="min-h-[44px] w-full rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
            />
            <select
              value={aptForm.clinic}
              onChange={(e) => setAptForm({ ...aptForm, clinic: e.target.value })}
              className="min-h-[44px] w-full rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
            >
              {CLINICS_DATA.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                value={aptForm.date}
                onChange={(e) => setAptForm({ ...aptForm, date: e.target.value })}
                className="min-h-[44px] rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-xs"
              />
              <select
                value={aptForm.slot}
                onChange={(e) => setAptForm({ ...aptForm, slot: e.target.value })}
                className="min-h-[44px] rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-xs"
              >
                <option>09:30 AM</option>
                <option>11:00 AM</option>
                <option>02:30 PM</option>
              </select>
            </div>
            <button
              type="submit"
              className="min-h-[44px] w-full rounded-xl bg-[#1C3A5E] dark:bg-[#E3914E] text-white dark:text-[#141E2B] text-sm font-bold cursor-pointer"
            >
              Confirm Slot
            </button>
          </form>

          <div className="pt-2 space-y-1.5">
            {appointments.slice(0, 2).map((a) => (
              <div
                key={a.id}
                className="rounded-xl bg-[#F6F1E7] dark:bg-[#141E2B] px-3 py-2 text-xs flex justify-between"
              >
                <span className="font-semibold truncate">{a.patient} — {a.clinic}</span>
                <span className="text-[#E3914E] font-bold shrink-0 ml-2">{a.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
