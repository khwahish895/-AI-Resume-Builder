import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { geminiService } from '../../services/geminiService';
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  Wrench, 
  FileText, 
  Sparkles, 
  Plus, 
  Trash2, 
  ChevronDown, 
  ChevronUp,
  Layout,
  Palette,
  Type,
  FolderOpen,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

export const Editor: React.FC = () => {
  const { currentResume, updateResume } = useResume();
  const [activeTab, setActiveTab] = useState('personal');
  const [isGenerating, setIsGenerating] = useState(false);

  if (!currentResume) return null;

  const handlePersonalInfoChange = (field: string, value: string) => {
    updateResume({
      personalInfo: { ...currentResume.personalInfo, [field]: value }
    });
  };

  const handleAddExperience = () => {
    const newExp = {
      id: crypto.randomUUID(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    };
    updateResume({ experience: [...currentResume.experience, newExp] });
  };

  const handleUpdateExperience = (id: string, updates: any) => {
    const newExp = currentResume.experience.map(exp => 
      exp.id === id ? { ...exp, ...updates } : exp
    );
    updateResume({ experience: newExp });
  };

  const handleDeleteExperience = (id: string) => {
    updateResume({ experience: currentResume.experience.filter(exp => exp.id !== id) });
  };

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    try {
      const summary = await geminiService.generateSummary(
        currentResume.personalInfo.jobTitle,
        currentResume.skills,
        currentResume.experience.map(e => `${e.position} at ${e.company}: ${e.description}`).join('; ')
      );
      updateResume({ summary });
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAddEducation = () => {
    const newEdu = { id: crypto.randomUUID(), school: '', degree: '', fieldOfStudy: '', startDate: '', endDate: '', current: false };
    updateResume({ education: [...currentResume.education, newEdu] });
  };

  const handleUpdateEducation = (id: string, updates: any) => {
    const newEdu = currentResume.education.map(edu => edu.id === id ? { ...edu, ...updates } : edu);
    updateResume({ education: newEdu });
  };

  const handleDeleteEducation = (id: string) => {
    updateResume({ education: currentResume.education.filter(edu => edu.id !== id) });
  };

  const handleAddProject = () => {
    const newProj = { id: crypto.randomUUID(), name: '', description: '', link: '' };
    updateResume({ projects: [...currentResume.projects, newProj] });
  };

  const handleUpdateProject = (id: string, updates: any) => {
    const newProj = currentResume.projects.map(proj => proj.id === id ? { ...proj, ...updates } : proj);
    updateResume({ projects: newProj });
  };

  const handleDeleteProject = (id: string) => {
    updateResume({ projects: currentResume.projects.filter(proj => proj.id !== id) });
  };

  const handleAddCertification = () => {
    const newCert = { id: crypto.randomUUID(), name: '', issuer: '', date: '' };
    updateResume({ certifications: [...currentResume.certifications, newCert] });
  };

  const handleUpdateCertification = (id: string, updates: any) => {
    const newCert = currentResume.certifications.map(cert => cert.id === id ? { ...cert, ...updates } : cert);
    updateResume({ certifications: newCert });
  };

  const handleDeleteCertification = (id: string) => {
    updateResume({ certifications: currentResume.certifications.filter(cert => cert.id !== id) });
  };

  const tabs = [
    { id: 'personal', label: 'Personal', icon: User },
    { id: 'summary', label: 'Summary', icon: FileText },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'skills', label: 'Skills', icon: Wrench },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'certifications', label: 'Certifications', icon: Award },
    { id: 'design', label: 'Design', icon: Palette },
  ];

  return (
    <div className="h-full flex flex-col bg-white border-r border-slate-200 shadow-inner">
      {/* Tabs */}
      <div className="flex border-b border-slate-200 overflow-x-auto no-scrollbar bg-slate-50/50">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-5 py-3 text-[11px] font-bold uppercase tracking-tight transition-all border-b-2 whitespace-nowrap",
              activeTab === tab.id 
                ? "border-indigo-600 text-indigo-600 bg-white" 
                : "border-transparent text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            )}
          >
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        <AnimatePresence mode="wait">
          {activeTab === 'personal' && (
            <motion.div
              key="personal"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-4 bg-indigo-500 rounded-full"></div>
                <span className="font-bold text-xs uppercase tracking-widest text-slate-400">Personal Info</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 p-4 border border-slate-100 rounded-xl bg-slate-50/30">
                <div className="col-span-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Full Name</label>
                  <input
                    type="text"
                    value={currentResume.personalInfo.fullName}
                    onChange={(e) => handlePersonalInfoChange('fullName', e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-medium"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Job Title</label>
                  <input
                    type="text"
                    value={currentResume.personalInfo.jobTitle}
                    onChange={(e) => handlePersonalInfoChange('jobTitle', e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-medium"
                    placeholder="Senior Software Engineer"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Email</label>
                  <input
                    type="email"
                    value={currentResume.personalInfo.email}
                    onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-medium"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Phone</label>
                  <input
                    type="text"
                    value={currentResume.personalInfo.phone}
                    onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-medium"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Address</label>
                  <input
                    type="text"
                    value={currentResume.personalInfo.address}
                    onChange={(e) => handlePersonalInfoChange('address', e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-medium"
                    placeholder="San Francisco, CA"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'summary' && (
            <motion.div
              key="summary"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-4 bg-sky-500 rounded-full"></div>
                  <span className="font-bold text-xs uppercase tracking-widest text-slate-400">Professional Summary</span>
                </div>
                <button
                  onClick={handleGenerateSummary}
                  disabled={isGenerating}
                  className="flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-md transition-colors disabled:opacity-50"
                >
                  <Sparkles size={14} />
                  {isGenerating ? "Generating..." : "AI Generate"}
                </button>
              </div>
              <textarea
                value={currentResume.summary}
                onChange={(e) => updateResume({ summary: e.target.value })}
                rows={10}
                className="w-full px-4 py-3 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white resize-none font-medium leading-relaxed"
                placeholder="Write a brief professional summary..."
              />
              <p className="text-xs text-gray-400 italic">
                AI will use your job title, skills, and experience to craft a tailored summary.
              </p>
            </motion.div>
          )}

          {activeTab === 'experience' && (
            <motion.div
              key="experience"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-4 bg-emerald-500 rounded-full"></div>
                  <span className="font-bold text-xs uppercase tracking-widest text-slate-400">Work Experience</span>
                </div>
                <button
                  onClick={handleAddExperience}
                  className="flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 rounded-md transition-all shadow-sm"
                >
                  <Plus size={18} />
                  Add
                </button>
              </div>

              <div className="space-y-3">
                {currentResume.experience.map((exp, index) => (
                  <div key={exp.id} className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 relative group">
                    <div className="flex justify-between items-center mb-3">
                      <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Experience Item</span>
                      <button 
                        onClick={() => handleDeleteExperience(exp.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="col-span-2">
                        <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Company</label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => handleUpdateExperience(exp.id, { company: e.target.value })}
                          className="w-full px-2 py-1.5 text-xs border border-slate-100 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Position</label>
                        <input
                          type="text"
                          value={exp.position}
                          onChange={(e) => handleUpdateExperience(exp.id, { position: e.target.value })}
                          className="w-full px-2 py-1.5 text-xs border border-slate-100 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-semibold"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Start</label>
                          <input
                            type="text"
                            value={exp.startDate}
                            onChange={(e) => handleUpdateExperience(exp.id, { startDate: e.target.value })}
                            className="w-full px-2 py-1.5 text-xs border border-slate-100 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                            placeholder="MM/YYYY"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">End</label>
                          <input
                            type="text"
                            disabled={exp.current}
                            value={exp.endDate}
                            onChange={(e) => handleUpdateExperience(exp.id, { endDate: e.target.value })}
                            className="w-full px-2 py-1.5 text-xs border border-slate-100 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white disabled:bg-slate-100"
                            placeholder={exp.current ? 'Present' : 'MM/YYYY'}
                          />
                        </div>
                      </div>
                      <div className="col-span-2 flex items-center gap-2 py-1">
                        <input 
                          type="checkbox" 
                          id={`current-${exp.id}`}
                          checked={exp.current}
                          onChange={(e) => handleUpdateExperience(exp.id, { current: e.target.checked })}
                          className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <label htmlFor={`current-${exp.id}`} className="text-[10px] font-bold text-slate-500 uppercase tracking-wider underline underline-offset-4 decoration-slate-200">Current Role</label>
                      </div>
                      <div className="col-span-2 mt-2">
                        <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Achievements & Responsibilities</label>
                        <textarea
                          value={exp.description}
                          onChange={(e) => handleUpdateExperience(exp.id, { description: e.target.value })}
                          rows={3}
                          className="w-full px-2 py-1.5 text-xs border border-slate-100 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white resize-none"
                          placeholder="Describe your achievements..."
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'skills' && (
            <motion.div
              key="skills"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-4 bg-amber-500 rounded-full"></div>
                  <span className="font-bold text-xs uppercase tracking-widest text-slate-400">Technical Skills</span>
                </div>
                <button
                  onClick={async () => {
                   const suggested = await geminiService.suggestSkills(currentResume.personalInfo.jobTitle);
                   updateResume({ skills: [...new Set([...currentResume.skills, ...suggested])] });
                  }}
                  className="flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-md transition-colors"
                >
                  <Sparkles size={14} />
                  AI Suggest
                </button>
              </div>

              <div className="flex flex-wrap gap-2 p-4 border border-slate-200 rounded-xl bg-slate-50/50">
                {currentResume.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="flex items-center gap-2 px-2 py-1 bg-white border border-slate-100 rounded text-[10px] font-bold text-slate-700 shadow-sm transition-all hover:border-indigo-400 group"
                  >
                    {skill}
                    <button
                      onClick={() => updateResume({ skills: currentResume.skills.filter((_, i) => i !== index) })}
                      className="text-slate-300 hover:text-red-500"
                    >
                      <Trash2 size={14} />
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      const input = e.currentTarget as HTMLInputElement;
                      if (input.value.trim()) {
                        updateResume({ skills: [...currentResume.skills, input.value.trim()] });
                        input.value = '';
                      }
                    }
                  }}
                  className="flex-1 min-w-[120px] bg-transparent outline-none text-xs p-1"
                  placeholder="Type a skill and press Enter..."
                />
              </div>
            </motion.div>
          )}

          {activeTab === 'education' && (
            <motion.div
               key="education"
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -10 }}
               className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-4 bg-indigo-500 rounded-full"></div>
                  <span className="font-bold text-xs uppercase tracking-widest text-slate-400">Education</span>
                </div>
                <button
                  onClick={handleAddEducation}
                  className="flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 rounded-md transition-all shadow-sm"
                >
                  <Plus size={18} />
                  Add
                </button>
              </div>

              <div className="space-y-3">
                {currentResume.education.map((edu, index) => (
                  <div key={edu.id} className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 relative group">
                    <div className="flex justify-between items-center mb-3">
                      <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Education Item</span>
                      <button 
                         onClick={() => handleDeleteEducation(edu.id)}
                         className="text-gray-400 hover:text-red-500"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="col-span-2">
                        <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">School / University</label>
                        <input
                          type="text"
                          value={edu.school}
                          onChange={(e) => handleUpdateEducation(edu.id, { school: e.target.value })}
                          className="w-full px-2 py-1.5 text-xs border border-slate-100 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Degree</label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => handleUpdateEducation(edu.id, { degree: e.target.value })}
                          className="w-full px-2 py-1.5 text-xs border border-slate-100 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Field of Study</label>
                        <input
                          type="text"
                          value={edu.fieldOfStudy}
                          onChange={(e) => handleUpdateEducation(edu.id, { fieldOfStudy: e.target.value })}
                          className="w-full px-2 py-1.5 text-xs border border-slate-100 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-semibold"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Start</label>
                          <input
                            type="text"
                            value={edu.startDate}
                            onChange={(e) => handleUpdateEducation(edu.id, { startDate: e.target.value })}
                            className="w-full px-2 py-1.5 text-xs border border-slate-100 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                          />
                        </div>
                        <div>
                           <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">End</label>
                          <input
                            type="text"
                            value={edu.endDate}
                            onChange={(e) => handleUpdateEducation(edu.id, { endDate: e.target.value })}
                            className="w-full px-2 py-1.5 text-xs border border-slate-100 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-4 bg-fuchsia-500 rounded-full"></div>
                  <span className="font-bold text-xs uppercase tracking-widest text-slate-400">Portfolio Projects</span>
                </div>
                <button
                  onClick={handleAddProject}
                  className="flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 rounded-md transition-all shadow-sm"
                >
                  <Plus size={18} />
                  Add
                </button>
              </div>

              <div className="space-y-3">
                {currentResume.projects.map((proj) => (
                  <div key={proj.id} className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 relative group">
                    <div className="flex justify-between items-center mb-3">
                      <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Project</span>
                      <button 
                        onClick={() => handleDeleteProject(proj.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Project Name</label>
                        <input
                          type="text"
                          value={proj.name}
                          onChange={(e) => handleUpdateProject(proj.id, { name: e.target.value })}
                          className="w-full px-2 py-1.5 text-xs border border-slate-100 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Project Link (URL)</label>
                        <input
                          type="text"
                          value={proj.link}
                          onChange={(e) => handleUpdateProject(proj.id, { link: e.target.value })}
                          className="w-full px-2 py-1.5 text-xs border border-slate-100 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                          placeholder="https://github.com/..."
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Description</label>
                        <textarea
                          value={proj.description}
                          onChange={(e) => handleUpdateProject(proj.id, { description: e.target.value })}
                          rows={2}
                          className="w-full px-2 py-1.5 text-xs border border-slate-100 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white resize-none"
                          placeholder="Briefly describe the project and your impact..."
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'certifications' && (
            <motion.div
              key="certifications"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-4 bg-rose-500 rounded-full"></div>
                  <span className="font-bold text-xs uppercase tracking-widest text-slate-400">Awards & Certifications</span>
                </div>
                <button
                  onClick={handleAddCertification}
                  className="flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 rounded-md transition-all shadow-sm"
                >
                  <Plus size={18} />
                  Add
                </button>
              </div>

              <div className="space-y-3">
                {currentResume.certifications.map((cert) => (
                  <div key={cert.id} className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 relative group">
                    <div className="flex justify-between items-center mb-3">
                      <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Certification</span>
                      <button 
                        onClick={() => handleDeleteCertification(cert.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="col-span-2">
                        <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Certification Name</label>
                        <input
                          type="text"
                          value={cert.name}
                          onChange={(e) => handleUpdateCertification(cert.id, { name: e.target.value })}
                          className="w-full px-2 py-1.5 text-xs border border-slate-100 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Issuing Organization</label>
                        <input
                          type="text"
                          value={cert.issuer}
                          onChange={(e) => handleUpdateCertification(cert.id, { issuer: e.target.value })}
                          className="w-full px-2 py-1.5 text-xs border border-slate-100 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Date</label>
                        <input
                          type="text"
                          value={cert.date}
                          onChange={(e) => handleUpdateCertification(cert.id, { date: e.target.value })}
                          className="w-full px-2 py-1.5 text-xs border border-slate-100 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                          placeholder="MM/YYYY"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'design' && (
            <motion.div
              key="design"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-4 bg-slate-800 rounded-full"></div>
                <span className="font-bold text-xs uppercase tracking-widest text-slate-400">Design Settings</span>
              </div>

              <div className="grid grid-cols-1 gap-6">
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50/50">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-3">Accent Color</label>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { name: 'Indigo', value: '#4f46e5', class: 'bg-indigo-600' },
                      { name: 'Blue', value: '#2563eb', class: 'bg-blue-600' },
                      { name: 'Emerald', value: '#059669', class: 'bg-emerald-600' },
                      { name: 'Rose', value: '#e11d48', class: 'bg-rose-600' },
                      { name: 'Slate', value: '#334155', class: 'bg-slate-700' },
                    ].map((color) => (
                      <button
                        key={color.name}
                        onClick={() => updateResume({ themeColor: color.value })}
                        className={cn(
                          "w-8 h-8 rounded-full border-2 transition-all transform hover:scale-110 shadow-sm",
                          color.class,
                          currentResume.themeColor === color.value ? "border-white ring-2 ring-indigo-500 scale-110" : "border-transparent"
                        )}
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>

                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50/50">
                   <label className="block text-[10px] font-bold text-slate-500 uppercase mb-3">Typography</label>
                   <div className="space-y-2">
                    {[
                      { id: 'font-sans', name: 'Inter (Modern SANS)' },
                      { id: 'font-serif', name: 'Playfair (Classic SERIF)' },
                      { id: 'font-mono', name: 'JetBrains (Tech MONO)' }
                    ].map(font => (
                      <button
                        key={font.id}
                        onClick={() => updateResume({ fontFamily: font.id })}
                        className={cn(
                          "w-full px-3 py-2 border rounded-lg flex items-center justify-between transition-all group",
                          currentResume.fontFamily === font.id 
                            ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-bold" 
                            : "border-slate-100 bg-white hover:border-slate-200 text-slate-600"
                        )}
                      >
                        <span className={cn("text-xs", font.id)}>{font.name}</span>
                        {currentResume.fontFamily === font.id && <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50/50">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-3">Template</label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'modern', name: 'High Density (Modern)', desc: 'Clean, professional' },
                      { id: 'professional', name: 'Executive Pro', desc: 'Bold & corporate' },
                    ].map((template) => (
                      <button
                        key={template.id}
                        onClick={() => updateResume({ templateId: template.id as any })}
                        className={cn(
                          "p-3 rounded-lg border-2 text-left transition-all",
                          currentResume.templateId === template.id 
                            ? "border-indigo-500 bg-indigo-50/50" 
                            : "border-slate-100 bg-white hover:border-slate-200"
                        )}
                      >
                        <div className={cn("text-[11px] font-bold uppercase tracking-tight", currentResume.templateId === template.id ? "text-indigo-700" : "text-slate-700")}>{template.name}</div>
                        <div className="text-[10px] text-slate-400 font-medium mt-0.5">{template.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
