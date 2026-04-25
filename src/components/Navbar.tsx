import React from 'react';
import { auth } from '../lib/firebase';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { LogIn, LogOut, Sparkles, User, Download, Save, Home } from 'lucide-react';
import { cn } from '../lib/utils';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface NavbarProps {
  isEditing: boolean;
  onHome: () => void;
  resumeTitle?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ isEditing, onHome, resumeTitle }) => {
  const [user, setUser] = React.useState(auth.currentUser);
  const [isExporting, setIsExporting] = React.useState(false);

  React.useEffect(() => {
    return auth.onAuthStateChanged((user) => setUser(user));
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    onHome();
  };

  const handleDownloadPDF = async () => {
    const element = document.getElementById('resume-pdf');
    if (!element) return;
    
    setIsExporting(true);
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        format: 'a4',
        unit: 'mm',
      });
      
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${resumeTitle || 'resume'}.pdf`);
    } catch (error) {
      console.error('PDF Export Error:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <nav className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-50 no-print">
      <div className="flex items-center gap-8">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={onHome}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold group-hover:scale-105 transition-transform">
            <Sparkles size={24} />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
            Luminary
          </span>
        </div>

        {isEditing && (
          <div className="flex items-center gap-4 border-l border-gray-200 pl-8">
            <button 
              onClick={onHome}
              className="text-gray-500 hover:text-gray-900 flex items-center gap-2 text-sm font-medium transition-colors"
            >
              <Home size={18} />
              Dashboard
            </button>
            <div className="h-4 w-px bg-gray-200 mx-2" />
            <h2 className="text-sm font-semibold text-gray-900 border-b-2 border-blue-500 pb-0.5">{resumeTitle}</h2>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            {isEditing && (
              <button 
                onClick={handleDownloadPDF}
                disabled={isExporting}
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-full font-bold text-sm hover:bg-blue-700 transition shadow-md hover:shadow-lg disabled:opacity-50"
              >
                {isExporting ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Download size={18} />}
                {isExporting ? 'Exporting...' : 'Download PDF'}
              </button>
            )}
            <div className="flex items-center gap-3 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-200">
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || ''} className="w-8 h-8 rounded-full" />
              ) : (
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {user.displayName?.[0] || 'U'}
                </div>
              )}
              <span className="text-sm font-semibold text-gray-700 max-w-[120px] truncate">{user.displayName}</span>
              <button 
                onClick={handleLogout}
                className="text-gray-400 hover:text-red-500 transition-colors p-1"
                title="Log out"
              >
                <LogOut size={16} />
              </button>
            </div>
          </>
        ) : (
          <button 
            onClick={handleLogin}
            className="flex items-center gap-2 px-6 py-2 bg-gray-900 text-white rounded-full font-bold text-sm hover:bg-black transition shadow-md"
          >
            <LogIn size={18} />
            Sign In with Google
          </button>
        )}
      </div>
    </nav>
  );
};
