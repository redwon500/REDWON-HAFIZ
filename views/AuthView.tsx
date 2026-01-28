
import React, { useState } from 'react';
import { useApp } from '../store';
import { User } from '../types';

interface AuthViewProps {
  onAuthSuccess: () => void;
}

const AuthView: React.FC<AuthViewProps> = ({ onAuthSuccess }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const { users, setUsers, setCurrentUser, settings } = useApp();

  // Login state
  const [loginId, setLoginId] = useState('');
  const [loginPass, setLoginPass] = useState('');

  // Sign up state
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [division, setDivision] = useState('');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');
  const [village, setVillage] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find(u => (u.mobile === loginId || u.email === loginId) && u.password === loginPass);
    if (user) {
      if (user.isBlocked) {
        alert("Your account has been blocked by admin.");
        return;
      }
      setCurrentUser(user);
      onAuthSuccess();
    } else {
      alert("Invalid credentials.");
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length !== 6) {
      alert("Password must be exactly 6 digits.");
      return;
    }
    
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      mobile,
      email,
      password,
      division,
      district,
      upazila,
      village,
      isBlocked: false
    };
    
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    onAuthSuccess();
  };

  const selectedDivisionObj = settings.divisions.find(d => d.name === division);

  return (
    <div className="flex-1 flex flex-col p-6 overflow-y-auto">
      <div className="text-center mb-8 mt-4">
        <div className="inline-block p-4 bg-blue-100 rounded-2xl mb-4">
          <i className="fa-solid fa-shop text-3xl text-blue-600"></i>
        </div>
        <h2 className="text-3xl font-bold text-gray-800">Nex App</h2>
        <p className="text-gray-500">{mode === 'login' ? 'Welcome Back!' : 'Create Your Account'}</p>
      </div>

      <div className="flex bg-gray-100 rounded-xl p-1 mb-8">
        <button 
          onClick={() => setMode('login')}
          className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${mode === 'login' ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`}
        >
          Login
        </button>
        <button 
          onClick={() => setMode('signup')}
          className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${mode === 'signup' ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`}
        >
          Sign Up
        </button>
      </div>

      {mode === 'login' ? (
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mobile or Email</label>
            <input 
              type="text" 
              required
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
              placeholder="Enter mobile or email"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              required
              maxLength={6}
              value={loginPass}
              onChange={(e) => setLoginPass(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
              placeholder="6-digit password"
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors mt-4">
            LOGIN
          </button>
        </form>
      ) : (
        <form onSubmit={handleSignup} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input type="text" required value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 bg-gray-50" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
              <input type="tel" required value={mobile} onChange={e => setMobile(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 bg-gray-50" placeholder="017xxxxxxxx" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 bg-gray-50" placeholder="example@mail.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Division</label>
              <select required value={division} onChange={e => { setDivision(e.target.value); setDistrict(''); }} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 bg-gray-50">
                <option value="">Select</option>
                {settings.divisions.map(d => <option key={d.name} value={d.name}>{d.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">District</label>
              <select required value={district} onChange={e => setDistrict(e.target.value)} disabled={!division} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 bg-gray-50 disabled:opacity-50">
                <option value="">Select</option>
                {selectedDivisionObj?.districts.map(dist => <option key={dist} value={dist}>{dist}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Upazila</label>
              <input type="text" required value={upazila} onChange={e => setUpazila(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 bg-gray-50" placeholder="Sub-district" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Village/Area</label>
              <input type="text" required value={village} onChange={e => setVillage(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 bg-gray-50" placeholder="Village name" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password (6 Digits)</label>
            <input 
              type="password" 
              required
              maxLength={6}
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 bg-gray-50"
              placeholder="Set 6-digit password"
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors mt-2">
            CREATE ACCOUNT
          </button>
        </form>
      )}
    </div>
  );
};

export default AuthView;
