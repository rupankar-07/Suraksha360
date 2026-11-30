
import { useEffect, useState } from "react";
import {
  ShieldCheck, ShieldAlert, LayoutDashboard, LifeBuoy,
  Wallet, BriefcaseBusiness, Link as LinkIcon, KeyRound,
  ShoppingBag, CreditCard, Smartphone, Search, ArrowRight,
  ArrowLeft, CheckCircle2, Circle, AlertTriangle, FileText,
  Copy, Download, Trash2, Plus, ExternalLink, Menu, X,
  Clock, LockKeyhole, ClipboardCheck, Activity, HeartPulse
} from "lucide-react";

const incidents = [
  { id: "upi", title: "Unauthorized UPI transaction", desc: "Money transferred without your permission.", icon: Wallet },
  { id: "transfer", title: "Money sent to a scammer", desc: "You transferred money to a fraudulent person.", icon: CreditCard },
  { id: "job", title: "Fake job or registration scam", desc: "You paid money for a fake job opportunity.", icon: BriefcaseBusiness },
  { id: "otp", title: "OTP or credentials shared", desc: "You shared sensitive account information.", icon: KeyRound },
  { id: "phishing", title: "Phishing link clicked", desc: "You opened a suspicious link or website.", icon: LinkIcon },
  { id: "shopping", title: "Fake shopping website", desc: "You paid an unreliable online seller.", icon: ShoppingBag },
  { id: "card", title: "Credit/debit card fraud", desc: "Your card was used without permission.", icon: CreditCard },
  { id: "remote", title: "Suspicious remote-access app", desc: "Someone may have accessed your device.", icon: Smartphone },
  { id: "other", title: "Something else", desc: "Another suspicious financial incident.", icon: AlertTriangle },
];

