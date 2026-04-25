import { useState, useEffect } from 'react';
import { getCustomers, saveCustomer, deleteCustomer, getJobs, generateId } from '../store/dataStore';
import { Plus, Search, User, MapPin, Phone, Mail, PawPrint, Calendar, Repeat, X, Edit3, Trash2, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';

export default function CustomerCRM() {
  const [customers, setCustomers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [expandedId, setExpandedId] = useState(null);
  const [editCustomer, setEditCustomer] = useState(null);
  const [filter, setFilter] = useState('all');

  const [form, setForm] = useState({
    name: '', phone: '', email: '', postcode: '', address: '',
    propertyType: 'House', fibreTypes: '', hasPets: false, petDetails: '',
    accessNotes: '', riskNotes: '', recurringPlan: false, recurringFrequency: 'bi-monthly',
    nextServiceDate: '',
  });

  useEffect(() => {
    setCustomers(getCustomers());
    setJobs(getJobs());
  }, []);

  const filtered = customers.filter(c => {
    const matchSearch = !search || c.name?.toLowerCase().includes(search.toLowerCase()) ||
      c.postcode?.toLowerCase().includes(search.toLowerCase()) ||
      c.email?.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' ||
      (filter === 'recurring' && c.recurringPlan) ||
      (filter === 'pets' && c.hasPets) ||
      (filter === 'risk' && c.riskNotes);
    return matchSearch && matchFilter;
  });

  const handleSave = () => {
    const customer = editCustomer
      ? { ...editCustomer, ...form }
      : { ...form, id: generateId() };
    saveCustomer(customer);
    setCustomers(getCustomers());
    setShowNew(false);
    setEditCustomer(null);
    resetForm();
  };

  const handleEdit = (customer) => {
    setForm({ ...customer });
    setEditCustomer(customer);
    setShowNew(true);
  };

  const handleDelete = (id) => {
    if (confirm('Delete this customer?')) {
      deleteCustomer(id);
      setCustomers(getCustomers());
    }
  };

  const resetForm = () => {
    setForm({
      name: '', phone: '', email: '', postcode: '', address: '',
      propertyType: 'House', fibreTypes: '', hasPets: false, petDetails: '',
      accessNotes: '', riskNotes: '', recurringPlan: false, recurringFrequency: 'bi-monthly',
      nextServiceDate: '',
    });
  };

  const getCustomerJobs = (customerId) => jobs.filter(j => j.customerId === customerId);
  const getCustomerValue = (customerId) => {
    return getCustomerJobs(customerId)
      .filter(j => j.status === 'completed')
      .reduce((s, j) => s + (j.actualValue || j.quoteValue || 0), 0);
  };

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Customer CRM</h2>
            <p>{customers.length} customers · {customers.filter(c => c.recurringPlan).length} recurring plans</p>
          </div>
          <button className="btn btn-primary" onClick={() => { resetForm(); setEditCustomer(null); setShowNew(true); }}>
            <Plus size={16} /> Add Customer
          </button>
        </div>
      </div>

      <div className="page-body">
        {/* Search and Filter */}
        <div className="flex gap-md mb-lg">
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search by name, postcode, or email..."
              style={{ paddingLeft: 40 }} />
          </div>
          <select value={filter} onChange={e => setFilter(e.target.value)} style={{ width: 180 }}>
            <option value="all">All Customers</option>
            <option value="recurring">Recurring Plans</option>
            <option value="pets">Pet Owners</option>
            <option value="risk">Risk Flagged</option>
          </select>
        </div>

        {/* Customer List */}
        {filtered.length === 0 ? (
          <div className="empty-state">
            <User size={48} />
            <h3>No customers yet</h3>
            <p>Add your first customer to start building your CRM</p>
            <button className="btn btn-primary" onClick={() => setShowNew(true)}>
              <Plus size={16} /> Add Customer
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-sm">
            {filtered.map(c => (
              <div key={c.id} className="card" style={{ cursor: 'pointer' }}>
                <div className="flex justify-between items-center" onClick={() => setExpandedId(expandedId === c.id ? null : c.id)}>
                  <div className="flex items-center gap-lg">
                    <div style={{
                      width: 44, height: 44, borderRadius: 'var(--radius-md)',
                      background: 'var(--accent-dim)', display: 'flex', alignItems: 'center',
                      justifyContent: 'center', color: 'var(--accent-primary)', fontWeight: 700,
                      fontFamily: 'var(--font-display)', fontSize: '1rem'
                    }}>
                      {c.name?.charAt(0)?.toUpperCase() || '?'}
                    </div>
                    <div>
                      <div className="font-semibold">{c.name}</div>
                      <div className="flex items-center gap-md text-xs text-tertiary">
                        {c.postcode && <><MapPin size={12} /> {c.postcode}</>}
                        {c.phone && <><Phone size={12} /> {c.phone}</>}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-md">
                    {c.recurringPlan && <span className="badge badge-accent"><Repeat size={10} /> Recurring</span>}
                    {c.hasPets && <span className="badge badge-warning"><PawPrint size={10} /> Pets</span>}
                    {c.riskNotes && <span className="badge badge-danger">Risk</span>}
                    <span className="text-accent font-display font-bold">£{getCustomerValue(c.id)}</span>
                    {expandedId === c.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </div>

                {expandedId === c.id && (
                  <div className="mt-lg animate-slide-up" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 'var(--space-lg)' }}>
                    <div className="grid-3 gap-md mb-lg">
                      <div>
                        <div className="text-xs text-tertiary mb-sm">CONTACT</div>
                        {c.email && <div className="text-sm flex items-center gap-sm"><Mail size={14} /> {c.email}</div>}
                        {c.phone && <div className="text-sm flex items-center gap-sm mt-sm"><Phone size={14} /> {c.phone}</div>}
                        {c.address && <div className="text-sm flex items-center gap-sm mt-sm"><MapPin size={14} /> {c.address}</div>}
                      </div>
                      <div>
                        <div className="text-xs text-tertiary mb-sm">PROPERTY</div>
                        <div className="text-sm">Type: {c.propertyType || 'Not set'}</div>
                        <div className="text-sm mt-sm">Fibres: {c.fibreTypes || 'Not recorded'}</div>
                        {c.hasPets && <div className="text-sm mt-sm">Pets: {c.petDetails || 'Yes'}</div>}
                      </div>
                      <div>
                        <div className="text-xs text-tertiary mb-sm">MAINTENANCE</div>
                        <div className="text-sm">{c.recurringPlan ? `${c.recurringFrequency} plan active` : 'No recurring plan'}</div>
                        {c.nextServiceDate && <div className="text-sm mt-sm">Next: {new Date(c.nextServiceDate).toLocaleDateString('en-GB')}</div>}
                      </div>
                    </div>
                    {c.accessNotes && (
                      <div className="mb-md">
                        <div className="text-xs text-tertiary mb-sm">ACCESS NOTES</div>
                        <div className="text-sm">{c.accessNotes}</div>
                      </div>
                    )}
                    {c.riskNotes && (
                      <div className="mb-md" style={{ padding: 12, background: 'var(--danger-dim)', borderRadius: 'var(--radius-sm)' }}>
                        <div className="text-xs font-bold mb-sm" style={{ color: 'var(--danger)' }}>RISK NOTES</div>
                        <div className="text-sm">{c.riskNotes}</div>
                      </div>
                    )}
                    <div className="flex gap-md mt-md">
                      <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(c)}><Edit3 size={14} /> Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)}><Trash2 size={14} /> Delete</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* New/Edit Customer Modal */}
      {showNew && (
        <div className="modal-overlay" onClick={() => { setShowNew(false); setEditCustomer(null); }}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editCustomer ? 'Edit Customer' : 'New Customer'}</h3>
              <button className="btn-icon btn-ghost" onClick={() => { setShowNew(false); setEditCustomer(null); }}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Postcode</label>
                  <input value={form.postcode} onChange={e => setForm({ ...form, postcode: e.target.value })} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Phone</label>
                  <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label>Address</label>
                <input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Property Type</label>
                  <select value={form.propertyType} onChange={e => setForm({ ...form, propertyType: e.target.value })}>
                    <option>House</option><option>Flat</option><option>Bungalow</option>
                    <option>Rental Property</option><option>HMO</option><option>Commercial</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Fibre Types</label>
                  <input value={form.fibreTypes} onChange={e => setForm({ ...form, fibreTypes: e.target.value })}
                    placeholder="e.g. Nylon living room, wool bedroom" />
                </div>
              </div>
              <div className="flex gap-lg mb-lg">
                <div className="form-check">
                  <input type="checkbox" id="pets" checked={form.hasPets}
                    onChange={e => setForm({ ...form, hasPets: e.target.checked })} />
                  <label htmlFor="pets">Has Pets</label>
                </div>
                <div className="form-check">
                  <input type="checkbox" id="recurring" checked={form.recurringPlan}
                    onChange={e => setForm({ ...form, recurringPlan: e.target.checked })} />
                  <label htmlFor="recurring">Recurring Plan</label>
                </div>
              </div>
              {form.hasPets && (
                <div className="form-group">
                  <label>Pet Details</label>
                  <input value={form.petDetails} onChange={e => setForm({ ...form, petDetails: e.target.value })}
                    placeholder="e.g. 2 dogs, cat in bedroom" />
                </div>
              )}
              {form.recurringPlan && (
                <div className="form-row">
                  <div className="form-group">
                    <label>Frequency</label>
                    <select value={form.recurringFrequency} onChange={e => setForm({ ...form, recurringFrequency: e.target.value })}>
                      <option value="bi-monthly">Bi-Monthly (Every 2 months)</option>
                      <option value="quarterly">Quarterly</option>
                      <option value="6-monthly">6-Monthly</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Next Service Date</label>
                    <input type="date" value={form.nextServiceDate}
                      onChange={e => setForm({ ...form, nextServiceDate: e.target.value })} />
                  </div>
                </div>
              )}
              <div className="form-group">
                <label>Access Notes</label>
                <textarea value={form.accessNotes} onChange={e => setForm({ ...form, accessNotes: e.target.value })}
                  placeholder="Parking, key access, side gate, etc." rows={2} />
              </div>
              <div className="form-group">
                <label>Risk Notes</label>
                <textarea value={form.riskNotes} onChange={e => setForm({ ...form, riskNotes: e.target.value })}
                  placeholder="Fibre concerns, previous issues, complaint history..." rows={2} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => { setShowNew(false); setEditCustomer(null); }}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>{editCustomer ? 'Update' : 'Create'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
