import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { Plus, FileText, Calendar, Clock, ArrowRight, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { auth } from '../lib/firebase';

export const Dashboard: React.FC<{ onEdit: (id: string) => void }> = ({ onEdit }) => {
  const { resumes, createResume, deleteResume, loading } = useResume();
  const [newTitle, setNewTitle] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setIsCreating(true);
    await createResume(newTitle);
    setIsCreating(false);
    setNewTitle('');
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this resume?')) {
      await deleteResume(id);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8">
      <header className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2 font-serif">Welcome back, {auth.currentUser?.displayName?.split(' ')[0]}</h1>
          <p className="text-gray-500">Create a new resume or continue where you left off.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Create New */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="bg-white p-8 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-blue-400 transition-all shadow-sm"
          onClick={() => setIsCreating(true)}
        >
          {isCreating ? (
            <form onSubmit={handleCreate} className="w-full space-y-4">
              <input
                autoFocus
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Resume Title (e.g. Senior Dev)"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <div className="flex gap-2">
                <button 
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 transition"
                >
                  Create
                </button>
                <button 
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setIsCreating(false); }}
                  className="px-4 py-2 text-gray-500 font-bold hover:bg-gray-100 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                <Plus size={32} className="text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">Create New Resume</h3>
              <p className="text-sm text-gray-500">Pick a template and start building</p>
            </>
          )}
        </motion.div>

        {/* Saved Resumes */}
        {resumes.map((resume) => (
          <motion.div
            key={resume.id}
            whileHover={{ y: -4 }}
            className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all group"
          >
            <div className="aspect-[3/2] bg-gray-100 flex items-center justify-center group-hover:bg-gray-50 transition-colors relative">
               <FileText size={64} className="text-gray-300 group-hover:text-blue-200 transition-colors" />
               <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <button 
                    onClick={() => onEdit(resume.id)}
                    className="bg-white text-blue-600 px-6 py-2 rounded-full font-bold shadow-lg flex items-center gap-2 hover:scale-105 transition-transform"
                  >
                    Edit Resume <ArrowRight size={18} />
                  </button>
               </div>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{resume.title}</h3>
                <button 
                  onClick={(e) => handleDelete(resume.id, e)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-400">
                <div className="flex items-center gap-1">
                  <Calendar size={12} />
                  {new Date(resume.createdAt).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={12} />
                  {new Date(resume.lastModified).toLocaleDateString()}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
