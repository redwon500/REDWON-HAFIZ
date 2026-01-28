
import React from 'react';
import { useApp } from '../store';

interface SupportProps {
  onBack: () => void;
  onNavigateToAi?: () => void;
}

const Support: React.FC<SupportProps> = ({ onBack, onNavigateToAi }) => {
  const { settings, supportNotificationCount } = useApp();

  const isClosedDay = () => {
    const day = new Date().getDay();
    // Phone calls and Team Lead services closed on Friday (5) and Wednesday (3)
    return day === 3 || day === 5;
  };

  const status = isClosedDay() 
    ? { 
        active: false,
        label: 'Limited Support',
        badge: 'Offline',
        theme: 'from-slate-800 to-slate-900',
        accent: 'text-amber-400',
        icon: 'fa-moon',
        msg: 'Our core services are currently resting. Digital channels remain open for messages.'
      }
    : { 
        active: true,
        label: 'Priority Support',
        badge: 'Online',
        theme: 'from-blue-600 to-indigo-700',
        accent: 'text-emerald-400',
        icon: 'fa-bolt-lightning',
        msg: 'We are fully operational and ready to assist you with any inquiries.'
      };

  return (
    <div className="flex-1 flex flex-col bg-[#F1F5F9] overflow-hidden">
      {/* Dynamic Header & Hero */}
      <div className={`relative pt-12 pb-24 px-6 bg-gradient-to-br ${status.theme} rounded-b-[40px] shadow-2xl`}>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-400/20 rounded-full -ml-10 -mb-10 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <button 
              onClick={onBack}
              className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white active:scale-90 transition-transform"
            >
              <i className="fa-solid fa-arrow-left"></i>
            </button>
            <div className={`flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20`}>
              <span className={`w-2 h-2 rounded-full ${status.active ? 'bg-emerald-400' : 'bg-amber-400'} animate-pulse`}></span>
              <span className="text-[10px] font-bold text-white uppercase tracking-widest">{status.badge}</span>
            </div>
          </div>

          <h1 className="text-3xl font-extrabold text-white mb-2 leading-tight">Support <br/>Hub</h1>
          <p className="text-white/70 text-sm font-medium max-w-[240px]">
            {status.msg}
          </p>
        </div>
      </div>

      {/* Floating Main Support Card */}
      <div className="px-6 -mt-16 flex-1 overflow-y-auto space-y-6 pb-28 scrollbar-hide">
        {/* NEW AI CHAT CARD */}
        <button 
          onClick={onNavigateToAi}
          className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 rounded-[32px] p-6 shadow-xl shadow-indigo-900/20 relative overflow-hidden group active:scale-95 transition-all text-left"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-125 transition-transform"></div>
          <div className="relative z-10 flex items-center">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white mr-4">
              <i className="fa-solid fa-robot text-xl animate-bounce-slow"></i>
            </div>
            <div>
              <h3 className="text-white font-black text-lg">AI Assistant</h3>
              <p className="text-indigo-100 text-[10px] font-bold uppercase tracking-widest">বাংলায় দ্রুত উত্তর পান</p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-white/80">
            <span className="text-xs font-medium">যেকোনো প্রশ্ন করুন আমাদের AI কে</span>
            <i className="fa-solid fa-circle-arrow-right"></i>
          </div>
        </button>

        <section className="bg-white rounded-[32px] p-6 shadow-xl shadow-blue-900/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700"></div>
          
          <div className="relative z-10 flex items-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <i className="fa-solid fa-shield-halved text-xl"></i>
            </div>
            <div className="ml-4">
              <h3 className="font-bold text-gray-900 text-lg">Team Lead</h3>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-tighter">High Priority Line</p>
            </div>
          </div>

          <p className="text-gray-500 text-xs leading-relaxed mb-6">
            Professional assistance for complex account issues, technical bugs, or course purchase confirmations.
          </p>

          <a 
            href={settings.teamLeadLink}
            target="_blank"
            className="flex items-center justify-between bg-gray-900 text-white p-4 rounded-2xl font-bold active:scale-95 transition-all"
          >
            <span>Message Team Lead</span>
            <i className="fa-solid fa-arrow-right-long"></i>
          </a>
        </section>

        {/* Support Channels List */}
        <section>
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Customer Care Channels</h3>
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">4 Agents Active</span>
          </div>
          
          <div className="space-y-3">
            {settings.customerCareLinks.map((link, idx) => (
              <a 
                key={idx}
                href={link}
                target="_blank"
                className="flex items-center p-4 bg-white rounded-[24px] border border-transparent hover:border-blue-100 hover:bg-blue-50/30 transition-all active:scale-[0.98]"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg ${idx % 2 === 0 ? 'bg-indigo-50 text-indigo-600' : 'bg-purple-50 text-purple-600'}`}>
                  <i className="fa-solid fa-headset"></i>
                </div>
                <div className="ml-4 flex-1">
                  <h4 className="font-bold text-gray-800 text-sm">Channel #{idx + 1}</h4>
                  <p className="text-[10px] text-gray-400 font-medium">Purchase & Inquiries</p>
                </div>
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-50 text-gray-300">
                  <i className="fa-solid fa-paper-plane text-[10px]"></i>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Call Center Area */}
        <section className="bg-emerald-600 rounded-[32px] p-6 text-white relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mb-4">
              <i className="fa-solid fa-phone-volume text-2xl animate-pulse"></i>
            </div>
            <h3 className="text-xl font-extrabold mb-1">Instant Voice Help</h3>
            <p className="text-emerald-100 text-[10px] font-medium mb-6 uppercase tracking-widest">Available Sat-Thu (10AM - 10PM)</p>
            
            <div className="w-full flex space-x-3">
              <a 
                href={`tel:${settings.contactPhone}`}
                className="flex-1 bg-white text-emerald-600 py-4 rounded-2xl font-black text-sm active:scale-95 transition-all shadow-lg"
              >
                Call Now
              </a>
              <a 
                href={`https://wa.me/${settings.contactPhone.replace(/\+/g, '')}`}
                target="_blank"
                className="flex-1 bg-emerald-900/30 backdrop-blur-md border border-white/20 text-white py-4 rounded-2xl font-black text-sm active:scale-95 transition-all"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Operating Rules Note */}
        <div className="bg-amber-100/50 border border-amber-200 rounded-[24px] p-5 flex items-start space-x-4">
          <div className="w-10 h-10 rounded-xl bg-amber-200 flex items-center justify-center text-amber-700 flex-shrink-0">
            <i className="fa-solid fa-calendar-xmark"></i>
          </div>
          <div>
            <h5 className="text-[10px] font-black text-amber-800 uppercase tracking-widest mb-1">Weekly Notice</h5>
            <p className="text-[11px] text-amber-800/70 font-medium leading-relaxed">
              Direct phone lines and Team Lead services are <span className="text-amber-900 font-bold underline">unavailable on Fridays and Wednesdays</span>. Please leave a message and we will get back to you soon.
            </p>
          </div>
        </div>
      </div>

      {/* Modern Bottom Navigation with Badge */}
      <div className="fixed bottom-6 left-6 right-6 h-16 glass-card rounded-[24px] shadow-2xl flex items-center justify-around px-6 z-30">
        <button onClick={onBack} className="flex flex-col items-center justify-center text-gray-400 group active:scale-90 transition-transform">
          <i className="fa-solid fa-house-chimney text-lg"></i>
          <span className="text-[8px] font-black mt-1 uppercase tracking-widest">HOME</span>
        </button>
        
        <div className="flex flex-col items-center justify-center text-blue-600 relative">
          <div className="relative">
            <i className="fa-solid fa-headset text-lg"></i>
            {supportNotificationCount > 0 && (
              <span className="absolute -top-1 -right-1.5 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border border-white"></span>
              </span>
            )}
          </div>
          <span className="text-[8px] font-black mt-1 uppercase tracking-widest">SUPPORT</span>
          <div className="w-1 h-1 bg-blue-600 rounded-full mt-0.5"></div>
        </div>

        <button className="flex flex-col items-center justify-center text-gray-400 group opacity-50 active:scale-90 transition-transform">
          <i className="fa-solid fa-box-archive text-lg"></i>
          <span className="text-[8px] font-black mt-1 uppercase tracking-widest">ORDERS</span>
        </button>
      </div>
    </div>
  );
};

export default Support;
