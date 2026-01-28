'use client';

import { createContext, useContext, ReactNode } from 'react';
import type { UserProfile, Farm, Transaction } from '@/lib/types';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { translations, Language } from '@/lib/i18n';

interface AppContextType {
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  farms: Farm[];
  addFarm: (farm: Farm) => void;
  updateFarm: (updatedFarm: Farm) => void;
  deleteFarm: (farmId: string) => void;
  getFarmById: (id: string) => Farm | undefined;
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  lastFertilizerTimestamp: Record<string, number>;
  setLastFertilizerTimestamp: (farmId: string) => void;
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: keyof (typeof translations)['en'], replacements?: Record<string, string | number>) => string;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useLocalStorage<UserProfile | null>('user-profile', null);
  const [farms, setFarms] = useLocalStorage<Farm[]>('farms', []);
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions', []);
  const [lastFertilizerTimestamp, _setLastFertilizerTimestamp] = useLocalStorage<Record<string, number>>('last-fertilizer-timestamp', {});
  const [language, setLanguage] = useLocalStorage<Language>('language', 'ta');

  const addFarm = (farm: Farm) => {
    setFarms(prev => [...prev, farm]);
  };

  const updateFarm = (updatedFarm: Farm) => {
    setFarms(farms.map(farm => (farm.id === updatedFarm.id ? updatedFarm : farm)));
  };

  const deleteFarm = (farmId: string) => {
    setFarms(farms.filter(farm => farm.id !== farmId));
    setTransactions(transactions.filter(tx => tx.farmId !== farmId));
  };

  const getFarmById = (id: string) => {
    return farms.find(farm => farm.id === id);
  };

  const addTransaction = (transaction: Transaction) => {
    setTransactions(prev => [transaction, ...prev]);
  };

  const setLastFertilizerTimestamp = (farmId: string) => {
    _setLastFertilizerTimestamp(prev => ({ ...prev, [farmId]: Date.now() }));
  };

  const t = (key: keyof (typeof translations)['en'], replacements: Record<string, string | number> = {}) => {
    let translation = translations[language][key] || translations['en'][key] || key;
    Object.keys(replacements).forEach(rKey => {
        translation = translation.replace(`{${rKey}}`, String(replacements[rKey]));
    });
    return translation;
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        farms,
        addFarm,
        updateFarm,
        deleteFarm,
        getFarmById,
        transactions,
        addTransaction,
        lastFertilizerTimestamp,
        setLastFertilizerTimestamp,
        language,
        setLanguage,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
