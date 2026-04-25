import { useState } from 'react';
import { FileText, Copy, Check, Shield, AlertTriangle, Award, ClipboardList } from 'lucide-react';

const DOCUMENTS = [
  {
    id: 'guarantee',
    title: 'Safe Customer Guarantee',
    icon: Shield,
    category: 'Customer Facing',
    content: `FIBRECRAFT CLEANING — PROCESS GUARANTEE

FibreCraft Cleaning guarantees:

• Careful inspection of all textiles before work begins
• Appropriate fibre-safe method selection based on identified fibre type and condition
• Documented pre-testing where required, including colourfastness assessment
• Transparent communication of limitations, risks, and expected outcomes
• A return visit to review any reasonable concern raised promptly after cleaning

This guarantee does NOT cover:

• Removal of permanent stains, dye loss, bleach marks, or rust
• Reversal of filtration soiling, wear patterns, or pile distortion
• Elimination of odours from subfloor contamination or structural sources
• Restoration of historic chemical damage or sun fading
• Correction of pre-existing textile defects, delamination, or backing failure

This is a process guarantee, not an outcome guarantee. We guarantee careful, documented, fibre-safe work — not impossible results.`
  },
  {
    id: 'disclaimers',
    title: 'Liability Disclaimers',
    icon: AlertTriangle,
    category: 'Legal',
    content: `FIBRECRAFT CLEANING — LIABILITY DISCLAIMERS

The following disclaimers apply to all cleaning services:

1. REVEALED DAMAGE
Cleaning may reveal pre-existing wear, fading, pile distortion, shading, delamination, burns, dye loss, or permanent staining that was previously masked by soil.

2. STAIN REMOVAL LIMITATIONS
Full stain removal is not guaranteed, especially for dyes, bleach, rust, tannin, ink, paint, urine contamination, unknown historic stains, or prior DIY chemical attempts.

3. ODOUR TREATMENT
Odour treatment is source-dependent and may not fully resolve contamination below the carpet, underlay, upholstery filling, subfloor, or structural materials.

4. NATURAL FIBRE RISK
Natural fibres, wool, viscose, silk, jute, sisal, and delicate upholstery carry elevated risks and require additional testing, method restriction, or refusal of service.

5. FURNITURE MOVEMENT
Furniture movement is limited to safe, agreed items only. Heavy, fragile, electronic, antique, or high-value items must be moved by the customer or excluded from scope.

6. DRYING TIMES
Drying times depend on ventilation, humidity, heating, fibre type, soil load, equipment capability, and property conditions.

7. STAIN PROTECTION
Stain protection improves resistance and cleanability but does not make textiles stain-proof.

8. CUSTOMER DISCLOSURE
The customer must disclose prior cleaning attempts, known damage, pet incidents, flooding, infestations, allergies, and any manufacturer care instructions before work begins.`
  },
  {
    id: 'insurance',
    title: 'Insurance Checklist',
    icon: ClipboardList,
    category: 'Compliance',
    content: `FIBRECRAFT CLEANING — INSURANCE REQUIREMENTS

Required insurances before any paid customer work:

☐ PUBLIC LIABILITY INSURANCE
   Standard requirement for any business visiting customer premises.

☐ TREATMENT RISK INSURANCE
   Explicitly covering damage to items being cleaned, including:
   - Shrinkage
   - Colour bleed
   - Fibre damage
   - Chemical burns
   - Treatment-related textile damage
   
   WARNING: Generic public liability alone is NOT sufficient.

☐ EMPLOYERS' LIABILITY INSURANCE (when staff are hired)
   UK legal requirement when employing staff.

IMPORTANT NOTES:
• Professional consultation with a UK insurance broker is mandatory before trading.
• This checklist is operational guidance, not legal or insurance advice.
• Review coverage annually and upon expanding service scope.
• Document all insurance policies, renewal dates, and coverage limits.`
  },
  {
    id: 'ncca',
    title: 'NCCA Certification Roadmap',
    icon: Award,
    category: 'Professional Development',
    content: `FIBRECRAFT CLEANING — NCCA CERTIFICATION ROADMAP

The National Carpet Cleaners Association (NCCA) certification pathway:

CURRENT STATUS: Pre-certification

BEFORE CERTIFICATION:
• Marketing must avoid overstated expert claims
• Limit accepted work to low-risk jobs
• Build practical experience on synthetic carpets
• Document all learning and training activities
• Study NCCA Professional Carpet Cleaning curriculum

CERTIFICATION TARGET:
• NCCA Professional Carpet and Upholstery Cleaning qualification
• This is the first formal capability milestone

AFTER CERTIFICATION — UPDATE:
☐ Website (add NCCA member badge and qualification)
☐ Google Business Profile (update credentials)
☐ Quote templates (add certification reference)
☐ Inspection forms (update qualification line)
☐ Customer documents (reflect qualification accurately)
☐ Marketing materials (add NCCA logo per their guidelines)

ONGOING REQUIREMENTS:
• Maintain membership and CPD requirements
• Attend NCCA events and training days
• Stay current with industry developments
• Network with other NCCA members for advice and referrals`
  },
  {
    id: 'terms',
    title: 'Quote Terms & Conditions',
    icon: FileText,
    category: 'Customer Facing',
    content: `FIBRECRAFT CLEANING — TERMS & CONDITIONS

1. QUOTATION VALIDITY
This quotation is valid for 14 days from the date of issue.

2. SCOPE OF WORK
The quoted price covers the specific rooms, areas, and services listed. Additional work requested on-site will be quoted separately.

3. ACCESS & PARKING
The customer is responsible for providing clear access to all areas to be cleaned and ensuring parking availability within reasonable distance.

4. FURNITURE
Light furniture will be moved where agreed. Heavy, fragile, electronic, antique, or high-value items must be moved by the customer.

5. PRE-INSPECTION
All work begins with a documented pre-inspection. If conditions differ materially from those described at booking, the quote may be adjusted.

6. PROCESS GUARANTEE
FibreCraft Cleaning guarantees careful, fibre-safe processes — not specific outcomes. Results depend on fibre condition, stain age, previous treatments, and contamination level.

7. PAYMENT
Payment is due upon completion unless otherwise agreed. We accept bank transfer, card, and cash.

8. CANCELLATION
24 hours' notice is required for cancellation or rescheduling without charge.

9. COMPLAINTS
Any concerns must be raised within 48 hours of service completion. We will arrange a return visit to assess and address reasonable concerns at no additional charge.

10. DATA PROTECTION
Customer data is stored securely and used only for service delivery, follow-up, and maintenance reminders. We do not share data with third parties.`
  },
];

