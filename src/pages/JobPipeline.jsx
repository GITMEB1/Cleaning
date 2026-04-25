import { useState, useEffect } from 'react';
import { getJobs, saveJob, deleteJob, getCustomers, generateId } from '../store/dataStore';
import { Plus, GripVertical, MapPin, PoundSterling, Calendar, User, X, AlertTriangle, ChevronDown } from 'lucide-react';

const COLUMNS = [
  { id: 'lead', label: 'Leads', color: 'var(--info)' },
  { id: 'quoted', label: 'Quoted', color: 'var(--warning)' },
  { id: 'booked', label: 'Booked', color: 'var(--accent-primary)' },
  { id: 'in-progress', label: 'In Progress', color: '#a855f7' },
  { id: 'completed', label: 'Completed', color: 'var(--success)' },
  { id: 'follow-up', label: 'Follow-Up', color: '#f97316' },
  { id: 'recurring', label: 'Recurring', color: '#06b6d4' },
];

const SERVICE_TYPES = ['Entry Diagnostic Clean', 'Core Home Refresh', 'Stairs & Landing', 'Upholstery', 'Full House', 'Recurring Maintenance', 'Neighbourhood Day'];

export default function JobPipeline() {
  const [jobs, setJobs] = useState([]);
  const [showNewJob, setShowNewJob] = useState(false);
  const [draggedJob, setDraggedJob] = useState(null);
  const [newJob, setNewJob] = useState({
    customerName: '', postcode: '', serviceType: 'Core Home Refresh',
    quoteValue: 115, scheduledDate: '', notes: '', status: 'lead',
    stainProtection: false, deodorising: false, riskFlags: '',
  });

  useEffect(() => {
    setJobs(getJobs());
  }, []);

  const handleAddJob = () => {
    const job = saveJob({ ...newJob, id: generateId() });
    setJobs(getJobs());
    setShowNewJob(false);
    setNewJob({
      customerName: '', postcode: '', serviceType: 'Core Home Refresh',
      quoteValue: 115, scheduledDate: '', notes: '', status: 'lead',
      stainProtection: false, deodorising: false, riskFlags: '',
    });
  };

  const handleDragStart = (e, job) => {
    setDraggedJob(job);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, columnId) => {
    e.preventDefault();
    if (draggedJob) {
      const updated = { ...draggedJob, status: columnId };
      if (columnId === 'completed' && !draggedJob.completedAt) {
        updated.completedAt = new Date().toISOString();
        updated.actualValue = draggedJob.quoteValue;
      }
      saveJob(updated);
      setJobs(getJobs());
      setDraggedJob(null);
    }
  };

  const handleDeleteJob = (id) => {
    deleteJob(id);
    setJobs(getJobs());
  };

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Job Pipeline</h2>
            <p>Track every job from lead to recurring maintenance</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowNewJob(true)}>
            <Plus size={16} /> New Job
          </button>
        </div>
      </div>

      <div className="page-body">
        <div className="pipeline-board">
          {COLUMNS.map(col => {
            const colJobs = jobs.filter(j => j.status === col.id);
            const colTotal = colJobs.reduce((s, j) => s + (j.actualValue || j.quoteValue || 0), 0);
            return (
              <div key={col.id} className="pipeline-column"
                onDragOver={handleDragOver}
                onDrop={e => handleDrop(e, col.id)}>
                <div className="pipeline-column-header">
                  <div className="flex items-center gap-sm">
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: col.color }} />
                    <span className="pipeline-column-title">{col.label}</span>
                  </div>
                  <div className="flex items-center gap-sm">
                    <span className="pipeline-column-count">{colJobs.length}</span>
                    {colTotal > 0 && (
                      <span className="text-xs text-accent font-bold">£{colTotal}</span>
                    )}
                  </div>
                </div>
                <div className="pipeline-column-body">
                  {colJobs.map(job => (
                    <div key={job.id} className="pipeline-card"
                      draggable
                      onDragStart={e => handleDragStart(e, job)}>
                      <div className="flex justify-between items-center">
                        <div className="pipeline-card-title">{job.customerName || 'Unknown'}</div>
                        <button className="btn-icon btn-ghost" style={{ width: 24, height: 24 }}
                          onClick={() => handleDeleteJob(job.id)}>
                          <X size={12} />
                        </button>
                      </div>
                      <div className="pipeline-card-meta">
                        <MapPin size={12} /> {job.postcode || '–'}
                        {job.scheduledDate && (
                          <><Calendar size={12} /> {new Date(job.scheduledDate).toLocaleDateString('en-GB')}</>
                        )}
                      </div>
                      <div className="flex justify-between items-center mt-sm">
                        <span className="badge badge-neutral">{job.serviceType}</span>
                        <span className="pipeline-card-value">£{job.quoteValue || 0}</span>
                      </div>
                      {job.riskFlags && (
                        <div className="flex items-center gap-sm mt-sm" style={{ color: 'var(--warning)' }}>
                          <AlertTriangle size={12} />
                          <span className="text-xs">{job.riskFlags}</span>
                        </div>
                      )}
                      {(job.stainProtection || job.deodorising) && (
                        <div className="flex gap-sm mt-sm">
                          {job.stainProtection && <span className="badge badge-accent">SP</span>}
                          {job.deodorising && <span className="badge badge-info">DEO</span>}
                        </div>
                      )}
                    </div>
                  ))}
                  {colJobs.length === 0 && (
                    <div className="text-xs text-tertiary" style={{ textAlign: 'center', padding: '24px 8px' }}>
                      Drag jobs here
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* New Job Modal */}
      {showNewJob && (
        <div className="modal-overlay" onClick={() => setShowNewJob(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>New Job</h3>
              <button className="btn-icon btn-ghost" onClick={() => setShowNewJob(false)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label>Customer Name</label>
                  <input value={newJob.customerName} onChange={e => setNewJob({ ...newJob, customerName: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Postcode</label>
                  <input value={newJob.postcode} onChange={e => setNewJob({ ...newJob, postcode: e.target.value })} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Service Type</label>
                  <select value={newJob.serviceType} onChange={e => setNewJob({ ...newJob, serviceType: e.target.value })}>
                    {SERVICE_TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Quote Value (£)</label>
                  <input type="number" value={newJob.quoteValue} onChange={e => setNewJob({ ...newJob, quoteValue: parseInt(e.target.value) || 0 })} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Scheduled Date</label>
                  <input type="date" value={newJob.scheduledDate} onChange={e => setNewJob({ ...newJob, scheduledDate: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Pipeline Stage</label>
                  <select value={newJob.status} onChange={e => setNewJob({ ...newJob, status: e.target.value })}>
                    {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex gap-lg">
                <div className="form-check">
                  <input type="checkbox" id="nj-sp" checked={newJob.stainProtection}
                    onChange={e => setNewJob({ ...newJob, stainProtection: e.target.checked })} />
                  <label htmlFor="nj-sp">Stain Protection</label>
                </div>
                <div className="form-check">
                  <input type="checkbox" id="nj-deo" checked={newJob.deodorising}
                    onChange={e => setNewJob({ ...newJob, deodorising: e.target.checked })} />
                  <label htmlFor="nj-deo">Deodorising</label>
                </div>
              </div>
              <div className="form-group mt-lg">
                <label>Risk Flags</label>
                <input value={newJob.riskFlags} onChange={e => setNewJob({ ...newJob, riskFlags: e.target.value })}
                  placeholder="e.g. Wool carpet, unknown stain, pet urine..." />
              </div>
              <div className="form-group">
                <label>Notes</label>
                <textarea value={newJob.notes} onChange={e => setNewJob({ ...newJob, notes: e.target.value })}
                  placeholder="Access details, special instructions..." rows={2} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowNewJob(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAddJob}>Create Job</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
