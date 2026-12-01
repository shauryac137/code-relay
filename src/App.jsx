import { useEffect, useState } from 'react';
import { TRANSLATIONS } from './data/translations';
import { INITIAL_HANDOFFS } from './data/mockData';
import VillageHeader from './components/VillageHeader';
import SidebarNav from './components/SidebarNav';
import DashboardView from './components/DashboardView';
import HealthView from './components/HealthView';
import TutorView from './components/TutorView';
import FarmerDeskView from './components/FarmerDeskView';
import AlertsWaterView from './components/AlertsWaterView';
import MandiView from './components/MandiView';
import CommunitySchemesView from './components/CommunitySchemesView';
import ReportsGisView from './components/ReportsGisView';
import HandoffQueueModal from './components/HandoffQueueModal';
import VoiceCompanionModal from './components/VoiceCompanionModal';
import SmsSimulatorModal from './components/SmsSimulatorModal';

export default function App() {
  const [lang, setLang] = useState('en');
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [handoffs, setHandoffs] = useState(INITIAL_HANDOFFS);
  const [handoffModalOpen, setHandoffModalOpen] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [smsModalOpen, setSmsModalOpen] = useState(false);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const handleCreateHandoff = (payload) => {
    setHandoffs((prev) => [
      {
        id: `HO-${1043 + prev.length}`,
        timestamp: 'Just now',
        status: 'pending',
        assignedTo: null,
        ...payload,
      },
      ...prev,
    ]);
  };

  const handleClaimHandoff = (id) => {
    setHandoffs((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, assignedTo: 'On-Duty Coordinator' } : item
      )
    );
  };

  const handleResolveHandoff = (id) => {
    setHandoffs((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: 'resolved' } : item))
    );
  };

  const pendingCount = handoffs.filter((h) => h.status === 'pending').length;

  return (
    <div className="min-h-screen bg-[#F6F1E7] dark:bg-[#141E2B] text-[#1C3A5E] dark:text-slate-100 transition-colors">
      <VillageHeader
        t={t}
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        pendingCount={pendingCount}
        onOpenVoice={() => setVoiceModalOpen(true)}
        onOpenSms={() => setSmsModalOpen(true)}
        onOpenHandoffs={() => setHandoffModalOpen(true)}
        mobileNavOpen={mobileNavOpen}
        setMobileNavOpen={setMobileNavOpen}
      />

      <div className="mx-auto flex max-w-[1600px]">
        <SidebarNav
          t={t}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          mobileNavOpen={mobileNavOpen}
          setMobileNavOpen={setMobileNavOpen}
          onOpenVoice={() => setVoiceModalOpen(true)}
          onOpenSms={() => setSmsModalOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 min-w-0">
          {activeTab === 'dashboard' && (
            <DashboardView
              t={t}
              handoffs={handoffs}
              onOpenHandoffs={() => setHandoffModalOpen(true)}
              onResolveHandoff={handleResolveHandoff}
              onNavigate={setActiveTab}
            />
          )}
          {activeTab === 'health' && (
            <HealthView lang={lang} onCreateHandoff={handleCreateHandoff} />
          )}
          {activeTab === 'tutor' && <TutorView lang={lang} />}
          {activeTab === 'farmer' && (
            <FarmerDeskView lang={lang} onCreateHandoff={handleCreateHandoff} />
          )}
          {activeTab === 'water' && <AlertsWaterView />}
          {activeTab === 'mandi' && <MandiView />}
          {activeTab === 'community' && <CommunitySchemesView />}
          {activeTab === 'reports' && <ReportsGisView />}
        </main>
      </div>

      <HandoffQueueModal
        open={handoffModalOpen}
        onClose={() => setHandoffModalOpen(false)}
        handoffs={handoffs}
        onClaim={handleClaimHandoff}
        onResolve={handleResolveHandoff}
      />

      <VoiceCompanionModal
        open={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
        t={t}
        lang={lang}
        onCreateHandoff={handleCreateHandoff}
      />

      <SmsSimulatorModal
        open={smsModalOpen}
        onClose={() => setSmsModalOpen(false)}
        onCreateHandoff={handleCreateHandoff}
      />
    </div>
  );
}
