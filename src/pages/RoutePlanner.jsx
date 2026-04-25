import { useState, useEffect } from 'react';
import { getJobs, getCustomers } from '../store/dataStore';
import { MapPin, Calendar, Users, Clock, Plus, X, ArrowRight, Sparkles } from 'lucide-react';

export default function RoutePlanner() {
  const [jobs, setJobs] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [dayPlan, setDayPlan] = useState([]);
  const [selectedPostcode, setSelectedPostcode] = useState('');

  useEffect(() => {
    setJobs(getJobs());
    setCustomers(getCustomers());
  }, []);

  // Group by postcode prefix
  const postcodeGroups = {};
  const allEntries = [...customers, ...jobs.filter(j => j.postcode)];
  allEntries.forEach(entry => {
    const pc = entry.postcode || '';
    const prefix = pc.split(' ')[0].toUpperCase();
    if (!prefix) return;
    if (!postcodeGroups[prefix]) postcodeGroups[prefix] = { customers: [], jobs: [], count: 0 };
    if (entry.name) {
      if (!postcodeGroups[prefix].customers.find(c => c.id === entry.id)) {
        postcodeGroups[prefix].customers.push(entry);
      }
    }
    if (entry.status) {
      postcodeGroups[prefix].jobs.push(entry);
    }
    postcodeGroups[prefix].count++;
  });

  const sortedPostcodes = Object.entries(postcodeGroups)
    .sort(([, a], [, b]) => b.count - a.count);

  const addToDayPlan = (item) => {
    if (!dayPlan.find(d => d.id === item.id)) {
      setDayPlan([...dayPlan, { ...item, timeSlot: '' }]);
    }
  };

  const removeFromDayPlan = (id) => {
    setDayPlan(dayPlan.filter(d => d.id !== id));
  };

  const updateTimeSlot = (id, time) => {
    setDayPlan(dayPlan.map(d => d.id === id ? { ...d, timeSlot: time } : d));
  };

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Route Planner</h2>
            <p>Build route-density neighbourhood days for maximum productivity</p>
          </div>
        </div>
      </div>

      <div className="page-body">
        <div className="grid-2 gap-xl">
          {/* Left: Postcode clusters */}
          <div>
            <div className="card mb-lg">
              <div className="card-title mb-md">Postcode Clusters</div>
              <p className="text-sm text-secondary mb-lg">
                Group jobs by area to minimise travel and maximise productive hours. Areas with 3+ contacts are route-dense.
              </p>

              {sortedPostcodes.length === 0 ? (
                <div className="empty-state" style={{ padding: '32px 16px' }}>
                  <MapPin size={32} />
                  <p className="text-sm text-tertiary">Add customers or jobs with postcodes to see clusters</p>
                </div>
              ) : (
                sortedPostcodes.map(([prefix, data]) => (
                  <div key={prefix}
                    className={`card mb-sm ${selectedPostcode === prefix ? 'card-accent' : ''}`}
                    style={{ cursor: 'pointer', background: 'var(--bg-tertiary)' }}
                    onClick={() => setSelectedPostcode(selectedPostcode === prefix ? '' : prefix)}>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-md">
                        <div style={{
                          width: 40, height: 40, borderRadius: 'var(--radius-md)',
                          background: data.count >= 3 ? 'var(--success-dim)' : data.count >= 2 ? 'var(--warning-dim)' : 'var(--bg-card)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: data.count >= 3 ? 'var(--success)' : data.count >= 2 ? 'var(--warning)' : 'var(--text-tertiary)',
                          fontFamily: 'var(--font-display)', fontWeight: 700,
                        }}>
                          <MapPin size={18} />
                        </div>
                        <div>
                          <div className="font-semibold">{prefix}</div>
                          <div className="text-xs text-tertiary">
                            {data.customers.length} customers · {data.jobs.length} jobs
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-sm">
                        {data.count >= 3 && <span className="badge badge-success">Route-dense</span>}
                        {data.count === 2 && <span className="badge badge-warning">Growing</span>}
                        <span className="badge badge-neutral">{data.count}</span>
                      </div>
                    </div>

                    {selectedPostcode === prefix && (
                      <div className="mt-lg animate-slide-up" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 'var(--space-md)' }}>
                        {data.customers.length > 0 && (
                          <div className="mb-md">
                            <div className="text-xs font-bold text-secondary mb-sm">CUSTOMERS</div>
                            {data.customers.map(c => (
                              <div key={c.id} className="flex justify-between items-center" style={{ padding: '6px 0' }}>
                                <div className="flex items-center gap-sm">
                                  <Users size={12} style={{ color: 'var(--accent-primary)' }} />
                                  <span className="text-sm">{c.name}</span>
                                  <span className="text-xs text-tertiary">{c.postcode}</span>
                                </div>
                                <button className="btn btn-sm btn-ghost" onClick={e => { e.stopPropagation(); addToDayPlan(c); }}>
                                  <Plus size={12} />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                        {data.jobs.length > 0 && (
                          <div>
                            <div className="text-xs font-bold text-secondary mb-sm">ACTIVE JOBS</div>
                            {data.jobs.map(j => (
                              <div key={j.id} className="flex justify-between items-center" style={{ padding: '6px 0' }}>
                                <div className="flex items-center gap-sm">
                                  <Calendar size={12} style={{ color: 'var(--accent-primary)' }} />
                                  <span className="text-sm">{j.customerName}</span>
                                  <span className="badge badge-neutral">{j.status}</span>
                                </div>
                                <button className="btn btn-sm btn-ghost" onClick={e => { e.stopPropagation(); addToDayPlan(j); }}>
                                  <Plus size={12} />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right: Day planner */}
          <div>
            <div className="card-accent" style={{ position: 'sticky', top: '88px' }}>
              <div className="flex items-center gap-md mb-lg">
                <Sparkles size={20} style={{ color: 'var(--accent-primary)' }} />
                <div className="card-title" style={{ fontSize: '1.15rem' }}>Neighbourhood Day Planner</div>
              </div>

              <div className="form-group mb-lg">
                <label>Date</label>
                <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} />
              </div>

              {dayPlan.length === 0 ? (
                <div className="empty-state" style={{ padding: '32px 16px' }}>
                  <Calendar size={32} />
                  <p className="text-sm text-tertiary">Click + next to customers or jobs in a postcode cluster to build your day</p>
                </div>
              ) : (
                <div className="mb-lg">
                  {dayPlan.map((item, idx) => (
                    <div key={item.id} className="flex items-center gap-md mb-sm">
                      <div style={{
                        width: 28, height: 28, borderRadius: '50%',
                        background: 'var(--accent-dim)', display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                        color: 'var(--accent-primary)', fontFamily: 'var(--font-display)',
                        fontWeight: 700, fontSize: '0.8rem', flexShrink: 0,
                      }}>
                        {idx + 1}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div className="text-sm font-semibold">{item.name || item.customerName}</div>
                        <div className="text-xs text-tertiary">{item.postcode}</div>
                      </div>
                      <input type="time" value={item.timeSlot || ''}
                        onChange={e => updateTimeSlot(item.id, e.target.value)}
                        style={{ width: 120 }} />
                      <button className="btn-icon btn-ghost" onClick={() => removeFromDayPlan(item.id)}>
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {dayPlan.length > 0 && (
                <div style={{ padding: 16, background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                  <div className="text-xs font-bold text-secondary mb-sm">DAY SUMMARY</div>
                  <div className="flex justify-between text-sm">
                    <span>Total stops</span>
                    <span className="font-bold">{dayPlan.length}</span>
                  </div>
                  <div className="flex justify-between text-sm mt-sm">
                    <span>Postcodes covered</span>
                    <span className="font-bold">
                      {new Set(dayPlan.map(d => (d.postcode || '').split(' ')[0])).size}
                    </span>
                  </div>
                  <p className="text-xs text-tertiary mt-md">
                    Route-density strategy: fewer locations, higher productive hours, more add-on opportunities, 
                    better review concentration. Do NOT use discount-led positioning.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
