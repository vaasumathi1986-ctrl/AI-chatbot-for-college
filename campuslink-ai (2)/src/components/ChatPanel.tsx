import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Languages, 
  Sparkles, 
  X, 
  Maximize2, 
  Minimize2,
  Paperclip,
  FolderOpen,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Bot,
  FileIcon,
  Trash2
} from 'lucide-react';
import { Message, Language, UserRole } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { GoogleGenAI } from "@google/genai";
import { InternalMarkCalculator } from './InteractiveModules';
import { toast } from 'sonner';

interface ChatPanelProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  role: UserRole;
  isFeesPaid: boolean;
}

const ChatPanel: React.FC<ChatPanelProps> = ({ language, setLanguage, role, isFeesPaid }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [input, setInput] = useState('');
  const [attachments, setAttachments] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: language === 'en' 
        ? "Hi! I'm your CampusLink AI assistant. How can I help you today?" 
        : "வணக்கம்! நான் உங்கள் கேம்பஸ்லிங்க் AI உதவியாளர். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() && attachments.length === 0) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
      attachments: attachments.map(f => ({ name: f.name, type: f.type }))
    };

    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    const currentAttachments = [...attachments];
    setInput('');
    setAttachments([]);
    setIsTyping(true);

    try {
      // Initialize Gemini API
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
      
      // Check for specific commands first
      const lowerInput = currentInput.toLowerCase();
      if (lowerInput.includes("calculate") && lowerInput.includes("internal")) {
        const botMsg: Message = {
          id: (Date.now() + 1).toString(),
          text: "Sure! Here's your Internal Mark Calculator. Just enter your IA marks and I'll tell you what you need for an 'O' grade.",
          sender: 'bot',
          timestamp: new Date(),
          type: 'calculator'
        };
        setMessages(prev => [...prev, botMsg]);
        setIsTyping(false);
        return;
      }

      const model = ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            role: "user",
            parts: [
              { text: `Context: User is a ${role}. Fees Paid: ${isFeesPaid}. Language: ${language === 'en' ? 'English' : 'Tamil'}.
              System Instruction: You are a friendly and helpful CampusLink AI assistant. Talk to the user naturally. If they ask about fees, GPA, or schedule, provide helpful info based on the context.
              User Message: ${currentInput}` }
            ]
          }
        ],
        config: {
          systemInstruction: "You are a friendly and helpful CampusLink AI assistant. Talk to the user naturally. Keep responses concise but conversational."
        }
      });

      const response = await model;
      const botText = response.text || "I'm sorry, I couldn't process that. How else can I help you?";

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: botText,
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("Gemini API Error:", error);
      // Fallback to local logic if API fails
      setTimeout(() => {
        let botText = "";
        const lowerInput = currentInput.toLowerCase();

        if (lowerInput.includes("fee") || lowerInput.includes("pay")) {
          botText = isFeesPaid 
            ? (language === 'en' ? "Hey! I just checked and your fees are all paid up for this semester. You're good to go!" : "சிறந்த செய்தி! இந்த செமஸ்டருக்கான உங்கள் கட்டணம் முழுமையாக செலுத்தப்பட்டது.")
            : (language === 'en' ? "It looks like you have a small balance of ₹5,000 for your exam fees. You can easily clear that in the Fees section whenever you're ready." : "தேர்வு கட்டணமாக ₹5,000 நிலுவையில் உள்ளது. கட்டணம் பிரிவில் நீங்கள் அதை செலுத்தலாம்.");
        } else if (lowerInput.includes("gpa") || lowerInput.includes("grade")) {
          botText = language === 'en' 
            ? "You're doing great! Your current CGPA is 3.85. Keep up the hard work!" 
            : "உங்கள் தற்போதைய CGPA 3.85. நீங்கள் சிறப்பாகச் செயல்படுகிறீர்கள்!";
        } else {
          botText = language === 'en'
            ? "I'm here to help! Feel free to ask me anything about your campus life, like your grades or fees."
            : "உங்களுக்கு உதவ நான் இங்கே இருக்கிறேன்! உங்கள் கட்டணம் அல்லது GPA பற்றி நீங்கள் கேட்கலாம்.";
        }

        const botMsg: Message = {
          id: (Date.now() + 1).toString(),
          text: botText,
          sender: 'bot',
          timestamp: new Date(),
        };

        setMessages(prev => [...prev, botMsg]);
      }, 600);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAttachments(prev => [...prev, ...Array.from(e.target.files!)]);
      toast.success(`${e.target.files.length} file(s) attached`);
    }
  };

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const handlePayment = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#4f46e5', '#10b981', '#f43f5e']
    });
    
    const successMsg: Message = {
      id: Date.now().toString(),
      text: language === 'en' ? "Payment Successful! 🎉" : "கட்டணம் வெற்றிகரமாக செலுத்தப்பட்டது! 🎉",
      sender: 'bot',
      timestamp: new Date(),
      type: 'action',
      data: { status: 'success' }
    };
    setMessages(prev => [...prev, successMsg]);
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 w-16 h-16 rounded-2xl accent-bg text-white shadow-2xl shadow-indigo-500/40 flex items-center justify-center z-40 ${isOpen ? 'hidden' : 'flex'}`}
      >
        <Sparkles className="w-8 h-8 animate-pulse" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ 
              opacity: 1, 
              x: 0,
            }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="chat-container"
          >
            {/* Header */}
            <div className="chat-header">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl accent-bg flex items-center justify-center shadow-lg shadow-indigo-500/20">
                  <Sparkles className="text-white w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold font-display">CampusLink AI</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] uppercase tracking-wider font-bold text-slate-900">Online</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 pr-10">
                <button 
                  onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
                  className="p-2 rounded-xl hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-none transition-colors text-slate-900 flex items-center gap-1"
                >
                  <Languages className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase">{language}</span>
                </button>
                <button 
                  onClick={() => setIsMaximized(!isMaximized)}
                  className="p-2 rounded-xl hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-none transition-colors text-slate-900"
                >
                  {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
              </div>
              <button 
                id="closeChat"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen(false);
                  toast.info("Chat minimized. I'm still here if you need me!");
                }}
                aria-label="Close Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div 
              ref={scrollRef}
              className="chat-messages"
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, x: msg.sender === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] space-y-2 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`p-4 rounded-2xl shadow-sm ${
                      msg.sender === 'user' 
                        ? 'accent-bg text-white rounded-tr-none' 
                        : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-tl-none text-slate-900 dark:text-white'
                    }`}>
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                    </div>

                    {/* Structured Table Response */}
                    {msg.type === 'calculator' && (
                      <div className="w-full mt-2">
                        <InternalMarkCalculator isChat={true} />
                      </div>
                    )}

                    {msg.attachments && msg.attachments.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {msg.attachments.map((file, i) => (
                          <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-bold">
                            <FileIcon className="w-3 h-3 text-indigo-500" />
                            <span className="truncate max-w-[100px]">{file.name}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {msg.type === 'table' && msg.data && (
                      <div className="w-full mt-2 p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg overflow-hidden">
                        <div className="space-y-3">
                          {msg.data.map((item: any, i: number) => (
                            <div key={i} className="flex items-center justify-between text-xs pb-2 border-b border-slate-100 dark:border-slate-700 last:border-0">
                              <span className="text-slate-900 dark:text-slate-400 font-medium">{item.type}</span>
                              <div className="flex items-center gap-3">
                                <span className="font-mono font-bold">₹{item.amount.toLocaleString()}</span>
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                  item.status === 'paid' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                                }`}>
                                  {item.status}
                                </span>
                              </div>
                            </div>
                          ))}
                          <div className="pt-2 flex items-center justify-between">
                            <span className="font-bold text-sm">Total Pending</span>
                            <span className="font-mono font-bold text-rose-500">₹50,000</span>
                          </div>
                          <button 
                            onClick={handlePayment}
                            className="w-full py-2.5 rounded-xl accent-bg text-white text-xs font-bold shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
                          >
                            <CreditCard className="w-4 h-4" /> Pay Now
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Action Response */}
                    {msg.type === 'action' && msg.data?.status === 'success' && (
                      <div className="flex items-center gap-2 text-emerald-500 bg-emerald-500/10 px-3 py-1.5 rounded-xl text-xs font-bold">
                        <CheckCircle2 className="w-4 h-4" /> Transaction ID: TXN_9823472
                      </div>
                    )}

                    <span className="text-[10px] text-slate-900 font-bold px-1">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-2xl rounded-tl-none flex gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full accent-bg animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full accent-bg animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full accent-bg animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="chat-input-container">
              {/* Attachment Preview */}
              <AnimatePresence>
                {attachments.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="flex flex-wrap gap-2 mb-3"
                  >
                    {attachments.map((file, i) => (
                      <div key={i} className="group relative flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold">
                        <FileIcon className="w-4 h-4 text-indigo-500" />
                        <span className="truncate max-w-[120px]">{file.name}</span>
                        <button 
                          onClick={() => removeAttachment(i)}
                          className="p-1 rounded-full bg-rose-500 text-white opacity-0 group-hover:opacity-100 transition-opacity absolute -top-2 -right-2"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative group">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  multiple
                  className="hidden"
                />
                <input
                  type="file"
                  ref={folderInputRef}
                  onChange={handleFileChange}
                  webkitdirectory=""
                  directory=""
                  className="hidden"
                />
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={language === 'en' ? "Ask anything..." : "எது வேண்டுமானாலும் கேளுங்கள்..."}
                  className="glass-input pr-24 group-hover:border-indigo-500/50 transition-colors text-black dark:text-white"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    title="Upload Files"
                    className="p-2 rounded-xl hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-none transition-colors text-slate-900"
                  >
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => folderInputRef.current?.click()}
                    title="Upload Folder"
                    className="p-2 rounded-xl hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-none transition-colors text-slate-900"
                  >
                    <FolderOpen className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={handleSend}
                    disabled={!input.trim() && attachments.length === 0}
                    className="p-2 rounded-xl accent-bg text-white shadow-lg shadow-indigo-500/20 disabled:opacity-50 disabled:shadow-none transition-all hover:scale-110 active:scale-95"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {['Fees Status', 'Exam Dates', 'GPA Check', 'Class Finder'].map((tag) => (
                  <button 
                    key={tag}
                    onClick={() => setInput(tag)}
                    className="whitespace-nowrap px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-none text-[10px] font-bold text-slate-900 hover:accent-bg hover:text-white transition-all"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatPanel;
