import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  CreditCard,
  FileCheck2,
  Ghost,
  LayoutDashboard,
  Plus,
  Search,
  Settings2,
  Skull,
  UsersRound,
  Wallet,
  X
} from "lucide-react";

const STORAGE = {
  appointments: "donna.appointments.v1",
  clients: "donna.clients.v1",
  expenses: "donna.expenses.v1"
};

function isoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + d;
}

function shiftDate(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return isoDate(date);
}

function makeId() {
  return Math.random().toString(36).slice(2, 10);
}

function readStore(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function money(value) {
  return new Intl.NumberFormat("el-GR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  }).format(value || 0);
}

function shortDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("el-GR", { day: "numeric", month: "short" }).format(new Date(value + "T12:00:00"));
}

function longDate(value) {
  return new Intl.DateTimeFormat("el-GR", {
    weekday: "long",
    day: "numeric",
    month: "long"
  }).format(new Date(value + "T12:00:00"));
}

function monthLabel(value) {
  return new Intl.DateTimeFormat("el-GR", { month: "long", year: "numeric" }).format(value);
}

const demoClients = [
  { id: "client-1", name: "Μαρία Κ.", phone: "690 000 0001" },
  { id: "client-2", name: "Ελένη Π.", phone: "690 000 0002" },
  { id: "client-3", name: "Γιώργος Ν.", phone: "690 000 0003" },
  { id: "client-4", name: "Κατερίνα Σ.", phone: "690 000 0004" }
];

function demoAppointments() {
  return [
    { id: "appt-1", clientId: "client-1", clientName: "Μαρία Κ.", date: shiftDate(0), time: "10:00", service: "Ρεφλεξολογία", amount: 35, paid: true, receiptIssued: true, status: "completed" },
    { id: "appt-2", clientId: "client-2", clientName: "Ελένη Π.", date: shiftDate(0), time: "12:30", service: "Ρεφλεξολογία", amount: 35, paid: false, receiptIssued: false, status: "booked" },
    { id: "appt-3", clientId: "client-3", clientName: "Γιώργος Ν.", date: shiftDate(0), time: "16:00", service: "Ρεφλεξολογία", amount: 30, paid: false, receiptIssued: false, status: "booked" },
    { id: "appt-4", clientId: "client-1", clientName: "Μαρία Κ.", date: shiftDate(-4), time: "11:00", service: "Ρεφλεξολογία", amount: 35, paid: true, receiptIssued: true, status: "completed" },
    { id: "appt-5", clientId: "client-2", clientName: "Ελένη Π.", date: shiftDate(-8), time: "17:00", service: "Ρεφλεξολογία", amount: 35, paid: true, receiptIssued: true, status: "completed" },
    { id: "appt-6", clientId: "client-4", clientName: "Κατερίνα Σ.", date: shiftDate(1), time: "09:30", service: "Ρεφλεξολογία", amount: 35, paid: false, receiptIssued: false, status: "booked" }
  ];
}

function demoExpenses() {
  return [
    { id: "expense-1", title: "Ενοίκιο χώρου", amount: 250, date: isoDate(new Date(new Date().getFullYear(), new Date().getMonth(), 1)), recurring: true },
    { id: "expense-2", title: "Αναλώσιμα", amount: 45, date: shiftDate(-3), recurring: false },
    { id: "expense-3", title: "Internet", amount: 25, date: isoDate(new Date(new Date().getFullYear(), new Date().getMonth(), 1)), recurring: true }
  ];
}

function App() {
  const today = isoDate(new Date());
  const [appointments, setAppointments] = useState(() => readStore(STORAGE.appointments, demoAppointments()));
  const [clients, setClients] = useState(() => readStore(STORAGE.clients, demoClients));
  const [expenses, setExpenses] = useState(() => readStore(STORAGE.expenses, demoExpenses()));
  const [activeTab, setActiveTab] = useState("home");
  const [selectedDate, setSelectedDate] = useState(today);
  const [period, setPeriod] = useState("month");
  const [monthCursor, setMonthCursor] = useState(() => new Date());
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [searchText, setSearchText] = useState("");

  useEffect(() => localStorage.setItem(STORAGE.appointments, JSON.stringify(appointments)), [appointments]);
  useEffect(() => localStorage.setItem(STORAGE.clients, JSON.stringify(clients)), [clients]);
  useEffect(() => localStorage.setItem(STORAGE.expenses, JSON.stringify(expenses)), [expenses]);

  const activeAppointments = useMemo(
    () => appointments.filter((item) => item.status !== "cancelled"),
    [appointments]
  );

  const dashboardStats = useMemo(() => {
    const now = new Date();
    const monthStart = isoDate(new Date(now.getFullYear(), now.getMonth(), 1));
    const monthEnd = isoDate(new Date(now.getFullYear(), now.getMonth() + 1, 0));
    const yearStart = now.getFullYear() + "-01-01";
    const yearEnd = now.getFullYear() + "-12-31";
    const yearToDateEnd = isoDate(now);
    const inPeriod = (date, mode) => mode === "month"
      ? date >= monthStart && date <= monthEnd
      : date >= yearStart && date <= yearToDateEnd;
    const revenue = (mode) => activeAppointments
      .filter((item) => item.paid && inPeriod(item.date, mode))
      .reduce((sum, item) => sum + Number(item.amount || 0), 0);
    const expenseTotal = (mode) => expenses.reduce((sum, item) => {
      const periodStart = mode === "month" ? monthStart : yearStart;
      const periodEnd = mode === "month" ? monthEnd : yearToDateEnd;
      if (!item.recurring) {
        return sum + (item.date >= periodStart && item.date <= periodEnd ? Number(item.amount || 0) : 0);
      }
      if (item.date > periodEnd) return sum;
      const recurringStart = item.date > periodStart ? item.date : periodStart;
      const start = new Date(recurringStart + "T12:00:00");
      const end = new Date(periodEnd + "T12:00:00");
      const months = Math.max(0, (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth() + 1);
      return sum + Number(item.amount || 0) * months;
    }, 0);
    return {
      monthIncome: revenue("month"),
      monthExpenses: expenseTotal("month"),
      yearIncome: revenue("year"),
      yearExpenses: expenseTotal("year")
    };
  }, [activeAppointments, expenses]);

  const shownIncome = period === "month" ? dashboardStats.monthIncome : dashboardStats.yearIncome;
  const shownExpenses = period === "month" ? dashboardStats.monthExpenses : dashboardStats.yearExpenses;
  const shownBalance = shownIncome - shownExpenses;

  const todayAppointments = useMemo(
    () => activeAppointments.filter((item) => item.date === today).sort((a, b) => a.time.localeCompare(b.time)),
    [activeAppointments, today]
  );

  const dayAppointments = useMemo(
    () => activeAppointments.filter((item) => item.date === selectedDate).sort((a, b) => a.time.localeCompare(b.time)),
    [activeAppointments, selectedDate]
  );

  const clientRows = useMemo(() => clients.map((client) => {
    const history = activeAppointments
      .filter((item) => item.clientId === client.id || item.clientName === client.name)
      .sort((a, b) => b.date.localeCompare(a.date));
    const total = history.filter((item) => item.paid).reduce((sum, item) => sum + Number(item.amount || 0), 0);
    return { ...client, history, total, visits: history.length, lastVisit: history[0]?.date || "" };
  }).sort((a, b) => (b.lastVisit || "").localeCompare(a.lastVisit || "")), [clients, activeAppointments]);

  const filteredClients = clientRows.filter((client) =>
    client.name.toLocaleLowerCase("el").includes(searchText.toLocaleLowerCase("el"))
  );

  function addAppointment(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("clientName") || "").trim();
    let client = clients.find((item) => item.name.toLocaleLowerCase("el") === name.toLocaleLowerCase("el"));
    if (!client) {
      client = { id: makeId(), name, phone: String(data.get("phone") || "").trim() };
      setClients((current) => [...current, client]);
    }
    const newAppointment = {
      id: makeId(),
      clientId: client.id,
      clientName: client.name,
      date: String(data.get("date")),
      time: String(data.get("time")),
      service: String(data.get("service") || "Ραντεβού"),
      amount: Number(data.get("amount") || 0),
      paid: data.get("paid") === "on",
      receiptIssued: data.get("receiptIssued") === "on",
      status: "booked"
    };
    setAppointments((current) => [...current, newAppointment]);
    setSelectedDate(newAppointment.date);
    setShowAppointmentForm(false);
  }

  function addExpense(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setExpenses((current) => [...current, {
      id: makeId(),
      title: String(data.get("title") || "").trim(),
      amount: Number(data.get("amount") || 0),
      date: String(data.get("date")),
      recurring: data.get("recurring") === "on"
    }]);
    setShowExpenseForm(false);
  }

  function togglePaid(id) {
    setAppointments((current) => current.map((item) =>
      item.id === id ? { ...item, paid: !item.paid, status: item.paid ? "booked" : "completed" } : item
    ));
  }

  function cancelAppointment(id) {
    setAppointments((current) => current.map((item) => item.id === id ? { ...item, status: "cancelled" } : item));
  }

  function setTab(tab) {
    setActiveTab(tab);
    setSelectedClient(null);
  }

  const tabs = [
    { id: "home", label: "Αρχική", icon: LayoutDashboard },
    { id: "calendar", label: "Ραντεβού", icon: CalendarDays },
    { id: "clients", label: "Πελάτες", icon: UsersRound },
    { id: "expenses", label: "Έξοδα", icon: Wallet },
    { id: "stats", label: "Stats", icon: CircleDollarSign }
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand"><span className="brand-mark">D</span><span>Donna</span></div>
        <button className="avatar-button" aria-label="Ρυθμίσεις"><Settings2 size={19} /></button>
      </header>

      <main className="main-content">
        {activeTab === "home" && (
          <section className="view">
            <div className="greeting-row">
              <div>
                <p className="eyebrow">{longDate(today)}</p>
                <h1>Καλημέρα, Θοδωρή</h1>
                <p className="subheading">Η δουλειά σου, σε τάξη.</p>
              </div>
              <button className="primary-round" onClick={() => setShowAppointmentForm(true)} aria-label="Νέο ραντεβού">
                <Plus size={22} />
              </button>
            </div>

            <StatsPanel period={period} setPeriod={setPeriod} income={shownIncome} expenses={shownExpenses} balance={shownBalance} />

            <div className="section-heading">
              <div><h2>Σήμερα</h2><p>{todayAppointments.length ? todayAppointments.length + " ραντεβού" : "Το πρόγραμμά σου"}</p></div>
              <button className="text-button" onClick={() => setTab("calendar")}>Ημερολόγιο <ArrowRight size={15} /></button>
            </div>

            {todayAppointments.length ? (
              <div className="appointment-list">
                {todayAppointments.map((item) => (
                  <AppointmentCard key={item.id} item={item} onTogglePaid={togglePaid} onCancel={cancelAppointment} />
                ))}
              </div>
            ) : (
              <div className="empty-card">
                <Ghost size={24} />
                <strong>Κανένα ραντεβού σήμερα</strong>
                <span>Πρόσθεσε ένα νέο ραντεβού στο σκοτεινό ημερολόγιο.</span>
              </div>
            )}

            <div className="section-heading clients-heading">
              <div><h2>Πρόσφατοι πελάτες</h2><p>Το ιστορικό τους με μια ματιά</p></div>
              <button className="text-button" onClick={() => setTab("clients")}>Όλοι <ArrowRight size={15} /></button>
            </div>
            <div className="client-mini-list">
              {clientRows.slice(0, 3).map((client) => (
                <button className="client-mini" key={client.id} onClick={() => { setSelectedClient(client); setActiveTab("clients"); }}>
                  <span className="client-avatar">{initials(client.name)}</span>
                  <span className="client-mini-copy"><strong>{client.name}</strong><small>{client.visits} ραντεβού · τελευταία φορά {shortDate(client.lastVisit)}</small></span>
                  <ChevronRight size={18} />
                </button>
              ))}
              {!clientRows.length && <div className="empty-inline">Οι πελάτες σου θα εμφανιστούν εδώ.</div>}
            </div>
          </section>
        )}

        {activeTab === "calendar" && (
          <section className="view">
            <div className="page-title-row">
              <div><p className="eyebrow">Το πρόγραμμά σου</p><h1>Ραντεβού</h1></div>
              <button className="primary-round" onClick={() => setShowAppointmentForm(true)} aria-label="Νέο ραντεβού"><Plus size={22} /></button>
            </div>
            <div className="month-switcher">
              <button className="icon-button" onClick={() => setMonthCursor(new Date(monthCursor.getFullYear(), monthCursor.getMonth() - 1, 1))} aria-label="Προηγούμενος μήνας"><ChevronLeft size={19} /></button>
              <strong>{monthLabel(monthCursor)}</strong>
              <button className="icon-button" onClick={() => setMonthCursor(new Date(monthCursor.getFullYear(), monthCursor.getMonth() + 1, 1))} aria-label="Επόμενος μήνας"><ChevronRight size={19} /></button>
            </div>
            <CalendarGrid appointments={activeAppointments} selectedDate={selectedDate} setSelectedDate={setSelectedDate} monthCursor={monthCursor} />
            <div className="section-heading calendar-day-heading">
              <div><h2>{selectedDate === today ? "Σήμερα" : longDate(selectedDate)}</h2><p>{dayAppointments.length} ραντεβού</p></div>
              <button className="text-button" onClick={() => setSelectedDate(today)}>Σήμερα</button>
            </div>
            {dayAppointments.length ? dayAppointments.map((item) => (
              <AppointmentCard key={item.id} item={item} onTogglePaid={togglePaid} onCancel={cancelAppointment} />
            )) : <div className="empty-card compact-empty"><Ghost size={22} /><strong>Κενή νύχτα</strong><span>Δεν υπάρχει καταχωρημένο ραντεβού.</span></div>}
          </section>
        )}

        {activeTab === "clients" && (
          <section className="view">
            <div className="page-title-row">
              <div><p className="eyebrow">Πελατολόγιο</p><h1>{selectedClient ? selectedClient.name : "Πελάτες"}</h1></div>
              {selectedClient ? <button className="icon-button" onClick={() => setSelectedClient(null)} aria-label="Πίσω"><ArrowLeft size={20} /></button> : null}
            </div>
            {selectedClient ? (
              <ClientDetail client={clientRows.find((row) => row.id === selectedClient.id) || selectedClient} />
            ) : (
              <>
                <label className="search-box"><Search size={18} /><input value={searchText} onChange={(event) => setSearchText(event.target.value)} placeholder="Αναζήτηση πελάτη" /></label>
                <div className="client-list">
                  {filteredClients.map((client) => (
                    <button className="client-row" key={client.id} onClick={() => setSelectedClient(client)}>
                      <span className="client-avatar">{initials(client.name)}</span>
                      <span className="client-row-copy"><strong>{client.name}</strong><small>{client.visits} ραντεβού · τελευταία φορά {shortDate(client.lastVisit)}</small></span>
                      <span className="client-total">{money(client.total)}</span>
                      <ChevronRight size={17} />
                    </button>
                  ))}
                  {!filteredClients.length && <div className="empty-card"><Ghost size={24} /><strong>Δεν βρέθηκαν πελάτες</strong><span>Πρόσθεσε έναν πελάτη μέσα από νέο ραντεβού.</span></div>}
                </div>
              </>
            )}
          </section>
        )}

        {activeTab === "expenses" && (
          <section className="view">
            <div className="page-title-row">
              <div><p className="eyebrow">Καταχώριση εξόδων</p><h1>Έξοδα</h1></div>
              <button className="primary-round" onClick={() => setShowExpenseForm(true)} aria-label="Νέο έξοδο"><Plus size={22} /></button>
            </div>
            <StatsPanel period={period} setPeriod={setPeriod} income={shownIncome} expenses={shownExpenses} balance={shownBalance} />
            <div className="section-heading"><div><h2>Καταχωρήσεις</h2><p>Τα επαναλαμβανόμενα έξοδα μετράνε σε κάθε μήνα.</p></div></div>
            <div className="expense-list">
              {expenses.slice().sort((a, b) => b.date.localeCompare(a.date)).map((item) => (
                <div className="expense-row" key={item.id}>
                  <span className="expense-icon"><CreditCard size={18} /></span>
                  <span className="expense-copy"><strong>{item.title}</strong><small>{shortDate(item.date)}{item.recurring ? " · κάθε μήνα" : ""}</small></span>
                  <strong className="expense-amount">−{money(item.amount)}</strong>
                  <button className="tiny-icon-button" onClick={() => setExpenses((current) => current.filter((expense) => expense.id !== item.id))} aria-label={"Διαγραφή " + item.title}><X size={16} /></button>
                </div>
              ))}
              {!expenses.length && <div className="empty-card"><Skull size={24} /><strong>Κανένα έξοδο ακόμα</strong><span>Ούτε καλό ούτε κακό — καταχώρισε τα πάγια σου.</span></div>}
            </div>
          </section>
        )}

        {activeTab === "stats" && (
          <section className="view">
            <div className="page-title-row">
              <div><p className="eyebrow">Η εικόνα της δουλειάς σου</p><h1>Στατιστικά</h1></div>
              <button className="icon-button" onClick={() => setPeriod(period === "month" ? "year" : "month")}><ChevronDown size={18} /><span>{period === "month" ? "Μήνας" : "Έτος"}</span></button>
            </div>
            <div className="period-switch" role="group" aria-label="Περίοδος στατιστικών">
              <button className={period === "month" ? "selected" : ""} onClick={() => setPeriod("month")}>Μήνας</button>
              <button className={period === "year" ? "selected" : ""} onClick={() => setPeriod("year")}>Έτος</button>
            </div>
            <StatsPanel period={period} setPeriod={setPeriod} income={shownIncome} expenses={shownExpenses} balance={shownBalance} hideToggle />
            <div className="stat-detail-grid">
              <div className="detail-stat"><span>Πληρωμένα ραντεβού</span><strong>{activeAppointments.filter((item) => item.paid).length}</strong></div>
              <div className="detail-stat"><span>Συνολικοί πελάτες</span><strong>{clients.length}</strong></div>
              <div className="detail-stat"><span>Μέση πληρωμή</span><strong>{money(activeAppointments.filter((item) => item.paid).length ? activeAppointments.filter((item) => item.paid).reduce((sum, item) => sum + Number(item.amount || 0), 0) / activeAppointments.filter((item) => item.paid).length : 0)}</strong></div>
              <div className="detail-stat"><span>Αποδείξεις καταχωρημένες</span><strong>{activeAppointments.filter((item) => item.receiptIssued).length}</strong></div>
            </div>
            <div className="notice-card"><FileCheck2 size={19} /><span>Το υπόλοιπο είναι έσοδα μείον τα καταχωρημένα έξοδα, πριν από φόρους και εισφορές.</span></div>
          </section>
        )}
      </main>

      <nav className="bottom-nav" aria-label="Κύριο μενού">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} className={activeTab === id ? "nav-item active" : "nav-item"} onClick={() => setTab(id)}>
            <Icon size={20} strokeWidth={activeTab === id ? 2.5 : 2} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {showAppointmentForm && <Modal title="Νέο ραντεβού" onClose={() => setShowAppointmentForm(false)}>
        <form className="form-stack" onSubmit={addAppointment}>
          <label>Όνομα πελάτη<input name="clientName" required list="client-options" placeholder="π.χ. Μαρία Κ." autoComplete="off" /></label>
          <datalist id="client-options">{clients.map((client) => <option key={client.id} value={client.name} />)}</datalist>
          <label>Τηλέφωνο, προαιρετικά<input name="phone" type="tel" placeholder="69..." /></label>
          <div className="form-row">
            <label>Ημερομηνία<input name="date" type="date" defaultValue={selectedDate || today} required /></label>
            <label>Ώρα<input name="time" type="time" defaultValue="10:00" required /></label>
          </div>
          <label>Υπηρεσία<input name="service" defaultValue="Ρεφλεξολογία" /></label>
          <label>Ποσό (€)<input name="amount" type="number" min="0" step="0.01" defaultValue="35" required /></label>
          <div className="check-row"><label><input name="paid" type="checkbox" /> Πληρώθηκε</label><label><input name="receiptIssued" type="checkbox" /> Καταγράφηκε απόδειξη</label></div>
          <button className="submit-button" type="submit">Αποθήκευση ραντεβού</button>
        </form>
      </Modal>}

      {showExpenseForm && <Modal title="Νέο έξοδο" onClose={() => setShowExpenseForm(false)}>
        <form className="form-stack" onSubmit={addExpense}>
          <label>Περιγραφή<input name="title" required placeholder="π.χ. Ενοίκιο χώρου" /></label>
          <div className="form-row">
            <label>Ποσό (€)<input name="amount" type="number" min="0" step="0.01" required placeholder="0" /></label>
            <label>Ημερομηνία<input name="date" type="date" defaultValue={today} required /></label>
          </div>
          <label className="checkbox-line"><input name="recurring" type="checkbox" /> Επαναλαμβάνεται κάθε μήνα</label>
          <button className="submit-button" type="submit">Αποθήκευση εξόδου</button>
        </form>
      </Modal>}
    </div>
  );
}

