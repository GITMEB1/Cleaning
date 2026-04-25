import { useState, useEffect } from 'react';
import { getAnalytics, getJobs, getCustomers, getLaunchPlan } from '../store/dataStore';
import { BarChart3, Users, PoundSterling, Star, Calendar, TrendingUp, AlertTriangle, CheckCircle2, ArrowUpRight, ArrowDownRight, Sparkles } from 'lucide-react';

export default function Dashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [launchPlan, setLaunchPlan] = useState([]);

  useEffect(() => {
    setAnalytics(getAnalytics());
    setJobs(getJobs());
    setLaunchPlan(getLaunchPlan());
  }, []);

  if (!analytics) return null;

  const launchCompleted = launchPlan.filter(l => l.status === 'completed').length;
  const launchProgress = Math.round((launchCompleted / launchPlan.length) * 100);

  const upcomingJobs = jobs
    .filter(j => j.status === 'booked' || j.status === 'quoted')
    .sort((a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate))
    .slice(0, 5);

  const alerts = [];
  if (analytics.avgJobValue > 0 && analytics.avgJobValue < 115) {
    alerts.push({ type: 'warning', text: `Average job value £${analytics.avgJobValue.toFixed(0)} is below £115 target` });
  }
  if (analytics.stainProtectionRate < 40 && analytics.completedJobsCount > 3) {
    alerts.push({ type: 'warning', text: `Stain protection conversion at ${analytics.stainProtectionRate.toFixed(0)}% — push upsell` });
  }
  if (analytics.completedJobsCount === 0) {
    alerts.push({ type: 'info', text: 'No completed jobs yet — start with pilot jobs from the Launch Planner' });
  }

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Dashboard</h2>
            <p>FibreCraft Cleaning — Business Command Centre</p>
          </div>
          <div className="flex gap-md items-center">
            <span className="badge badge-accent"><Sparkles size={12} /> Operations Hub</span>
          </div>
        </div>
      </div>

      <div className="page-body">
        {/* KPI Grid */}
        <div className="kpi-grid mb-lg">
          <div className="kpi-card">
            <div className="kpi-icon teal"><PoundSterling size={20} /></div>
            <div className="kpi-label">Revenue This Month</div>
            <div className="kpi-value">£{analytics.thisMonthRevenue.toFixed(0)}</div>
            {analytics.completedJobsCount > 0 && (
              <div className={`kpi-trend ${analytics.thisMonthRevenue >= 460 ? 'up' : 'down'}`}>
                {analytics.thisMonthRevenue >= 460 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {analytics.thisMonthRevenue >= 460 ? 'On track' : 'Below target'}
              </div>
            )}
          </div>

          <div className="kpi-card">
            <div className="kpi-icon blue"><BarChart3 size={20} /></div>
            <div className="kpi-label">Avg Job Value</div>
            <div className="kpi-value">£{analytics.avgJobValue.toFixed(0)}</div>
            <div className={`kpi-trend ${analytics.avgJobValue >= 115 ? 'up' : 'down'}`}>
              {analytics.avgJobValue >= 115 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              Target: £115
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon green"><Users size={20} /></div>
            <div className="kpi-label">Total Customers</div>
            <div className="kpi-value">{analytics.totalCustomers}</div>
            <div className="kpi-trend up">
              <ArrowUpRight size={14} />
              {analytics.recurringCustomers} recurring
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon amber"><Star size={20} /></div>
            <div className="kpi-label">Jobs Completed</div>
            <div className="kpi-value">{analytics.completedJobsCount}</div>
            <div className="kpi-trend up">
              <ArrowUpRight size={14} />
              {analytics.thisWeekJobs} this week
            </div>
          </div>
        </div>

        <div className="grid-2 gap-lg">
          {/* 30-Day Launch Progress */}
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">30-Day Launch Progress</div>
                <div className="card-subtitle">{launchCompleted} of {launchPlan.length} milestones</div>
              </div>
              <span className="badge badge-accent">{launchProgress}%</span>
            </div>
            <div className="progress-bar mt-md">
              <div className="progress-fill" style={{ width: `${launchProgress}%` }}></div>
            </div>
            <div className="mt-lg">
              {launchPlan.slice(0, 5).map(item => (
                <div key={item.id} className="flex items-center gap-md" style={{ padding: '8px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  {item.status === 'completed' ? (
                    <CheckCircle2 size={16} style={{ color: 'var(--success)', flexShrink: 0 }} />
                  ) : item.status === 'in-progress' ? (
                    <div style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid var(--warning)', flexShrink: 0 }} />
                  ) : (
                    <div style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid var(--border-default)', flexShrink: 0 }} />
                  )}
                  <div style={{ flex: 1 }}>
                    <div className="text-sm font-semibold">{item.title}</div>
                    <div className="text-xs text-tertiary">{item.days}</div>
                  </div>
                  <span className={`badge ${item.status === 'completed' ? 'badge-success' : item.status === 'in-progress' ? 'badge-warning' : 'badge-neutral'}`}>
                    {item.status === 'not-started' ? 'Pending' : item.status === 'in-progress' ? 'Active' : 'Done'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Jobs & Alerts */}
          <div className="flex flex-col gap-lg">
            {/* Alerts */}
            {alerts.length > 0 && (
              <div className="card">
                <div className="card-header">
                  <div className="card-title">Alerts</div>
                  <AlertTriangle size={16} style={{ color: 'var(--warning)' }} />
                </div>
                {alerts.map((alert, i) => (
                  <div key={i} className="flex items-center gap-md" style={{ padding: '10px 0', borderBottom: i < alerts.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                    <div className={`badge ${alert.type === 'warning' ? 'badge-warning' : 'badge-info'}`}>
                      {alert.type === 'warning' ? '⚠' : 'ℹ'}
                    </div>
                    <span className="text-sm">{alert.text}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Upcoming Jobs */}
            <div className="card" style={{ flex: 1 }}>
              <div className="card-header">
                <div className="card-title">Upcoming Jobs</div>
                <Calendar size={16} style={{ color: 'var(--text-tertiary)' }} />
              </div>
              {upcomingJobs.length === 0 ? (
                <div className="empty-state" style={{ padding: '32px 16px' }}>
                  <Calendar size={32} />
                  <p className="text-sm text-tertiary">No upcoming jobs — book your first pilot job from the pipeline</p>
                </div>
              ) : (
                upcomingJobs.map(job => (
                  <div key={job.id} className="flex items-center justify-between" style={{ padding: '10px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                    <div>
                      <div className="text-sm font-semibold">{job.customerName || 'Customer'}</div>
                      <div className="text-xs text-tertiary">{job.postcode} · {job.serviceType}</div>
                    </div>
                    <div className="text-accent font-display font-bold">£{job.quoteValue || 0}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Add-on Conversion */}
        <div className="grid-2 gap-lg mt-lg">
          <div className="card">
            <div className="card-header">
              <div className="card-title">Stain Protection Conversion</div>
              <TrendingUp size={16} style={{ color: 'var(--accent-primary)' }} />
            </div>
            <div className="kpi-value mt-md">{analytics.stainProtectionRate.toFixed(0)}%</div>
            <div className="progress-bar mt-md">
              <div className="progress-fill" style={{ width: `${Math.min(analytics.stainProtectionRate, 100)}%` }}></div>
            </div>
            <p className="text-xs text-tertiary mt-sm">Target: Present on every suitable job · £15–£30/room margin enhancer</p>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title">Deodorising Conversion</div>
              <TrendingUp size={16} style={{ color: 'var(--accent-primary)' }} />
            </div>
            <div className="kpi-value mt-md">{analytics.deodorisingRate.toFixed(0)}%</div>
            <div className="progress-bar mt-md">
              <div className="progress-fill" style={{ width: `${Math.min(analytics.deodorisingRate, 100)}%` }}></div>
            </div>
            <p className="text-xs text-tertiary mt-sm">Target: Attach to pet, family, and rental jobs · £10–£20/room</p>
          </div>
        </div>
      </div>
    </div>
  );
}
