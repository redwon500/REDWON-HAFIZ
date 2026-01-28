
import React, { useState } from 'react';
import { useApp } from '../store';
import { View, Post } from '../types';

interface AdminPostsProps {
  setView: (v: View) => void;
}

const AdminPosts: React.FC<AdminPostsProps> = ({ setView }) => {
  const { posts, setPosts } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const addPost = () => {
    const newPost: Post = {
      id: Date.now().toString(),
      title,
      content,
      date: new Date().toISOString().split('T')[0]
    };
    setPosts([newPost, ...posts]);
    setTitle('');
    setContent('');
    setShowAdd(false);
  };

  const deletePost = (id: string) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
      <div className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <button onClick={() => setView('AdminDashboard')} className="mr-4 text-gray-400">
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h1 className="text-xl font-bold text-gray-800">Manage Feed</h1>
        </div>
        {!showAdd && (
          <button onClick={() => setShowAdd(true)} className="bg-orange-500 text-white w-10 h-10 rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-plus"></i>
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {showAdd && (
          <div className="bg-white p-6 rounded-3xl border shadow-sm space-y-3">
            <input type="text" placeholder="Post Title" value={title} onChange={e => setTitle(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" />
            <textarea placeholder="Announcement Content" value={content} onChange={e => setContent(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm h-32" />
            <div className="flex space-x-2">
              <button onClick={addPost} className="flex-1 bg-orange-500 text-white py-3 rounded-xl font-bold">POST</button>
              <button onClick={() => setShowAdd(false)} className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-bold">CANCEL</button>
            </div>
          </div>
        )}

        {posts.map(post => (
          <div key={post.id} className="bg-white p-5 rounded-3xl border shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-gray-800 text-sm">{post.title}</h4>
              <button onClick={() => deletePost(post.id)} className="text-red-400 hover:text-red-600">
                <i className="fa-solid fa-trash-can text-xs"></i>
              </button>
            </div>
            <p className="text-gray-500 text-xs leading-relaxed">{post.content}</p>
            <div className="mt-3 text-[10px] text-gray-400 font-bold uppercase tracking-widest">{post.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPosts;
