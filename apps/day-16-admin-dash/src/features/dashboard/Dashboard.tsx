import { StatsCard } from './components/StatsCard';
import { UserTable } from './components/UserTable';

export const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard title="Revenue" value="$54,230" trend="+12%" />
        <StatsCard title="Users" value="2,340" trend="+5%" />
        <StatsCard title="Orders" value="18" trend="-2%" />
      </div>
      <UserTable />
    </div>
  );
};