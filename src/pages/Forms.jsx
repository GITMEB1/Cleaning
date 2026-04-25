import { useState, useEffect } from 'react';
import { getJobs, saveForm, getForms, generateId } from '../store/dataStore';
import { ClipboardCheck, Camera, AlertTriangle, FileText, Shield, Droplets, CheckCircle2, ChevronDown, ChevronUp, Download } from 'lucide-react';

const FORM_TEMPLATES = [
  {
    type: 'pre-inspection',
    title: 'Pre-Inspection Checklist',
    icon: ClipboardCheck,
    description: 'Photograph traffic lanes, stains, seams, burns, fraying, ripples, and existing damage before work begins.',
    fields: [
      { id: 'traffic_lanes', label: 'Traffic lane wear visible?', type: 'select', options: ['None', 'Light', 'Moderate', 'Heavy'] },
      { id: 'stains_present', label: 'Stains observed?', type: 'select', options: ['None', '1-2 spots', '3-5 spots', 'Heavy staining'] },
      { id: 'stain_details', label: 'Stain descriptions', type: 'textarea' },
      { id: 'burns_damage', label: 'Burns or damage?', type: 'checkbox' },
      { id: 'fraying', label: 'Fraying or loose tufts?', type: 'checkbox' },
      { id: 'ripples', label: 'Carpet ripples/buckling?', type: 'checkbox' },
      { id: 'seam_issues', label: 'Seam splitting?', type: 'checkbox' },
      { id: 'furniture_marks', label: 'Furniture marks/indentations?', type: 'checkbox' },
      { id: 'dye_bleed', label: 'Existing dye bleed?', type: 'checkbox' },
      { id: 'odour_present', label: 'Odour observed?', type: 'select', options: ['None', 'Mild', 'Moderate', 'Strong'] },
      { id: 'odour_source', label: 'Odour source if identified', type: 'text' },
      { id: 'sun_fading', label: 'Sun fading visible?', type: 'checkbox' },
      { id: 'pile_reversal', label: 'Pile reversal/shading?', type: 'checkbox' },
      { id: 'photos_taken', label: 'Before photos captured?', type: 'checkbox' },
      { id: 'notes', label: 'Additional observations', type: 'textarea' },
    ]
  },
  {
    type: 'fibre-assessment',
    title: 'Fibre & Risk Assessment',
    icon: Shield,
    description: 'Identify fibre type, test colourfastness, and assess risk level before selecting cleaning method.',
    fields: [
      { id: 'fibre_type', label: 'Identified fibre type', type: 'select', options: ['Polypropylene', 'Nylon', 'Polyester', 'Wool', 'Wool Blend', 'Viscose', 'Silk', 'Sisal', 'Jute', 'Cotton', 'Unknown'] },
      { id: 'id_method', label: 'Identification method', type: 'select', options: ['Label', 'Burn test', 'Visual assessment', 'Customer reported', 'Unknown'] },
      { id: 'colourfastness_test', label: 'Colourfastness test result', type: 'select', options: ['Pass — stable', 'Minor concern — proceed carefully', 'Fail — do not proceed', 'Not tested'] },
      { id: 'test_location', label: 'Test location', type: 'text' },
      { id: 'backing_condition', label: 'Backing condition', type: 'select', options: ['Sound', 'Delaminating', 'Unknown', 'Not accessible'] },
      { id: 'construction', label: 'Carpet construction', type: 'select', options: ['Cut pile', 'Loop pile', 'Cut & loop', 'Berber', 'Woven', 'Tufted', 'Unknown'] },
      { id: 'risk_level', label: 'Overall risk level', type: 'select', options: ['Low — synthetic, stable', 'Medium — needs care', 'High — delicate/unknown', 'Decline — too risky'] },
      { id: 'method_selected', label: 'Method selected', type: 'select', options: ['Hot water extraction', 'Low moisture', 'Dry compound', 'Bonnet', 'Hand clean only', 'Declined'] },
      { id: 'notes', label: 'Risk notes', type: 'textarea' },
    ]
  },
  {
    type: 'consent',
    title: 'Customer Consent Form',
    icon: FileText,
    description: 'Obtain customer acknowledgement of limitations and consent before work begins.',
    fields: [
      { id: 'understand_limitations', label: 'Customer understands cleaning may reveal pre-existing wear, fading, or damage', type: 'checkbox' },
      { id: 'understand_stains', label: 'Customer understands full stain removal is not guaranteed', type: 'checkbox' },
      { id: 'understand_odour', label: 'Customer understands odour treatment is source-dependent', type: 'checkbox' },
      { id: 'understand_fibres', label: 'Customer understands natural fibres carry elevated risk', type: 'checkbox' },
      { id: 'understand_drying', label: 'Customer understands drying times vary by conditions', type: 'checkbox' },
      { id: 'understand_protection', label: 'Customer understands stain protection improves resistance but is not stain-proof', type: 'checkbox' },
      { id: 'disclosed_damage', label: 'Customer has disclosed any known damage or prior cleaning attempts', type: 'checkbox' },
      { id: 'disclosed_pets', label: 'Customer has disclosed pet incidents', type: 'checkbox' },
      { id: 'furniture_agreement', label: 'Furniture movement scope agreed', type: 'text' },
      { id: 'customer_signature', label: 'Customer name (verbal consent)', type: 'text' },
      { id: 'consent_date', label: 'Date', type: 'text' },
    ]
  },
  {
    type: 'aftercare',
    title: 'Aftercare Instructions',
    icon: Droplets,
    description: 'Post-clean guidance for the customer to ensure best results and protect the work.',
    fields: [
      { id: 'drying_estimate', label: 'Estimated drying time', type: 'select', options: ['2-4 hours', '4-6 hours', '6-8 hours', '8-12 hours', 'Overnight'] },
      { id: 'ventilation', label: 'Ventilation instructions given', type: 'checkbox' },
      { id: 'heating_advice', label: 'Heating/airflow advice given', type: 'checkbox' },
      { id: 'furniture_timing', label: 'Furniture replacement timing communicated', type: 'checkbox' },
      { id: 'tabs_placed', label: 'Protective tabs/blocks placed', type: 'checkbox' },
      { id: 'protection_applied', label: 'Stain protection applied', type: 'checkbox' },
      { id: 'protection_areas', label: 'Protection applied to', type: 'text' },
      { id: 'maintenance_advice', label: 'Regular maintenance advice given', type: 'checkbox' },
      { id: 'recurring_discussed', label: 'Recurring maintenance plan discussed', type: 'checkbox' },
      { id: 'next_clean_date', label: 'Suggested next clean date', type: 'text' },
      { id: 'after_photos', label: 'After photos captured', type: 'checkbox' },
      { id: 'notes', label: 'Additional aftercare notes', type: 'textarea' },
    ]
  },
];

