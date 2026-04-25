/* ================================================================
   FibreCraft Cleaning — Data Store (localStorage)
   ================================================================ */

const STORE_PREFIX = 'fibrecraft_';

// Default data structures
const defaults = {
  customers: [],
  jobs: [],
  quotes: [],
  forms: [],
  launchPlan: [
    { id: 'lp-1', days: 'Days 1–2', title: 'Define Service Boundaries', description: 'Accept only low-risk synthetic carpets and simple upholstery until insurance, training, and equipment improve. Write the no-go list for wool, viscose, silk, sisal, jute, high-value rugs, unknown delicate upholstery, severe urine saturation, and complex stain restoration.', status: 'not-started', notes: '' },
    { id: 'lp-2', days: 'Days 3–4', title: 'Obtain Insurance', description: 'Get professional insurance consultation and arrange Public Liability Insurance plus explicit Treatment Risk Insurance before paid work.', status: 'not-started', notes: '' },
    { id: 'lp-3', days: 'Days 5–6', title: 'Build Quote Architecture', description: 'Set up approved pricing: £50–£75 single room, £75–£95 stairs/landing, £15–£30 stain protection, £10–£20 deodorising, £115 avg job target.', status: 'not-started', notes: '' },
    { id: 'lp-4', days: 'Days 7–8', title: 'Create Digital Forms', description: 'Pre-inspection checklist, fibre/risk questionnaire, photo upload form, customer consent, aftercare instructions, limitation acknowledgements, and recurring maintenance follow-up sequence.', status: 'not-started', notes: '' },
    { id: 'lp-5', days: 'Days 9–10', title: 'Set Up Google Business Profile', description: 'Service areas, opening hours, service descriptions, before/after photo policy, booking link, messaging, and review request workflow.', status: 'not-started', notes: '' },
    { id: 'lp-6', days: 'Days 11–12', title: 'Create Landing Pages', description: 'Postcode-focused website landing pages for carpet cleaning, stairs/landing, upholstery, stain protection, deodorising, and recurring maintenance.', status: 'not-started', notes: '' },
    { id: 'lp-7', days: 'Days 13–14', title: 'Deploy Chatbot', description: 'Deploy lead-capture chatbot for structured intake: photos, postcode, rooms, fibres, stains, pets, access, and preferred booking window.', status: 'not-started', notes: '' },
    { id: 'lp-8', days: 'Days 15–16', title: 'Configure Missed-Call Workflow', description: 'Set up voice AI booking process or strict voicemail-to-CRM callback process.', status: 'not-started', notes: '' },
    { id: 'lp-9', days: 'Days 17–18', title: 'Convert Warm Leads', description: 'Prioritise easy-access local jobs, low-risk fibres, and customers likely to provide reviews and referrals.', status: 'not-started', notes: '' },
    { id: 'lp-10', days: 'Days 19–20', title: 'Execute Pilot Jobs', description: 'Use the SOP. Photograph before/after, document limitations, avoid risky claims, and request reviews immediately after successful completion.', status: 'not-started', notes: '' },
    { id: 'lp-11', days: 'Days 21–22', title: 'Analyse Pilot Economics', description: 'Review actual job duration, travel time, setup time, drying issues, add-on acceptance, customer objections, and whether the £115 average job value is achievable.', status: 'not-started', notes: '' },
    { id: 'lp-12', days: 'Days 23–24', title: 'Tighten Upsell Script', description: 'Every suitable job gets stain protection/deodorising recommendation within approved prices, plus a bi-monthly maintenance prompt.', status: 'not-started', notes: '' },
    { id: 'lp-13', days: 'Days 25–26', title: 'Build Neighbourhood Routing', description: 'Contact warm leads, local groups, landlords, letting agents, pet owners, and prior customers within postcode clusters to create route-density days.', status: 'not-started', notes: '' },
    { id: 'lp-14', days: 'Days 27–28', title: 'Publish Review-Backed Content', description: 'Google Business Profile posts and local website updates showing process, inspection discipline, and aftercare.', status: 'not-started', notes: '' },
    { id: 'lp-15', days: 'Days 29–30', title: 'Decision Point', description: 'Decide whether to continue, pause, or invest based on metrics: insurance, safe jobs completed, review count, average job value, add-on conversion, complaint rate, and cash for equipment upgrade.', status: 'not-started', notes: '' },
  ],
  equipmentStages: [
    { id: 0, title: 'Current Equipment Only', description: 'Use consumer spot washer, steam cleaner, wet/dry vac, and hand tools only for limited, low-risk, small-scope jobs.', status: 'active', items: ['Consumer spot washer', 'Steam cleaner', 'Wet/dry vac', 'Hand tools'], notes: '' },
    { id: 1, title: 'Measurement & Protection Basics', description: 'Low-cost professional essentials before major hardware.', status: 'not-started', items: ['Moisture awareness process', 'Measuring jugs', 'Labelled chemical bottles', 'PPE', 'Corner guards', 'Shoe covers', 'Towels', 'Furniture tabs/blocks', 'Spotting kit', 'Job documentation templates'], notes: '' },
    { id: 2, title: 'Dry Soil Removal Upgrade', description: 'Stronger vacuuming and agitation process to improve every result and reduce chemical dependency.', status: 'not-started', items: ['Commercial upright vacuum', 'Pre-spray agitation brush', 'Carpet rake'], notes: '' },
    { id: 3, title: 'Commercial Portable Extractor', description: 'First major ROI hardware target — proper commercial-grade hot water extraction machine.', status: 'not-started', items: ['Commercial HWE machine', 'Carpet wand', 'Solution hose set', 'Vacuum hose'], notes: '' },
    { id: 4, title: 'Air Movers & Drying Control', description: 'Reduce drying risk, improve customer experience, lower odour/browning/wick-back incidents.', status: 'not-started', items: ['Air movers (2–3)', 'Hygrometer', 'Dehumidifier (optional)'], notes: '' },
    { id: 5, title: 'Upholstery-Specific Tooling', description: 'Professional upholstery hand tools and delicate-fabric workflow — only after training and Treatment Risk cover.', status: 'not-started', items: ['Upholstery hand tool', 'Detail wand', 'Soft bristle brush set', 'Micro-fibre cloths'], notes: '' },
    { id: 6, title: 'Vehicle Systemisation', description: 'Upgrade vehicle storage, waterproof containment, chemical segregation, load discipline. Van only when volume justifies it.', status: 'not-started', items: ['Vehicle storage system', 'Waterproof containment', 'Chemical segregation', 'Shelving/racking'], notes: '' },
    { id: 7, title: 'Advanced Specialist Capability', description: 'Higher-risk rug, wool, delicate upholstery, advanced stain, or commercial maintenance work — after NCCA training, insurance maturity, and consistent cash flow.', status: 'not-started', items: ['Specialist rug tools', 'Wool-safe chemistry set', 'Advanced spotting kit', 'Commercial contract setup'], notes: '' },
  ],
  settings: {
    businessName: 'FibreCraft Cleaning',
    avgJobTarget: 115,
    launchStartDate: null,
  }
};

