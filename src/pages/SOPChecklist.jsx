import { useState, useEffect } from 'react';
import { getJobs } from '../store/dataStore';
import { ClipboardList, CheckCircle2, Camera, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';

const SOP_STEPS = [
  {
    step: 1,
    title: 'Pre-Qualification',
    action: 'Collect postcode, room count, stairs/landing requirement, upholstery requirement, photos, fibre labels if available, stain history, pet exposure, age of carpet/fabric, prior cleaning attempts, parking/access constraints, and customer expectations.',
    rationale: 'Most cleaning failures are expectation, fibre, access, or chemistry failures before the operator arrives. Pre-qualification allows process selection before any water, heat, agitation, or chemical exposure occurs.',
    risk: 'Reject or defer high-risk jobs until trained, insured, and equipped. Flag wool, viscose, silk, sisal, jute, Haitian cotton, loose dye, shrinkage risk, urine saturation, delamination, pre-existing wear, and unknown stains.',
    photoPoint: false,
  },
  {
    step: 2,
    title: 'Arrival Inspection & Documentation',
    action: 'Photograph traffic lanes, stains, seams, burns, fraying, ripples, loose tufts, furniture marks, dye bleed, odour sources, and existing damage before moving equipment inside.',
    rationale: 'Documentation separates cleanable soil from permanent damage, fibre wear, chemical staining, sun fading, pile reversal, or structural textile defects.',
    risk: 'Obtain customer acknowledgement before work starts. Do not allow verbal assumptions to become liability.',
    photoPoint: true,
  },
  {
    step: 3,
    title: 'Fibre ID & Colourfastness',
    action: 'Inspect labels where available, burn-test only on detached fibres if properly trained, perform inconspicuous dye stability test, and assess backing and construction.',
    rationale: 'Different fibres tolerate different moisture, alkalinity, heat, agitation, and drying conditions.',
    risk: 'If fibre cannot be identified or colourfastness is doubtful, use the lowest-risk method or decline the work.',
    photoPoint: false,
  },
  {
    step: 4,
    title: 'Dry Soil Removal',
    action: 'Thorough vacuuming using slow passes, edge attention, and agitation where safe before any wet process.',
    rationale: 'A large share of carpet soil is insoluble particulate matter. Removing dry soil first reduces mud formation, chemical load, fibre abrasion, drying time, and extraction burden.',
    risk: 'Do not over-wet heavily soiled carpets as a substitute for vacuuming.',
    photoPoint: false,
  },
  {
    step: 5,
    title: 'Targeted Pre-Treatment',
    action: 'Apply only appropriate pre-spray or spotter to identified soil type, allow controlled dwell time, and agitate gently where fibre construction allows.',
    rationale: 'Cleaning should be chemistry-light and process-heavy: soil suspension depends on correct pH, time, temperature, agitation, and extraction.',
    risk: 'Never mix chemicals casually. Avoid high-pH products on wool and natural fibres. Test stain treatments before use.',
    photoPoint: false,
  },
  {
    step: 6,
    title: 'Controlled Extraction',
    action: 'Use the safest available process for the textile and equipment level. With basic equipment, limit scope to low-risk synthetic carpets.',
    rationale: 'Extraction performance is a function of solution delivery, agitation, vacuum recovery, temperature control, airflow, and drying management.',
    risk: 'Do not market beyond equipment capability. Avoid large wool jobs, delicate upholstery, and heavy contamination until properly equipped.',
    photoPoint: false,
  },
  {
    step: 7,
    title: 'Rinse & Residue Control',
    action: 'Remove suspended soil and chemical residue as fully as equipment allows, using fibre-appropriate rinse strategy.',
    rationale: 'Residue accelerates re-soiling and can leave carpets sticky, dull, or irritating.',
    risk: 'Use measured dilution, avoid over-application, and document any limitation caused by equipment.',
    photoPoint: false,
  },
  {
    step: 8,
    title: 'Drying Management',
    action: 'Groom pile where appropriate, increase ventilation, advise heating/airflow actions, use air movers when acquired, and set safe-use instructions.',
    rationale: 'Drying speed affects odour, browning, wick-back, shrinkage risk, microbial risk, and customer satisfaction.',
    risk: 'Tell customers not to replace furniture or rugs too early. Use protective tabs/blocks where relevant.',
    photoPoint: false,
  },
  {
    step: 9,
    title: 'Post-Clean Inspection & Upsell',
    action: 'Walk the customer through results, limitations, aftercare, and relevant add-ons such as stain protection or deodorising.',
    rationale: 'The best upsell moment is after visible trust has been created.',
    risk: 'Do not oversell inappropriate protectors or odour claims. Frame add-ons as risk reduction, not magic restoration.',
    photoPoint: true,
  },
  {
    step: 10,
    title: 'Close-Out & Automation',
    action: 'Capture after photos, send invoice/payment link, send aftercare instructions, request review, schedule follow-up, and tag for recurring maintenance.',
    rationale: 'Operational memory compounds. Structured data improves future quotes and supports subscription conversion.',
    risk: 'Keep all records, photos, consent notes, disclaimers, product usage notes, and customer communications.',
    photoPoint: true,
  },
];

export default function SOPChecklist() {
  const [checkedSteps, setCheckedSteps] = useState({});
  const [expandedStep, setExpandedStep] = useState(null);
  const [activeJobId, setActiveJobId] = useState('');
  const [jobs, setJobs] = useState([]);
  const [stepNotes, setStepNotes] = useState({});

  useEffect(() => {
    setJobs(getJobs().filter(j => j.status === 'booked' || j.status === 'in-progress'));
  }, []);

  const toggleStep = (step) => {
    setCheckedSteps({ ...checkedSteps, [step]: !checkedSteps[step] });
  };

  const completedCount = Object.values(checkedSteps).filter(Boolean).length;
  const progress = Math.round((completedCount / SOP_STEPS.length) * 100);

  const resetChecklist = () => {
    setCheckedSteps({});
    setStepNotes({});
    setActiveJobId('');
  };

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>SOP Checklist</h2>
            <p>10-step Standard Operating Procedure — follow for every job</p>
          </div>
          <div className="flex gap-md items-center">
            <span className="badge badge-accent">{completedCount}/{SOP_STEPS.length} Steps</span>
            <button className="btn btn-secondary btn-sm" onClick={resetChecklist}>Reset</button>
          </div>
        </div>
      </div>

      <div className="page-body">
        {/* Job selector and progress */}
        <div className="card mb-lg">
          <div className="flex justify-between items-center mb-md">
            <div>
              <div className="card-title">Active Job</div>
              <div className="card-subtitle">Link this checklist to a specific job</div>
            </div>
            <div style={{ width: 200 }}>
              <select value={activeJobId} onChange={e => setActiveJobId(e.target.value)}>
                <option value="">Select job...</option>
                {jobs.map(j => (
                  <option key={j.id} value={j.id}>{j.customerName} — {j.postcode}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <div className="text-xs text-secondary mt-sm">{progress}% complete</div>
        </div>

        {/* Steps */}
        <div className="checklist">
          {SOP_STEPS.map(step => {
            const isChecked = checkedSteps[step.step];
            const isExpanded = expandedStep === step.step;
            return (
              <div key={step.step}
                className={`checklist-item ${isChecked ? 'completed' : ''}`}
                style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                <div className="flex items-center gap-md" style={{ width: '100%' }}>
                  <div
                    className={`checklist-check ${isChecked ? '' : ''}`}
                    onClick={() => toggleStep(step.step)}>
                    {isChecked && <CheckCircle2 size={14} />}
                  </div>
                  <div style={{ flex: 1 }} onClick={() => setExpandedStep(isExpanded ? null : step.step)}>
                    <div className="flex items-center gap-sm">
                      <span className="badge badge-neutral" style={{ fontFamily: 'var(--font-display)' }}>
                        Step {step.step}
                      </span>
                      <span className="checklist-text font-semibold">{step.title}</span>
                      {step.photoPoint && <Camera size={14} style={{ color: 'var(--accent-primary)' }} />}
                    </div>
                    <div className="text-xs text-tertiary mt-sm" style={{ textDecoration: 'none' }}>
                      {step.action.substring(0, 120)}...
                    </div>
                  </div>
                  <button className="btn-icon btn-ghost" onClick={() => setExpandedStep(isExpanded ? null : step.step)}>
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </div>

                {isExpanded && (
                  <div className="animate-slide-up mt-md" style={{ paddingLeft: 38 }}>
                    <div className="mb-md">
                      <div className="text-xs font-bold text-accent mb-sm">ACTION</div>
                      <div className="text-sm">{step.action}</div>
                    </div>
                    <div className="mb-md" style={{ padding: 12, background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
                      <div className="text-xs font-bold text-secondary mb-sm">SCIENTIFIC RATIONALE</div>
                      <div className="text-sm text-secondary">{step.rationale}</div>
                    </div>
                    <div className="mb-md" style={{ padding: 12, background: 'var(--warning-dim)', borderRadius: 'var(--radius-sm)' }}>
                      <div className="flex items-center gap-sm mb-sm">
                        <AlertTriangle size={12} style={{ color: 'var(--warning)' }} />
                        <span className="text-xs font-bold" style={{ color: 'var(--warning)' }}>RISK MITIGATION</span>
                      </div>
                      <div className="text-sm">{step.risk}</div>
                    </div>
                    <div className="form-group">
                      <label>Step Notes</label>
                      <textarea value={stepNotes[step.step] || ''}
                        onChange={e => setStepNotes({ ...stepNotes, [step.step]: e.target.value })}
                        placeholder="Record observations for this step..."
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
