import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import DashboardLayout from './components/layout/DashboardLayout';
import Dashboard from './pages/Dashboard';
import LeadMap from './pages/LeadMap';
import UseCases from './pages/UseCases';
import AgricultureView from './pages/use-cases/AgricultureView';
import OilGasView from './pages/use-cases/OilGasView';
import TourismView from './pages/use-cases/TourismView';
import HealthcareView from './pages/use-cases/HealthcareView';
import ReportsView from './pages/use-cases/ReportsView';
import LeadDetails from './pages/LeadDetails';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import { AIAssistant, AIAssistantButton } from './components/ai/AIAssistant';

function App() {
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);

  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/map" element={<LeadMap />} />
          <Route path="/use-cases" element={<UseCases />} />
          <Route path="/use-cases/agriculture" element={<AgricultureView />} />
          <Route path="/use-cases/oil-gas" element={<OilGasView />} />
          <Route path="/use-cases/tourism" element={<TourismView />} />
          <Route path="/use-cases/healthcare" element={<HealthcareView />} />
          <Route path="/use-cases/reports" element={<ReportsView />} />
          <Route path="/leads/:id" element={<LeadDetails />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </DashboardLayout>
      
      {/* AI Assistant */}
      <AIAssistantButton onClick={() => setAiAssistantOpen(true)} />
      <AIAssistant 
        isOpen={aiAssistantOpen} 
        onClose={() => setAiAssistantOpen(false)} 
      />
      
      <Toaster position="top-right" />
    </Router>
  );
}

export default App;
