
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

interface AiChatProps {
  onBack: () => void;
}

const AiChat: React.FC<AiChatProps> = ({ onBack }) => {
  const initialMessage: Message = {
    id: '1',
    text: 'আসসালামু আলাইকুম! আমি Nex App এর AI Assistant। আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
    sender: 'ai',
    timestamp: new Date()
  };

  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleClearChat = () => {
    if (messages.length <= 1) return;
    if (window.confirm('আপনি কি নিশ্চিত যে আপনি চ্যাট হিস্টোরি মুছে ফেলতে চান?')) {
      setMessages([initialMessage]);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: currentInput,
        config: {
          systemInstruction: "আপনি Nex App এর একজন দক্ষ ভার্চুয়াল অ্যাসিস্ট্যান্ট। আপনার কাজ হলো ব্যবহারকারীর প্রশ্নের উত্তর দেওয়া। সব সময় বাংলায় উত্তর দিন। উত্তরগুলো হতে হবে প্রফেশনাল, সংক্ষিপ্ত এবং দ্রুত। যদি অর্ডার নিয়ে কোনো সমস্যা হয় তবে অর্ডার হিস্টোরি চেক করতে বলুন। বড় বা জটিল সমস্যার জন্য সাপোর্ট টিমের সাথে যোগাযোগ করতে বলুন।",
          temperature: 0.7,
          topP: 0.95,
        },
      });

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text || "দুঃখিত, আমি আপনার অনুরোধটি বুঝতে পারছি না। আবার চেষ্টা করবেন কি?",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("AI Chat Error:", error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: "দুঃখিত, সংযোগে সমস্যা হচ্ছে। দয়া করে কিছুক্ষণ পর আবার চেষ্টা করুন।",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F8FAFC] h-full overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 flex items-center justify-between bg-white/70 backdrop-blur-xl border-b border-gray-100 sticky top-0 z-20">
        <div className="flex items-center">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-gray-700 shadow-sm active:scale-90 transition-transform mr-4"
          >
            <i className="fa-solid fa-chevron-left text-sm"></i>
          </button>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-100">
              <i className="fa-solid fa-robot"></i>
            </div>
            <div>
              <h2 className="text-lg font-black text-gray-900 leading-none">Smart Assistant</h2>
              <div className="flex items-center space-x-1 mt-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">Active AI</span>
              </div>
            </div>
          </div>
        </div>
        
        <button 
          onClick={handleClearChat}
          className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all active:scale-90 ${messages.length > 1 ? 'bg-red-50 text-red-500 hover:bg-red-100' : 'bg-gray-50 text-gray-300 cursor-not-allowed'}`}
          title="Clear Chat"
        >
          <i className="fa-solid fa-trash-can text-sm"></i>
        </button>
      </div>

      {/* Chat History */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-6 py-6 space-y-4 scroll-smooth scrollbar-hide"
      >
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div 
              className={`max-w-[80%] px-5 py-3 rounded-[24px] text-sm font-medium shadow-sm transition-all duration-300 ${
                msg.sender === 'user' 
                  ? 'bg-indigo-600 text-white rounded-br-none' 
                  : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
              }`}
            >
              {msg.text}
            </div>
            <span className="text-[9px] text-gray-400 mt-1 font-bold px-2">
              {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ))}
        {isTyping && (
          <div className="flex flex-col items-start">
            <div className="bg-white border border-gray-100 px-5 py-3 rounded-[24px] rounded-bl-none shadow-sm flex space-x-1 items-center">
              <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-100"></div>
              <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        )}
      </div>

      {/* Input Field */}
      <div className="p-6 bg-white border-t border-gray-100">
        <div className="flex items-center bg-gray-50 rounded-[28px] px-4 py-2 border border-gray-100 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/10 transition-all">
          <input 
            type="text" 
            placeholder="আপনার প্রশ্নটি লিখুন..."
            className="flex-1 bg-transparent border-none focus:outline-none text-sm font-medium py-2 px-2"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              input.trim() && !isTyping 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 active:scale-90' 
                : 'bg-gray-200 text-gray-400'
            }`}
          >
            <i className="fa-solid fa-paper-plane text-xs"></i>
          </button>
        </div>
        <p className="text-[9px] text-center text-gray-400 font-bold uppercase tracking-widest mt-4">Powered by Gemini AI • Fast Answer</p>
      </div>
    </div>
  );
};

export default AiChat;