function initials(name) {
  return String(name || "?").split(" ").map((part) => part.charAt(0)).slice(0, 2).join("").replace(/[.,]/g, "");
}

function StatsPanel({ period, setPeriod, income, expenses, balance, hideToggle = false }) {
  return (
    <section className="stats-card">
      <div className="stats-topline">
        <div><span className="eyebrow">Σύνοψη</span><h2>{period === "month" ? "Αυτόν τον μήνα" : "Φέτος"}</h2></div>
        {!hideToggle && <div className="period-switch compact" role="group" aria-label="Περίοδος">
          <button className={period === "month" ? "selected" : ""} onClick={() => setPeriod("month")}>Μήνας</button>
          <button className={period === "year" ? "selected" : ""} onClick={() => setPeriod("year")}>Έτος</button>
        </div>}
      </div>
      <div className="stats-values">
        <div className="stat-tile income"><span>Έσοδα</span><strong>{money(income)}</strong><small><ArrowUpRight size={14} /> εισπράξεις</small></div>
        <div className="stat-tile costs"><span>Έξοδα</span><strong>{money(expenses)}</strong><small><ArrowDownRight size={14} /> καταχωρημένα</small></div>
        <div className="stat-tile balance"><span>Υπόλοιπο</span><strong>{money(balance)}</strong><small><CheckCircle2 size={14} /> προ φόρων</small></div>
      </div>
    </section>
  );
}

