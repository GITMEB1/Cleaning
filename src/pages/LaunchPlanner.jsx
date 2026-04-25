import { useState, useEffect } from 'react';
import { getLaunchPlan, updateLaunchItem, updateSettings, getSettings } from '../store/dataStore';
import { Rocket, CheckCircle2, Clock, Circle, AlertCircle, Calendar, ChevronDown, ChevronUp } from 'lucide-react';

const STATUS_OPTIONS = [
  { value: 'not-started', label: 'Not Started', badge: 'badge-neutral', icon: Circle },
  { value: 'in-progress', label: 'In Progress', badge: 'badge-warning', icon: Clock },
  { value: 'completed', label: 'Completed', badge: 'badge-success', icon: CheckCircle2 },
  { value: 'blocked', label: 'Blocked', badge: 'badge-danger', icon: AlertCircle },
];

export default function LaunchPlanner() {
  const [plan, setPlan] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [settings, setSettings] = useState({});

  useEffect(() => {
    setPlan(getLaunchPlan());
    setSettings(getSettings());
  }, []);

  const handleStatusChange = (id, status) => {
    const updated = updateLaunchItem(id, { status });
    setPlan(updated);
  };

  const handleNotesChange = (id, notes) => {
    const updated = updateLaunchItem(id, { notes });
    setPlan(updated);
  };

  const handleStartLaunch = () => {
    const startDate = new Date().toISOString();
    updateSettings({ launchStartDate: startDate });
    setSettings({ ...settings, launchStartDate: startDate });
  };

  const completed = plan.filter(p => p.status === 'completed').length;
  const inProgress = plan.filter(p => p.status === 'in-progress').length;
  const blocked = plan.filter(p => p.status === 'blocked').length;
  const progress = Math.round((completed / plan.length) * 100);

  const launchDay = settings.launchStartDate
    ? Math.floor((Date.now() - new Date(settings.launchStartDate).getTime()) / (1000 * 60 * 60 * 24)) + 1
    : 0;

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>30-Day Launch Planner</h2>
            <p>Systematic action plan for controlled business launch</p>
          </div>
          <div className="flex gap-md items-center">
            {settings.launchStartDate ? (
              <span className="badge badge-accent"><Calendar size={10} /> Day {launchDay} of 30</span>
            ) : (
              <button className="btn btn-primary" onClick={handleStartLaunch}>
                <Rocket size={16} /> Start 30-Day Clock
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="page-body">
        {/* Summary Cards */}
        <div className="kpi-grid mb-lg">
          <div className="kpi-card">
            <div className="kpi-icon green"><CheckCircle2 size={20} /></div>
            <div className="kpi-label">Completed</div>
            <div className="kpi-value">{completed}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon amber"><Clock size={20} /></div>
            <div className="kpi-label">In Progress</div>
            <div className="kpi-value">{inProgress}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon red"><AlertCircle size={20} /></div>
            <div className="kpi-label">Blocked</div>
            <div className="kpi-value">{blocked}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon teal"><Rocket size={20} /></div>
            <div className="kpi-label">Progress</div>
            <div className="kpi-value">{progress}%</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="card mb-lg">
          <div className="flex justify-between items-center mb-md">
            <div className="card-title">Overall Launch Progress</div>
            <span className="text-accent font-bold">{completed}/{plan.length}</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        {/* Timeline */}
        <div className="roadmap">
          {plan.map((item, idx) => {
            const statusInfo = STATUS_OPTIONS.find(s => s.value === item.status) || STATUS_OPTIONS[0];
            const isExpanded = expandedId === item.id;
            const StatusIcon = statusInfo.icon;

            return (
              <div key={item.id} className={`roadmap-item ${item.status === 'in-progress' ? 'active' : item.status === 'completed' ? 'completed' : ''}`}>
                <div className={`roadmap-dot`}></div>
                <div className="roadmap-content">
                  <div className="flex justify-between items-center" style={{ cursor: 'pointer' }}
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}>
                    <div className="flex items-center gap-md">
                      <span className="badge badge-neutral" style={{ fontFamily: 'var(--font-display)' }}>
                        {item.days}
                      </span>
                      <span className="font-semibold">{item.title}</span>
                    </div>
                    <div className="flex items-center gap-md">
                      <span className={`badge ${statusInfo.badge}`}>
                        <StatusIcon size={10} /> {statusInfo.label}
                      </span>
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="animate-slide-up mt-lg">
                      <p className="text-sm text-secondary mb-lg">{item.description}</p>

                      <div className="form-group">
                        <label>Status</label>
                        <div className="flex gap-sm">
                          {STATUS_OPTIONS.map(opt => (
                            <button key={opt.value}
                              className={`btn btn-sm ${item.status === opt.value ? 'btn-primary' : 'btn-secondary'}`}
                              onClick={() => handleStatusChange(item.id, opt.value)}>
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="form-group mt-md">
                        <label>Notes & Outcomes</label>
                        <textarea value={item.notes || ''}
                          onChange={e => handleNotesChange(item.id, e.target.value)}
                          placeholder="Record decisions, outcomes, blockers..."
                          rows={3} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
