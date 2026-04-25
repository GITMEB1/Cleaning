import { useState, useEffect } from 'react';
import { getEquipmentStages, updateEquipmentStage } from '../store/dataStore';
import { Wrench, CheckCircle2, Circle, ArrowRight, ChevronDown, ChevronUp, Package } from 'lucide-react';

export default function EquipmentRoadmap() {
  const [stages, setStages] = useState([]);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    setStages(getEquipmentStages());
  }, []);

  const handleStatusChange = (id, status) => {
    // If setting to active, set all previous to completed
    if (status === 'active') {
      stages.forEach(s => {
        if (s.id < id && s.status !== 'completed') {
          updateEquipmentStage(s.id, { status: 'completed' });
        }
      });
    }
    updateEquipmentStage(id, { status });
    setStages(getEquipmentStages());
  };

  const handleNotesChange = (id, notes) => {
    updateEquipmentStage(id, { notes });
    setStages(getEquipmentStages());
  };

  const activeStage = stages.find(s => s.status === 'active');
  const completedCount = stages.filter(s => s.status === 'completed').length;

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Equipment Roadmap</h2>
            <p>Progressive upgrade path from consumer to professional capability</p>
          </div>
          <span className="badge badge-accent">
            <Wrench size={10} /> Stage {activeStage ? activeStage.id : 0} Active
          </span>
        </div>
      </div>

      <div className="page-body">
        {/* Progress overview */}
        <div className="card mb-lg">
          <div className="flex justify-between items-center mb-md">
            <div className="card-title">Equipment Maturity</div>
            <span className="text-accent font-bold">{completedCount}/{stages.length} stages</span>
          </div>
          <div className="flex gap-sm items-center">
            {stages.map((stage, idx) => (
              <div key={stage.id} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: stage.status === 'completed' ? 'var(--success)' :
                    stage.status === 'active' ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                  border: `2px solid ${stage.status === 'active' ? 'var(--accent-primary)' : 'var(--border-subtle)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.72rem', fontWeight: 700, fontFamily: 'var(--font-display)',
                  color: stage.status === 'not-started' ? 'var(--text-tertiary)' : 'var(--bg-primary)',
                  boxShadow: stage.status === 'active' ? '0 0 12px var(--accent-glow)' : 'none',
                }}>
                  {stage.status === 'completed' ? <CheckCircle2 size={14} /> : stage.id}
                </div>
                {idx < stages.length - 1 && (
                  <div style={{
                    width: 24, height: 2,
                    background: stage.status === 'completed' ? 'var(--success)' : 'var(--border-subtle)',
                  }} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Stage cards */}
        <div className="flex flex-col gap-md">
          {stages.map(stage => {
            const isExpanded = expandedId === stage.id;
            const isActive = stage.status === 'active';
            const isCompleted = stage.status === 'completed';

            return (
              <div key={stage.id}
                className={isActive ? 'card-accent' : 'card'}
                style={{ opacity: isCompleted ? 0.7 : 1 }}>
                <div className="flex justify-between items-center" style={{ cursor: 'pointer' }}
                  onClick={() => setExpandedId(isExpanded ? null : stage.id)}>
                  <div className="flex items-center gap-lg">
                    <div style={{
                      width: 48, height: 48, borderRadius: 'var(--radius-md)',
                      background: isActive ? 'var(--accent-dim)' : isCompleted ? 'var(--success-dim)' : 'var(--bg-tertiary)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: isActive ? 'var(--accent-primary)' : isCompleted ? 'var(--success)' : 'var(--text-tertiary)',
                      fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem',
                    }}>
                      {isCompleted ? <CheckCircle2 size={20} /> : stage.id}
                    </div>
                    <div>
                      <div className="font-semibold" style={{ fontSize: '1.05rem' }}>{stage.title}</div>
                      <div className="text-sm text-secondary">{stage.description}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-md">
                    <span className={`badge ${isCompleted ? 'badge-success' : isActive ? 'badge-accent' : 'badge-neutral'}`}>
                      {isCompleted ? 'Complete' : isActive ? 'Current' : 'Pending'}
                    </span>
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </div>

                {isExpanded && (
                  <div className="animate-slide-up mt-lg" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 'var(--space-lg)' }}>
                    {/* Equipment items */}
                    <div className="mb-lg">
                      <div className="text-xs font-bold text-secondary mb-md">EQUIPMENT & REQUIREMENTS</div>
                      <div className="grid-2 gap-sm">
                        {stage.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-sm" style={{ padding: '8px 12px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
                            <Package size={14} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                            <span className="text-sm">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Status control */}
                    <div className="form-group">
                      <label>Stage Status</label>
                      <div className="flex gap-sm">
                        <button className={`btn btn-sm ${stage.status === 'not-started' ? 'btn-primary' : 'btn-secondary'}`}
                          onClick={() => handleStatusChange(stage.id, 'not-started')}>Pending</button>
                        <button className={`btn btn-sm ${stage.status === 'active' ? 'btn-primary' : 'btn-secondary'}`}
                          onClick={() => handleStatusChange(stage.id, 'active')}>Set Active</button>
                        <button className={`btn btn-sm ${stage.status === 'completed' ? 'btn-primary' : 'btn-secondary'}`}
                          onClick={() => handleStatusChange(stage.id, 'completed')}>Complete</button>
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="form-group mt-md">
                      <label>Notes (purchases, dates, costs)</label>
                      <textarea value={stage.notes || ''}
                        onChange={e => handleNotesChange(stage.id, e.target.value)}
                        placeholder="Record equipment purchases, costs, supplier details..."
                        rows={2} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
