
import React, { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Tab } from './types';
import Dashboard from './components/Dashboard';
import Products from './components/Products';
import Transactions from './components/Transactions';
import Summary from './components/Summary';
import Profile from './components/Profile';

const App: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Map path to active tab
  const getActiveTab = () => {
    const path = location.pathname;
    if (path === '/') return Tab.Home;
    if (path === '/products') return Tab.Produk;
    if (path === '/transactions') return Tab.Kasir; // In mock, transactions icon is often Kasir/Riwayat
    if (path === '/summary') return Tab.Ringkasan;
    if (path === '/profile') return Tab.Saya;
    return Tab.Home;
  };

  const activeTab = getActiveTab();

  const handleTabClick = (tab: Tab, path: string) => {
    navigate(path);
  };

  return (
    <div className="relative flex flex-col min-h-screen w-full max-w-md mx-auto shadow-2xl bg-background-light dark:bg-background-dark">
      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/summary" element={<Summary />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>

      <nav className="fixed bottom-6 left-4 right-4 z-50 rounded-2xl glass-nav shadow-2xl shadow-black/10 max-w-[calc(448px-2rem)] mx-auto">
        <div className="flex h-16 w-full items-center justify-around px-2">
          <TabButton 
            icon="home" 
            label="Home" 
            active={activeTab === Tab.Home} 
            onClick={() => handleTabClick(Tab.Home, '/')} 
          />
          <TabButton 
            icon="inventory_2" 
            label="Produk" 
            active={activeTab === Tab.Produk} 
            onClick={() => handleTabClick(Tab.Produk, '/products')} 
          />
          
          <button className="relative -top-6 flex size-14 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/40 transition-transform active:scale-95 border-4 border-background-light dark:border-background-dark">
            <span className="material-symbols-outlined text-[28px]">add</span>
          </button>

          <TabButton 
            icon="monitoring" 
            label="Ringkasan" 
            active={activeTab === Tab.Ringkasan} 
            onClick={() => handleTabClick(Tab.Ringkasan, '/summary')} 
          />
          <TabButton 
            icon="person" 
            label="Saya" 
            active={activeTab === Tab.Saya} 
            onClick={() => handleTabClick(Tab.Saya, '/profile')} 
          />
        </div>
      </nav>
      {/* Bottom safe area padding */}
      <div className="h-6 w-full bg-white dark:bg-background-dark fixed bottom-0 z-40 max-w-md mx-auto"></div>
    </div>
  );
};

interface TabButtonProps {
  icon: string;
  label: string;
  active: boolean;
  onClick: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ icon, label, active, onClick }) => {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-1 p-2 w-14 transition-colors ${active ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`}
    >
      <span className={`material-symbols-outlined text-[26px] ${active ? 'font-variation-settings-"FILL" 1' : ''}`}>
        {icon}
      </span>
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
};

export default App;
