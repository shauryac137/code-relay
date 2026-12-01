import { useEffect, useState } from 'react';
import {
  GraduationCap,
  Mic,
  Volume2,
  Play,
  BookmarkCheck,
  Bookmark,
  Send,
} from 'lucide-react';
import { TUTOR_SUBJECTS, SKILL_LESSONS } from '../data/mockData';
import { analyzeVoiceQuery } from '../utils/aiRouter';
import {
  createSpeechRecognition,
  isSpeechRecognitionSupported,
  speakText,
} from '../utils/speech';

export default function TutorView({ lang }) {
  const [selectedSubject, setSelectedSubject] = useState(TUTOR_SUBJECTS[0]);
  const [question, setQuestion] = useState(TUTOR_SUBJECTS[0].sampleQuestion);
  const [answer, setAnswer] = useState(
    'Simple Interest = (Principal × Rate × Time) / 100. For a ₹5,000 loan at 8% yearly interest for 1 year, interest = (5000 × 8 × 1) / 100 = ₹400.'
  );
  const [listening, setListening] = useState(false);
  const [savedIds, setSavedIds] = useState(() => {
    try {
      const raw = localStorage.getItem('gaon_saathi_offline_lessons');
      return raw ? JSON.parse(raw) : ['sk1'];
    } catch {
      return ['sk1'];
    }
  });
  const [activeLesson, setActiveLesson] = useState(SKILL_LESSONS[0]);

  useEffect(() => {
    try {
      localStorage.setItem('gaon_saathi_offline_lessons', JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  const askTutor = (qText) => {
    const query = (qText ?? question).trim();
    if (!query) return;
    const res = analyzeVoiceQuery(query, lang);
    const tutorAnswer =
      res.domain === 'Education'
        ? res.reply
        : `[${selectedSubject.name}] Key Concept: Break the problem into small steps, verify units, and practice 2 village real-life examples. (${res.reply})`;
    setAnswer(tutorAnswer);
    speakText(tutorAnswer, lang);
  };

  const handleSpeakQuestion = () => {
    if (!isSpeechRecognitionSupported()) {
      askTutor(selectedSubject.sampleQuestion);
      return;
    }
    const rec = createSpeechRecognition({
      lang,
      onResult: (transcript) => {
        setQuestion(transcript);
        askTutor(transcript);
      },
      onError: () => setListening(false),
      onEnd: () => setListening(false),
    });
    if (rec) {
      setListening(true);
      rec.start();
    }
  };

  const toggleSaveOffline = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      {/* Voice-First Tutor */}
      <div className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-4">
        <div className="flex items-center gap-2.5">
          <GraduationCap className="h-6 w-6 text-[#E3914E]" />
          <div>
            <h2 className="text-lg font-bold text-[#1C3A5E] dark:text-white">
              Voice-First Village Tutor
            </h2>
            <p className="text-xs text-[#1C3A5E]/65 dark:text-slate-400">
              Spoken Q&A in local languages for school students and adult learners
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {TUTOR_SUBJECTS.map((subj) => (
            <button
              key={subj.id}
              type="button"
              onClick={() => {
                setSelectedSubject(subj);
                setQuestion(subj.sampleQuestion);
              }}
              className={`min-h-[44px] rounded-xl px-4 text-xs sm:text-sm font-semibold cursor-pointer transition ${
                selectedSubject.id === subj.id
                  ? 'bg-[#1C3A5E] text-white dark:bg-[#E3914E] dark:text-[#141E2B]'
                  : 'bg-[#F6F1E7] dark:bg-[#141E2B] text-[#1C3A5E] dark:text-slate-200'
              }`}
            >
              {subj.name}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <button
            type="button"
            onClick={handleSpeakQuestion}
            className={`min-h-[46px] px-4 rounded-xl inline-flex items-center justify-center gap-2 text-sm font-bold text-white cursor-pointer ${
              listening ? 'bg-rose-600 voice-pulse' : 'bg-[#E3914E]'
            }`}
          >
            <Mic className="h-4 w-4" />
            {listening ? 'Listening...' : 'Speak Question'}
          </button>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && askTutor()}
            className="min-h-[46px] flex-1 rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-4 text-sm"
          />
          <button
            type="button"
            onClick={() => askTutor()}
            className="min-h-[46px] px-5 rounded-xl bg-[#1C3A5E] dark:bg-[#8FB8D9] text-white dark:text-[#141E2B] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send className="h-4 w-4" /> Ask Tutor
          </button>
        </div>

        <div className="rounded-2xl bg-[#F6F1E7] dark:bg-[#141E2B] p-4 space-y-2 border border-[#1C3A5E]/10 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E3914E]">
              Spoken Explanation ({selectedSubject.name})
            </span>
            <button
              type="button"
              onClick={() => speakText(answer, lang)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1C3A5E] dark:text-[#8FB8D9] cursor-pointer"
            >
              <Volume2 className="h-4 w-4" /> Read Aloud
            </button>
          </div>
          <p className="text-sm leading-relaxed text-[#1C3A5E] dark:text-slate-100">
            {answer}
          </p>
        </div>
      </div>

      {/* Offline-Saveable Skill Video Library */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-7 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
                Livelihood Skill Video Library
              </h3>
              <p className="text-xs text-[#1C3A5E]/65 dark:text-slate-400">
                Save compact lessons locally for zero-data playback at village kiosks
              </p>
            </div>
            <span className="rounded-full bg-[#8FB8D9]/25 px-3 py-1 text-xs font-bold text-[#1C3A5E] dark:text-[#8FB8D9]">
              {savedIds.length} Saved Offline
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SKILL_LESSONS.map((lesson) => {
              const saved = savedIds.includes(lesson.id);
              const isSelected = activeLesson.id === lesson.id;
              return (
                <div
                  key={lesson.id}
                  className={`rounded-2xl border p-4 space-y-3 transition ${
                    isSelected
                      ? 'border-[#E3914E] bg-[#F6F1E7]/90 dark:bg-[#141E2B]'
                      : 'border-[#1C3A5E]/10 dark:border-slate-700 bg-[#F6F1E7]/50 dark:bg-[#141E2B]/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-lg bg-[#1C3A5E] px-2 py-0.5 text-[11px] font-bold text-white">
                      {lesson.category}
                    </span>
                    <span className="text-xs font-semibold text-[#1C3A5E]/65 dark:text-slate-400">
                      {lesson.duration} • {lesson.size}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-[#1C3A5E] dark:text-white">
                    {lesson.title}
                  </h4>
                  <p className="text-xs text-[#1C3A5E]/75 dark:text-slate-300 line-clamp-2">
                    {lesson.summary}
                  </p>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveLesson(lesson)}
                      className="min-h-[40px] flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1C3A5E] dark:bg-[#E3914E] text-white dark:text-[#141E2B] text-xs font-bold cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5" /> Watch Steps
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSaveOffline(lesson.id)}
                      className={`min-h-[40px] inline-flex items-center gap-1 rounded-xl border px-3 text-xs font-semibold cursor-pointer ${
                        saved
                          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'border-[#1C3A5E]/20 dark:border-slate-600'
                      }`}
                    >
                      {saved ? (
                        <>
                          <BookmarkCheck className="h-4 w-4" /> Saved
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-4 w-4" /> Offline
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Lesson Preview */}
        <div className="xl:col-span-5 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-4">
          <div className="rounded-2xl bg-[#1C3A5E] p-5 text-white space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8FB8D9]">
              {activeLesson.language} • {activeLesson.duration}
            </span>
            <h4 className="text-lg font-bold">{activeLesson.title}</h4>
            <p className="text-xs text-slate-200 leading-relaxed">{activeLesson.summary}</p>
            <button
              type="button"
              onClick={() =>
                speakText(`${activeLesson.title}. ${activeLesson.steps.join('. ')}`, lang)
              }
              className="mt-2 min-h-[40px] inline-flex items-center gap-2 rounded-xl bg-[#E3914E] px-3.5 text-xs font-bold text-white cursor-pointer"
            >
              <Volume2 className="h-4 w-4" /> Listen to Lesson Audio
            </button>
          </div>

          <div className="space-y-2.5">
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#1C3A5E]/65 dark:text-slate-400">
              Key Field Checklist
            </h5>
            {activeLesson.steps.map((step, idx) => (
              <div
                key={step}
                className="flex items-start gap-3 rounded-xl bg-[#F6F1E7] dark:bg-[#141E2B] p-3 text-sm"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E3914E] text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
