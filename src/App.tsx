import React, { useState } from 'react';
import MainHeader from './components/MainHeader';
import DashboardView from './components/DashboardView';
import SearchView from './components/SearchView';
import CasesView from './components/CasesView';
import EncyclopediaView from './components/EncyclopediaView';
import ChatModal from './components/ChatModal';
import { Case, CaseDocument } from './types';
import { INITIAL_CASES } from './data';
import { Gavel, HelpCircle, LayoutDashboard, Search, FileText, Compass, BookOpen } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [currentUser, setCurrentUser] = useState({ name: 'Alex', avatarChar: 'A' });
  const [cases, setCases] = useState<Case[]>(INITIAL_CASES);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>("#TR-8821");

  // General Dashboard Files uploaded but not yet attached to a case
  const [uploadedDraftFiles, setUploadedDraftFiles] = useState<CaseDocument[]>([]);

  // Chat/Helps states
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInitialAgent, setChatInitialAgent] = useState<'attorney' | 'assistant'>('assistant');

  // Encyclopedia filter state
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');

  const handleChangeUser = (userName: string) => {
    setCurrentUser({
      name: userName,
      avatarChar: userName.charAt(0)
    });
  };

  const handleAddNewCase = (subject: string, description: string, address: string) => {
    const generatedId = `#TR-${Math.floor(1000 + Math.random() * 9000)}`;
    const newCaseItem: Case = {
      id: generatedId,
      subject,
      status: 'action-needed',
      lastUpdate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      address,
      description,
      // Automatically attach any draft files uploaded in the dashboard uploader
      documents: [...uploadedDraftFiles],
      timeline: [
        { id: `t-new-1`, date: "Today", title: "Claim Formulated", desc: "A new claim registry was securely transmitted to our intake team.", completed: true },
        { id: `t-new-2`, date: "Pending Verification", title: "Evidentiary Review", desc: "Assigned legal analysts are verifying documents and tenancy logs.", completed: false }
      ]
    };

    setCases(prev => [newCaseItem, ...prev]);
    setSelectedCaseId(generatedId);
    setUploadedDraftFiles([]); // Clear drafts since they are now assigned!
    setActiveTab('cases'); // Direct focus to newly made claim
  };

  // Case Document management helpers
  const handleAddDocumentToCase = (caseId: string, doc: CaseDocument) => {
    setCases(prev => prev.map(c => {
      if (c.id === caseId) {
        return {
          ...c,
          documents: [doc, ...c.documents],
          lastUpdate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        };
      }
      return c;
    }));
  };

  const handleDeleteDocumentFromCase = (caseId: string, docId: string) => {
    setCases(prev => prev.map(c => {
      if (c.id === caseId) {
        return {
          ...c,
          documents: c.documents.filter(d => d.id !== docId)
        };
      }
      return c;
    }));
  };

  // Toggle milestone checklist complete status
  const handleToggleTimelineEvent = (caseId: string, eventId: string) => {
    setCases(prev => prev.map(c => {
      if (c.id === caseId) {
        return {
          ...c,
          timeline: c.timeline.map(t => {
            if (t.id === eventId) {
              return { ...t, completed: !t.completed };
            }
            return t;
          })
        };
      }
      return c;
    }));
  };

  // Add draft file uploaded in dashboard
  const handleUploadDraftFile = (file: CaseDocument) => {
    setUploadedDraftFiles(prev => [file, ...prev]);
  };

  const handleDeleteDraftFile = (id: string) => {
    setUploadedDraftFiles(prev => prev.filter(f => f.id !== id));
  };

  const openAttorneyChat = () => {
    setChatInitialAgent('attorney');
    setIsChatOpen(true);
  };

  const openGeneralHelp = () => {
    setChatInitialAgent('assistant');
    setIsChatOpen(true);
  };

  const selectedCaseObject = cases.find(c => c.id === selectedCaseId) || cases[0];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col antialiased">
      
      {/* Top Fixed Header with Profile */}
      <MainHeader 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenHelp={openGeneralHelp}
        currentUser={currentUser}
      />

      {/* Main content viewport space */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-24 pb-28 md:pb-12 text-center">
        {activeTab === 'home' && (
          <DashboardView 
            cases={cases}
            activeUser={currentUser.name}
            onChangeUser={handleChangeUser}
            onSelectCase={(caseId) => {
              setSelectedCaseId(caseId);
              setActiveTab('cases');
            }}
            onOpenChatWithSarah={openAttorneyChat}
            onNavigateToTab={setActiveTab}
            onSelectGuideByCategory={setSelectedCategoryFilter}
            onAddNewCase={handleAddNewCase}
            uploadedDraftFiles={uploadedDraftFiles}
            onUploadDraftFile={handleUploadDraftFile}
            onDeleteDraftFile={handleDeleteDraftFile}
          />
        )}

        {activeTab === 'search' && <SearchView />}

        {activeTab === 'cases' && (
          <CasesView 
            cases={cases}
            selectedCaseId={selectedCaseId}
            onSelectCase={setSelectedCaseId}
            onAddDocumentToCase={handleAddDocumentToCase}
            onDeleteDocumentFromCase={handleDeleteDocumentFromCase}
            onToggleTimelineEvent={handleToggleTimelineEvent}
            onOpenChatWithSarah={openAttorneyChat}
          />
        )}

        {activeTab === 'encyclopedia' && (
          <EncyclopediaView 
            selectedCategoryFilter={selectedCategoryFilter}
            onClearCategoryFilter={() => setSelectedCategoryFilter('All')}
          />
        )}
      </main>

      {/* Side Slide-out Chat Module */}
      <ChatModal 
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        initialAgent={chatInitialAgent}
        currentCase={selectedCaseObject}
      />

      {/* Mobile-Friendly Utility Bottom Navigation Bar */}
      <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-100 flex md:hidden items-center justify-around py-3 z-40 shadow-lg">
        {[
          { id: 'home', label: 'Home', icon: LayoutDashboard },
          { id: 'search', label: 'Directory', icon: Search },
          { id: 'cases', label: 'Cases', icon: FileText },
          { id: 'encyclopedia', label: 'Guides', icon: BookOpen }
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ${
                isActive ? 'text-blue-600 font-bold scale-105' : 'text-slate-405 text-slate-500'
              }`}
            >
              <Icon className="w-5.5 h-5.5" />
              <span className="text-[10px] uppercase font-sans tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </nav>

    </div>
  );
}
