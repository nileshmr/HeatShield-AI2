import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import AppLayout from './components/layout/AppLayout';
import LoadingScreen from './components/ui/LoadingScreen';
import LandingPage from './pages/LandingPage';
import { SearchProvider } from './contexts/SearchContext';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const HeatMapPage = lazy(() => import('./pages/HeatMapPage'));
const PredictionPage = lazy(() => import('./pages/PredictionPage'));
const CoolingSimulator = lazy(() => import('./pages/CoolingSimulator'));
const HeatwaveAlerts = lazy(() => import('./pages/HeatwaveAlerts'));
const SustainabilityScore = lazy(() => import('./pages/SustainabilityScore'));
const AIAssistant = lazy(() => import('./pages/AIAssistant'));

export default function App() {
  return (
    <BrowserRouter>
      <SearchProvider>
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/heatmap" element={<HeatMapPage />} />
              <Route path="/prediction" element={<PredictionPage />} />
              <Route path="/simulator" element={<CoolingSimulator />} />
              <Route path="/alerts" element={<HeatwaveAlerts />} />
              <Route path="/sustainability" element={<SustainabilityScore />} />
              <Route path="/assistant" element={<AIAssistant />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </SearchProvider>
    </BrowserRouter>
  );
}
