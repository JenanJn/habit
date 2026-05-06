import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import LandingPage from './pages/LandingPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Analytics from './pages/Analytics.jsx';
import AIInsights from './pages/AIInsights.jsx';
import Gamification from './pages/Gamification.jsx';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';

function App() {
  const [user, setUser] = useState(null);

  // Restore auth state on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // simple decode to get user info (could use jwt-decode)
      const payload = JSON.parse(atob(token.split('.')[1]));
      setUser({ id: payload.id, name: payload.name, email: payload.email });
    }
  }, []);

  return (
    <ThemeProvider>
      <Router>
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
          <Sidebar />
          <div className="flex-1 flex flex-col">
            <Navbar user={user} />
            <main className="flex-1 p-4 overflow-auto">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/" replace />} />
                <Route path="/analytics" element={user ? <Analytics /> : <Navigate to="/" replace />} />
                <Route path="/insights" element={user ? <AIInsights /> : <Navigate to="/" replace />} />
                <Route path="/gamification" element={user ? <Gamification /> : <Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
