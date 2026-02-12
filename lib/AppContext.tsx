'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { PatientCase } from './mockData';

type UserRole = 'CHW' | 'Doctor' | 'Pharmacy';

interface AppContextType {
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  cases: PatientCase[];
  setCases: (cases: PatientCase[]) => void;
  updateCase: (id: string, updates: Partial<PatientCase>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [userRole, setUserRole] = useState<UserRole>('CHW');
  const [cases, setCases] = useState<PatientCase[]>([]);

  const updateCase = (id: string, updates: Partial<PatientCase>) => {
    setCases(
      cases.map((c) =>
        c.id === id ? { ...c, ...updates } : c
      )
    );
  };

  return (
    <AppContext.Provider
      value={{ userRole, setUserRole, cases, setCases, updateCase }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
