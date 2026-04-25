import React, { createContext, useContext, useState, useEffect } from 'react';
import { type Resume, type PersonalInfo, OperationType } from '../types';
import { db, auth } from '../lib/firebase';
import { collection, doc, setDoc, updateDoc, getDoc, query, where, getDocs, onSnapshot, serverTimestamp, deleteDoc } from 'firebase/firestore';
import { handleFirestoreError } from '../lib/utils';

interface ResumeContextType {
  resumes: Resume[];
  currentResume: Resume | null;
  loading: boolean;
  createResume: (title: string) => Promise<void>;
  updateResume: (updates: Partial<Resume>) => Promise<void>;
  setCurrentResumeById: (id: string) => void;
  deleteResume: (id: string) => Promise<void>;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

const initialPersonalInfo: PersonalInfo = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  photoURL: '',
  jobTitle: '',
  website: '',
};

export const ResumeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [currentResume, setCurrentResume] = useState<Resume | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged((user) => {
      if (user) {
        const q = query(collection(db, 'resumes'), where('userId', '==', user.uid));
        const unsubscribeResumes = onSnapshot(q, (snapshot) => {
          const resumesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Resume));
          setResumes(resumesData);
          setLoading(false);
        }, (error) => {
          handleFirestoreError(error, OperationType.LIST, 'resumes');
          setLoading(false);
        });
        return () => unsubscribeResumes();
      } else {
        setResumes([]);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const createResume = async (title: string) => {
    if (!auth.currentUser) return;

    const newResumeId = doc(collection(db, 'resumes')).id;
    const newResume: Omit<Resume, 'id'> = {
      userId: auth.currentUser.uid,
      title,
      personalInfo: initialPersonalInfo,
      summary: '',
      experience: [],
      education: [],
      skills: [],
      projects: [],
      certifications: [],
      templateId: 'modern',
      themeColor: '#2563eb', // blue-600
      fontFamily: 'font-sans',
      lastModified: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    try {
      await setDoc(doc(db, 'resumes', newResumeId), newResume);
      setCurrentResume({ id: newResumeId, ...newResume } as Resume);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `resumes/${newResumeId}`);
    }
  };

  const updateResume = async (updates: Partial<Resume>) => {
    if (!currentResume) return;

    const updatedResume = { ...currentResume, ...updates, lastModified: new Date().toISOString() };
    setCurrentResume(updatedResume);

    try {
      await updateDoc(doc(db, 'resumes', currentResume.id), {
        ...updates,
        lastModified: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `resumes/${currentResume.id}`);
    }
  };

  const setCurrentResumeById = (id: string) => {
    const resume = resumes.find(r => r.id === id);
    if (resume) setCurrentResume(resume);
  };

  const deleteResume = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'resumes', id));
      if (currentResume?.id === id) {
        setCurrentResume(null);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `resumes/${id}`);
    }
  };

  return (
    <ResumeContext.Provider value={{ resumes, currentResume, loading, createResume, updateResume, setCurrentResumeById, deleteResume }}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};
