import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, RefreshCw, X, MessageSquare, ShieldAlert, BookOpen, 
  User, CheckCircle2, AlertCircle, HelpCircle, ArrowRight 
} from 'lucide-react';
import { Message, Case } from '../types';
import { ATTORNEY_SARAH } from '../data';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialAgent: 'attorney' | 'assistant';
  currentCase?: Case | null;
}

export default function ChatModal({
  isOpen,
  onClose,
  initialAgent,
  currentCase
}: ChatModalProps) {
  const [activeAgent, setActiveAgent] = useState<'attorney' | 'assistant'>(initialAgent);
  
  // State for messages for both channels
  const [attorneyMessages, setAttorneyMessages] = useState<Message[]>([
    {
      id: "a-1",
      sender: "attorney" as const,
      text: `Hello! I am Sarah Jenkins, Esq. I have been assigned to defend your tenant rights. I've reviewed your active lease files and logged complaints. Drop any details or landlord notices here, and we'll construct our defense Strategy together!`,
      timestamp: "Today"
    }
  ]);

  const [assistantMessages, setAssistantMessages] = useState<Message[]>([
    {
      id: "b-1",
      sender: "assistant" as const,
      text: `Welcome! I am the Advocate Justice Virtual Assistant. I am trained in state housing civil codes, security deposit limits, and repairs compliance timelines. Ask me any legal definition or question! (Note: I provide educational information, not formal representation).`,
      timestamp: "Today"
    }
  ]);

  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Sync initial agent when opened
  useEffect(() => {
    if (isOpen) {
      setActiveAgent(initialAgent);
    }
  }, [isOpen, initialAgent]);

  // Handle auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [attorneyMessages, assistantMessages, activeAgent]);

  if (!isOpen) return null;

  const activeMessages = activeAgent === 'attorney' ? attorneyMessages : assistantMessages;

  // Custom Legal Suggestion Tags based on agent
  const suggestions = activeAgent === 'attorney' 
    ? [
        "What are my defenses against the authorization pet notice?",
        "How do I prepare for our upcoming zoom mediation hearing?",
        "Should I request and sign a voluntary move-out lease agreement?"
      ]
    : [
        "What is the security deposit cap and recovery timeline in SF?",
        "What counts as reasonable written notice of entry by landlord?",
        "Can I deduct the cost of plumbing repairs from my monthly rent?"
      ];

  const handleSendMessage = async (textToSubmit: string) => {
    if (!textToSubmit.trim()) return;
    
    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: textToSubmit,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    if (activeAgent === 'attorney') {
      setAttorneyMessages(prev => [...prev, userMsg]);
    } else {
      setAssistantMessages(prev => [...prev, userMsg]);
    }

    setInputValue('');
    setLoading(true);

    try {
      if (activeAgent === 'attorney') {
        // Send to Sarah's API
        const response = await fetch('/api/chat-representative', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: [...attorneyMessages, userMsg],
            caseSubject: currentCase?.subject || "General Consultation",
            caseDetails: currentCase?.description || ""
          })
        });
        const data = await response.json();
        
        const repMsg: Message = {
          id: `rep-${Date.now()}`,
          sender: 'attorney',
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setAttorneyMessages(prev => [...prev, repMsg]);
      } else {
        // Send to FAQ assistant API
        const response = await fetch('/api/ask-assistant', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: textToSubmit,
            category: currentCase?.subject || "General tenant guide"
          })
        });
        const data = await response.json();

        const assistMsg: Message = {
          id: `assist-${Date.now()}`,
          sender: 'assistant',
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setAssistantMessages(prev => [...prev, assistMsg]);
      }
    } catch (err) {
      console.error(err);
      const errMsg: Message = {
        id: `err-${Date.now()}`,
        sender: activeAgent === 'attorney' ? 'attorney' : 'assistant',
        text: "My apologies, my local database sync is busy right now. Rest assured we are safeguarding your case timeline. Let's try sending that query again shortly!",
        timestamp: "Now"
      };
      if (activeAgent === 'attorney') {
        setAttorneyMessages(prev => [...prev, errMsg]);
      } else {
        setAssistantMessages(prev => [...prev, errMsg]);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex justify-end">
      {/* Slide-out Panel container */}
      <div className="w-full max-w-lg bg-white h-full flex flex-col justify-between shadow-2xl animate-slide-in">
        
        {/* Header Block with agent selector switcher tabs */}
        <div className="border-b border-gray-100 p-5 bg-slate-50/50">
          <div className="flex justify-between items-center mb-4.5">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-600 font-bold" />
              <span className="font-sans font-bold text-base text-slate-900">Consultation Channel</span>
            </div>
            <button 
              onClick={onClose}
              className="p-1.5 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-700 cursor-pointer transition-colors"
            >
              <X className="w-5.5 h-5.5" />
            </button>
          </div>

          {/* Toggle buttons styled like screenshots */}
          <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-xl">
            <button
              onClick={() => setActiveAgent('attorney')}
              className={`py-2 rounded-lg text-xs font-bold transition-all text-center cursor-pointer ${
                activeAgent === 'attorney' 
                  ? 'bg-white text-blue-700 shadow-xs font-extrabold' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sarah Jenkins, Esq.
            </button>
            <button
              onClick={() => setActiveAgent('assistant')}
              className={`py-2 rounded-lg text-xs font-bold transition-all text-center cursor-pointer ${
                activeAgent === 'assistant' 
                  ? 'bg-white text-blue-700 shadow-xs font-extrabold' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Legal Aid AI Assistant
            </button>
          </div>
        </div>

        {/* Messaging Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/30">
          {/* Active Counsel banner details inside the screen */}
          {activeAgent === 'attorney' ? (
            <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-2xl flex gap-3 text-xs leading-relaxed text-blue-900 items-center">
              <img 
                src={ATTORNEY_SARAH.image} 
                alt="Sarah Jenkins profile" 
                className="w-10 h-10 object-cover rounded-full border border-blue-200"
              />
              <div>
                <p className="font-extrabold text-slate-800 text-xs">Direct Attorney Channel active</p>
                <p className="text-slate-400 text-[10px]">Your conversations are protected and encrypted.</p>
              </div>
            </div>
          ) : (
            <div className="bg-slate-100 border border-slate-200 p-3.5 rounded-2xl flex gap-2 text-xs leading-relaxed text-slate-600">
              <HelpCircle className="w-4.5 h-4.5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                Ask questions about <strong>Rent control rules, Repairs, or Security Deposit</strong> requirements. Matches statutory codes.
              </div>
            </div>
          )}

          {/* Messages loop list */}
          <div className="space-y-4 pt-2">
            {activeMessages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div 
                  key={msg.id}
                  className={`flex gap-3 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : ''}`}
                >
                  {/* Avatar wrapper */}
                  {!isUser && (
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xs font-bold flex-shrink-0">
                      {msg.sender === 'attorney' ? 'SJ' : 'AI'}
                    </div>
                  )}

                  <div className={`p-4 rounded-2xl text-xs font-sans text-left leading-relaxed shadow-xs ${
                    isUser 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white text-slate-800 border border-gray-100 rounded-tl-none whitespace-pre-wrap'
                  }`}>
                    {/* Render message formatting if Assistant is giving Markdown */}
                    {msg.sender === 'assistant' ? (
                      <div className="prose prose-sm text-slate-800 leading-relaxed max-w-none text-xs text-left font-sans">
                        {/* Simplified line breaks mapping for nice readable markdown spacing */}
                        {msg.text.split('\n').map((line, i) => {
                          if (line.startsWith('###')) {
                            return <h5 key={i} className="font-bold text-sm text-slate-900 mt-3 mb-1">{line.replace('###', '')}</h5>;
                          } else if (line.startsWith('-')) {
                            return <li key={i} className="list-disc list-inside text-slate-600 ml-2 py-0.5">{line.replace('-', '').trim()}</li>;
                          } else if (line.startsWith('**') && line.endsWith('**')) {
                            return <p key={i} className="font-bold text-slate-900 mt-2">{line.replace(/\*\*/g, '')}</p>;
                          }
                          return <p key={i} className="min-h-[6px]">{line}</p>;
                        })}
                      </div>
                    ) : (
                      msg.text
                    )}
                    <span className={`block text-[9px] mt-2 text-right ${isUser ? 'text-blue-200' : 'text-slate-400'}`}>
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Bubble loading typing bubble */}
            {loading && (
              <div className="flex gap-3 max-w-[85%] items-center">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 text-xs font-bold flex-shrink-0">
                  {activeAgent === 'attorney' ? 'SJ' : 'AI'}
                </div>
                <div className="bg-white border border-gray-100 p-3.5 rounded-2xl rounded-tl-none flex items-center gap-1.5 shadow-xs">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Suggestions & Interactive inputs */}
        <div className="p-4 border-t border-gray-100 bg-white space-y-4">
          
          {/* Quick-select suggestive prompts */}
          <div className="space-y-1">
            <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider block">Inquiry Quick-Starts</span>
            <div className="flex gap-2 max-w-full overflow-x-auto pb-1 scrollbar-none scroll-smooth">
              {suggestions.map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(sug)}
                  className="px-3.5 py-1.5 bg-slate-50 border border-gray-200 hover:border-blue-400 rounded-full text-[11px] text-slate-600 hover:text-slate-900 transition-all font-sans cursor-pointer whitespace-nowrap flex-shrink-0 max-w-xs truncate"
                >
                  {sug}
                </button>
              ))}
            </div>
          </div>

          {/* Form input row */}
          <div className="flex gap-2.5 items-center">
            <input
              type="text"
              placeholder={`Write message to ${activeAgent === 'attorney' ? 'Sarah' : 'Assistant'}...`}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSendMessage(inputValue);
                }
              }}
              className="flex-1 pl-4 pr-3 py-2.5 bg-slate-100 border border-transparent rounded-xl outline-none focus:bg-white focus:border-blue-500 text-sm font-sans text-slate-900 transition-colors"
            />
            <button
              onClick={() => handleSendMessage(inputValue)}
              disabled={loading || !inputValue.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white p-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center cursor-pointer"
            >
              <Send className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
