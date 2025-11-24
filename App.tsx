import React, { createContext, useContext, useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './views/Dashboard';
import { Campaigns } from './views/Campaigns';
import { Properties } from './views/Properties';
import { Contacts } from './views/Contacts';
import { Analytics } from './views/Analytics';
import { Settings } from './views/Settings';
import { Login } from './views/Login';

// Toast Context
interface ToastContextType {
  showToast: (msg: string, type?: 'success' | 'error') => void;
}
const ToastContext = createContext<ToastContextType>({ showToast: () => {} });
export const useToast = () => useContext(ToastContext);

// Layout Component (Protected)
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 ml-64 p-8 overflow-y-auto h-screen">
        {children}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [toast, setToast] = useState<{ msg: string, type: 'success' | 'error' } | null>(null);

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    showToast('Successfully logged in to PropelliQ AI', 'success');
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {!isAuthenticated ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/campaigns" element={<Campaigns />} />
              <Route path="/properties" element={<Properties />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </Router>
      )}
      
      {/* Global Toast */}
      {toast && (
        <div className={`fixed bottom-6 right-6 px-6 py-3 rounded-lg shadow-lg text-white font-medium animate-fade-in z-[100] ${toast.type === 'success' ? 'bg-slate-900' : 'bg-red-600'}`}>
           {toast.msg}
        </div>
      )}
    </ToastContext.Provider>
  );
};

export default App;