function AppointmentCard({ item, onTogglePaid, onCancel }) {
  return (
    <article className="appointment-card">
      <div className="appointment-time">
        <strong>{item.time}</strong>
        <span className={item.paid ? "status-badge paid" : "status-badge unpaid"}>
          {item.paid ? <Check size={9} /> : <Clock3 size={9} />}
          {item.paid ? "Πληρωμένο" : "Εκκρεμεί"}
        </span>
      </div>
      <div className="appointment-info"><strong>{item.clientName}</strong><span>{item.service}</span><small>{money(item.amount)}{item.receiptIssued ? " · Απόδειξη ✓" : ""}</small></div>
      <div className="appointment-actions">
        <button className={item.paid ? "paid-button is-paid" : "paid-button"} onClick={() => onTogglePaid(item.id)} title={item.paid ? "Σήμανση ως απλήρωτο" : "Σήμανση ως πληρωμένο"} aria-label={item.paid ? "Σήμανση ως απλήρωτο" : "Σήμανση ως πληρωμένο"}>
          {item.paid ? <Check size={17} /> : <CircleDollarSign size={17} />}
        </button>
        <button className="tiny-icon-button" onClick={() => onCancel(item.id)} title="Ακύρωση ραντεβού" aria-label="Ακύρωση ραντεβού"><X size={16} /></button>
      </div>
    </article>
  );
}

