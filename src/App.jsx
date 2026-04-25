import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { useState } from 'react';
import {
  LayoutDashboard, Calculator, KanbanSquare, Users, ClipboardList,
  ListChecks, Rocket, Wrench, BarChart3, FileText, MapPin, Globe,
  Menu, X, Download, Upload, Settings
} from 'lucide-react';
import './index.css';

// Pages
import Dashboard from './pages/Dashboard';
import QuoteBuilder from './pages/QuoteBuilder';
import JobPipeline from './pages/JobPipeline';
import CustomerCRM from './pages/CustomerCRM';
import Forms from './pages/Forms';
import SOPChecklist from './pages/SOPChecklist';
import LaunchPlanner from './pages/LaunchPlanner';
import EquipmentRoadmap from './pages/EquipmentRoadmap';
import Analytics from './pages/Analytics';
import Documents from './pages/Documents';
import RoutePlanner from './pages/RoutePlanner';
import PublicWebsite from './pages/PublicWebsite';

// Import/Export helpers
import { exportData, importData } from './store/dataStore';

const NAV_SECTIONS = [
  {
    label: 'Core',
    items: [
      { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/quotes', icon: Calculator, label: 'Quote Builder' },
      { to: '/jobs', icon: KanbanSquare, label: 'Job Pipeline' },
      { to: '/customers', icon: Users, label: 'Customer CRM' },
    ]
  },
  {
    label: 'Operations',
    items: [
      { to: '/forms', icon: ClipboardList, label: 'Digital Forms' },
      { to: '/sop', icon: ListChecks, label: 'SOP Checklist' },
    ]
  },
  {
    label: 'Planning',
    items: [
      { to: '/launch', icon: Rocket, label: 'Launch Planner' },
      { to: '/equipment', icon: Wrench, label: 'Equipment Roadmap' },
      { to: '/routes', icon: MapPin, label: 'Route Planner' },
    ]
  },
  {
    label: 'Intelligence',
    items: [
      { to: '/analytics', icon: BarChart3, label: 'Analytics' },
      { to: '/documents', icon: FileText, label: 'Documents' },
    ]
  },
  {
    label: 'Public',
    items: [
      { to: '/website', icon: Globe, label: 'Customer Website' },
    ]
  }
];

function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // If on the public website, render without sidebar
  if (location.pathname === '/website') {
    return <PublicWebsite />;
  }

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (ev) => {
          const success = importData(ev.target.result);
          if (success) {
            alert('Data imported successfully. Refreshing...');
            window.location.reload();
          } else {
            alert('Import failed. Check file format.');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">FC</div>
          <div>
            <h1>FibreCraft</h1>
            <span>Business Operations</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {NAV_SECTIONS.map(section => (
            <div key={section.label}>
              <div className="sidebar-section-label">{section.label}</div>
              {section.items.map(item => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                    onClick={() => setSidebarOpen(false)}
                    end={item.to === '/'}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div style={{ padding: 'var(--space-md)', borderTop: '1px solid var(--border-subtle)' }}>
          <div className="flex gap-sm">
            <button className="btn btn-ghost btn-sm" style={{ flex: 1, fontSize: '0.72rem' }}
              onClick={() => exportData('json')}>
              <Download size={12} /> Export
            </button>
            <button className="btn btn-ghost btn-sm" style={{ flex: 1, fontSize: '0.72rem' }}
              onClick={handleImport}>
              <Upload size={12} /> Import
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile menu toggle */}
      <button
        className="mobile-menu-btn"
        style={{ position: 'fixed', top: 12, left: 12, zIndex: 200 }}
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          zIndex: 99, display: 'none'
        }}
          className="mobile-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/quotes" element={<QuoteBuilder />} />
          <Route path="/jobs" element={<JobPipeline />} />
          <Route path="/customers" element={<CustomerCRM />} />
          <Route path="/forms" element={<Forms />} />
          <Route path="/sop" element={<SOPChecklist />} />
          <Route path="/launch" element={<LaunchPlanner />} />
          <Route path="/equipment" element={<EquipmentRoadmap />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/routes" element={<RoutePlanner />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