// Generate IDs
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

// Core CRUD
function getStore(key) {
  try {
    const raw = localStorage.getItem(STORE_PREFIX + key);
    if (raw) return JSON.parse(raw);
    return defaults[key] !== undefined ? JSON.parse(JSON.stringify(defaults[key])) : null;
  } catch {
    return defaults[key] !== undefined ? JSON.parse(JSON.stringify(defaults[key])) : null;
  }
}

function setStore(key, value) {
  localStorage.setItem(STORE_PREFIX + key, JSON.stringify(value));
}

// --- Customers ---
export function getCustomers() { return getStore('customers'); }
export function getCustomer(id) { return getCustomers().find(c => c.id === id); }
export function saveCustomer(customer) {
  const customers = getCustomers();
  const idx = customers.findIndex(c => c.id === customer.id);
  if (idx >= 0) customers[idx] = customer;
  else customers.push({ ...customer, id: customer.id || generateId(), createdAt: new Date().toISOString() });
  setStore('customers', customers);
  return customer;
}
export function deleteCustomer(id) {
  setStore('customers', getCustomers().filter(c => c.id !== id));
}

// --- Jobs ---
export function getJobs() { return getStore('jobs'); }
export function getJob(id) { return getJobs().find(j => j.id === id); }
export function saveJob(job) {
  const jobs = getJobs();
  const idx = jobs.findIndex(j => j.id === job.id);
  if (idx >= 0) jobs[idx] = job;
  else jobs.push({ ...job, id: job.id || generateId(), createdAt: new Date().toISOString() });
  setStore('jobs', jobs);
  return job;
}
export function deleteJob(id) {
  setStore('jobs', getJobs().filter(j => j.id !== id));
}

// --- Quotes ---
export function getQuotes() { return getStore('quotes'); }
export function getQuote(id) { return getQuotes().find(q => q.id === id); }
export function saveQuote(quote) {
  const quotes = getQuotes();
  const idx = quotes.findIndex(q => q.id === quote.id);
  if (idx >= 0) quotes[idx] = quote;
  else quotes.push({ ...quote, id: quote.id || generateId(), createdAt: new Date().toISOString() });
  setStore('quotes', quotes);
  return quote;
}

// --- Forms ---
export function getForms() { return getStore('forms'); }
export function saveForm(form) {
  const forms = getForms();
  const idx = forms.findIndex(f => f.id === form.id);
  if (idx >= 0) forms[idx] = form;
  else forms.push({ ...form, id: form.id || generateId(), createdAt: new Date().toISOString() });
  setStore('forms', forms);
  return form;
}