export default function Documents() {
  const [activeDoc, setActiveDoc] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = (doc) => {
    const w = window.open('', '_blank');
    w.document.write(`<pre style="font-family:monospace;padding:40px;max-width:700px;margin:0 auto;white-space:pre-wrap;line-height:1.6">${doc.content}</pre>`);
    w.print();
  };

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Document Templates</h2>
            <p>Guarantees, disclaimers, compliance documents, and terms</p>
          </div>
        </div>
      </div>

      <div className="page-body">
        {!activeDoc ? (
          <div className="grid-2 gap-lg">
            {DOCUMENTS.map(doc => {
              const Icon = doc.icon;
              return (
                <div key={doc.id} className="service-card" style={{ cursor: 'pointer' }}
                  onClick={() => setActiveDoc(doc)}>
                  <div className="flex justify-between items-center mb-md">
                    <div className="service-card-icon"><Icon size={24} /></div>
                    <span className="badge badge-neutral">{doc.category}</span>
                  </div>
                  <h3>{doc.title}</h3>
                  <p>{doc.content.split('\n').slice(2, 4).join(' ').substring(0, 120)}...</p>
                </div>
              );
            })}
          </div>
        ) : (
          <div>
            <button className="btn btn-ghost btn-sm mb-lg" onClick={() => setActiveDoc(null)}>← Back to documents</button>
            <div className="card">
              <div className="flex justify-between items-center mb-lg">
                <div>
                  <h3 className="font-display" style={{ fontSize: '1.3rem' }}>{activeDoc.title}</h3>
                  <span className="badge badge-neutral mt-sm">{activeDoc.category}</span>
                </div>
                <div className="flex gap-md">
                  <button className="btn btn-secondary btn-sm" onClick={() => handleCopy(activeDoc.content)}>
                    {copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy</>}
                  </button>
                  <button className="btn btn-primary btn-sm" onClick={() => handlePrint(activeDoc)}>
                    <FileText size={14} /> Print
                  </button>
                </div>
              </div>
              <pre style={{
                whiteSpace: 'pre-wrap',
                fontFamily: 'var(--font-body)',
                fontSize: '0.9rem',
                lineHeight: 1.7,
                color: 'var(--text-secondary)',
                padding: 'var(--space-lg)',
                background: 'var(--bg-tertiary)',
                borderRadius: 'var(--radius-md)',
              }}>
                {activeDoc.content}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
