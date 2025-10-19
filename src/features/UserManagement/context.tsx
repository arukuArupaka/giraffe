import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../../../entities/User/types';
import { UserModel } from '../../../entities/User/model';

interface UserContextType {
  user: User | null;
  updateUser: (updates: Partial<User>) => void;
  addExperience: (amount: number) => void;
  levelUp: () => void;
  updateStats: (stats: { submittedAssignments: number; totalAssignments: number }) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const updateUser = (updates: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...updates, updatedAt: new Date() } : null);
  };

  const addExperience = (amount: number) => {
    if (!user) return;

    const newExperience = user.experience + amount;
    const newLevel = UserModel.calculateLevel(newExperience);
    const newTitle = UserModel.getTitleByLevel(newLevel);

    const updatedUser = {
      ...user,
      experience: newExperience,
      level: newLevel,
      title: newTitle,
      updatedAt: new Date(),
    };

    setUser(updatedUser);

    // レベルアップの通知
    if (newLevel > user.level) {
      // レベルアップ通知のロジックをここに実装
      console.log(`レベルアップ！ Lv.${user.level} → Lv.${newLevel}`);
    }
  };

  const levelUp = () => {
    if (!user) return;
    
    const newLevel = user.level + 1;
    const newTitle = UserModel.getTitleByLevel(newLevel);
    
    updateUser({
      level: newLevel,
      title: newTitle,
    });
  };

  const updateStats = (stats: { submittedAssignments: number; totalAssignments: number }) => {
    if (!user) return;
    
    // 統計情報の更新ロジック
    // 実際の実装では、データベースに保存する処理を追加
    console.log('Stats updated:', stats);
  };

  const value: UserContextType = {
    user,
    updateUser,
    addExperience,
    levelUp,
    updateStats,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