// --- Launch Plan ---
export function getLaunchPlan() { return getStore('launchPlan'); }
export function updateLaunchItem(id, updates) {
  const plan = getLaunchPlan();
  const idx = plan.findIndex(p => p.id === id);
  if (idx >= 0) {
    plan[idx] = { ...plan[idx], ...updates };
    setStore('launchPlan', plan);
  }
  return plan;
}

// --- Equipment ---
export function getEquipmentStages() { return getStore('equipmentStages'); }
export function updateEquipmentStage(id, updates) {
  const stages = getEquipmentStages();
  const idx = stages.findIndex(s => s.id === id);
  if (idx >= 0) {
    stages[idx] = { ...stages[idx], ...updates };
    setStore('equipmentStages', stages);
  }
  return stages;
}

// --- Settings ---
export function getSettings() { return getStore('settings'); }
export function updateSettings(updates) {
  const settings = getSettings();
  setStore('settings', { ...settings, ...updates });
}

// --- Analytics Helpers ---
export function getAnalytics() {
  const jobs = getJobs();
  const customers = getCustomers();
  const completedJobs = jobs.filter(j => j.status === 'completed');

  const totalRevenue = completedJobs.reduce((sum, j) => sum + (j.actualValue || j.quoteValue || 0), 0);
  const avgJobValue = completedJobs.length > 0 ? totalRevenue / completedJobs.length : 0;
  const stainProtectionJobs = completedJobs.filter(j => j.stainProtection);
  const deodorisingJobs = completedJobs.filter(j => j.deodorising);
  const stainProtectionRate = completedJobs.length > 0 ? (stainProtectionJobs.length / completedJobs.length) * 100 : 0;
  const deodorisingRate = completedJobs.length > 0 ? (deodorisingJobs.length / completedJobs.length) * 100 : 0;
  const recurringCustomers = customers.filter(c => c.recurringPlan);
  const totalCustomers = customers.length;
  const thisWeekJobs = jobs.filter(j => {
    const d = new Date(j.scheduledDate);
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay());
    return d >= weekStart;
  });

  const thisMonthRevenue = completedJobs.filter(j => {
    const d = new Date(j.completedAt || j.createdAt);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).reduce((sum, j) => sum + (j.actualValue || j.quoteValue || 0), 0);

  // Revenue by service type
  const revenueByType = {};
  completedJobs.forEach(j => {
    const type = j.serviceType || 'General';
    revenueByType[type] = (revenueByType[type] || 0) + (j.actualValue || j.quoteValue || 0);
  });

  // Jobs by postcode
  const jobsByPostcode = {};
  jobs.forEach(j => {
    const pc = j.postcode || 'Unknown';
    const prefix = pc.split(' ')[0];
    jobsByPostcode[prefix] = (jobsByPostcode[prefix] || 0) + 1;
  });

  return {
    totalRevenue,
    avgJobValue,
    stainProtectionRate,
    deodorisingRate,
    recurringCustomers: recurringCustomers.length,
    totalCustomers,
    completedJobsCount: completedJobs.length,
    totalJobsCount: jobs.length,
    thisWeekJobs: thisWeekJobs.length,
    thisMonthRevenue,
    revenueByType,
    jobsByPostcode,
  };
}

// --- Export ---
export function exportData(format = 'json') {
  const data = {
    customers: getCustomers(),
    jobs: getJobs(),
    quotes: getQuotes(),
    forms: getForms(),
    launchPlan: getLaunchPlan(),
    equipmentStages: getEquipmentStages(),
    settings: getSettings(),
    exportedAt: new Date().toISOString(),
  };

  if (format === 'json') {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    downloadBlob(blob, `fibrecraft-export-${dateStamp()}.json`);
  } else if (format === 'csv') {
    // Export each collection as separate CSV
    exportCSV('customers', data.customers);
    exportCSV('jobs', data.jobs);
    exportCSV('quotes', data.quotes);
  }
}

export function importData(jsonString) {
  try {
    const data = JSON.parse(jsonString);
    if (data.customers) setStore('customers', data.customers);
    if (data.jobs) setStore('jobs', data.jobs);
    if (data.quotes) setStore('quotes', data.quotes);
    if (data.forms) setStore('forms', data.forms);
    if (data.launchPlan) setStore('launchPlan', data.launchPlan);
    if (data.equipmentStages) setStore('equipmentStages', data.equipmentStages);
    if (data.settings) setStore('settings', data.settings);
    return true;
  } catch {
    return false;
  }
}

function exportCSV(name, rows) {
  if (!rows || rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(','),
    ...rows.map(row => headers.map(h => {
      let val = row[h];
      if (typeof val === 'object') val = JSON.stringify(val);
      if (typeof val === 'string' && (val.includes(',') || val.includes('"') || val.includes('\n')))
        val = '"' + val.replace(/"/g, '""') + '"';
      return val ?? '';
    }).join(','))
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  downloadBlob(blob, `fibrecraft-${name}-${dateStamp()}.csv`);
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function dateStamp() {
  return new Date().toISOString().split('T')[0];
}
