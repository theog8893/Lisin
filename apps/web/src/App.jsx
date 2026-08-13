import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import MarketingPage from './pages/MarketingPage';
import FinancePage from './pages/FinancePage';
import SupportPage from './pages/SupportPage';
import LeadershipPage from './pages/LeadershipPage';
import OperationsPage from './pages/OperationsPage';
import SalesPage from './pages/SalesPage';

function App() {
    return (
        <Router>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/marketing" element={<MarketingPage />} />
                <Route path="/finance" element={<FinancePage />} />
                <Route path="/support" element={<SupportPage />} />
                <Route path="/customer-support" element={<SupportPage />} />
                <Route path="/leadership" element={<LeadershipPage />} />
                <Route path="/operations" element={<OperationsPage />} />
                <Route path="/sales" element={<SalesPage />} />
            </Routes>
        </Router>
    );
}

export default App;