const recoveryGuides = {
  upi: [
    { priority: "URGENT", title: "Contact your bank immediately", desc: "Use the verified official bank contact number or app. Report the unauthorized transaction and request that the affected account or payment instrument be secured." },
    { priority: "URGENT", title: "Call cyber financial fraud helpline 1930", desc: "Report the financial cyber fraud as soon as possible. Keep your transaction reference and other available details ready." },
    { priority: "HIGH", title: "Submit an online cybercrime complaint", desc: "Visit the National Cyber Crime Reporting Portal and follow its complaint process." },
    { priority: "HIGH", title: "Preserve transaction evidence", desc: "Save transaction IDs, bank messages, screenshots and relevant communication." },
    { priority: "NORMAL", title: "Secure your accounts", desc: "Change compromised credentials from a trusted device. Never share OTPs, PINs or passwords with anyone." },
    { priority: "NORMAL", title: "Monitor your account", desc: "Check for additional unauthorized transactions and follow up with your bank." },
  ],
  transfer: [
    { priority: "URGENT", title: "Contact your bank or payment provider", desc: "Report the transfer immediately. Ask whether any available transaction dispute or recall process applies." },
    { priority: "URGENT", title: "Call 1930", desc: "Report suspected financial cyber fraud promptly." },
    { priority: "HIGH", title: "File a cybercrime complaint", desc: "Use cybercrime.gov.in and keep the complaint acknowledgement." },
    { priority: "HIGH", title: "Preserve proof of payment", desc: "Save the transaction reference, payment receipt, recipient details and messages." },
    { priority: "NORMAL", title: "Stop further communication and payments", desc: "Do not send additional money to anyone promising to recover your funds for a fee." },
  ],
  job: [
    { priority: "URGENT", title: "Stop sending money", desc: "Do not pay additional registration, verification or processing fees." },
    { priority: "URGENT", title: "Contact your bank if you paid", desc: "Report the suspected fraud and ask about available dispute or transaction assistance." },
    { priority: "HIGH", title: "Report financial cyber fraud", desc: "Call 1930 promptly if money was lost and submit a report through cybercrime.gov.in." },
    { priority: "HIGH", title: "Preserve job offer evidence", desc: "Save the advertisement, recruiter details, messages, payment receipts and website address." },
    { priority: "NORMAL", title: "Report the listing", desc: "Report the fraudulent job advertisement to the platform where you found it." },
  ],
  otp: [
    { priority: "URGENT", title: "Contact your bank immediately", desc: "Explain what information was shared and ask the bank to secure the affected account or payment instruments." },
    { priority: "URGENT", title: "Check recent transactions", desc: "Look for unauthorized transactions and report them immediately." },
    { priority: "HIGH", title: "Change compromised credentials", desc: "From a trusted device, change affected passwords and revoke suspicious sessions where possible." },
    { priority: "HIGH", title: "Report financial loss", desc: "Call 1930 if a financial cyber fraud occurred and submit an official complaint." },
    { priority: "NORMAL", title: "Preserve evidence", desc: "Save messages, suspicious numbers, transaction details and relevant screenshots." },
  ],
  phishing: [
    { priority: "URGENT", title: "Stop interacting with the website", desc: "Close the suspicious page. Do not enter more information or download files." },
    { priority: "HIGH", title: "Secure exposed accounts", desc: "If you entered credentials, change those passwords from a trusted device and review account sessions." },
    { priority: "HIGH", title: "Check for suspicious downloads", desc: "If you installed anything, avoid using the affected device for banking until it has been checked." },
    { priority: "HIGH", title: "Report any financial loss", desc: "If money was lost, contact your bank and call 1930 promptly." },
    { priority: "NORMAL", title: "Preserve the suspicious link", desc: "Record the website address and save relevant messages as evidence without revisiting the page." },
  ],
  shopping: [
    { priority: "URGENT", title: "Contact your payment provider", desc: "Report the suspicious transaction and ask about dispute or chargeback options, if applicable." },
    { priority: "URGENT", title: "Report financial cyber fraud", desc: "Call 1930 promptly if you suspect online financial fraud." },
    { priority: "HIGH", title: "Save purchase evidence", desc: "Preserve order details, receipts, website URL, seller contact details and messages." },
    { priority: "HIGH", title: "Submit a cybercrime complaint", desc: "Use the official cybercrime reporting portal where appropriate." },
    { priority: "NORMAL", title: "Report the seller", desc: "Report the listing or seller to the shopping platform." },
  ],
  card: [
    { priority: "URGENT", title: "Block or secure your card", desc: "Contact your bank using its official channel and request appropriate card protection." },
    { priority: "URGENT", title: "Report unauthorized transactions", desc: "Ask your bank to register the dispute and explain the next steps." },
    { priority: "HIGH", title: "Call 1930 if this is financial cyber fraud", desc: "Report the suspected fraud promptly." },
    { priority: "HIGH", title: "Preserve evidence", desc: "Save transaction alerts, reference numbers and bank communications." },
    { priority: "NORMAL", title: "Monitor your account", desc: "Review statements and watch for further suspicious activity." },
  ],
  remote: [
    { priority: "URGENT", title: "Disconnect the affected device", desc: "Disconnect from the internet if someone may currently have unauthorized remote access." },
    { priority: "URGENT", title: "Contact your bank from another trusted device", desc: "Ask the bank to secure your accounts and payment instruments." },
    { priority: "HIGH", title: "Remove suspicious access safely", desc: "Seek trusted technical assistance to inspect the device and remove unauthorized remote-access software." },
    { priority: "HIGH", title: "Change compromised credentials", desc: "Use a separate trusted device to change affected passwords." },
    { priority: "NORMAL", title: "Report any financial loss", desc: "Call 1930 if unauthorized financial activity occurred." },
  ],
  other: [
    { priority: "URGENT", title: "Secure affected financial accounts", desc: "Contact your bank or payment provider through a verified official channel if money or credentials are at risk." },
    { priority: "HIGH", title: "Document what happened", desc: "Record dates, messages, contact details, transaction references and screenshots." },
    { priority: "HIGH", title: "Report suspected financial cyber fraud", desc: "Call 1930 if financial cyber fraud occurred and use the official reporting portal." },
    { priority: "NORMAL", title: "Monitor your accounts", desc: "Watch for further suspicious activity and follow up with relevant institutions." },
  ],
};

