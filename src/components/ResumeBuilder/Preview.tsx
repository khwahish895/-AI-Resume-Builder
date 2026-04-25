import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { cn } from '../../lib/utils';
import { Mail, Phone, MapPin, Globe, Award, Briefcase, GraduationCap, FolderDot, Sparkles, Target, CheckCircle2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { geminiService } from '../../services/geminiService';

export const Preview: React.FC = () => {
  const { currentResume } = useResume();
  const [atsScore, setAtsScore] = React.useState<number | null>(null);
  const [suggestions, setSuggestions] = React.useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);

  React.useEffect(() => {
    if (currentResume) {
      handleAnalyze();
    }
  }, [currentResume?.id]);

  const handleAnalyze = async () => {
    if (!currentResume) return;
    setIsAnalyzing(true);
    try {
      // Logic for ATS analysis would go here
      // For now, let's simulate or use Gemini if possible
      setAtsScore(78); // Placeholder
      setSuggestions([
        "Add more quantitative results to your experience bullet points.",
        "Include keywords like 'Cloud Architecture' if applying for senior roles.",
        "Your summary is strong, but could be more concise."
      ]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (!currentResume) return null;

  const { personalInfo, summary, experience, education, skills, themeColor, fontFamily, templateId } = currentResume;

  const SectionTitle = ({ title, icon: Icon }: { title: string; icon: any }) => (
    <div className="flex items-center gap-2 mb-4 border-b pb-1" style={{ borderColor: themeColor + '33' }}>
      <Icon size={18} style={{ color: themeColor }} />
      <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: themeColor }}>{title}</h2>
    </div>
  );

  return (
    <div className="h-full bg-slate-100 p-8 overflow-y-auto flex gap-6 justify-center">
      <div 
        id="resume-pdf"
        className={cn(
          "resume-preview",
          fontFamily,
          "relative shadow-2xl"
        )}
      >
        {/* Header */}
        <header className="mb-8 text-center bg-gray-50 -mx-[20mm] -mt-[20mm] p-[10mm] border-b-4" style={{ borderColor: themeColor }}>
           <h1 className="text-4xl font-bold mb-2 text-gray-900">{personalInfo.fullName || "Your Name"}</h1>
           <p className="text-xl font-medium tracking-wide mb-4" style={{ color: themeColor }}>{personalInfo.jobTitle || "Your Professional Title"}</p>
           
           <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
             {personalInfo.email && <div className="flex items-center gap-1"><Mail size={14} /> {personalInfo.email}</div>}
             {personalInfo.phone && <div className="flex items-center gap-1"><Phone size={14} /> {personalInfo.phone}</div>}
             {personalInfo.address && <div className="flex items-center gap-1"><MapPin size={14} /> {personalInfo.address}</div>}
             {personalInfo.website && <div className="flex items-center gap-1"><Globe size={14} /> {personalInfo.website}</div>}
           </div>
        </header>

        {/* Content */}
        <div className="grid grid-cols-12 gap-8">
          {/* Main Column */}
          <div className="col-span-8 space-y-8">
            {/* Summary */}
            <section>
              <SectionTitle title="Professional Summary" icon={Award} />
              <div className="text-sm text-gray-700 leading-relaxed">
                <ReactMarkdown>{summary}</ReactMarkdown>
              </div>
            </section>

            {/* Experience */}
            <section>
              <SectionTitle title="Work Experience" icon={Briefcase} />
              <div className="space-y-6">
                {experience.length > 0 ? experience.map((exp) => (
                  <div key={exp.id} className="relative pl-4 border-l-2" style={{ borderColor: themeColor + '33' }}>
                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full" style={{ backgroundColor: themeColor }} />
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-gray-900">{exp.position}</h3>
                      <span className="text-xs font-semibold text-gray-500 uppercase">
                        {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                      </span>
                    </div>
                    <p className="text-sm font-semibold mb-2" style={{ color: themeColor }}>{exp.company}</p>
                    <div className="text-xs text-gray-600 leading-relaxed whitespace-pre-wrap">
                      <ReactMarkdown>{exp.description}</ReactMarkdown>
                    </div>
                  </div>
                )) : (
                  <p className="text-xs text-gray-400 italic">No experience added yet.</p>
                )}
              </div>
            </section>

             {/* Projects */}
             {currentResume.projects.length > 0 && (
               <section>
                <SectionTitle title="Key Projects" icon={FolderDot} />
                <div className="space-y-4">
                  {currentResume.projects.map((proj) => (
                    <div key={proj.id}>
                      <h3 className="font-bold text-sm text-gray-900">{proj.name}</h3>
                      <p className="text-xs text-gray-600 mb-1">{proj.description}</p>
                      {proj.link && <a href={proj.link} className="text-[10px] text-blue-500 underline" target="_blank" rel="noopener noreferrer">{proj.link}</a>}
                    </div>
                  ))}
                </div>
               </section>
             )}
          </div>

          {/* Sidebar */}
          <div className="col-span-4 space-y-8">
            {/* Skills */}
            <section>
              <SectionTitle title="Skills" icon={Award} />
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="px-2 py-1 text-[10px] font-bold border rounded"
                    style={{ 
                      borderColor: themeColor + '33', 
                      backgroundColor: themeColor + '08',
                      color: themeColor
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {/* Education */}
            <section>
              <SectionTitle title="Education" icon={GraduationCap} />
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="font-bold text-gray-900 text-sm">{edu.degree}</h3>
                    <p className="text-[10px] text-gray-400 mb-0.5">{edu.fieldOfStudy}</p>
                    <p className="text-xs font-semibold" style={{ color: themeColor }}>{edu.school}</p>
                    <p className="text-[10px] text-gray-500">{edu.startDate} — {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Certifications */}
            {currentResume.certifications.length > 0 && (
              <section>
                <SectionTitle title="Certifications" icon={Award} />
                <div className="space-y-3">
                  {currentResume.certifications.map((cert) => (
                    <div key={cert.id}>
                      <h3 className="font-bold text-xs text-gray-900">{cert.name}</h3>
                      <p className="text-[10px] text-gray-500">{cert.issuer} • {cert.date}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="absolute bottom-4 right-8 text-[8px] text-gray-300 pointer-events-none uppercase tracking-widest">
          Created with Luminary AI Resume Builder
        </footer>
      </div>

      {/* Floating Insights Panel */}
      <div className="w-64 space-y-4 flex-shrink-0">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">ATS Optimization</span>
            <Target size={14} className="text-indigo-500" />
          </div>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="#f1f5f9"
                  strokeWidth="4"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeDasharray={175}
                  strokeDashoffset={175 - (175 * (atsScore || 0)) / 100}
                  className="text-indigo-600 transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold text-slate-700">{atsScore}%</span>
              </div>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-800">Overall Score</div>
              <div className="text-[10px] text-slate-400 font-medium mt-1">Optimization level: <span className="text-emerald-500">Good</span></div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={14} className="text-amber-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">AI Recruiter Insights</span>
          </div>
          <div className="space-y-3">
            {isAnalyzing ? (
              <div className="space-y-2 animate-pulse">
                <div className="h-2 bg-slate-100 rounded w-full"></div>
                <div className="h-2 bg-slate-100 rounded w-5/6"></div>
                <div className="h-2 bg-slate-100 rounded w-4/6"></div>
              </div>
            ) : (
              suggestions.map((suggestion, idx) => (
                <div key={idx} className="flex gap-2 group">
                  <CheckCircle2 size={10} className="text-emerald-500 mt-1 shrink-0" />
                  <p className="text-[10px] leading-relaxed text-slate-600 font-medium group-hover:text-slate-900 transition-colors">{suggestion}</p>
                </div>
              ))
            )}
          </div>
          <button 
            onClick={handleAnalyze}
            className="w-full mt-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[9px] font-bold uppercase tracking-widest text-slate-500 hover:bg-slate-100 hover:text-indigo-600 transition-all"
          >
            Refresh Analysis
          </button>
        </div>
      </div>
    </div>
  );
};
