import React, { createContext, useContext, useState } from 'react';
import type { Course } from '../config/siteData';

export interface DemoUser {
  name: string;
  email: string;
  studentId: string;
}

export interface LegalDocType {
  type: 'privacy' | 'terms';
}

interface PlatformContextValue {
  user: DemoUser | null;
  enrolledSlugs: string[];
  authModalOpen: boolean;
  authMode: 'login' | 'signup';
  pendingCourse: Course | null;
  pendingCouponCode: string;
  legalDoc: LegalDocType | null;
  openAuthModal: (mode?: 'login' | 'signup', course?: Course | null, couponCode?: string) => void;
  closeAuthModal: () => void;
  setAuthMode: (mode: 'login' | 'signup') => void;
  loginDemoUser: (user: DemoUser) => void;
  logoutDemoUser: () => void;
  completeCourseEnrollment: (courseSlug: string) => void;
  openLegalDoc: (type: 'privacy' | 'terms') => void;
  closeLegalDoc: () => void;
}

const PlatformContext = createContext<PlatformContextValue | undefined>(undefined);

export function PlatformProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [enrolledSlugs, setEnrolledSlugs] = useState<string[]>([]);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [pendingCourse, setPendingCourse] = useState<Course | null>(null);
  const [pendingCouponCode, setPendingCouponCode] = useState<string>('');
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);

  const openAuthModal = (
    mode: 'login' | 'signup' = 'login',
    course: Course | null = null,
    couponCode = ''
  ) => {
    setAuthMode(mode);
    setPendingCourse(course);
    setPendingCouponCode(couponCode);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
  };

  const loginDemoUser = (nextUser: DemoUser) => {
    setUser(nextUser);
  };

  const logoutDemoUser = () => {
    setUser(null);
  };

  const completeCourseEnrollment = (courseSlug: string) => {
    setEnrolledSlugs((prev) => (prev.includes(courseSlug) ? prev : [...prev, courseSlug]));
  };

  const openLegalDoc = (type: 'privacy' | 'terms') => {
    setLegalDoc({ type });
  };

  const closeLegalDoc = () => {
    setLegalDoc(null);
  };

  return (
    <PlatformContext.Provider
      value={{
        user,
        enrolledSlugs,
        authModalOpen,
        authMode,
        pendingCourse,
        pendingCouponCode,
        legalDoc,
        openAuthModal,
        closeAuthModal,
        setAuthMode,
        loginDemoUser,
        logoutDemoUser,
        completeCourseEnrollment,
        openLegalDoc,
        closeLegalDoc,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) {
    throw new Error('usePlatform must be used within a PlatformProvider');
  }
  return ctx;
}
