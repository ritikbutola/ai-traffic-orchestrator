import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppShell } from './app/components/AppShell';
import { DashboardPage } from './app/routes/DashboardPage';
import { LivePage } from './app/routes/LivePage';
import { AnalyticsPage } from './app/routes/AnalyticsPage';
import { ViolationsPage } from './app/routes/ViolationsPage';
import { VehiclesPage } from './app/routes/VehiclesPage';
import { PolicyPage } from './app/routes/PolicyPage';
import { SettingsPage } from './app/routes/SettingsPage';
import { AuditPage } from './app/routes/AuditPage';
import { MockServerProvider } from './app/mocks/MockServerProvider';

const qc = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={qc}>
      <MockServerProvider>
        <BrowserRouter>
          <AppShell>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/live" element={<LivePage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/violations" element={<ViolationsPage />} />
              <Route path="/vehicles" element={<VehiclesPage />} />
              <Route path="/policy" element={<PolicyPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/audit" element={<AuditPage />} />
            </Routes>
          </AppShell>
        </BrowserRouter>
      </MockServerProvider>
    </QueryClientProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(<App />);
