import { useState } from 'react';
import { saveQuote, saveCustomer, generateId } from '../store/dataStore';
import { Calculator, Plus, Minus, ShieldCheck, Wind, Sparkles, Download, Save, Trash2, AlertTriangle } from 'lucide-react';

const ROOM_TYPES = ['Living Room', 'Bedroom', 'Dining Room', 'Hallway', 'Study', 'Other'];
const FIBRE_TYPES = ['Synthetic (Polypropylene)', 'Nylon', 'Polyester', 'Wool', 'Wool Blend', 'Viscose', 'Silk', 'Sisal/Jute', 'Unknown'];
const HIGH_RISK_FIBRES = ['Wool', 'Wool Blend', 'Viscose', 'Silk', 'Sisal/Jute', 'Unknown'];

export default function QuoteBuilder() {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [postcode, setPostcode] = useState('');
  const [rooms, setRooms] = useState([]);
  const [stairs, setStairs] = useState(false);
  const [stairsPrice, setStairsPrice] = useState(85);
  const [notes, setNotes] = useState('');
  const [saved, setSaved] = useState(false);

  const addRoom = () => {
    setRooms([...rooms, {
      id: generateId(),
      type: 'Living Room',
      fibre: 'Synthetic (Polypropylene)',
      size: 'standard',
      price: 60,
      stainProtection: false,
      stainProtectionPrice: 20,
      deodorising: false,
      deodorisingPrice: 15,
    }]);
  };

  const updateRoom = (id, updates) => {
    setRooms(rooms.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const removeRoom = (id) => {
    setRooms(rooms.filter(r => r.id !== id));
  };

  const totalRooms = rooms.reduce((sum, r) => sum + r.price, 0);
  const totalStainProtection = rooms.filter(r => r.stainProtection).reduce((sum, r) => sum + r.stainProtectionPrice, 0);
  const totalDeodorising = rooms.filter(r => r.deodorising).reduce((sum, r) => sum + r.deodorisingPrice, 0);
  const totalStairs = stairs ? stairsPrice : 0;
  const grandTotal = totalRooms + totalStainProtection + totalDeodorising + totalStairs;

  const hasRiskFibres = rooms.some(r => HIGH_RISK_FIBRES.includes(r.fibre));

  const handleSave = () => {
    const quoteId = generateId();
    const customerId = generateId();

    if (customerName) {
      saveCustomer({
        id: customerId,
        name: customerName,
        phone: customerPhone,
        email: customerEmail,
        postcode,
        hasPets: false,
        recurringPlan: false,
        riskNotes: hasRiskFibres ? 'High-risk fibres detected' : '',
      });
    }

    saveQuote({
      id: quoteId,
      customerId: customerName ? customerId : null,
      customerName,
      postcode,
      lineItems: {
        rooms: rooms.map(r => ({
          type: r.type,
          fibre: r.fibre,
          price: r.price,
          stainProtection: r.stainProtection ? r.stainProtectionPrice : 0,
          deodorising: r.deodorising ? r.deodorisingPrice : 0,
        })),
        stairs: stairs ? stairsPrice : 0,
      },
      total: grandTotal,
      status: 'draft',
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handlePrint = () => {
    const printContent = `
FIBRECRAFT CLEANING — QUOTATION
================================
Date: ${new Date().toLocaleDateString('en-GB')}

Customer: ${customerName || 'N/A'}
Phone: ${customerPhone || 'N/A'}
Email: ${customerEmail || 'N/A'}
Postcode: ${postcode || 'N/A'}

SERVICES:
${rooms.map((r, i) => `  ${i + 1}. ${r.type} (${r.fibre}) — £${r.price}
     ${r.stainProtection ? `Stain Protection — £${r.stainProtectionPrice}` : ''}
     ${r.deodorising ? `Deodorising — £${r.deodorisingPrice}` : ''}`).join('\n')}
${stairs ? `  Stairs & Landing — £${stairsPrice}` : ''}

TOTAL: £${grandTotal}
================================
This quote is valid for 14 days.
Process guarantee: FibreCraft Cleaning guarantees careful inspection,
fibre-safe method selection, documented pre-testing, and transparent
communication of limitations.
    `;
    const w = window.open('', '_blank');
    w.document.write(`<pre style="font-family:monospace;padding:40px;max-width:600px;margin:0 auto">${printContent}</pre>`);
    w.print();
  };

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Quote Builder</h2>
            <p>Build accurate quotes using FibreCraft's approved pricing menu</p>
          </div>
          <div className="flex gap-md">
            <button className="btn btn-secondary" onClick={handlePrint}><Download size={16} /> Print</button>
            <button className="btn btn-primary" onClick={handleSave}><Save size={16} /> {saved ? 'Saved ✓' : 'Save Quote'}</button>
          </div>
        </div>
      </div>

      <div className="page-body">
        <div className="grid-2 gap-xl">
          {/* Left: Quote Configuration */}
          <div>
            {/* Customer Info */}
            <div className="card mb-lg">
              <div className="card-title mb-md">Customer Details</div>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="e.g. Jane Smith" />
                </div>
                <div className="form-group">
                  <label>Postcode</label>
                  <input value={postcode} onChange={e => setPostcode(e.target.value)} placeholder="e.g. SW1A 1AA" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Phone</label>
                  <input value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} placeholder="07..." />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" value={customerEmail} onChange={e => setCustomerEmail(e.target.value)} placeholder="email@example.com" />
                </div>
              </div>
            </div>

            {/* Rooms */}
            <div className="card mb-lg">
              <div className="flex justify-between items-center mb-md">
                <div className="card-title">Rooms</div>
                <button className="btn btn-primary btn-sm" onClick={addRoom}><Plus size={14} /> Add Room</button>
              </div>

              {rooms.length === 0 && (
                <div className="empty-state" style={{ padding: '24px' }}>
                  <Calculator size={32} />
                  <p className="text-sm text-tertiary">Add rooms to start building the quote</p>
                </div>
              )}

              {rooms.map((room, idx) => (
                <div key={room.id} className="card mb-md" style={{ background: 'var(--bg-tertiary)' }}>
                  <div className="flex justify-between items-center mb-md">
                    <span className="badge badge-accent">Room {idx + 1}</span>
                    <button className="btn-icon btn-ghost" onClick={() => removeRoom(room.id)}><Trash2 size={14} /></button>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Room Type</label>
                      <select value={room.type} onChange={e => updateRoom(room.id, { type: e.target.value })}>
                        {ROOM_TYPES.map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Fibre Type</label>
                      <select value={room.fibre} onChange={e => updateRoom(room.id, { fibre: e.target.value })}>
                        {FIBRE_TYPES.map(t => <option key={t}>{t}</option>)}
                      </select>
                      {HIGH_RISK_FIBRES.includes(room.fibre) && (
                        <div className="form-help" style={{ color: 'var(--warning)' }}>
                          <AlertTriangle size={12} style={{ display: 'inline', verticalAlign: 'middle' }} /> High-risk fibre — assess carefully
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Room Clean Price (£50–£75)</label>
                    <input type="range" min="50" max="75" value={room.price}
                      onChange={e => updateRoom(room.id, { price: parseInt(e.target.value) })}
                      style={{ accentColor: 'var(--accent-primary)' }} />
                    <div className="flex justify-between text-xs text-tertiary">
                      <span>£50</span>
                      <span className="font-bold text-accent">£{room.price}</span>
                      <span>£75</span>
                    </div>
                  </div>

                  <div className="flex gap-lg mt-md">
                    <div className="form-check">
                      <input type="checkbox" id={`sp-${room.id}`} checked={room.stainProtection}
                        onChange={e => updateRoom(room.id, { stainProtection: e.target.checked })} />
                      <label htmlFor={`sp-${room.id}`}>
                        <ShieldCheck size={14} style={{ display: 'inline', verticalAlign: 'middle', color: 'var(--accent-primary)' }} /> Stain Protection
                        <span className="text-xs text-tertiary"> (£{room.stainProtectionPrice})</span>
                      </label>
                    </div>
                    <div className="form-check">
                      <input type="checkbox" id={`deo-${room.id}`} checked={room.deodorising}
                        onChange={e => updateRoom(room.id, { deodorising: e.target.checked })} />
                      <label htmlFor={`deo-${room.id}`}>
                        <Wind size={14} style={{ display: 'inline', verticalAlign: 'middle', color: 'var(--accent-primary)' }} /> Deodorising
                        <span className="text-xs text-tertiary"> (£{room.deodorisingPrice})</span>
                      </label>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Stairs */}
            <div className="card mb-lg">
              <div className="flex items-center gap-md mb-md">
                <div className="form-check">
                  <input type="checkbox" id="stairs-toggle" checked={stairs} onChange={e => setStairs(e.target.checked)} />
                  <label htmlFor="stairs-toggle" className="card-title" style={{ margin: 0, textTransform: 'none', letterSpacing: 0, fontSize: '1rem' }}>Stairs & Landing</label>
                </div>
              </div>
              {stairs && (
                <div className="form-group">
                  <label>Stairs Price (£75–£95)</label>
                  <input type="range" min="75" max="95" value={stairsPrice}
                    onChange={e => setStairsPrice(parseInt(e.target.value))}
                    style={{ accentColor: 'var(--accent-primary)' }} />
                  <div className="flex justify-between text-xs text-tertiary">
                    <span>£75</span>
                    <span className="font-bold text-accent">£{stairsPrice}</span>
                    <span>£95</span>
                  </div>
                </div>
              )}
            </div>

            {/* Notes */}
            <div className="card">
              <div className="card-title mb-md">Notes</div>
              <textarea value={notes} onChange={e => setNotes(e.target.value)}
                placeholder="Access notes, special instructions, risk observations..." rows={3} />
            </div>
          </div>

          {/* Right: Quote Summary */}
          <div>
            <div className="card-accent" style={{ position: 'sticky', top: '88px' }}>
              <div className="flex items-center gap-md mb-lg">
                <Sparkles size={20} style={{ color: 'var(--accent-primary)' }} />
                <div className="card-title" style={{ fontSize: '1.2rem' }}>Quote Summary</div>
              </div>

              {rooms.length > 0 && (
                <div className="mb-lg">
                  {rooms.map((r, i) => (
                    <div key={r.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                      <div className="flex justify-between">
                        <span className="text-sm">{r.type} ({r.fibre.split(' ')[0]})</span>
                        <span className="text-sm font-bold">£{r.price}</span>
                      </div>
                      {r.stainProtection && (
                        <div className="flex justify-between text-xs text-secondary" style={{ paddingLeft: 16, marginTop: 2 }}>
                          <span>+ Stain Protection</span>
                          <span>£{r.stainProtectionPrice}</span>
                        </div>
                      )}
                      {r.deodorising && (
                        <div className="flex justify-between text-xs text-secondary" style={{ paddingLeft: 16, marginTop: 2 }}>
                          <span>+ Deodorising</span>
                          <span>£{r.deodorisingPrice}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {stairs && (
                <div className="flex justify-between" style={{ padding: '10px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span className="text-sm">Stairs & Landing</span>
                  <span className="text-sm font-bold">£{stairsPrice}</span>
                </div>
              )}

              <div className="flex justify-between items-center mt-lg" style={{ padding: '16px 0', borderTop: '2px solid var(--border-accent)' }}>
                <div>
                  <div className="text-xs text-secondary">TOTAL QUOTE</div>
                  <div className="font-display font-bold" style={{ fontSize: '2.2rem', color: 'var(--accent-primary)' }}>
                    £{grandTotal}
                  </div>
                </div>
                <div className={`badge ${grandTotal >= 115 ? 'badge-success' : grandTotal > 0 ? 'badge-warning' : 'badge-neutral'}`}>
                  {grandTotal >= 115 ? '✓ Above target' : grandTotal > 0 ? 'Below £115 target' : 'Add services'}
                </div>
              </div>

              {/* Risk warnings */}
              {hasRiskFibres && (
                <div className="mt-lg" style={{ padding: '12px', background: 'var(--warning-dim)', border: '1px solid rgba(245, 158, 11, 0.2)', borderRadius: 'var(--radius-md)' }}>
                  <div className="flex items-center gap-sm" style={{ color: 'var(--warning)' }}>
                    <AlertTriangle size={16} />
                    <span className="text-sm font-semibold">High-Risk Fibres Detected</span>
                  </div>
                  <p className="text-xs text-secondary mt-sm">
                    Ensure fibre identification and colourfastness testing before proceeding. Consider declining if untrained or uninsured for this fibre type.
                  </p>
                </div>
              )}

              {/* Process Guarantee */}
              <div className="mt-lg" style={{ padding: '12px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                <div className="text-xs font-semibold text-secondary mb-sm">PROCESS GUARANTEE</div>
                <p className="text-xs text-tertiary" style={{ lineHeight: 1.5 }}>
                  FibreCraft Cleaning guarantees careful inspection, appropriate fibre-safe method selection, documented pre-testing where required, and transparent communication of limitations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
