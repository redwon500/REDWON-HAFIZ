
import React from 'react';
import { useApp } from '../store';
import { View } from '../types';

interface AdminUsersProps {
  setView: (v: View) => void;
}

const AdminUsers: React.FC<AdminUsersProps> = ({ setView }) => {
  const { users, setUsers } = useApp();

  const toggleBlock = (id: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, isBlocked: !u.isBlocked } : u));
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
      <div className="bg-white border-b px-6 py-4 flex items-center">
        <button onClick={() => setView('AdminDashboard')} className="mr-4 text-gray-400">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-xl font-bold text-gray-800">Users</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-3">
        {users.map(user => (
          <div key={user.id} className="bg-white p-4 rounded-2xl border flex items-center shadow-sm">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white mr-4 ${user.isAdmin ? 'bg-orange-500' : 'bg-gray-200 text-gray-500'}`}>
              <i className={`fa-solid ${user.isAdmin ? 'fa-crown' : 'fa-user'}`}></i>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-800 text-sm">{user.name} {user.isAdmin && <span className="text-[8px] bg-orange-100 text-orange-600 px-1 rounded uppercase">Master</span>}</h4>
              <p className="text-[10px] text-gray-400 font-medium">{user.mobile} | {user.email}</p>
            </div>
            {!user.isAdmin && (
              <button 
                onClick={() => toggleBlock(user.id)}
                className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-colors ${
                  user.isBlocked ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-600'
                }`}
              >
                {user.isBlocked ? 'UNBLOCK' : 'BLOCK'}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminUsers;