export default function Forms() {
  const [activeForm, setActiveForm] = useState(null);
  const [formData, setFormData] = useState({});
  const [jobId, setJobId] = useState('');
  const [savedForms, setSavedForms] = useState([]);
  const [saved, setSaved] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    setSavedForms(getForms());
  }, []);

  const handleFieldChange = (fieldId, value) => {
    setFormData({ ...formData, [fieldId]: value });
  };

  const handleSaveForm = () => {
    saveForm({
      id: generateId(),
      formType: activeForm.type,
      formTitle: activeForm.title,
      jobId,
      data: formData,
    });
    setSavedForms(getForms());
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleExport = () => {
    if (!activeForm) return;
    let text = `FIBRECRAFT CLEANING\n${activeForm.title.toUpperCase()}\n${'='.repeat(40)}\nDate: ${new Date().toLocaleDateString('en-GB')}\nJob ID: ${jobId || 'N/A'}\n\n`;
    activeForm.fields.forEach(f => {
      const val = formData[f.id];
      if (f.type === 'checkbox') {
        text += `${val ? '☑' : '☐'} ${f.label}\n`;
      } else {
        text += `${f.label}: ${val || 'N/A'}\n`;
      }
    });
    const w = window.open('', '_blank');
    w.document.write(`<pre style="font-family:monospace;padding:40px;max-width:600px;margin:0 auto">${text}</pre>`);
    w.print();
  };

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Digital Forms</h2>
            <p>Pre-inspection, risk assessment, consent, and aftercare documentation</p>
          </div>
          <div className="flex gap-md">
            <button className="btn btn-secondary" onClick={() => setShowHistory(!showHistory)}>
              <FileText size={16} /> {showHistory ? 'Back to Forms' : `History (${savedForms.length})`}
            </button>
          </div>
        </div>
      </div>

      <div className="page-body">
        {showHistory ? (
          /* Saved Forms History */
          <div>
            {savedForms.length === 0 ? (
              <div className="empty-state">
                <FileText size={48} />
                <h3>No saved forms</h3>
                <p>Completed forms will appear here</p>
              </div>
            ) : (
              savedForms.map(f => (
                <div key={f.id} className="card mb-md">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-semibold">{f.formTitle}</div>
                      <div className="text-xs text-tertiary">
                        Saved {new Date(f.createdAt).toLocaleDateString('en-GB')}
                        {f.jobId && ` · Job: ${f.jobId}`}
                      </div>
                    </div>
                    <span className="badge badge-success"><CheckCircle2 size={10} /> Complete</span>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : !activeForm ? (
          /* Form Selection */
          <div className="grid-2 gap-lg">
            {FORM_TEMPLATES.map(template => {
              const Icon = template.icon;
              return (
                <div key={template.type} className="service-card" style={{ cursor: 'pointer' }}
                  onClick={() => { setActiveForm(template); setFormData({}); }}>
                  <div className="service-card-icon"><Icon size={24} /></div>
                  <h3>{template.title}</h3>
                  <p>{template.description}</p>
                  <div className="text-xs text-accent mt-md">{template.fields.length} fields →</div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Active Form */
          <div>
            <div className="flex justify-between items-center mb-lg">
              <div>
                <button className="btn btn-ghost btn-sm mb-md" onClick={() => setActiveForm(null)}>← Back to forms</button>
                <h3 className="font-display" style={{ fontSize: '1.3rem' }}>{activeForm.title}</h3>
                <p className="text-sm text-secondary">{activeForm.description}</p>
              </div>
              <div className="flex gap-md">
                <button className="btn btn-secondary" onClick={handleExport}><Download size={16} /> Print</button>
                <button className="btn btn-primary" onClick={handleSaveForm}>
                  {saved ? '✓ Saved' : 'Save Form'}
                </button>
              </div>
            </div>

            <div className="card mb-lg">
              <div className="form-group">
                <label>Link to Job ID (optional)</label>
                <input value={jobId} onChange={e => setJobId(e.target.value)}
                  placeholder="Enter job ID to link this form" />
              </div>
            </div>

            <div className="card">
              {activeForm.fields.map(field => (
                <div key={field.id} className="form-group">
                  {field.type === 'checkbox' ? (
                    <div className="form-check">
                      <input type="checkbox" id={field.id}
                        checked={formData[field.id] || false}
                        onChange={e => handleFieldChange(field.id, e.target.checked)} />
                      <label htmlFor={field.id}>{field.label}</label>
                    </div>
                  ) : field.type === 'select' ? (
                    <>
                      <label>{field.label}</label>
                      <select value={formData[field.id] || ''}
                        onChange={e => handleFieldChange(field.id, e.target.value)}>
                        <option value="">Select...</option>
                        {field.options.map(o => <option key={o}>{o}</option>)}
                      </select>
                    </>
                  ) : field.type === 'textarea' ? (
                    <>
                      <label>{field.label}</label>
                      <textarea value={formData[field.id] || ''}
                        onChange={e => handleFieldChange(field.id, e.target.value)} rows={3} />
                    </>
                  ) : (
                    <>
                      <label>{field.label}</label>
                      <input value={formData[field.id] || ''}
                        onChange={e => handleFieldChange(field.id, e.target.value)} />
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
