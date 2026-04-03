import React from 'react';
import { 
  Bot, 
  Brain, 
  Library, 
  Globe, 
  Monitor, 
  Layers, 
  Zap, 
  Briefcase, 
  Activity, 
  Lock, 
  BookOpen, 
  Key, 
  Building, 
  Link
} from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, isActive }) => {
  return (
    <button 
      className={`relative flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
        isActive 
          ? 'bg-indigo-50 text-primary' 
          : 'text-gray-600 hover:bg-gray-100/50 hover:text-gray-900'
      }`}
    >
      {isActive && (
        <div className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary" />
      )}
      <Icon className={`h-4 w-4 ${isActive ? 'text-primary' : 'text-gray-400'}`} />
      <span>{label}</span>
    </button>
  );
};

const SidebarSection = ({ title, items }) => {
  return (
    <div className="mb-6">
      <h3 className="mb-2 px-3 text-xs font-semibold tracking-wider text-gray-400 uppercase">
        {title}
      </h3>
      <div className="space-y-0.5">
        {items.map((item) => (
          <SidebarItem 
            key={item.label} 
            icon={item.icon} 
            label={item.label} 
            isActive={item.isActive} 
          />
        ))}
      </div>
    </div>
  );
};

const Sidebar = () => {
  const sections = [
    {
      title: 'MY PROJECTS',
      items: [
        { icon: Bot, label: 'Agents' },
        { icon: Brain, label: 'AI Models' },
        { icon: Library, label: 'Library' },
      ],
    },
    {
      title: 'ORCHESTRATOR',
      items: [
        { icon: Globe, label: 'Published' },
        { icon: Monitor, label: 'Machines' },
        { icon: Layers, label: 'Queues' },
        { icon: Zap, label: 'Triggers' },
        { icon: Briefcase, label: 'Jobs' },
        { icon: Activity, label: 'Executions' },
        { icon: Lock, label: 'Vault' },
        { icon: BookOpen, label: 'Knowledge Base', isActive: true },
        { icon: Key, label: 'Key Store' },
      ],
    },
    {
      title: 'ADMIN',
      items: [
        { icon: Building, label: 'Tenant' },
        { icon: Link, label: 'Integrations' },
      ],
    },
  ];

  return (
    <aside className="no-scrollbar flex h-full w-64 flex-col overflow-y-auto border-r border-gray-200 bg-white px-3 py-6">
      {sections.map((section) => (
        <SidebarSection 
          key={section.title} 
          title={section.title} 
          items={section.items} 
        />
      ))}
    </aside>
  );
};

export default Sidebar;
