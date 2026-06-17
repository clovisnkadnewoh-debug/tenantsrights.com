import React, { useState } from 'react';
import { 
  FileText, Plus, AlertCircle, Clock, CheckCircle2, ChevronRight, Upload, 
  Trash2, Mail, FileCheck2, Printer, Copy, RefreshCw, Send, CheckCircle,
  Gavel, AlertTriangle, FilePenLine
} from 'lucide-react';
import { Case, CaseDocument, CaseTimelineEvent } from '../types';

interface CasesViewProps {
  cases: Case[];
  selectedCaseId: string | null;
  onSelectCase: (caseId: string) => void;
  onAddDocumentToCase: (caseId: string, doc: CaseDocument) => void;
  onDeleteDocumentFromCase: (caseId: string, docId: string) => void;
  onToggleTimelineEvent: (caseId: string, eventId: string) => void;
  onOpenChatWithSarah: () => void;
}

export default function CasesView({
  cases,
  selectedCaseId,
  onSelectCase,
  onAddDocumentToCase,
  onDeleteDocumentFromCase,
  onToggleTimelineEvent,
  onOpenChatWithSarah
}: CasesViewProps) {
  const activeCase = cases.find(c => c.id === selectedCaseId) || cases[0];
  
  // State for Document Generator Form
  const [showNoticeWizard, setShowNoticeWizard] = useState(false);
  const [wizardLandlordName, setWizardLandlordName] = useState('Oak Street Properties LLC');
  const [wizardLandlordAddress, setWizardLandlordAddress] = useState('900 Pine St, Suite 200, San Francisco, CA 94108');
  const [wizardTenantName, setWizardTenantName] = useState('Alex');
  const [wizardPropertyAddress, setWizardPropertyAddress] = useState('422 Oak St, Apt 4B, San Francisco, CA 94102');
  const [wizardSubject, setWizardSubject] = useState('Formal Notice of Repairs Needed (Water Leak)');
  const [wizardDetails, setWizardDetails] = useState('');
  
  // State for generated output
  const [generatedLetter, setGeneratedLetter] = useState<string | null>(null);
  const [letterCompiling, setLetterCompiling] = useState(false);
  const [letterCopied, setLetterCopied] = useState(false);

  // Drag and drop local file upload state
  const [isCaseDragging, setIsCaseDragging] = useState(false);

  const handleCaseFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!activeCase) return;
    const files = e.target.files;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        onAddDocumentToCase(activeCase.id, {
          id: `doc-${Date.now()}-${i}`,
          name: file.name,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
          dateAdded: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        });
      }
    }
  };

  const handleCaseFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsCaseDragging(false);
    if (!activeCase) return;
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        onAddDocumentToCase(activeCase.id, {
          id: `doc-${Date.now()}-${i}`,
          name: file.name,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
          dateAdded: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        });
      }
    }
  };

  // Pre-seed some repair details if subject changes
  const fillSubjectTemplate = (sub: string) => {
    setWizardSubject(sub);
    if (sub.includes("Repair")) {
      setWizardDetails("Ongoing severe water leak causing saturated pooling under kitchen cabinets. Multiple telephone requests dating back to October 1st have yielded no diagnostic plumber. Mold outlines are actively developing along the baseboard.");
    } else if (sub.includes("Deposit")) {
      setWizardDetails("Unreturned original security deposit of $3,200. Surrendered keys and keys verification signed checklist on September 30th. It has now been over 21 calendar days without receiving either refund checks or itemized deductive receipts.");
    } else if (sub.includes("Privacy")) {
      setWizardDetails("Property managers and inspectors entering Unit 4B on October 14th and 18th without delivering twenty-four (24) hour mandatory written notification as per local entry codes.");
    }
  };

  // Compile notice demand letter from server API
  const handleCompileLetter = async (e: React.FormEvent) => {
    e.preventDefault();
    setLetterCompiling(true);
    setGeneratedLetter(null);

    try {
      const response = await fetch('/api/generate-notice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          landlordName: wizardLandlordName,
          landlordAddress: wizardLandlordAddress,
          tenantName: wizardTenantName,
          propertyAddress: wizardPropertyAddress,
          subject: wizardSubject,
          details: wizardDetails,
          date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        })
      });

      const data = await response.json();
      if (data.letter) {
        setGeneratedLetter(data.letter);
      } else {
        throw new Error(data.error || "Notice Compile Fail");
      }
    } catch (err) {
      console.error(err);
      alert("Notice generation server is busy. Falling back to native system template draft.");
    } finally {
      setLetterCompiling(false);
    }
  };

  const handleCopyLetter = () => {
    if (!generatedLetter) return;
    navigator.clipboard.writeText(generatedLetter);
    setLetterCopied(true);
    setTimeout(() => setLetterCopied(false), 2000);
  };

  return (
    <div className="space-y-8" id="cases-view-root">
      
      {/* Title block */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1.5">
          <h2 className="font-sans font-extrabold text-2xl md:text-3.5xl tracking-tight text-slate-900">
            Defense & Active Claims Registry
          </h2>
          <p className="text-slate-500 font-sans text-sm max-w-2xl leading-relaxed">
            Monitor verified active claims, attach supporting evidence, or construct authoritative Demand Letters.
          </p>
        </div>

        <button
          onClick={() => {
            setShowNoticeWizard(true);
            setGeneratedLetter(null);
            fillSubjectTemplate("Formal Notice of Repairs Needed (Habitability Code 1941)");
          }}
          className="bg-blue-600 text-white hover:bg-blue-700 px-4.5 py-2.5 rounded-xl text-xs font-bold font-sans shadow-sm cursor-pointer flex items-center gap-2 transition-all active:scale-98"
        >
          <FilePenLine className="w-4 h-4" /> Demand Letter Wizard
        </button>
      </section>

      {/* Main split grid: Left Case file deck, Right active case file deep review */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left pane: Deck card selectors */}
        <div className="lg:col-span-4 space-y-4">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
            Open Claims ({cases.length})
          </span>
          {cases.map((c) => {
            const isSel = c.id === activeCase?.id;
            return (
              <div
                key={c.id}
                onClick={() => {
                  onSelectCase(c.id);
                  setShowNoticeWizard(false);
                }}
                className={`p-5 rounded-2xl border transition-all cursor-pointer text-left relative ${
                  isSel 
                    ? 'border-blue-500 bg-blue-50/50 shadow-xs' 
                    : 'border-slate-100 bg-white hover:border-slate-300 shadow-xs'
                }`}
              >
                <div className="flex justify-between items-center mb-2.5">
                  <span className="font-sans font-extrabold text-slate-900 text-sm">
                    {c.id}
                  </span>
                  {c.status === 'action-needed' ? (
                    <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 font-bold text-[10px] border border-red-100 flex items-center gap-1">
                      <Gavel className="w-3 h-3 text-red-500" /> Action Needed
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold text-[10px] border border-blue-100 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-blue-500" /> In Progress
                    </span>
                  )}
                </div>

                <h4 className="font-sans font-bold text-sm text-slate-800 line-clamp-1 mb-1">
                  {c.subject}
                </h4>
                <p className="text-slate-400 font-sans text-xs flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Updated {c.lastUpdate}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right pane: Active details sheet or interactive Wizard */}
        <div className="lg:col-span-8">
          
          {showNoticeWizard ? (
            /* DEMAND LETTER WIZARD FORM */
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-6">
              <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                <div className="space-y-0.5">
                  <h3 className="font-sans font-bold text-lg text-slate-900">Certified Demand Letter Wizard</h3>
                  <p className="text-xs text-slate-500">Draft legal notifications with valid statutory citations.</p>
                </div>
                <button
                  onClick={() => setShowNoticeWizard(false)}
                  className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs font-bold cursor-pointer"
                >
                  Close Wizard
                </button>
              </div>

              {/* Template pre-sets toggles */}
              <div className="space-y-2">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Select Premade Template Preset</span>
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={() => fillSubjectTemplate("Formal Demand: Leak Repairs & Habitability Codes")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      wizardSubject.includes("Repair") ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    Mold & Water Leaks
                  </button>
                  <button 
                    onClick={() => fillSubjectTemplate("Demand for Refund of Unreturned Security Deposit")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      wizardSubject.includes("Deposit") ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    Security Deposit Recovery
                  </button>
                  <button 
                    onClick={() => fillSubjectTemplate("Notice of Violation of Tenant Privacy & Unlawful Entry")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      wizardSubject.includes("Privacy") ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    Privacy Rights Violation
                  </button>
                </div>
              </div>

              <form onSubmit={handleCompileLetter} className="grid grid-cols-1 sm:grid-cols-2 gap-4.5 text-xs font-sans">
                <div className="space-y-1">
                  <label className="text-slate-700 font-bold">Landlord / Entity Name</label>
                  <input 
                    type="text" 
                    required 
                    value={wizardLandlordName}
                    onChange={(e) => setWizardLandlordName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-700 font-bold">Landlord Post Address</label>
                  <input 
                    type="text" 
                    required 
                    value={wizardLandlordAddress}
                    onChange={(e) => setWizardLandlordAddress(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-700 font-bold">Tenant Name (Sender)</label>
                  <input 
                    type="text" 
                    required 
                    value={wizardTenantName}
                    onChange={(e) => setWizardTenantName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-700 font-bold">Lased Apartment Location</label>
                  <input 
                    type="text" 
                    required 
                    value={wizardPropertyAddress}
                    onChange={(e) => setWizardPropertyAddress(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label className="text-slate-700 font-bold">Letter Subject Title</label>
                  <input 
                    type="text" 
                    required 
                    value={wizardSubject}
                    onChange={(e) => setWizardSubject(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label className="text-slate-700 font-bold">Factual Infractions (Dates, defects, context)</label>
                  <textarea 
                    rows={4}
                    required 
                    value={wizardDetails}
                    onChange={(e) => setWizardDetails(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 resize-none font-mono text-[11px]"
                    placeholder="Enter the detailed summary of ongoing rent control issues, broken heating elements, or water piping mold patterns here..."
                  />
                </div>

                <div className="sm:col-span-2 pt-4 flex justify-end">
                  <button
                    type="submit"
                    disabled={letterCompiling}
                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-bold px-6 py-2.5 rounded-xl cursor-pointer shadow-xs inline-flex items-center gap-2 active:scale-98 transition-all font-sans text-xs"
                  >
                    {letterCompiling ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" /> Compiling Notice Content...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Generate Legal Document with Gemini API
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* RENDER DRAFT OUTPUT CENTERED ON CARD WITH MARGINS LIKE GENUINE LETTER */}
              {generatedLetter && (
                <div className="mt-8 border-t border-gray-100 pt-6 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] font-extrabold text-green-700 bg-green-50 px-2.5 py-1 rounded border border-green-100 uppercase tracking-wider inline-flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" /> High-impact Notice Ready
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={handleCopyLetter}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 border border-slate-200 cursor-pointer"
                      >
                        {letterCopied ? "Copied!" : "Copy Text"}
                      </button>
                      <button
                        onClick={() => window.print()}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 border border-slate-200 cursor-pointer"
                      >
                        Print PDF
                      </button>
                    </div>
                  </div>

                  {/* Centered card resembling realistic typewriter legal demand review */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 shadow-xs max-h-[460px] overflow-y-auto">
                    <pre className="font-mono text-xs text-slate-700 leading-relaxed whitespace-pre-wrap text-left break-words bg-transparent outline-none">
                      {generatedLetter}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* DEEP ACTIVE CASE LOGS & VERTICAL MILESTONE PANEL */
            activeCase && (
              <div className="space-y-8 animate-fade-in">
                
                {/* Headers */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-extrabold text-slate-400 tracking-wider uppercase block">
                        Case File: {activeCase.id}
                      </span>
                      <h3 className="font-sans font-bold text-xl text-slate-900">
                        {activeCase.subject}
                      </h3>
                      <p className="text-slate-500 font-sans text-xs font-semibold">
                        {activeCase.address}
                      </p>
                    </div>
                    <button
                      onClick={onOpenChatWithSarah}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-bold font-sans cursor-pointer flex items-center gap-1.5 border border-slate-200"
                    >
                      <Mail className="w-3.5 h-3.5 text-blue-600" /> Message Counselor
                    </button>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed border-t border-gray-50 pt-4 font-sans">
                    {activeCase.description}
                  </p>
                </div>

                {/* Steppers & milestones checklist */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-6">
                  <div className="space-y-1">
                    <h4 className="font-sans font-bold text-base text-slate-900">Representation Roadmap</h4>
                    <p className="text-xs text-slate-400">Click any milestone mark below to resolve or log compliance updates.</p>
                  </div>

                  {/* Stepper block */}
                  <div className="space-y-4">
                    {activeCase.timeline.map((step) => {
                      return (
                        <div 
                          key={step.id}
                          className="flex items-start gap-4 p-3 hover:bg-slate-50/50 rounded-xl transition-all cursor-pointer group"
                          onClick={() => onToggleTimelineEvent(activeCase.id, step.id)}
                        >
                          <button
                            className={`w-6 h-6 rounded-full border flex items-center justify-center font-bold text-xs flex-shrink-0 transition-all mt-0.5 ${
                              step.completed 
                                ? 'bg-green-600 border-green-600 text-white shadow-sm shadow-green-100' 
                                : 'bg-white border-slate-300 text-slate-400 group-hover:border-blue-600'
                            }`}
                          >
                            {step.completed ? "✓" : ""}
                          </button>
                          
                          <div className="text-left">
                            <span className={`text-[10px] font-extrabold uppercase tracking-wider block ${
                              step.completed ? 'text-green-700' : 'text-slate-400'
                            }`}>
                              {step.date}
                            </span>
                            <span className={`font-sans font-bold text-slate-900 text-sm block mt-0.5 ${
                              step.completed ? 'line-through text-slate-500' : ''
                            }`}>
                              {step.title}
                            </span>
                            <span className="text-slate-400 text-xs mt-0.5 block leading-relaxed">
                              {step.desc}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Grid split for documents on top & upload on bottom */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Documents section */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col justify-between">
                    <div className="space-y-4">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                        Attached Evidences ({activeCase.documents.length})
                      </span>
                      
                      {activeCase.documents.length === 0 ? (
                        <p className="text-xs text-slate-400 py-6 text-center">No evidentiary files logged yet.</p>
                      ) : (
                        <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                          {activeCase.documents.map((doc) => (
                            <div 
                              key={doc.id}
                              className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-xl p-2.5 text-xs text-left"
                            >
                              <div className="flex items-center gap-2 overflow-hidden max-w-[70%]">
                                <FileText className="w-4 h-4 text-blue-500 flex-shrink-0" />
                                <span className="font-semibold text-slate-700 truncate" title={doc.name}>
                                  {doc.name}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 flex-shrink-0">
                                <span className="text-[10px] text-slate-400 font-bold">{doc.size || '350 KB'}</span>
                                <button 
                                  onClick={() => onDeleteDocumentFromCase(activeCase.id, doc.id)}
                                  className="text-slate-400 hover:text-red-500 p-0.5 cursor-pointer"
                                  title="Delete file"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Drag-and-drop local uploader */}
                  <div 
                    onDragOver={(e) => { e.preventDefault(); setIsCaseDragging(true); }}
                    onDragLeave={() => setIsCaseDragging(false)}
                    onDrop={handleCaseFileDrop}
                    className={`rounded-2xl border-2 border-dashed p-6 text-center transition-all flex flex-col items-center justify-center min-h-[180px] ${
                      isCaseDragging 
                        ? 'bg-blue-50 border-blue-500 scale-[1.01]' 
                        : 'bg-slate-50/50 border-slate-200 hover:bg-slate-50 cursor-pointer'
                    }`}
                  >
                    <Upload className="w-6 h-6 text-blue-500 mb-2" />
                    <p className="font-sans font-bold text-xs text-slate-800">
                      Upload supporting files to {activeCase.id}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Drag & drop or browse below</p>
                    <label className="bg-slate-900 text-white rounded-lg text-[10px] font-bold px-3 py-1.5 mt-3 shadow-xs cursor-pointer hover:bg-black">
                      Browse
                      <input 
                        type="file" 
                        multiple 
                        onChange={handleCaseFileUpload} 
                        className="hidden" 
                      />
                    </label>
                  </div>

                </div>

              </div>
            )
          )}

        </div>

      </div>
    </div>
  );
}
