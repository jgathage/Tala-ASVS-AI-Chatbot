import React, { useState, useRef, useEffect } from 'react';
import { Send, Shield, Settings, FileText, Menu, X, User, Bot, Paperclip, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { sendMessageToGemini, ChatMessage } from '../services/gemini';
import { ASVS_REQUIREMENTS } from '../data/asvs';

export default function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "Hello! I'm your Principal Security Architect. I can help you verify your application against OWASP ASVS 5.0.0. To get started, could you please tell me about your application's tech stack?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [asvsLevel, setAsvsLevel] = useState(2);
  const [techStack, setTechStack] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [attachment, setAttachment] = useState<{ name: string; type: string; data: string } | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        // Extract base64 part
        const base64String = result.split(',')[1];
        setAttachment({
          name: file.name,
          type: file.type,
          data: base64String
        });
      };
      reader.readAsDataURL(file);
    }
    // Reset input so same file can be selected again if needed
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeAttachment = () => {
    setAttachment(null);
  };

  const handleSend = async () => {
    if (!input.trim() && !attachment) return;

    const userMessage: ChatMessage = { 
      role: 'user', 
      content: input,
      ...(attachment && {
        attachment: {
          inlineData: {
            data: attachment.data,
            mimeType: attachment.type
          }
        }
      })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    const currentAttachment = attachment; // Store for API call
    setAttachment(null); // Clear UI attachment immediately
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(
        messages, 
        input, 
        asvsLevel, 
        techStack, 
        currentAttachment ? { data: currentAttachment.data, mimeType: currentAttachment.type } : undefined
      );
      
      const botMessage: ChatMessage = { role: 'model', content: responseText };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Failed to send message:", error);
      setMessages(prev => [...prev, { role: 'model', content: "I encountered an error processing your request." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const insertEDDTemplate = () => {
    setInput(`**Engineering Design Document Review Request**

**1. Overview**
[Brief description of the feature/system]

**2. Architecture**
[Components: Frontend, Backend, Database, External APIs]

**3. Data Flow**
[How data moves, e.g., User -> WAF -> Load Balancer -> App Server -> DB]

**4. Tech Stack**
${techStack || "[Languages, Frameworks, Databases]"}

**5. Authentication & Authorization**
[How users log in and what they can do]

**6. Sensitive Data**
[PII, Payment Info, Secrets]`);
  };

  return (
    <div className="flex h-screen bg-neutral-900 text-neutral-100 font-sans overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside 
        className={`fixed md:relative z-50 w-80 h-full bg-neutral-950 border-r border-neutral-800 flex flex-col transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        <div className="p-6 border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
              <Shield className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight">Tala Security</h1>
              <p className="text-xs text-neutral-500 font-mono">ASVS 5.0.0 Verifier</p>
            </div>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-neutral-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Configuration */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-medium text-neutral-400 uppercase tracking-wider">
              <Settings className="w-4 h-4" />
              Configuration
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-neutral-300">ASVS Level</label>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((level) => (
                  <button
                    key={level}
                    onClick={() => setAsvsLevel(level)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      asvsLevel === level 
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' 
                        : 'bg-neutral-900 text-neutral-400 hover:bg-neutral-800'
                    }`}
                  >
                    Level {level}
                  </button>
                ))}
              </div>
              <p className="text-xs text-neutral-500 mt-1">
                {asvsLevel === 1 && "First line of defense. Essential for all apps."}
                {asvsLevel === 2 && "Standard for most apps handling sensitive data."}
                {asvsLevel === 3 && "Advanced protection for critical applications."}
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-neutral-300">Tech Stack</label>
              <input 
                type="text" 
                value={techStack}
                onChange={(e) => setTechStack(e.target.value)}
                placeholder="e.g. React, Node.js, Postgres"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all"
              />
            </div>
          </section>

          {/* Stats */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-medium text-neutral-400 uppercase tracking-wider">
              <FileText className="w-4 h-4" />
              Knowledge Base
            </div>
            <div className="bg-neutral-900 rounded-xl p-4 border border-neutral-800">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-neutral-400">Total Requirements</span>
                <span className="text-sm font-mono text-white">{ASVS_REQUIREMENTS.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-neutral-400">Active (L{asvsLevel})</span>
                <span className="text-sm font-mono text-emerald-400">
                  {ASVS_REQUIREMENTS.filter(r => r.level <= asvsLevel).length}
                </span>
              </div>
            </div>
          </section>
        </div>

        <div className="p-6 border-t border-neutral-800 text-xs text-neutral-600 text-center">
          Powered by Gemini 2.5 & OWASP ASVS
        </div>
      </motion.aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col bg-neutral-900 relative">
        {/* Header */}
        <header className="h-16 border-b border-neutral-800 flex items-center justify-between px-6 bg-neutral-900/80 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="md:hidden text-neutral-400 hover:text-white">
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="font-medium text-neutral-200">Security Assessment Session</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-mono text-emerald-500">ONLINE</span>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {messages.map((msg, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.role === 'user' ? 'bg-neutral-700' : 'bg-emerald-600'
              }`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              
              <div className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-5 py-3.5 ${
                msg.role === 'user' 
                  ? 'bg-neutral-800 text-white rounded-tr-sm' 
                  : 'bg-neutral-950 border border-neutral-800 text-neutral-200 rounded-tl-sm shadow-sm'
              }`}>
                {msg.attachment && (
                  <div className="mb-3 p-3 bg-black/20 rounded-lg border border-white/10 flex items-center gap-3">
                    <div className="w-8 h-8 bg-emerald-500/20 rounded flex items-center justify-center">
                      <FileText className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs font-medium truncate opacity-90">Attachment</p>
                      <p className="text-[10px] text-white/50 uppercase tracking-wider">
                        {msg.attachment.inlineData.mimeType.split('/')[1]}
                      </p>
                    </div>
                  </div>
                )}
                <div className="prose prose-invert prose-sm max-w-none">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-neutral-950 border border-neutral-800 rounded-2xl rounded-tl-sm px-5 py-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 md:p-6 bg-neutral-900 border-t border-neutral-800">
          <div className="max-w-4xl mx-auto relative">
            <div className="flex justify-between items-center mb-2">
               <span className="text-xs text-neutral-500">Input</span>
               <div className="flex gap-4">
                 <button 
                   onClick={insertEDDTemplate}
                   className="text-xs text-emerald-500 hover:text-emerald-400 flex items-center gap-1 transition-colors"
                 >
                   <FileText className="w-3 h-3" />
                   Use EDD Template
                 </button>
               </div>
            </div>

            {attachment && (
              <div className="mb-2 p-2 bg-neutral-800 rounded-lg flex items-center justify-between border border-neutral-700">
                <div className="flex items-center gap-2 overflow-hidden">
                  <div className="w-8 h-8 bg-neutral-700 rounded flex items-center justify-center flex-shrink-0">
                    <FileText className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-white truncate">{attachment.name}</p>
                    <p className="text-[10px] text-neutral-400 uppercase">{attachment.type.split('/')[1]}</p>
                  </div>
                </div>
                <button 
                  onClick={removeAttachment}
                  className="p-1.5 hover:bg-neutral-700 rounded-md text-neutral-400 hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Paste code, EDD content, or ask about ASVS requirements..."
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-4 pr-24 py-3.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 resize-none min-h-[56px] max-h-48 shadow-lg"
                rows={1}
                style={{ height: 'auto', minHeight: '56px' }}
              />
              
              <div className="absolute right-2 bottom-2 flex items-center gap-1">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  className="hidden"
                  accept="application/pdf,image/*,text/*"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                  title="Attach file (PDF, Image, Text)"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
                <button 
                  onClick={handleSend}
                  disabled={(!input.trim() && !attachment) || isLoading}
                  className="p-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          <p className="text-center text-xs text-neutral-600 mt-3">
            AI can make mistakes. Verify critical security findings manually.
          </p>
        </div>
      </main>
    </div>
  );
}
