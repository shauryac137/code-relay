import { X, AlertTriangle, CheckCircle2, UserCheck, Phone } from 'lucide-react';

export default function HandoffQueueModal({
  open,
  onClose,
  handoffs,
  onClaim,
  onResolve,
}) {
  if (!open) return null;

  const pending = handoffs.filter((h) => h.status === 'pending');
  const resolved = handoffs.filter((h) => h.status === 'resolved');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl border border-[#1C3A5E]/15 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] shadow-2xl flex flex-col">
        <div className="flex items-center justify-between border-b border-[#1C3A5E]/10 dark:border-slate-700 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <UserCheck className="h-6 w-6 text-[#E3914E]" />
            <div>
              <h2 className="text-lg font-bold text-[#1C3A5E] dark:text-white">
                Human Expert Handoff Queue
              </h2>
              <p className="text-xs text-[#1C3A5E]/65 dark:text-slate-400">
                Cases escalated automatically when AI confidence &lt; 75% or clinical red-flags appear
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close handoff queue"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-[#F6F1E7] dark:bg-[#141E2B] text-[#1C3A5E] dark:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-5">
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#E3914E]">
              Pending Escalations ({pending.length})
            </h3>
            {pending.length === 0 ? (
              <div className="rounded-2xl bg-emerald-500/10 p-6 text-center text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                No pending handoffs. All residents have been assisted!
              </div>
            ) : (
              pending.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#1C3A5E]/15 dark:border-slate-700 bg-[#F6F1E7]/70 dark:bg-[#141E2B] p-4 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-[#1C3A5E] px-2 py-0.5 text-xs font-bold text-white">
                        {item.id}
                      </span>
                      <span className="font-bold text-sm text-[#1C3A5E] dark:text-white">
                        {item.resident}
                      </span>
                      <span className="text-xs text-[#1C3A5E]/60 dark:text-slate-400">
                        ({item.language})
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          item.urgency === 'High'
                            ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                            : 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                        }`}
                      >
                        <AlertTriangle className="h-3.5 w-3.5" />
                        {item.urgency} • {item.confidence}% AI
                      </span>
                    </div>
                  </div>

                  <p className="text-sm font-medium text-[#1C3A5E] dark:text-slate-100">
                    “{item.query}”
                  </p>
                  <p className="text-xs text-[#1C3A5E]/70 dark:text-slate-400">
                    <strong>Escalation Reason:</strong> {item.reason}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#1C3A5E]/10 dark:border-slate-700">
                    <div className="flex items-center gap-3 text-xs text-[#1C3A5E]/70 dark:text-slate-300">
                      <span>Target: <strong>{item.expertRole}</strong></span>
                      <span className="inline-flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5 text-[#E3914E]" />
                        {item.phone}
                      </span>
                      {item.assignedTo && (
                        <span className="rounded-full bg-[#8FB8D9]/25 px-2 py-0.5 font-semibold">
                          Assigned: {item.assignedTo}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {!item.assignedTo && (
                        <button
                          type="button"
                          onClick={() => onClaim(item.id)}
                          className="min-h-[40px] rounded-xl border border-[#1C3A5E]/20 dark:border-slate-600 px-3 text-xs font-semibold hover:bg-white dark:hover:bg-slate-800 cursor-pointer"
                        >
                          Assign to Me
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onResolve(item.id)}
                        className="min-h-[40px] rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 text-xs font-bold text-white cursor-pointer"
                      >
                        Mark Resolved
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {resolved.length > 0 && (
            <div className="space-y-2 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Recently Resolved ({resolved.length})
              </h3>
              {resolved.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-2.5 text-xs"
                >
                  <span className="font-semibold text-[#1C3A5E] dark:text-slate-100">
                    {item.id} — {item.resident} ({item.domain})
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" /> Resolved
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
