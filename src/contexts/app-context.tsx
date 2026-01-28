'use client';

import { createContext, useContext, ReactNode, useState } from 'react';
import type { UserProfile, Farm, Transaction } from '@/lib/types';
import { useLocalStorage } from '@/hooks/use-local-storage';

interface AppContextType {
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  farms: Farm[];
  addFarm: (farm: Farm) => void;
  updateFarm: (updatedFarm: Farm) => void;
  getFarmById: (id: string) => Farm | undefined;
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  lastFertilizerTimestamp: Record<string, number>;
  setLastFertilizerTimestamp: (farmId: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useLocalStorage<UserProfile | null>('user-profile', null);
  const [farms, setFarms] = useLocalStorage<Farm[]>('farms', []);
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions', []);
  const [lastFertilizerTimestamp, _setLastFertilizerTimestamp] = useLocalStorage<Record<string, number>>('last-fertilizer-timestamp', {});

  const addFarm = (farm: Farm) => {
    setFarms([...farms, farm]);
  };

  const updateFarm = (updatedFarm: Farm) => {
    setFarms(farms.map(farm => (farm.id === updatedFarm.id ? updatedFarm : farm)));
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

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        farms,
        addFarm,
        updateFarm,
        getFarmById,
        transactions,
        addTransaction,
        lastFertilizerTimestamp,
        setLastFertilizerTimestamp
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
