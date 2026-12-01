import { useState } from 'react';
import { MessageSquareText, Send, SignalLow, X } from 'lucide-react';
import { processSmsCommand } from '../utils/aiRouter';

const QUICK_KEYWORDS = ['HEALTH FEVER', 'MANDI WHEAT', 'WATER PUMP4', 'HELP HUMAN'];

export default function SmsSimulatorModal({ open, onClose, onCreateHandoff }) {
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState([
    {
      id: 'init',
      from: 'GATEWAY',
      text: '2G SMS Gateway Active (Shortcode 56070). Try HEALTH FEVER, MANDI WHEAT, WATER PUMP4, or HELP HUMAN.',
    },
  ]);

  if (!open) return null;

  const sendSms = (override) => {
    const cmd = (override ?? command).trim();
    if (!cmd) return;

    const result = processSmsCommand(cmd);
    setHistory((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, from: 'PHONE', text: cmd },
      { id: `g-${Date.now() + 1}`, from: 'GATEWAY', text: result.reply },
    ]);
    if (!override) setCommand('');

    if (result.createHandoff) {
      onCreateHandoff({
        resident: '2G Feature Phone (+91 94550-81920)',
        phone: '+91 94550-81920',
        domain: 'General',
        expertRole: 'ASHA / Village Coordinator',
        confidence: 40,
        urgency: 'High',
        language: 'SMS',
        query: `SMS Fallback Request: ${cmd}`,
        reason: 'Resident triggered HELP HUMAN via 2G SMS gateway.',
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-3xl border border-[#1C3A5E]/15 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
        <div className="flex items-center justify-between bg-[#1C3A5E] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <SignalLow className="h-5 w-5 text-[#E3914E]" />
            <div>
              <h2 className="text-base font-bold">Offline / 2G SMS Fallback Simulator</h2>
              <p className="text-xs text-slate-300">Works on feature phones with zero mobile data</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close SMS simulator"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-white/15 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F6F1E7]/70 dark:bg-[#141E2B]">
          {history.map((item) => (
            <div
              key={item.id}
              className={`flex ${item.from === 'PHONE' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-mono ${
                  item.from === 'PHONE'
                    ? 'bg-[#E3914E] text-white'
                    : 'bg-white dark:bg-[#1E2A3A] text-[#1C3A5E] dark:text-slate-100 border border-[#1C3A5E]/10 dark:border-slate-700'
                }`}
              >
                {item.text}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[#1C3A5E]/10 dark:border-slate-700 p-4 space-y-3 bg-white dark:bg-[#1E2A3A]">
          <div className="flex flex-wrap gap-1.5">
            {QUICK_KEYWORDS.map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => sendSms(kw)}
                className="min-h-[36px] rounded-lg bg-[#F6F1E7] dark:bg-[#141E2B] border border-[#1C3A5E]/15 dark:border-slate-600 px-2.5 text-xs font-mono font-bold text-[#1C3A5E] dark:text-[#8FB8D9] hover:border-[#E3914E] cursor-pointer"
              >
                {kw}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <MessageSquareText className="h-5 w-5 text-[#1C3A5E]/60 dark:text-slate-400 shrink-0" />
            <input
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendSms()}
              placeholder="Type SMS keyword e.g. MANDI WHEAT..."
              className="min-h-[44px] flex-1 rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm font-mono text-[#1C3A5E] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E3914E]"
            />
            <button
              type="button"
              onClick={() => sendSms()}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-[#1C3A5E] dark:bg-[#E3914E] text-white dark:text-[#141E2B] cursor-pointer"
              aria-label="Send SMS"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
