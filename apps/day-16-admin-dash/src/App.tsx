import { DashboardShell } from './layouts/DashboardShell';
import { Dashboard } from './features/dashboard/Dashboard';

export default function App() {
  return (
    <DashboardShell>
      <Dashboard />
    </DashboardShell>
  );
}