
import React, { useState } from 'react';
import { useApp } from '../store';
import { View } from '../types';

interface AdminSettingsProps {
  setView: (v: View) => void;
}

const AdminSettings: React.FC<AdminSettingsProps> = ({ setView }) => {
  const { settings, setSettings } = useApp();
  const [fb, setFb] = useState(settings.fbPageLink);
  const [lead, setLead] = useState(settings.teamLeadLink);
  const [phone, setPhone] = useState(settings.contactPhone);

  const saveSettings = () => {
    setSettings({
      ...settings,
      fbPageLink: fb,
      teamLeadLink: lead,
      contactPhone: phone
    });
    alert('System settings updated!');
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
      <div className="bg-white border-b px-6 py-4 flex items-center">
        <button onClick={() => setView('AdminDashboard')} className="mr-4 text-gray-400">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-xl font-bold text-gray-800">Settings</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="bg-white p-6 rounded-3xl border shadow-sm space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Main Facebook Page</label>
            <input type="url" value={fb} onChange={e => setFb(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Team Lead Facebook</label>
            <input type="url" value={lead} onChange={e => setLead(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Support Phone/WhatsApp</label>
            <input type="text" value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" />
          </div>
          <button onClick={saveSettings} className="w-full bg-gray-800 text-white py-4 rounded-xl font-bold mt-4 shadow-lg shadow-gray-100">
            UPDATE SYSTEM
          </button>
        </div>

        <div className="p-4 bg-orange-50 border border-orange-100 rounded-2xl">
          <div className="flex items-center space-x-2 text-orange-600 mb-2">
            <i className="fa-solid fa-triangle-exclamation"></i>
            <span className="font-bold text-sm">Critical Info</span>
          </div>
          <p className="text-[10px] text-orange-500 leading-relaxed font-medium">
            Address data (Divisions/Districts) and Customer Care lists are currently managed via the database configuration. Updates here reflect instantly for all users.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
