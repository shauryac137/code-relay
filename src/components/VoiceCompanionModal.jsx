import { useState } from 'react';
import { Mic, MicOff, Send, Volume2, VolumeX, X, AlertTriangle, Sparkles } from 'lucide-react';
import {
  createSpeechRecognition,
  isSpeechRecognitionSupported,
  speakText,
  stopSpeaking,
} from '../utils/speech';
import { analyzeVoiceQuery } from '../utils/aiRouter';

const SAMPLE_PROMPTS = [
  'What is today’s wheat mandi price?',
  'My baby has high fever and rapid breathing',
  'Is Sitapur handpump water safe to drink?',
  'Explain simple interest for Class 8',
];

export default function VoiceCompanionModal({
  open,
  onClose,
  t,
  lang,
  onCreateHandoff,
}) {
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: t.voice.welcome,
      confidence: 100,
      needsHandoff: false,
    },
  ]);

  if (!open) return null;

  const handleSend = (overrideText) => {
    const query = (overrideText ?? input).trim();
    if (!query) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: query };
    const result = analyzeVoiceQuery(query, lang);
    const botMsg = {
      id: `b-${Date.now() + 1}`,
      role: 'assistant',
      text: result.reply,
      confidence: result.confidence,
      needsHandoff: result.needsHandoff,
      expertRole: result.expertRole,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    if (!overrideText) setInput('');

    if (result.needsHandoff) {
      onCreateHandoff({
        resident: 'Voice Kiosk Caller (Rampur)',
        phone: '+91 98001-11223',
        domain: result.domain,
        expertRole: result.expertRole,
        confidence: result.confidence,
        urgency: result.domain === 'Health' ? 'High' : 'Medium',
        language: lang === 'hi' ? 'Hindi' : lang === 'mr' ? 'Marathi' : 'English',
        query,
        reason: result.reason,
      });
    }

    setSpeaking(true);
    speakText(result.reply, lang, () => setSpeaking(false));
  };

  const handleMicToggle = () => {
    if (listening) {
      setListening(false);
      return;
    }
    if (!isSpeechRecognitionSupported()) {
      handleSend('What is today’s wheat mandi price?');
      return;
    }

    const recognition = createSpeechRecognition({
      lang,
      onResult: (transcript) => {
        setInput(transcript);
        handleSend(transcript);
      },
      onError: () => setListening(false),
      onEnd: () => setListening(false),
    });

    if (recognition) {
      setListening(true);
      recognition.start();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
      <div className="w-full max-w-2xl rounded-3xl border border-[#1C3A5E]/15 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#1C3A5E] px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E3914E]">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold">{t.voice.title}</h2>
              <p className="text-xs text-slate-200">{t.voice.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
            aria-label="Close voice assistant"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Conversation */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-[#F6F1E7]/50 dark:bg-[#141E2B]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-xs ${
                  msg.role === 'user'
                    ? 'bg-[#1C3A5E] text-white'
                    : 'bg-white dark:bg-[#1E2A3A] text-[#1C3A5E] dark:text-slate-100 border border-[#1C3A5E]/10 dark:border-slate-700'
                }`}
              >
                <p className="leading-relaxed">{msg.text}</p>
                {msg.role === 'assistant' && (
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#1C3A5E]/10 dark:border-slate-700 text-[11px]">
                    <span
                      className={`font-bold ${
                        msg.needsHandoff ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {msg.needsHandoff ? (
                        <span className="inline-flex items-center gap-1">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          Escalated ({msg.confidence}% conf) → {msg.expertRole}
                        </span>
                      ) : (
                        `AI Confidence: ${msg.confidence}%`
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (speaking) {
                          stopSpeaking();
                          setSpeaking(false);
                        } else {
                          setSpeaking(true);
                          speakText(msg.text, lang, () => setSpeaking(false));
                        }
                      }}
                      className="inline-flex items-center gap-1 font-semibold text-[#E3914E] cursor-pointer"
                    >
                      {speaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                      {speaking ? t.actions.stop : t.actions.listen}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Sample Voice Chips + Input */}
        <div className="border-t border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-4 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_PROMPTS.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => handleSend(sample)}
                className="rounded-full border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7] dark:bg-[#141E2B] px-3 py-1.5 text-xs font-medium text-[#1C3A5E] dark:text-slate-200 hover:border-[#E3914E] cursor-pointer"
              >
                {sample}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleMicToggle}
              aria-label={listening ? t.voice.listening : t.voice.tapMic}
              className={`min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-2xl text-white transition cursor-pointer ${
                listening ? 'bg-rose-600 voice-pulse' : 'bg-[#E3914E] hover:bg-[#d27f3c]'
              }`}
            >
              {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={listening ? t.voice.listening : t.voice.placeholder}
              className="min-h-[48px] flex-1 rounded-2xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-4 text-sm text-[#1C3A5E] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E3914E]"
            />

            <button
              type="button"
              onClick={() => handleSend()}
              className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-2xl bg-[#1C3A5E] dark:bg-[#8FB8D9] text-white dark:text-[#141E2B] cursor-pointer"
              aria-label="Send query"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
