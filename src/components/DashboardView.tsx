import React, { useState } from 'react';
import { 
  Plus, Calendar, Clock, Upload, Mail, Phone, MessageSquare, ChevronRight, 
  FileText, Shield, AlertTriangle, HelpCircle, AlertCircle, Trash2, CheckCircle2, User, BookOpen
} from 'lucide-react';
import { Case, CaseDocument } from '../types';
import { ATTORNEY_SARAH, GENERAL_TIMELINE } from '../data';

interface DashboardViewProps {
  cases: Case[];
  activeUser: string;
  onChangeUser: (user: string) => void;
  onSelectCase: (caseId: string) => void;
  onOpenChatWithSarah: () => void;
  onNavigateToTab: (tabId: string) => void;
  onSelectGuideByCategory: (category: string) => void;
  onAddNewCase: (subject: string, description: string, address: string) => void;
  uploadedDraftFiles: CaseDocument[];
  onUploadDraftFile: (file: CaseDocument) => void;
  onDeleteDraftFile: (id: string) => void;
}

export default function DashboardView({
  cases,
  activeUser,
  onChangeUser,
  onSelectCase,
  onOpenChatWithSarah,
  onNavigateToTab,
  onSelectGuideByCategory,
  onAddNewCase,
  uploadedDraftFiles,
  onUploadDraftFile,
  onDeleteDraftFile
}: DashboardViewProps) {
  // Modal State for adding a new Case
  const [showNewCaseModal, setShowNewCaseModal] = useState(false);
  const [newSubject, setNewSubject] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newAddress, setNewAddress] = useState('422 Oak St, Apt 4B, San Francisco, CA 94102');
  const [newNoticeFile, setNewNoticeFile] = useState<File | null>(null);

  // Drag and drop state for Document Upload
  const [isDragging, setIsDragging] = useState(false);

  const handleSubmitNewCase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject.trim() || !newDescription.trim()) return;
    
    // Add new case
    onAddNewCase(newSubject, newDescription, newAddress);

    // Reset and close
    setNewSubject('');
    setNewDescription('');
    setShowNewCaseModal(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        onUploadDraftFile({
          id: `draft-${Date.now()}-${i}`,
          name: file.name,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
          dateAdded: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        });
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        onUploadDraftFile({
          id: `draft-${Date.now()}-${i}`,
          name: file.name,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
          dateAdded: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        });
      }
    }
  };

  // Switch between Mock User Personas for rich inspection
  const toggleUser = () => {
    onChangeUser(activeUser === 'Alex' ? 'Marcus' : 'Alex');
  };

  return (
    <div className="space-y-8" id="dashboard-view-root">
      {/* Hero Welcome banner mimicking Alex and Marcus screenshots */}
      <section className="relative overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 p-8 shadow-md">
        {/* Glow effect */}
        <div className="absolute right-0 top-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="font-sans font-bold text-2.5xl md:text-3xl tracking-tight text-white">
              Welcome Back, {activeUser}
            </h2>
            <p className="text-slate-400 font-sans text-md max-w-2xl leading-relaxed">
              You have {cases.filter(c => c.status === 'action-needed').length} cases requiring attention and 3 upcoming deadlines this week.
            </p>
          </div>
          <button
            onClick={toggleUser}
            className="self-start md:self-auto bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer flex items-center gap-2"
          >
            <User className="w-4.5 h-4.5 text-blue-400" />
            Switch Profile ({activeUser === 'Alex' ? 'Marcus' : 'Alex'})
          </button>
        </div>
      </section>

      {/* Main Dashboard Grid layout split like screenshot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Active Cases list & Timeline info */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Active Cases container */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 flex justify-between items-center border-b border-gray-100">
              <h3 className="font-sans font-bold text-lg text-slate-900">Active Cases</h3>
              <button 
                id="btn-new-case"
                onClick={() => setShowNewCaseModal(true)}
                className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2.5 rounded-xl font-sans text-sm font-semibold transition-all shadow-xs flex items-center gap-2 cursor-pointer active:scale-98"
              >
                <Plus className="w-4 h-4" /> New Case
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/75 text-slate-500 font-sans font-semibold text-xs tracking-wider border-b border-gray-100">
                    <th className="px-6 py-4">Case ID</th>
                    <th className="px-6 py-4">Subject</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Last Update</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="font-sans text-sm text-slate-700">
                  {cases.map((c) => (
                    <tr 
                      key={c.id}
                      className="border-b border-gray-50 hover:bg-slate-50/50 transition-colors cursor-pointer group"
                      onClick={() => onSelectCase(c.id)}
                    >
                      <td className="px-6 py-4.5 font-bold text-slate-900">{c.id}</td>
                      <td className="px-6 py-4.5 font-semibold text-slate-800">{c.subject}</td>
                      <td className="px-6 py-4.5">
                        {c.status === 'action-needed' ? (
                          <span className="px-3 py-1 rounded-full bg-red-50 text-red-700 font-bold text-xs inline-flex items-center gap-1.5 border border-red-100">
                            <AlertCircle className="w-3.5 h-3.5" /> Action Needed
                          </span>
                        ) : c.status === 'in-progress' ? (
                          <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-bold text-xs inline-flex items-center gap-1.5 border border-blue-100">
                            <Clock className="w-3.5 h-3.5 animate-pulse" /> In Progress
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded-full bg-slate-50 text-slate-600 font-bold text-xs inline-flex items-center gap-1.5 border border-gray-200">
                            <CheckCircle2 className="w-3.5 h-3.5 text-slate-500" /> Submitted
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4.5 text-slate-500">{c.lastUpdate}</td>
                      <td className="px-6 py-4.5 text-right">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectCase(c.id);
                          }}
                          className="text-blue-600 font-bold text-sm hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          View Details 
                          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Timeline and Deadlines card from prompt */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-sans font-bold text-lg text-slate-900 mb-6">Timeline & Deadlines</h3>
            <div className="relative border-l-2 border-slate-100 pl-6 ml-3 space-y-6">
              {GENERAL_TIMELINE.map((item, idx) => (
                <div key={item.id} className="relative">
                  {/* Bullet badge circle */}
                  <div className={`absolute -left-[35px] top-1.5 w-6 h-6 rounded-full flex items-center justify-center text-white ${
                    idx === 0 ? 'bg-blue-600 shadow-sm shadow-blue-200' : 'bg-slate-300'
                  }`}>
                    {idx === 0 ? (
                      <Calendar className="w-3 h-3" />
                    ) : (
                      <Clock className="w-3 h-3" />
                    )}
                  </div>
                  <div>
                    <span className="text-blue-600 font-sans font-bold text-xs uppercase tracking-wider">
                      {item.date}
                    </span>
                    <p className="font-sans font-bold text-sm text-slate-900 mt-1">
                      {item.title}
                    </p>
                    <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions / Categories dashboard selector Row */}
          <div className="space-y-4">
            <h3 className="font-sans font-bold text-md tracking-tight uppercase text-slate-400">Quick Navigation</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Eviction Defense", color: "bg-red-50 text-red-700 border-red-100 hover:border-red-300", icon: AlertTriangle, category: "Eviction Defense" },
                { label: "Repairs & Habitability", color: "bg-blue-50 text-blue-700 border-blue-100 hover:border-blue-300", icon: Plus, category: "Repairs & Habitability" },
                { label: "Lease Agreements", color: "bg-slate-50 text-slate-700 border-gray-200 hover:border-slate-300", icon: FileText, category: "Lease Agreements" },
                { label: "Privacy & Entry", color: "bg-cyan-50 text-cyan-700 border-cyan-100 hover:border-cyan-300", icon: Shield, category: "Privacy Rights" }
              ].map((act, idx) => {
                const Icon = act.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      onNavigateToTab('encyclopedia');
                      onSelectGuideByCategory(act.category);
                    }}
                    className={`flex flex-col items-center justify-center p-5 rounded-2xl border text-center transition-all cursor-pointer shadow-xs active:scale-95 hover:-translate-y-0.5 ${act.color}`}
                  >
                    <div className="p-3 bg-white/80 backdrop-blur-xs rounded-xl shadow-xs mb-3">
                      <Icon className="w-5.5 h-5.5" />
                    </div>
                    <span className="font-sans font-bold text-xs">{act.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Interactive Document Upload, Representative details, Resources links */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Document Upload Area with fully functional file listing */}
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`rounded-2xl border-2 border-dashed p-6 text-center transition-all ${
              isDragging 
                ? 'bg-blue-50 border-blue-500 scale-[1.01]' 
                : 'bg-slate-50 border-slate-300 hover:bg-slate-100/55 cursor-pointer'
            }`}
          >
            <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-4 mx-auto shadow-xs">
              <Upload className="w-6 h-6" />
            </div>
            
            <h4 className="font-sans font-bold text-base text-slate-900 mb-1">
              Upload Documents
            </h4>
            <p className="text-slate-500 text-xs font-sans mb-4 max-w-xs mx-auto">
              Drag and drop lease agreements, citation notices, photos, or witness proofs here.
            </p>

            <label className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-sm cursor-pointer inline-block active:scale-98 transition-all">
              Browse Files
              <input 
                type="file" 
                multiple 
                onChange={handleFileChange} 
                className="hidden" 
              />
            </label>

            {/* List draft uploaded files */}
            {uploadedDraftFiles.length > 0 && (
              <div className="mt-5 text-left border-t border-slate-200/60 pt-4 space-y-2.5">
                <p className="text-slate-500 text-xs font-bold font-sans uppercase tracking-wider">
                  Draft Uploads ({uploadedDraftFiles.length})
                </p>
                <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                  {uploadedDraftFiles.map(file => (
                    <div 
                      key={file.id}
                      className="flex items-center justify-between text-xs bg-white border border-slate-100 rounded-lg p-2.5 shadow-xs"
                    >
                      <div className="flex items-center gap-2 overflow-hidden max-w-[80%]">
                        <FileText className="w-4 h-4 text-blue-500 flex-shrink-0" />
                        <span className="font-semibold text-slate-700 truncate" title={file.name}>
                          {file.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className="text-[10px] text-slate-400 font-bold">{file.size}</span>
                        <button 
                          onClick={() => onDeleteDraftFile(file.id)}
                          className="text-slate-400 hover:text-red-500 transition-colors p-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => {
                    onNavigateToTab('cases');
                    setShowNewCaseModal(true);
                  }}
                  className="w-full text-center text-[11px] font-extrabold text-blue-600 hover:underline mt-2 cursor-pointer"
                >
                  Attach to a Case →
                </button>
              </div>
            )}
          </div>

          {/* Legal Representative Details from referenced template */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="h-32 relative">
              <img 
                className="w-full h-full object-cover grayscale-10 transition-all hover:grayscale-0 duration-500" 
                alt="A professional portrait of a confident attorney."
                src={ATTORNEY_SARAH.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent"></div>
              <div className="absolute bottom-3 left-4">
                <span className="px-2 py-0.5 bg-green-100/90 text-green-800 text-[10px] font-bold rounded shadow-xs uppercase tracking-wider">
                  Assigned Attorney
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <h4 className="font-sans font-bold text-lg text-slate-900">Legal Representative</h4>
              <p className="font-sans font-bold text-blue-600 text-sm mt-1">{ATTORNEY_SARAH.name}</p>
              <p className="text-slate-400 font-sans text-xs font-semibold mt-0.5">{ATTORNEY_SARAH.role}</p>

              <div className="mt-5 space-y-3 font-sans text-sm text-slate-700">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <a href={`mailto:${ATTORNEY_SARAH.email}`} className="hover:underline hover:text-slate-900 truncate">
                    {ATTORNEY_SARAH.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <a href={`tel:${ATTORNEY_SARAH.phone}`} className="hover:underline hover:text-slate-900">
                    {ATTORNEY_SARAH.phone}
                  </a>
                </div>
              </div>

              <button 
                id="btn-message-sarah"
                onClick={onOpenChatWithSarah}
                className="w-full mt-6 bg-slate-50 border-2 border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <MessageSquare className="w-4 h-4" /> Message Sarah
              </button>
            </div>
          </div>

          {/* Quick Resources Card */}
          <div className="bg-blue-50/50 rounded-2xl p-6 border-l-4 border-blue-500">
            <h4 className="font-sans font-semibold text-xs tracking-wider uppercase text-slate-500 mb-4 font-bold">
              Helpful Guides & Docs
            </h4>
            <ul className="space-y-3.5 font-sans text-sm">
              {[
                { title: "Eviction Defense Guide", link: "Eviction Defense" },
                { title: "Tenant Rights FAQ", link: "Legal Overview" },
                { title: "Local Housing Laws", link: "Repairs & Habitability" }
              ].map((res, i) => (
                <li key={i}>
                  <button
                    onClick={() => {
                      onNavigateToTab('encyclopedia');
                      onSelectGuideByCategory(res.link);
                    }}
                    className="text-blue-600 font-semibold hover:underline flex items-center gap-2.5 text-left cursor-pointer transition-all"
                  >
                    <BookOpen className="w-4 h-4 text-blue-500 flex-shrink-0" /> 
                    {res.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tenant Health status block */}
          <div className="p-6 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-2xl shadow-sm relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-24 h-24 bg-blue-600/20 rounded-full blur-xl"></div>
            <h5 className="text-slate-400 font-sans font-bold text-xs uppercase tracking-wider mb-2">
              Tenant Health Score
            </h5>
            <div className="flex items-end gap-1.5 mb-2">
              <span className="text-3xl font-extrabold font-sans leading-none">94</span>
              <span className="text-xs text-slate-400 font-bold mb-1">/ 100</span>
            </div>
            <p className="text-xs text-slate-400 font-sans leading-relaxed mb-4">
              Your claim records, accommodation letters, and profile stats are extremely complete and compliant.
            </p>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mb-3">
              <div className="bg-blue-500 h-full rounded-full transition-all duration-700" style={{ width: '94%' }}></div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-500 font-bold uppercase">
              <span>Basic setup</span>
              <span>Defense ready</span>
            </div>
          </div>

        </div>

      </div>

      {/* New Case formulation Modal */}
      {showNewCaseModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-6">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <h3 className="font-sans font-bold text-lg text-slate-900">Formulate New Support Case</h3>
              <button 
                onClick={() => setShowNewCaseModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg cursor-pointer"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmitNewCase} className="space-y-4 font-sans text-sm">
              <div className="space-y-1.5">
                <label className="text-slate-700 font-semibold label-md">Case Subject / Violation Type</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. Broken heater or Illegal rent hike notice" 
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-700 font-semibold label-md">Property Address</label>
                <input 
                  type="text" 
                  required
                  placeholder="Street and unit number" 
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-500"
                  readOnly
                />
                <p className="text-[10px] text-slate-400">Locked to your verified tenancy location.</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-700 font-semibold label-md">Incident Details / Timeline description</label>
                <textarea 
                  required 
                  rows={4}
                  placeholder="Explain exactly what happened, dates of contact with the landlord, and any impact on habitability or safety." 
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none"
                />
              </div>

              {uploadedDraftFiles.length > 0 && (
                <div className="bg-blue-50/50 p-3.5 rounded-xl space-y-2 border border-blue-100">
                  <p className="font-bold text-xs text-blue-800">
                    Will attach ({uploadedDraftFiles.length}) draft uploaded documents automatically:
                  </p>
                  <ul className="text-xs text-slate-600 list-disc list-inside">
                    {uploadedDraftFiles.map(d=> <li key={d.id} className="truncate">{d.name}</li>)}
                  </ul>
                </div>
              )}

              <div className="flex gap-3 pt-4 border-t border-gray-100 justify-end">
                <button
                  type="button"
                  onClick={() => setShowNewCaseModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs shadow-xs cursor-pointer active:scale-98"
                >
                  Submit Case File
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