const preventionData = {
  rental: {
    title: "Rental property",
    questions: [
      "Have you physically inspected the property?",
      "Have you verified the owner's identity?",
      "Have you checked ownership or authorization?",
      "Have you reviewed the rental agreement?",
      "Have you verified the payment recipient?",
      "Is anyone pressuring you to pay immediately?",
    ],
  },
  phone: {
    title: "Second-hand electronics",
    questions: [
      "Have you physically inspected the device?",
      "Have you checked its IMEI or serial number through appropriate official means?",
      "Have you verified proof of ownership?",
      "Have you tested the device?",
      "Have you verified the seller's identity?",
      "Is the seller demanding advance payment?",
    ],
  },
  job: {
    title: "Job offers",
    questions: [
      "Have you verified the company?",
      "Have you checked its official website?",
      "Have you verified the recruiter through official channels?",
      "Is the recruiter using an official company email?",
      "Have you received a written offer?",
      "Are you being asked to pay a registration fee?",
    ],
  },
  shopping: {
    title: "Online shopping",
    questions: [
      "Have you checked the seller's reputation?",
      "Is the website address correct and legitimate?",
      "Are the return and refund policies clear?",
      "Are the product details realistic?",
      "Is a secure payment method available?",
      "Does the seller pressure you to pay outside the platform?",
    ],
  },
  freelance: {
    title: "Freelance services",
    questions: [
      "Have you verified the client's identity?",
      "Have you agreed on the scope of work?",
      "Is there a written agreement?",
      "Have you verified the payment arrangement?",
      "Is the client asking you to pay money upfront?",
      "Are the communication details verifiable?",
    ],
  },
  course: {
    title: "Coaching and courses",
    questions: [
      "Have you checked the institution's credentials?",
      "Have you verified the instructor?",
      "Are course fees clearly explained?",
      "Is there a written refund policy?",
      "Have you checked independent reviews?",
      "Are guaranteed job or income claims being made?",
    ],
  },
};

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [page, setPage] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [incident, setIncident] = useState(null);
  const [incidentDetails, setIncidentDetails] = useState({
    date: new Date().toISOString().slice(0, 10),
    amount: "",
    payment: "UPI",
    description: "",
  });
  const [checkedSteps, setCheckedSteps] = useState([]);
  const [evidence, setEvidence] = useState(() => readStorage("suraksha360-evidence", []));
  const [activeHistoryId, setActiveHistoryId] = useState(null);
  const [incidentsSaved, setIncidentsSaved] = useState(() => readStorage("suraksha360-incidents", []));
  const [preventionType, setPreventionType] = useState("rental");
  const [answers, setAnswers] = useState([]);
  const [toast, setToast] = useState("");
  const [evidenceForm, setEvidenceForm] = useState({
    title: "", reference: "", phone: "", website: "", notes: "",
  });

  useEffect(() => {
    localStorage.setItem("suraksha360-evidence", JSON.stringify(evidence));
  }, [evidence]);

  useEffect(() => {
    localStorage.setItem("suraksha360-incidents", JSON.stringify(incidentsSaved));
  }, [incidentsSaved]);

  function notify(message) {
    setToast(message);
    setTimeout(() => setToast(""), 2800);
  }

  function go(target) {
    setPage(target);
    setMobileMenu(false);
  }

  function startIncident(item) {
    setIncident(item);
    setCheckedSteps([]);
    setIncidentDetails({
      date: new Date().toISOString().slice(0, 10),
      amount: "",
      payment: "UPI",
      description: "",
    });
    go("details");
  }

  const selectedGuide = incident ? recoveryGuides[incident.id] || recoveryGuides.other : [];
  const completedCount = checkedSteps.length;
  const progress = selectedGuide.length
    ? Math.round((completedCount / selectedGuide.length) * 100)
    : 0;

  function generateReport() {
    const report = [
      "SURAKSHA360 - INCIDENT SUMMARY",
      "--------------------------------",
      `Incident: ${incident?.title || "Not specified"}`,
      `Date: ${incidentDetails.date}`,
      `Amount: ${incidentDetails.amount ? "INR " + incidentDetails.amount : "Not provided"}`,
      `Payment method: ${incidentDetails.payment}`,
      `Description: ${incidentDetails.description || "Not provided"}`,
      `Completed recovery actions: ${completedCount}/${selectedGuide.length}`,
      "",
      "This is a user-generated personal incident summary, not an official complaint.",
    ].join("\n");

    const blob = new Blob([report], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Suraksha360-Incident-Report.txt";
    a.click();
    URL.revokeObjectURL(url);
    notify("Incident report downloaded!");
  }

  function saveIncident() {
  const record = {
    id: activeHistoryId || Date.now(),
    incidentId: incident.id,
    type: incident.title,
    date: incidentDetails.date,
    amount: incidentDetails.amount,
    payment: incidentDetails.payment,
    description: incidentDetails.description,
    checkedSteps: checkedSteps,
  };

  if (activeHistoryId) {
    setIncidentsSaved(old =>
      old.map(item =>
        item.id === activeHistoryId ? record : item
      )
    );
  } else {
    setIncidentsSaved(old => [record, ...old]);
    setActiveHistoryId(record.id);
  }

  notify("Incident saved!");
}

  function addEvidence(e) {
    e.preventDefault();
    if (!evidenceForm.title.trim()) return notify("Please enter a title.");
    setEvidence(old => [{ ...evidenceForm, id: Date.now() }, ...old]);
    setEvidenceForm({ title: "", reference: "", phone: "", website: "", notes: "" });
    notify("Evidence record saved!");
  }

  function copyReport() {
    const text = `Incident: ${incident?.title}\nDate: ${incidentDetails.date}\nAmount: ${incidentDetails.amount || "Not provided"}\nPayment: ${incidentDetails.payment}\nDescription: ${incidentDetails.description || "Not provided"}`;
    navigator.clipboard?.writeText(text).then(
      () => notify("Report copied!"),
      () => notify("Copy failed. Use the download option.")
    );
  }

  const navItems = [
    { id: "home", label: "Dashboard", icon: LayoutDashboard },
    { id: "history", label: "Incident History", icon: Clock },
    { id: "recovery", label: "Recovery Center", icon: LifeBuoy },
    { id: "prevention", label: "Prevention Center", icon: ShieldCheck },
    { id: "evidence", label: "Evidence Locker", icon: LockKeyhole },
    { id: "resources", label: "Safety Resources", icon: HeartPulse },
  ];

  function Sidebar() {
    return (
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><ShieldCheck size={24} /></div>
          <div><strong>Suraksha360</strong><small>Personal Safety Assistant</small></div>
          <button className="mobile-close" onClick={() => setMobileMenu(false)}><X /></button>
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav>
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => go(item.id)}>
                <Icon size={19} /> <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="secure-card">
            <ShieldCheck size={21} />
            <strong>Your safety matters</strong>
            <p>Your information stays in this browser in this demo.</p>
          </div>
          <div className="sidebar-footer">Suraksha360 · Hackathon MVP</div>
        </div>
      </aside>
    );
  }

  function Header() {
    return (
      <header className="topbar">
        <button className="menu-button" onClick={() => setMobileMenu(true)}><Menu /></button>
        <div className="breadcrumb">Workspace <span>/</span> {navItems.find(n => n.id === page)?.label || "Recovery"}</div>
        <div className="topbar-right"><span className="status-dot" /> <span>Safety workspace</span></div>
      </header>
    );
  }

  function Home() {
    return (
      <>
        <section className="welcome-row">
          <div><span className="eyebrow">PERSONAL FINANCIAL SAFETY</span><h1>Stay one step ahead.</h1><p>Get clear guidance when something goes wrong, and make safer decisions before you pay.</p></div>
          <div className="date-chip"><Activity size={16} /> Your safety dashboard</div>
        </section>
        <section className="hero-card">
          <div className="hero-content">
            <span className="hero-tag"><ShieldAlert size={15} /> NEED HELP RIGHT NOW?</span>
            <h2>Think you've been<br />scammed?</h2>
            <p>Don't panic. Get a clear, step-by-step action plan to protect your accounts and report suspected financial fraud.</p>
            <button className="btn btn-white" onClick={() => go("recovery")}>Get recovery assistance <ArrowRight size={17} /></button>
          </div>
          <div className="hero-art"><div className="hero-circle"><ShieldCheck size={92} strokeWidth={1.3} /></div><div className="hero-mini"><CheckCircle2 size={16} /> Guided assistance</div></div>
        </section>
        <div className="section-heading"><div><span className="eyebrow">YOUR TOOLS</span><h2>How can we help?</h2></div></div>
        <div className="tool-grid">
          <button className="tool-card recovery-tool" onClick={() => go("recovery")}>
            <div className="tool-icon red"><LifeBuoy /></div><span className="tool-arrow"><ArrowRight /></span>
            <h3>I've been scammed</h3><p>Get an incident-specific recovery plan and find the right reporting channels.</p><strong>Open Recovery Center <ArrowRight size={15} /></strong>
          </button>
          <button className="tool-card" onClick={() => go("prevention")}>
            <div className="tool-icon blue"><ShieldCheck /></div><span className="tool-arrow"><ArrowRight /></span>
            <h3>Check before paying</h3><p>Review warning signs before paying for a rental, job, product or service.</p><strong>Open Prevention Center <ArrowRight size={15} /></strong>
          </button>
          <button className="tool-card" onClick={() => go("evidence")}>
            <div className="tool-icon purple"><LockKeyhole /></div><span className="tool-arrow"><ArrowRight /></span>
            <h3>Save my evidence</h3><p>Organize transaction references, suspicious links and incident notes.</p>
            <strong>Open Evidence Locker <ArrowRight size={15} /></strong>
          </button>
        </div>
        <section className="stats-grid">
          <div className="stat-card"><div className="stat-icon"><FileText /></div><div><span>Saved incidents</span><strong>{incidentsSaved.length}</strong></div></div>
          <div className="stat-card"><div className="stat-icon purple"><LockKeyhole /></div><div><span>Evidence records</span><strong>{evidence.length}</strong></div></div>
          <div className="stat-card"><div className="stat-icon green"><ShieldCheck /></div><div><span>Available guidance</span><strong>24/7</strong></div></div>
        </section>
        <section className="notice-card"><AlertTriangle size={20} /><div><strong>Important safety reminder</strong><p>Never share your OTP, UPI PIN, password or full card details with anyone, including someone claiming to help recover your money.</p></div></section>
      </>
    );
  }

  function Recovery() {
    return (
      <>
        <PageTitle eyebrow="RECOVERY CENTER" title="Let's figure out what happened." subtitle="Choose the situation that best describes your experience. We'll guide you through the next steps." />
        <div className="urgent-banner"><AlertTriangle size={21} /><div><strong>If money was stolen, act quickly.</strong><p>Contact your bank through a verified official channel. In India, call 1930 for suspected financial cyber fraud.</p></div></div>
        <div className="incident-grid">
          {incidents.map(item => {
            const Icon = item.icon;
            return <button className="incident-card" key={item.id} onClick={() => startIncident(item)}>
              <div className="incident-icon"><Icon size={22} /></div><div><h3>{item.title}</h3><p>{item.desc}</p></div><ArrowRight className="incident-arrow" size={18} />
            </button>;
          })}
        </div>
      </>
    );
  }

  function PageTitle({ eyebrow, title, subtitle }) {
    return <div className="page-title"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{subtitle}</p></div>;
  }

  function Details() {
    return (
      <>
        <button className="back-link" onClick={() => go("recovery")}><ArrowLeft size={16} /> Back to incidents</button>
        <PageTitle eyebrow="INCIDENT DETAILS" title="Tell us a little more." subtitle="Only provide information you are comfortable sharing. Never enter passwords, OTPs or PINs." />
        <div className="form-card">
          <div className="selected-incident"><ShieldAlert size={22} /><div><strong>{incident?.title}</strong><small>Your recovery plan will be based on this incident.</small></div></div>
          <form onSubmit={e => { e.preventDefault(); go("plan"); }}>
            <div className="form-grid">
              <label>Approximate date<input type="date" value={incidentDetails.date} onChange={e => setIncidentDetails({ ...incidentDetails, date: e.target.value })} /></label>
              <label>Approximate amount lost (₹)<input type="number" min="0" placeholder="e.g. 5000" value={incidentDetails.amount} onChange={e => setIncidentDetails({ ...incidentDetails, amount: e.target.value })} /></label>
              <label>Payment method<select value={incidentDetails.payment} onChange={e => setIncidentDetails({ ...incidentDetails, payment: e.target.value })}><option>UPI</option><option>Bank transfer</option><option>Debit/Credit card</option><option>Wallet</option><option>Cash</option><option>Other / Not sure</option></select></label>
              <label className="full-width">Briefly describe what happened<textarea rows="4" placeholder="Example: I received a fake job offer and transferred money as a registration fee..." value={incidentDetails.description} onChange={e => setIncidentDetails({ ...incidentDetails, description: e.target.value })} /></label>
            </div>
            <div className="privacy-note"><LockKeyhole size={16} /> This demo stores your information locally in this browser.</div>
            <button className="btn btn-primary" type="submit">Generate my action plan <ArrowRight size={17} /></button>
          </form>
        </div>
      </>
    );
  }

  function Plan() {
    return (
      <>
        <button className="back-link" onClick={() => go("details")}><ArrowLeft size={16} /> Edit incident details</button>
        <PageTitle eyebrow="YOUR RECOVERY PLAN" title="Here's what to do next." subtitle="Follow these steps in order. Prioritize urgent actions and contact your bank promptly if money or account access is at risk." />
        <div className="plan-summary">
          <div><span className="eyebrow">SELECTED INCIDENT</span><h3>{incident?.title}</h3><p>{incidentDetails.amount ? `Approximate amount: ₹${Number(incidentDetails.amount).toLocaleString("en-IN")}` : "Amount not provided"} · {incidentDetails.payment}</p></div>
          <div className="progress-circle" style={{ "--progress": `${progress * 3.6}deg` }}><div><strong>{progress}%</strong><small>Completed</small></div></div>
        </div>
        <div className="section-heading"><div><span className="eyebrow">ACTION CHECKLIST</span><h2>Your next steps</h2></div><span className="completion-label">{completedCount}/{selectedGuide.length} completed</span></div>
        <div className="steps-list">
          {selectedGuide.map((step, i) => {
            const done = checkedSteps.includes(i);
            return <div className={`step-card ${done ? "step-done" : ""}`} key={i}>
              <button className="step-check" onClick={() => setCheckedSteps(old => done ? old.filter(x => x !== i) : [...old, i])} aria-label="Toggle completed">{done ? <CheckCircle2 /> : <Circle />}</button>
              <div className="step-content"><div className="step-meta"><span className={`priority ${step.priority.toLowerCase()}`}>{step.priority}</span><span>STEP {i + 1}</span></div><h3>{step.title}</h3><p>{step.desc}</p></div>
            </div>;
          })}
        </div>
        <div className="action-row">
          <button className="btn btn-primary" onClick={saveIncident}><Plus size={17} /> Save incident</button>
          <button className="btn btn-outline" onClick={generateReport}><Download size={17} /> Download report</button>
          <button className="btn btn-outline" onClick={copyReport}><Copy size={17} /> Copy summary</button>
        </div>
        <div className="urgent-banner"><AlertTriangle size={21} /><div><strong>Official reporting in India</strong><p>Call <b>1930</b> for suspected financial cyber fraud and report through the <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer">National Cyber Crime Reporting Portal <ExternalLink size={12} /></a>. Do not delay contacting your bank.</p></div></div>
        <div className="disclaimer">Suraksha360 provides general guidance, not legal, banking or law-enforcement services. Reporting does not guarantee recovery of funds. Follow instructions from your bank and official authorities.</div>
      </>
    );
  }

  function Evidence() {
    return (
      <>
        <PageTitle eyebrow="EVIDENCE LOCKER" title="Keep important details together." subtitle="Organize incident information so it is easier to refer to when contacting your bank or making a report." />
        <div className="evidence-layout">
          <form className="form-card evidence-form" onSubmit={addEvidence}>
            <h2><Plus size={20} /> Add evidence record</h2>
            <label>Record title *<input required placeholder="e.g. Suspicious UPI transaction" value={evidenceForm.title} onChange={e => setEvidenceForm({ ...evidenceForm, title: e.target.value })} /></label>
            <label>Transaction reference<input placeholder="Optional reference ID" value={evidenceForm.reference} onChange={e => setEvidenceForm({ ...evidenceForm, reference: e.target.value })} /></label>
            <label>Suspicious phone number<input placeholder="Optional phone number" value={evidenceForm.phone} onChange={e => setEvidenceForm({ ...evidenceForm, phone: e.target.value })} /></label>
            <label>Website URL<input placeholder="https://example.com" value={evidenceForm.website} onChange={e => setEvidenceForm({ ...evidenceForm, website: e.target.value })} /></label>
            <label>Additional notes<textarea rows="4" placeholder="Write down what happened..." value={evidenceForm.notes} onChange={e => setEvidenceForm({ ...evidenceForm, notes: e.target.value })} /></label>
            <button className="btn btn-primary" type="submit"><Plus size={17} /> Save record</button>
          </form>
          <div className="evidence-list"><div className="section-heading"><div><span className="eyebrow">SAVED LOCALLY</span><h2>Your records</h2></div><span className="completion-label">{evidence.length} records</span></div>
            {evidence.length === 0 ? <div className="empty-state"><LockKeyhole size={32} /><h3>No evidence records yet</h3><p>Records you save will appear here.</p></div> : evidence.map(item => <div className="saved-record" key={item.id}><div className="record-icon"><FileText /></div><div className="record-info"><strong>{item.title}</strong><small>{item.reference || "No transaction reference"}</small>{item.phone && <small>Phone: {item.phone}</small>}{item.website && <small>{item.website}</small>}{item.notes && <p>{item.notes}</p>}</div><button className="icon-button danger-text" onClick={() => setEvidence(old => old.filter(x => x.id !== item.id))}><Trash2 size={17} /></button></div>)}
          </div>
        </div>
        <div className="privacy-note"><LockKeyhole size={16} /> Evidence records are saved in your browser's local storage. They are not uploaded to a server. Avoid storing highly sensitive personal information.</div>
      </>
    );
  }

  function Prevention() {
    const data = preventionData[preventionType];
    const answered = answers.length;
    const concerns = answers.filter(x => x === false).length;
    const result = concerns >= 3 ? "High concern" : concerns >= 1 ? "Caution" : answered === data.questions.length ? "Lower warning level" : "Assessment incomplete";
    const resultClass = concerns >= 3 ? "high" : concerns >= 1 ? "medium" : "low";

    return (
      <>
        <PageTitle eyebrow="PREVENTION CENTER" title="Pause before you pay." subtitle="Use a simple verification checklist to identify missing checks and possible warning signs before making a payment." />
        <div className="form-card prevention-card">
          <label>What are you planning to pay for?
            <select value={preventionType} onChange={e => { setPreventionType(e.target.value); setAnswers([]); }}>
              <option value="rental">Rental property</option><option value="phone">Second-hand electronics</option><option value="job">Job offer</option><option value="shopping">Online shopping</option><option value="freelance">Freelance services</option><option value="course">Coaching or courses</option>
            </select>
          </label>
          <div className="section-heading"><div><span className="eyebrow">VERIFICATION CHECKLIST</span><h2>{data.title}</h2></div><span className="completion-label">{answered}/{data.questions.length} answered</span></div>
          <p className="muted">Mark each check as completed, incomplete or unsure. Incomplete checks indicate things you should verify before paying.</p>
          <div className="question-list">{data.questions.map((q, i) => <div className="question-row" key={q}><span>{i + 1}. {q}</span><div className="answer-buttons"><button className={answers[i] === true ? "answer-yes selected" : "answer-yes"} onClick={() => setAnswers(old => { const next = [...old]; next[i] = true; return next; })}>Yes</button><button className={answers[i] === false ? "answer-no selected" : "answer-no"} onClick={() => setAnswers(old => { const next = [...old]; next[i] = false; return next; })}>No</button><button className={answers[i] === null ? "answer-unsure selected" : "answer-unsure"} onClick={() => setAnswers(old => { const next = [...old]; next[i] = null; return next; })}>Unsure</button></div></div>)}</div>
          {answered === data.questions.length && <div className={`risk-result ${resultClass}`}><ShieldAlert size={26} /><div><span>CHECKLIST RESULT</span><h2>{result}</h2><p>{concerns === 0 ? "No missing checks were identified in your answers. This does not guarantee the transaction is safe." : `${concerns} check(s) need attention. Verify these points before deciding whether to pay.`}</p></div></div>}
          <button className="btn btn-outline" onClick={() => setAnswers([])}>Reset checklist</button>
        </div>
        <div className="disclaimer">This is a basic checklist, not a verified fraud detector. Always independently verify identities, documents and payment details.</div>
      </>
    );
  }


