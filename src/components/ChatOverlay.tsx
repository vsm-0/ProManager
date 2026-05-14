import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Paperclip, Loader2, Bot, User, PaperclipIcon } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from '../constants';
import Markdown from 'react-markdown';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

interface Message {
  role: 'user' | 'assistant';
  content: string;
  attachment?: {
    name: string;
    type: string;
    data: string;
  };
}

export const ChatOverlay = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [attachment, setAttachment] = useState<Message['attachment'] | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (readerEvent) => {
        const base64Data = (readerEvent.target?.result as string).split(',')[1];
        setAttachment({
          name: file.name,
          type: file.type || 'application/octet-stream',
          data: base64Data
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const sendMessage = async () => {
    if ((!input.trim() && !attachment) || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      attachment: attachment || undefined
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setAttachment(null);
    setIsLoading(true);

    try {
      const chatHistory = messages.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }));

      const model = "gemini-3-flash-preview";
      const contents: any[] = [
        ...chatHistory,
        {
          role: 'user',
          parts: [
            { text: input },
            ...(userMessage.attachment ? [{
              inlineData: {
                data: userMessage.attachment.data,
                mimeType: userMessage.attachment.type
              }
            }] : [])
          ]
        }
      ];

      const result = await ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction: SYSTEM_PROMPT + "\n\nYou are currently operating in a live chat interface. Your primary goal is to act as the Master Coordinator. When a user asks a question, determine which of your 6 agents is best suited to answer (Priya, Marcus, Anika, Sofia, Ravi, Elena). You can either answer directly as the Coordinator or prefix your response with the agent name, e.g., '[Marcus]: ...'.\n\nYou MUST support data analysis, PRD writing, and jira-sync logic as defined in your skills. If an attachment is provided, analyze it thoroughly as part of your RAG (Retrieval Augmented Generation) context.",
        }
      });

      const assistantMessage: Message = {
        role: 'assistant',
        content: result.text || 'I encountered an error processing your request.'
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat Error:', error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Something went wrong. Please check your API key and connection.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center text-white shadow-2xl z-50 hover:bg-orange-600 transition-colors"
      >
        <MessageSquare size={28} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-28 right-8 w-[400px] h-[600px] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-charcoal px-6 py-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20 text-white">
                  <Bot size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-tight font-title">ProManager Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Live Orchestrator</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50">
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-50">
                  <Bot size={48} className="text-gray-300" />
                  <div>
                    <p className="font-bold text-gray-900">How can the crew help today?</p>
                    <p className="text-xs text-gray-500 max-w-[200px] mx-auto mt-1">
                      Upload a document for analysis or ask to draft a PRD.
                    </p>
                  </div>
                </div>
              )}
              
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    msg.role === 'assistant' ? 'bg-orange-100 text-orange-600' : 'bg-charcoal text-white'
                  }`}>
                    {msg.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
                  </div>
                  <div className={`max-w-[80%] rounded-2xl p-4 text-sm ${
                    msg.role === 'assistant' ? 'bg-white border border-gray-100 shadow-sm' : 'bg-orange-500 text-white shadow-lg shadow-orange-100'
                  }`}>
                    {msg.attachment && (
                      <div className="mb-2">
                        {msg.attachment.type.startsWith('image/') ? (
                          <img 
                            src={`data:${msg.attachment.type};base64,${msg.attachment.data}`} 
                            alt={msg.attachment.name}
                            className="max-h-40 rounded-lg mb-2 object-cover"
                          />
                        ) : (
                          <div className="p-2 bg-black/10 rounded flex items-center gap-2 text-[10px] font-sans">
                            <PaperclipIcon size={12} />
                            {msg.attachment.name}
                          </div>
                        )}
                      </div>
                    )}
                    <div className="prose prose-sm max-w-none font-sans">
                      <Markdown>{msg.content}</Markdown>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                    <Loader2 size={16} className="animate-spin" />
                  </div>
                  <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-100 bg-white space-y-3">
              {attachment && (
                <div className="flex flex-col gap-2">
                  {attachment.type.startsWith('image/') && (
                    <img 
                      src={`data:${attachment.type};base64,${attachment.data}`} 
                      alt="Preview" 
                      className="w-20 h-20 object-cover rounded-lg border border-gray-200"
                    />
                  )}
                  <div className="flex items-center justify-between bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-100">
                    <div className="flex items-center gap-2 text-xs text-orange-700 font-medium overflow-hidden">
                      <Paperclip size={14} className="shrink-0" />
                      <span className="truncate">{attachment.name}</span>
                    </div>
                    <button onClick={() => setAttachment(null)} className="text-orange-900/50 hover:text-orange-900">
                      <X size={14} />
                    </button>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2 bg-gray-50 p-1.5 rounded-2xl border border-gray-200">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 text-gray-400 hover:text-gray-900 transition-colors"
                >
                  <Paperclip size={20} />
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  onChange={handleFileUpload}
                  accept="*"
                />
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Ask the PM Crew..."
                  className="flex-1 bg-transparent border-none outline-none text-sm px-1 font-medium placeholder:text-gray-400"
                />
                <button 
                  onClick={sendMessage}
                  disabled={isLoading}
                  className="p-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-50"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
