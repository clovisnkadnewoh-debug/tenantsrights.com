import React, { useState } from 'react';
import { BookOpen, Check, AlertOctagon, HelpCircle, ArrowRight, DollarSign, Calculator, ChevronDown, ChevronUp } from 'lucide-react';
import { LEGAL_GUIDES } from '../data';
import { LegalGuide } from '../types';

interface EncyclopediaViewProps {
  selectedCategoryFilter: string;
  onClearCategoryFilter: () => void;
}

export default function EncyclopediaView({ selectedCategoryFilter, onClearCategoryFilter }: EncyclopediaViewProps) {
  // Calculator States
  const [currentRent, setCurrentRent] = useState<number>(2500);
  const [proposedRent, setProposedRent] = useState<number>(2700);
  const [isRentControlled, setIsRentControlled] = useState<boolean>(true);
  const [customCap, setCustomCap] = useState<number>(8.9); // 5% + 3.9% CPI SF default

  // Expander States for Guides
  const [expandedGuideId, setExpandedGuideId] = useState<string | null>("g-1");

  // Rent calculation
  const { percentageIncrease, isLegalIncrease, absoluteDiff } = React.useMemo(() => {
    if (!currentRent || currentRent <= 0) return { percentageIncrease: 0, isLegalIncrease: true, absoluteDiff: 0 };
    const diff = proposedRent - currentRent;
    const pct = (diff / currentRent) * 100;
    
    // Default cap is 10% or custom cap (let's say 8.9% under CA AB1482 for SF 2024-2026)
    const activeCap = isRentControlled ? customCap : 10;
    const isLegal = pct <= activeCap;

    return {
      percentageIncrease: Number(pct.toFixed(1)),
      isLegalIncrease: isLegal,
      absoluteDiff: diff
    };
  }, [currentRent, proposedRent, isRentControlled, customCap]);

  const filteredGuides = React.useMemo(() => {
    if (!selectedCategoryFilter || selectedCategoryFilter === 'All') return LEGAL_GUIDES;
    return LEGAL_GUIDES.filter(g => g.category.toLowerCase().includes(selectedCategoryFilter.toLowerCase()) || g.title.toLowerCase().includes(selectedCategoryFilter.toLowerCase()));
  }, [selectedCategoryFilter]);

  return (
    <div className="space-y-8 animate-fade-in" id="encyclopedia-view-root">
      
      {/* Hero Header */}
      <section className="space-y-1.5 text-left">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5.5 h-5.5 text-blue-600" />
          <h2 className="font-sans font-extrabold text-2xl md:text-3xl tracking-tight text-slate-900">
            Tenant Rights Encyclopedia & Tools
          </h2>
        </div>
        <p className="text-slate-500 font-sans text-sm max-w-2xl leading-relaxed">
          Educate yourself on legal code caps, understand proper notices, or calculate rent adjustments with our compliance wizard.
        </p>
      </section>

      {/* Grid: Left Rent Calculator & Checklist, Right Guides list expanding */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Calculator & Checklists */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Interactive Calculator widget */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-gray-50 pb-3">
              <Calculator className="w-5 h-5 text-blue-600" />
              <h3 className="font-sans font-bold text-base text-slate-900">Rent Compliance Calculator</h3>
            </div>

            <div className="space-y-4 font-sans text-xs text-slate-700">
              <div className="space-y-1.5">
                <label className="text-slate-600 font-bold block">Current Monthly Rent ($)</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                  <input
                    type="number"
                    value={currentRent}
                    onChange={(e) => setCurrentRent(Number(e.target.value))}
                    className="w-full pl-8 pr-3 py-2.5 bg-slate-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-600 font-bold block">Proposed Monthly Rent ($)</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                  <input
                    type="number"
                    value={proposedRent}
                    onChange={(e) => setProposedRent(Number(e.target.value))}
                    className="w-full pl-8 pr-3 py-2.5 bg-slate-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 font-semibold"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-100 rounded-xl">
                <div>
                  <span className="text-slate-700 font-bold block">Subject to Rent Control?</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Applies standard municipal state caps</span>
                </div>
                <input
                  type="checkbox"
                  checked={isRentControlled}
                  onChange={(e) => setIsRentControlled(e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600 accent-blue-600 cursor-pointer"
                />
              </div>

              {isRentControlled && (
                <div className="space-y-1.5 bg-blue-50/20 p-3.5 rounded-xl border border-blue-50/50">
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                    <span>CAP ADJUSTMENT (CPI + 5%)</span>
                    <span>{customCap}% Max Limit</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="15"
                    step="0.1"
                    value={customCap}
                    onChange={(e) => setCustomCap(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>
              )}
            </div>

            {/* Rent compliance results sheet */}
            <div className="bg-slate-50/75 rounded-2xl p-5 border border-slate-100 text-center font-sans space-y-3.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-semibold">Rent Difference</span>
                <span className="font-extrabold text-slate-700">+${absoluteDiff}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-semibold">Percent Increase</span>
                <span className={`font-extrabold ${percentageIncrease > 0 ? 'text-blue-600' : 'text-slate-500'}`}>
                  {percentageIncrease}%
                </span>
              </div>

              <div className="border-t border-slate-200/50 pt-3.5 space-y-1">
                {isLegalIncrease ? (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 border border-green-100 rounded-full text-green-700 text-[10px] font-bold font-sans uppercase">
                    <Check className="w-3.5 h-3.5" /> Legally Compliant
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 border border-red-100 rounded-full text-red-700 text-[10px] font-bold font-sans uppercase animate-pulse">
                    <AlertOctagon className="w-3.5 h-3.5" /> Potentially Unlawful Increase
                  </div>
                )}
                
                <p className="text-[10px] text-slate-400 max-w-xs mx-auto leading-relaxed mt-1">
                  {isLegalIncrease 
                    ? "This proposed adjustment lies safely below the maximum regulatory cap. Ensure the landlord provided a formal 30-day written notice."
                    : "Caution: This increase exceeds legal allowances. You are legally entitled to challenge this rate or file a formal Dispute Letter."
                  }
                </p>
              </div>
            </div>
          </div>

          {/* Do vs Don't Legal protocols block */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
            <h3 className="font-sans font-bold text-base text-slate-900 border-b border-gray-50 pb-2">
              Best Practice Protocols
            </h3>
            <div className="space-y-4 text-xs font-sans">
              <div className="space-y-2">
                <span className="text-green-700 font-bold uppercase tracking-wider block">Do's:</span>
                <ul className="space-y-1.5 text-slate-600 list-disc list-inside">
                  <li>Keep all communication in writing/emails.</li>
                  <li>Photograph defects and note precise timestamps.</li>
                  <li>Pay your standard rent to escrow if disputing.</li>
                  <li>Keep Emotional Support certificates updated.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <span className="text-red-700 font-bold uppercase tracking-wider block">Don'ts:</span>
                <ul className="space-y-1.5 text-slate-600 list-disc list-inside">
                  <li>Never stop paying rent without formal advice.</li>
                  <li>Avoid verbal-only repair agreements.</li>
                  <li>Do not ignore 3-day notice deadlines.</li>
                  <li>Never allow unannounced entries without notices.</li>
                </ul>
              </div>
            </div>
          </div>

        </div>

        {/* Right column: Guides list with expands */}
        <div className="lg:col-span-7 space-y-4 text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
              {filteredGuides.length} educational guides
            </span>
            {selectedCategoryFilter && selectedCategoryFilter !== 'All' && (
              <button 
                onClick={onClearCategoryFilter}
                className="text-xs text-blue-600 font-bold hover:underline cursor-pointer"
              >
                Clear Filters
              </button>
            )}
          </div>

          <div className="space-y-4">
            {filteredGuides.map((guide) => {
              const isExpanded = expandedGuideId === guide.id;
              return (
                <div 
                  key={guide.id}
                  id={`guide-card-${guide.id}`}
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs transition-all duration-300"
                >
                  {/* Guide Header click to expand */}
                  <div 
                    onClick={() => setExpandedGuideId(isExpanded ? null : guide.id)}
                    className="p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 transition-colors"
                  >
                    <div className="flex gap-4 items-center">
                      {/* Thumbnail Cover image with correct referrals */}
                      <img 
                        src={guide.image} 
                        alt="Visual illustration of tenant housing guidelines." 
                        className="w-14 h-14 object-cover rounded-xl border border-gray-100 flex-shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-[9px] font-extrabold rounded-md uppercase tracking-wider">
                          {guide.badge}
                        </span>
                        <h4 className="font-sans font-bold text-slate-900 text-sm md:text-base mt-2">
                          {guide.title}
                        </h4>
                        <span className="text-slate-400 text-xs font-medium font-sans">
                          {guide.readTime} • {guide.category}
                        </span>
                      </div>
                    </div>
                    <div>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                  </div>

                  {/* Expanded detailed content markdown parsed style */}
                  {isExpanded && (
                    <div className="px-6 pb-6 pt-2 border-t border-gray-50/70 font-sans text-sm text-slate-600 leading-relaxed bg-slate-50/30">
                      <p className="font-sans font-semibold text-slate-800 text-xs uppercase tracking-wider mb-3">
                        Detailed Guidance:
                      </p>
                      <p className="text-slate-700 text-sm whitespace-pre-line leading-relaxed">
                        {guide.content}
                      </p>
                      
                      <div className="mt-5 pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                        <span className="text-slate-450 italic">
                          Published by Legal Aid Specialists.
                        </span>
                        <button
                          onClick={() => {
                            // Focus on help assistant
                            alert(`Ask the virtual legal aid assistant for specific answers on "${guide.title}"!`);
                          }}
                          className="text-blue-600 font-extrabold hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          Request Specific Assistance <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
}