function History() {
  function openIncident(record) {
    const selected = incidents.find(
      item => item.id === record.incidentId
    );

    if (!selected) return;

    setIncident(selected);

    setIncidentDetails({
      date: record.date || "",
      amount: record.amount || "",
      payment: record.payment || "UPI",
      description: record.description || "",
    });

    setCheckedSteps(record.checkedSteps || []);
    setActiveHistoryId(record.id);

    go("plan");
  }

  function deleteIncident(id) {
    if (!window.confirm("Delete this incident?")) return;

    setIncidentsSaved(old =>
      old.filter(item => item.id !== id)
    );

    notify("Incident deleted!");
  }

  return (
    <>
      <PageTitle
        eyebrow="INCIDENT HISTORY"
        title="Your recovery journey."
        subtitle="View and continue your saved recovery plans."
      />

      {incidentsSaved.length === 0 ? (
        <div className="empty-state">
          <Clock size={32} />
          <h3>No saved incidents yet</h3>
          <p>Your saved recovery plans will appear here.</p>
          <button
            className="btn btn-primary"
            onClick={() => go("recovery")}
          >
            Start recovery
          </button>
        </div>
      ) : (
        <div className="history-list">
          {incidentsSaved.map(record => {
            const guide =
              recoveryGuides[record.incidentId] ||
              recoveryGuides.other;

            const completed =
              record.checkedSteps?.length || 0;

            const percent = Math.round(
              completed / guide.length * 100
            );

            return (
              <div className="history-card" key={record.id}>
                <h3>{record.type}</h3>

                <p>
                  {record.date} · {
                    record.amount
                      ? `₹${record.amount}`
                      : "Amount not provided"
                  }
                </p>

                <div className="history-track">
                  <div
                    className="history-fill"
                    style={{ width: `${percent}%` }}
                  />
                </div>

                <p>
                  {completed}/{guide.length} actions completed
                </p>

                <button
                  className="btn btn-primary"
                  onClick={() => openIncident(record)}
                >
                  Continue recovery
                </button>

                

                <button
  className="btn btn-secondary"
  onClick={() => {
    if (!window.confirm("Delete this incident?")) return;

    setIncidentsSaved(old =>
      old.filter(item => item.id !== record.id)
    );

    if (activeHistoryId === record.id) {
      setActiveHistoryId(null);
    }

    notify("Incident deleted!");
  }}
>
  Delete incident
</button>

                <button
                  className="icon-button danger-text"
                  onClick={() => deleteIncident(record.id)}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

  function Resources() {
    return (
      <>
        <PageTitle eyebrow="SAFETY RESOURCES" title="Help from official channels." subtitle="Use verified government and financial institution channels when reporting suspected fraud." />
        <div className="resource-grid">
          <div className="resource-card featured-resource"><div className="resource-icon red"><LifeBuoy /></div><span className="eyebrow">FINANCIAL CYBER FRAUD</span><h2>1930</h2><p>India's helpline for reporting financial cyber fraud. Contact your bank promptly too.</p><a href="tel:1930" className="btn btn-primary">Call 1930 <ArrowRight size={16} /></a></div>
          <div className="resource-card"><div className="resource-icon blue"><ShieldCheck /></div><span className="eyebrow">OFFICIAL PORTAL</span><h2>National Cyber Crime Reporting</h2><p>Use the Government of India's portal to submit a cybercrime complaint.</p><a className="btn btn-outline" href="https://cybercrime.gov.in" target="_blank" rel="noreferrer">Visit official portal <ExternalLink size={15} /></a></div>
          <div className="resource-card"><div className="resource-icon purple"><CreditCard /></div><span className="eyebrow">BANKING ASSISTANCE</span><h2>Contact your bank</h2><p>Use the official number on your bank's website, card or verified banking app. Report unauthorized transactions immediately.</p></div>
          <div className="resource-card"><div className="resource-icon green"><ClipboardCheck /></div><span className="eyebrow">PRESERVE INFORMATION</span><h2>Keep your evidence</h2><p>Save transaction IDs, messages, screenshots, dates and complaint acknowledgements.</p><button className="btn btn-outline" onClick={() => go("evidence")}>Open Evidence Locker <ArrowRight size={15} /></button></div>
        </div>
        <div className="urgent-banner"><AlertTriangle size={21} /><div><strong>Beware of recovery scams</strong><p>Never pay someone who promises guaranteed recovery of stolen funds. Never share OTPs, PINs or passwords.</p></div></div>
      </>
    );
  }

  return (
    <div className="app-shell">
      <Sidebar />
      {mobileMenu && <div className="mobile-overlay" onClick={() => setMobileMenu(false)} />}
      <main className="main-area">
        <Header />
        <div className="page-content">
          {page === "home" && Home()}
          {page === "history" && History()}
{page === "recovery" && Recovery()}
{page === "details" && Details()}
{page === "plan" && Plan()}
{page === "evidence" && Evidence()}
{page === "prevention" && Prevention()}
{page === "resources" && Resources()}
        </div>
        <footer className="app-footer"><span>© 2026 Suraksha360 · Built for safer digital transactions</span><span>Guidance tool · Not an official reporting service</span></footer>
      </main>
      {toast && <div className="toast"><CheckCircle2 size={18} />{toast}</div>}
    </div>
  );
}
