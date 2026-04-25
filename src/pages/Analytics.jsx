import { useState, useEffect } from 'react';
import { getAnalytics, getSettings, exportData } from '../store/dataStore';
import { BarChart3, TrendingUp, PoundSterling, Users, Target, MapPin, Repeat, Shield, Download, CheckCircle2, X as XIcon } from 'lucide-react';

export default function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [settings, setSettings] = useState({});

  useEffect(() => {
    setAnalytics(getAnalytics());
    setSettings(getSettings());
  }, []);

  if (!analytics) return null;

  // Scalability stress test checklist
  const stressTests = [
    { label: 'Avg job value ≥ £115', pass: analytics.avgJobValue >= 115, value: `£${analytics.avgJobValue.toFixed(0)}` },
    { label: 'Add-ons presented on every job', pass: analytics.stainProtectionRate > 50, value: `${analytics.stainProtectionRate.toFixed(0)}%` },
    { label: 'Stain protection converting', pass: analytics.stainProtectionRate > 30, value: `${analytics.stainProtectionRate.toFixed(0)}%` },
    { label: 'Deodorising attached to pet/family jobs', pass: analytics.deodorisingRate > 20, value: `${analytics.deodorisingRate.toFixed(0)}%` },
    { label: 'Recurring maintenance growing', pass: analytics.recurringCustomers > 0, value: `${analytics.recurringCustomers} plans` },
    { label: 'Jobs clustered geographically', pass: Object.keys(analytics.jobsByPostcode).length > 0 && Math.max(...Object.values(analytics.jobsByPostcode)) >= 2, value: `${Object.keys(analytics.jobsByPostcode).length} areas` },
  ];

  const passCount = stressTests.filter(t => t.pass).length;

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Analytics</h2>
            <p>Financial and operational intelligence</p>
          </div>
          <div className="flex gap-md">
            <button className="btn btn-secondary" onClick={() => exportData('csv')}>
              <Download size={16} /> Export CSV
            </button>
            <button className="btn btn-primary" onClick={() => exportData('json')}>
              <Download size={16} /> Export JSON
            </button>
          </div>
        </div>
      </div>

      <div className="page-body">
        {/* Top KPIs */}
        <div className="kpi-grid mb-lg">
          <div className="kpi-card">
            <div className="kpi-icon teal"><PoundSterling size={20} /></div>
            <div className="kpi-label">Total Revenue</div>
            <div className="kpi-value">£{analytics.totalRevenue.toFixed(0)}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon blue"><BarChart3 size={20} /></div>
            <div className="kpi-label">Avg Job Value</div>
            <div className="kpi-value">£{analytics.avgJobValue.toFixed(0)}</div>
            <div className={`kpi-trend ${analytics.avgJobValue >= 115 ? 'up' : 'down'}`}>
              Target: £115
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon green"><Target size={20} /></div>
            <div className="kpi-label">Jobs Completed</div>
            <div className="kpi-value">{analytics.completedJobsCount}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon amber"><Repeat size={20} /></div>
            <div className="kpi-label">Recurring Plans</div>
            <div className="kpi-value">{analytics.recurringCustomers}</div>
          </div>
        </div>

        <div className="grid-2 gap-lg">
          {/* Revenue by Service Type */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Revenue by Service Type</div>
              <BarChart3 size={16} style={{ color: 'var(--text-tertiary)' }} />
            </div>
            {Object.keys(analytics.revenueByType).length === 0 ? (
              <p className="text-sm text-tertiary" style={{ padding: '16px 0' }}>No completed jobs yet</p>
            ) : (
              Object.entries(analytics.revenueByType)
                .sort(([, a], [, b]) => b - a)
                .map(([type, revenue]) => {
                  const pct = analytics.totalRevenue > 0 ? (revenue / analytics.totalRevenue) * 100 : 0;
                  return (
                    <div key={type} className="mb-md">
                      <div className="flex justify-between text-sm mb-sm">
                        <span>{type}</span>
                        <span className="font-bold text-accent">£{revenue.toFixed(0)} ({pct.toFixed(0)}%)</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${pct}%` }}></div>
                      </div>
                    </div>
                  );
                })
            )}
          </div>

          {/* Postcode Density */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Job Density by Postcode</div>
              <MapPin size={16} style={{ color: 'var(--text-tertiary)' }} />
            </div>
            {Object.keys(analytics.jobsByPostcode).length === 0 ? (
              <p className="text-sm text-tertiary" style={{ padding: '16px 0' }}>No jobs recorded yet</p>
            ) : (
              Object.entries(analytics.jobsByPostcode)
                .sort(([, a], [, b]) => b - a)
                .map(([postcode, count]) => (
                  <div key={postcode} className="flex justify-between items-center" style={{ padding: '10px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                    <div className="flex items-center gap-md">
                      <MapPin size={14} style={{ color: 'var(--accent-primary)' }} />
                      <span className="text-sm font-semibold">{postcode}</span>
                    </div>
                    <div className="flex items-center gap-md">
                      <span className="text-sm text-secondary">{count} jobs</span>
                      {count >= 3 && <span className="badge badge-success">Route-dense</span>}
                      {count === 2 && <span className="badge badge-warning">Growing</span>}
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>

        {/* Add-on Performance */}
        <div className="grid-2 gap-lg mt-lg">
          <div className="card">
            <div className="card-header">
              <div className="card-title">Stain Protection Add-On</div>
              <Shield size={16} style={{ color: 'var(--accent-primary)' }} />
            </div>
            <div className="flex items-center gap-lg mt-md">
              <div>
                <div className="kpi-value">{analytics.stainProtectionRate.toFixed(0)}%</div>
                <div className="text-xs text-tertiary">Conversion rate</div>
              </div>
              <div style={{ flex: 1 }}>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${Math.min(analytics.stainProtectionRate, 100)}%` }}></div>
                </div>
              </div>
            </div>
            <p className="text-xs text-tertiary mt-md">
              £15–£30 per room · Highest-leverage margin enhancer · Present on every suitable job
            </p>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title">Deodorising Add-On</div>
              <TrendingUp size={16} style={{ color: 'var(--accent-primary)' }} />
            </div>
            <div className="flex items-center gap-lg mt-md">
              <div>
                <div className="kpi-value">{analytics.deodorisingRate.toFixed(0)}%</div>
                <div className="text-xs text-tertiary">Conversion rate</div>
              </div>
              <div style={{ flex: 1 }}>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${Math.min(analytics.deodorisingRate, 100)}%` }}></div>
                </div>
              </div>
            </div>
            <p className="text-xs text-tertiary mt-md">
              £10–£20 per room · Attach to pet, family, and rental jobs
            </p>
          </div>
        </div>

        {/* Scalability Stress Test */}
        <div className="card-accent mt-lg">
          <div className="card-header">
            <div>
              <div className="card-title" style={{ fontSize: '1.15rem' }}>Scalability Stress Test</div>
              <div className="card-subtitle">Does this business model scale?</div>
            </div>
            <span className={`badge ${passCount >= 4 ? 'badge-success' : passCount >= 2 ? 'badge-warning' : 'badge-danger'}`}>
              {passCount}/{stressTests.length} passing
            </span>
          </div>
          <div className="mt-lg">
            {stressTests.map((test, i) => (
              <div key={i} className="flex items-center justify-between" style={{ padding: '10px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                <div className="flex items-center gap-md">
                  {test.pass ? (
                    <CheckCircle2 size={18} style={{ color: 'var(--success)', flexShrink: 0 }} />
                  ) : (
                    <XIcon size={18} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                  )}
                  <span className="text-sm">{test.label}</span>
                </div>
                <span className={`text-sm font-bold ${test.pass ? 'text-success' : 'text-danger'}`}>
                  {test.value}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-lg" style={{ padding: 16, background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
            <p className="text-xs text-secondary" style={{ lineHeight: 1.6 }}>
              <strong>Brutal assessment:</strong> With zero working capital and no commercial equipment, this is a controlled validation project. 
              The operator must first prove safe demand, premium willingness to pay, review velocity, and repeatability. 
              If the business cannot achieve local route density, recurring maintenance, and consistent £115 average job value, 
              it will become a physically demanding low-margin labour trap.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