function CalendarGrid({ appointments, selectedDate, setSelectedDate, monthCursor }) {
  const year = monthCursor.getFullYear();
  const month = monthCursor.getMonth();
  const firstDay = new Date(year, month, 1);
  const offset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, index) => index + 1)];
  while (cells.length % 7 !== 0) cells.push(null);
  const labels = ["Δε", "Τρ", "Τε", "Πε", "Πα", "Σα", "Κυ"];
  const appointmentDates = new Set(appointments.map((item) => item.date));
  return <div className="calendar-card">
    <div className="calendar-weekdays">{labels.map((label) => <span key={label}>{label}</span>)}</div>
    <div className="calendar-days">{cells.map((day, index) => {
      if (!day) return <span className="calendar-cell blank" key={"blank-" + index} />;
      const date = isoDate(new Date(year, month, day));
      const count = appointments.filter((item) => item.date === date).length;
      return <button key={date} onClick={() => setSelectedDate(date)} className={"calendar-cell" + (selectedDate === date ? " selected" : "") + (date === isoDate(new Date()) ? " today" : "")}>
        <span>{day}</span>{appointmentDates.has(date) && <i className={count > 1 ? "multiple" : ""} />}
      </button>;
    })}</div>
  </div>;
}

function ClientDetail({ client }) {
  return <div className="client-detail">
    <div className="client-profile-card">
      <span className="client-avatar large">{initials(client.name)}</span>
      <div><h2>{client.name}</h2><p>{client.phone || "Δεν έχει προστεθεί τηλέφωνο"}</p></div>
    </div>
    <div className="client-summary">
      <div><span>Ραντεβού</span><strong>{client.visits}</strong></div>
      <div><span>Σύνολο πληρωμών</span><strong>{money(client.total)}</strong></div>
      <div><span>Τελευταίο ραντεβού</span><strong>{shortDate(client.lastVisit)}</strong></div>
    </div>
    <div className="section-heading"><div><h2>Ιστορικό ραντεβού</h2><p>Χωρίς σημειώσεις υγείας</p></div></div>
    <div className="history-list">
      {client.history.map((item) => <div className="history-row" key={item.id}>
        <span className="history-date"><strong>{shortDate(item.date)}</strong><small>{item.time}</small></span>
        <span className="history-service"><strong>{item.service}</strong><small>{item.paid ? "Πληρώθηκε" : "Εκκρεμεί"}</small></span>
        <strong>{money(item.amount)}</strong>
      </div>)}
      {!client.history.length && <div className="empty-inline">Δεν υπάρχει ακόμη ιστορικό ραντεβού.</div>}
    </div>
  </div>;
}

function Modal({ title, onClose, children }) {
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="modal-sheet" role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal-heading"><h2>{title}</h2><button className="icon-button" onClick={onClose} aria-label="Κλείσιμο"><X size={20} /></button></div>
      {children}
    </section>
  </div>;
}

export default App;
