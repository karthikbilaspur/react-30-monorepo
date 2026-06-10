import React, { useState } from 'react';
import { LayoutDashboard, Users, BarChart3, Settings, Menu } from 'lucide-react';

export const DashboardShell = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Users', icon: Users },
    { name: 'Analytics', icon: BarChart3 },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className={`${isOpen ? 'w-64' : 'w-20'} bg-slate-900 text-white transition-all duration-300`}>
        <div className="p-6 text-xl font-bold">Admin</div>
        <nav className="mt-6">
          {menuItems.map((item) => (
            <div key={item.name} className="flex items-center p-4 hover:bg-slate-800 cursor-pointer">
              <item.icon size={24} />
              {isOpen && <span className="ml-4">{item.name}</span>}
            </div>
          ))}
        </nav>
      </aside>
      
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white p-4 shadow-sm flex items-center">
          <Menu className="cursor-pointer" onClick={() => setIsOpen(!isOpen)} />
        </header>
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
};