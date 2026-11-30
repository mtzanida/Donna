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

// ── Storage keys ────────────────────────────────────────────────────────────
const STORAGE = {
  appointments: "donna.appointments.v2",
  clients:      "donna.clients.v2",
  expenses:     "donna.expenses.v2",
  lang:         "donna.lang.v1",
  user:         "donna.user.v1",
};

// ── Strings ─────────────────────────────────────────────────────────────────
const STRINGS = {
  en: {
    // top bar
    settings: "Settings",
    // greeting
    greeting: (name) => `Good morning, ${name}!`,
    tagline: "Your business, in order.",
    // welcome screen
    welcomeTitle: "Welcome to Donna 🎃",
    welcomeSub: "What's your name?",
    welcomePlaceholder: "Enter your name…",
    welcomeButton: "Let's go!",
    welcomeNameRequired: "Please enter your name to continue.",
    // tabs
    tabHome:     "Home",
    tabCalendar: "Appointments",
    tabClients:  "Clients",
    tabExpenses: "Expenses",
    tabStats:    "Stats",
    // home
    today: "Today",
    todaySchedule: "Your schedule",
    appointmentsCount: (n) => n === 1 ? "1 appointment" : `${n} appointments`,
    calendar: "Calendar",
    recentClients: "Recent clients",
    recentClientsSub: "Their history at a glance",
    allClients: "All",
    noClientsInline: "Your clients will appear here.",
    // calendar tab
    scheduleEyebrow: "Your schedule",
    prevMonth: "Previous month",
    nextMonth: "Next month",
    goToday: "Today",
    dayAppointmentsCount: (n) => n === 1 ? "1 appointment" : `${n} appointments`,
    emptyDay: "Empty night",
    emptyDaySub: "No appointments recorded.",
    // clients tab
    clientsEyebrow: "Client list",
    clientsTitle: "Clients",
    searchPlaceholder: "Search client",
    noClientsFound: "No clients found",
    noClientsFoundSub: "Add a client through a new appointment.",
    // client detail
    appointments: "Appointments",
    totalPayments: "Total payments",
    lastAppointment: "Last appointment",
    appointmentHistory: "Appointment history",
    historyNote: "No health notes",
    paid: "Paid",
    pending: "Pending",
    noHistory: "No appointment history yet.",
    noPhone: "No phone number added",
    // expenses tab
    expensesEyebrow: "Log expenses",
    expensesTitle: "Expenses",
    expensesListTitle: "Entries",
    expensesListSub: "Recurring expenses count every month.",
    monthly: "monthly",
    deleteExpense: (title) => `Delete ${title}`,
    noExpenses: "No expenses yet",
    noExpensesSub: "Log your fixed costs or daily expenses.",
    // stats tab
    statsEyebrow: "Your business at a glance",
    statsTitle: "Stats",
    paidAppointments: "Paid appointments",
    totalClients: "Total clients",
    avgPayment: "Average payment",
    balanceNote: "Balance is income minus recorded expenses, before taxes and contributions.",
    // stats panel
    summary: "Summary",
    thisMonth: "This month",
    thisYear: "This year",
    month: "Month",
    year: "Year",
    income: "Income",
    incomeSub: "receipts",
    expensesTile: "Expenses",
    expensesSub: "recorded",
    balance: "Balance",
    balanceSub: "pre-tax",
    // appointment card
    paidLabel: "Paid",
    unpaidLabel: "Pending",
    markPaid: "Mark as paid",
    markUnpaid: "Mark as unpaid",
    cancelAppt: "Cancel appointment",
    // appointment form
    newAppointment: "New appointment",
    clientName: "Client name",
    clientNamePlaceholder: "e.g. Maria K.",
    phoneOptional: "Phone (optional)",
    phonePlaceholder: "69…",
    date: "Date",
    time: "Time",
    service: "Service",
    serviceDefault: "Appointment",
    amount: "Amount (€)",
    paidCheckbox: "Paid",
    saveAppointment: "Save appointment",
    // expense form
    newExpense: "New expense",
    description: "Description",
    descriptionPlaceholder: "e.g. Studio rent",
    amountLabel: "Amount (€)",
    dateLabel: "Date",
    recurring: "Repeats every month",
    saveExpense: "Save expense",
    // modal
    close: "Close",
    // back button
    back: "Back",
    // empty states
    noAppointmentsToday: "No appointments today",
    noAppointmentsTodaySub: "Add a new appointment to the haunted calendar.",
    emptyNight: "Empty night",
    emptyNightSub: "No appointment recorded.",
    // language switch
    langSwitch: "EN",
  },
  el: {
    settings: "Ρυθμίσεις",
    greeting: (name) => `Καλημέρα, ${name}!`,
    tagline: "Η δουλειά σου, σε τάξη.",
    // welcome screen
    welcomeTitle: "Καλώς ήρθες στη Donna 🎃",
    welcomeSub: "Πώς σε λένε;",
    welcomePlaceholder: "Γράψε το όνομά σου…",
    welcomeButton: "Πάμε!",
    welcomeNameRequired: "Γράψε το όνομά σου για να συνεχίσεις.",
    tabHome:     "Αρχική",
    tabCalendar: "Ραντεβού",
    tabClients:  "Πελάτες",
    tabExpenses: "Έξοδα",
    tabStats:    "Stats",
    today: "Σήμερα",
    todaySchedule: "Το πρόγραμμά σου",
    appointmentsCount: (n) => `${n} ραντεβού`,
    calendar: "Ημερολόγιο",
    recentClients: "Πρόσφατοι πελάτες",
    recentClientsSub: "Το ιστορικό τους με μια ματιά",
    allClients: "Όλοι",
    noClientsInline: "Οι πελάτες σου θα εμφανιστούν εδώ.",
    scheduleEyebrow: "Το πρόγραμμά σου",
    prevMonth: "Προηγούμενος μήνας",
    nextMonth: "Επόμενος μήνας",
    goToday: "Σήμερα",
    dayAppointmentsCount: (n) => `${n} ραντεβού`,
    emptyDay: "Κενή νύχτα",
    emptyDaySub: "Δεν υπάρχει καταχωρημένο ραντεβού.",
    clientsEyebrow: "Πελατολόγιο",
    clientsTitle: "Πελάτες",
    searchPlaceholder: "Αναζήτηση πελάτη",
    noClientsFound: "Δεν βρέθηκαν πελάτες",
    noClientsFoundSub: "Πρόσθεσε έναν πελάτη μέσα από νέο ραντεβού.",
    appointments: "Ραντεβού",
    totalPayments: "Σύνολο πληρωμών",
    lastAppointment: "Τελευταίο ραντεβού",
    appointmentHistory: "Ιστορικό ραντεβού",
    historyNote: "Χωρίς σημειώσεις υγείας",
    paid: "Πληρώθηκε",
    pending: "Εκκρεμεί",
    noHistory: "Δεν υπάρχει ακόμη ιστορικό ραντεβού.",
    noPhone: "Δεν έχει προστεθεί τηλέφωνο",
    expensesEyebrow: "Καταχώριση εξόδων",
    expensesTitle: "Έξοδα",
    expensesListTitle: "Καταχωρήσεις",
    expensesListSub: "Τα επαναλαμβανόμενα έξοδα μετράνε σε κάθε μήνα.",
    monthly: "κάθε μήνα",
    deleteExpense: (title) => `Διαγραφή ${title}`,
    noExpenses: "Κανένα έξοδο ακόμα",
    noExpensesSub: "Ούτε καλό ούτε κακό — καταχώρισε τα πάγια σου.",
    statsEyebrow: "Η εικόνα της δουλειάς σου",
    statsTitle: "Στατιστικά",
    paidAppointments: "Πληρωμένα ραντεβού",
    totalClients: "Συνολικοί πελάτες",
    avgPayment: "Μέση πληρωμή",
    balanceNote: "Το υπόλοιπο είναι έσοδα μείον τα καταχωρημένα έξοδα, πριν από φόρους και εισφορές.",
    summary: "Σύνοψη",
    thisMonth: "Αυτόν τον μήνα",
    thisYear: "Φέτος",
    month: "Μήνας",
    year: "Έτος",
    income: "Έσοδα",
    incomeSub: "εισπράξεις",
    expensesTile: "Έξοδα",
    expensesSub: "καταχωρημένα",
    balance: "Υπόλοιπο",
    balanceSub: "προ φόρων",
    paidLabel: "Πληρωμένο",
    unpaidLabel: "Εκκρεμεί",
    markPaid: "Σήμανση ως πληρωμένο",
    markUnpaid: "Σήμανση ως απλήρωτο",
    cancelAppt: "Ακύρωση ραντεβού",
    newAppointment: "Νέο ραντεβού",
    clientName: "Όνομα πελάτη",
    clientNamePlaceholder: "π.χ. Μαρία Κ.",
    phoneOptional: "Τηλέφωνο, προαιρετικά",
    phonePlaceholder: "69...",
    date: "Ημερομηνία",
    time: "Ώρα",
    service: "Υπηρεσία",
    serviceDefault: "Ραντεβού",
    amount: "Ποσό (€)",
    paidCheckbox: "Πληρώθηκε",
    saveAppointment: "Αποθήκευση ραντεβού",
    newExpense: "Νέο έξοδο",
    description: "Περιγραφή",
    descriptionPlaceholder: "π.χ. Ενοίκιο χώρου",
    amountLabel: "Ποσό (€)",
    dateLabel: "Ημερομηνία",
    recurring: "Επαναλαμβάνεται κάθε μήνα",
    saveExpense: "Αποθήκευση εξόδου",
    close: "Κλείσιμο",
    back: "Πίσω",
    noAppointmentsToday: "Κανένα ραντεβού σήμερα",
    noAppointmentsTodaySub: "Πρόσθεσε ένα νέο ραντεβού στο σκοτεινό ημερολόγιο.",
    emptyNight: "Κενή νύχτα",
    emptyNightSub: "Δεν υπάρχει καταχωρημένο ραντεβού.",
    langSwitch: "ΕΛ",
  },
};

const WEEKDAYS = {
  en: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
  el: ["Δε", "Τρ", "Τε", "Πε", "Πα", "Σα", "Κυ"],
};

// ── Date / number helpers (locale-aware) ────────────────────────────────────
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

function money(value, lang) {
  const locale = lang === "el" ? "el-GR" : "en-GB";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value || 0);
}

function shortDate(value, lang) {
  if (!value) return "—";
  const locale = lang === "el" ? "el-GR" : "en-GB";
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short" }).format(
    new Date(value + "T12:00:00")
  );
}

function longDate(value, lang) {
  const locale = lang === "el" ? "el-GR" : "en-GB";
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(value + "T12:00:00"));
}

function monthLabel(value, lang) {
  const locale = lang === "el" ? "el-GR" : "en-GB";
  return new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(value);
}

// ── Demo data ───────────────────────────────────────────────────────────────
const demoClients = [
  { id: "client-1", name: "Maria K.",    phone: "690 000 0001" },
  { id: "client-2", name: "Elena P.",    phone: "690 000 0002" },
  { id: "client-3", name: "George N.",   phone: "690 000 0003" },
  { id: "client-4", name: "Kate S.",     phone: "690 000 0004" },
];

function demoAppointments() {
  return [
    { id: "appt-1", clientId: "client-1", clientName: "Maria K.",  date: shiftDate(0),  time: "10:00", service: "Reflexology", amount: 35, paid: true,  status: "completed" },
    { id: "appt-2", clientId: "client-2", clientName: "Elena P.",  date: shiftDate(0),  time: "12:30", service: "Reflexology", amount: 35, paid: false, status: "booked"    },
    { id: "appt-3", clientId: "client-3", clientName: "George N.", date: shiftDate(0),  time: "16:00", service: "Reflexology", amount: 30, paid: false, status: "booked"    },
    { id: "appt-4", clientId: "client-1", clientName: "Maria K.",  date: shiftDate(-4), time: "11:00", service: "Reflexology", amount: 35, paid: true,  status: "completed" },
    { id: "appt-5", clientId: "client-2", clientName: "Elena P.",  date: shiftDate(-8), time: "17:00", service: "Reflexology", amount: 35, paid: true,  status: "completed" },
    { id: "appt-6", clientId: "client-4", clientName: "Kate S.",   date: shiftDate(1),  time: "09:30", service: "Reflexology", amount: 35, paid: false, status: "booked"    },
  ];
}

function demoExpenses() {
  return [
    { id: "expense-1", title: "Studio rent",  amount: 250, date: isoDate(new Date(new Date().getFullYear(), new Date().getMonth(), 1)), recurring: true  },
    { id: "expense-2", title: "Supplies",      amount: 45,  date: shiftDate(-3), recurring: false },
    { id: "expense-3", title: "Internet",      amount: 25,  date: isoDate(new Date(new Date().getFullYear(), new Date().getMonth(), 1)), recurring: true  },
  ];
}

// ── App ─────────────────────────────────────────────────────────────────────
function App() {
  const today = isoDate(new Date());

  const [lang, setLang] = useState(() => readStore(STORAGE.lang, "en"));
  const s = STRINGS[lang];

  const [userName, setUserName] = useState(() => readStore(STORAGE.user, ""));

  const [appointments, setAppointments] = useState(() => readStore(STORAGE.appointments, demoAppointments()));
  const [clients,      setClients]      = useState(() => readStore(STORAGE.clients,      demoClients));
  const [expenses,     setExpenses]     = useState(() => readStore(STORAGE.expenses,     demoExpenses()));
  const [activeTab,    setActiveTab]    = useState("home");
  const [selectedDate, setSelectedDate] = useState(today);
  const [period,       setPeriod]       = useState("month");
  const [monthCursor,  setMonthCursor]  = useState(() => new Date());
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [showExpenseForm,     setShowExpenseForm]     = useState(false);
  const [selectedClient,      setSelectedClient]      = useState(null);
  const [searchText,          setSearchText]          = useState("");

  useEffect(() => localStorage.setItem(STORAGE.appointments, JSON.stringify(appointments)), [appointments]);
  useEffect(() => localStorage.setItem(STORAGE.clients,      JSON.stringify(clients)),      [clients]);
  useEffect(() => localStorage.setItem(STORAGE.expenses,     JSON.stringify(expenses)),     [expenses]);
  useEffect(() => localStorage.setItem(STORAGE.lang,         JSON.stringify(lang)),         [lang]);
  useEffect(() => localStorage.setItem(STORAGE.user,         JSON.stringify(userName)),     [userName]);

  function toggleLang() {
    setLang((l) => (l === "en" ? "el" : "en"));
  }

  // ── Derived state ──────────────────────────────────────────────────────────
  const activeAppointments = useMemo(
    () => appointments.filter((item) => item.status !== "cancelled"),
    [appointments]
  );

  const dashboardStats = useMemo(() => {
    const now = new Date();
    const monthStart    = isoDate(new Date(now.getFullYear(), now.getMonth(), 1));
    const monthEnd      = isoDate(new Date(now.getFullYear(), now.getMonth() + 1, 0));
    const yearStart     = now.getFullYear() + "-01-01";
    const yearToDateEnd = isoDate(now);

    const inPeriod = (date, mode) =>
      mode === "month"
        ? date >= monthStart && date <= monthEnd
        : date >= yearStart && date <= yearToDateEnd;

    const revenue = (mode) =>
      activeAppointments
        .filter((item) => item.paid && inPeriod(item.date, mode))
        .reduce((sum, item) => sum + Number(item.amount || 0), 0);

    const expenseTotal = (mode) =>
      expenses.reduce((sum, item) => {
        const periodStart = mode === "month" ? monthStart : yearStart;
        const periodEnd   = mode === "month" ? monthEnd   : yearToDateEnd;
        if (!item.recurring) {
          return sum + (item.date >= periodStart && item.date <= periodEnd ? Number(item.amount || 0) : 0);
        }
        if (item.date > periodEnd) return sum;
        const recurringStart = item.date > periodStart ? item.date : periodStart;
        const start  = new Date(recurringStart + "T12:00:00");
        const end    = new Date(periodEnd      + "T12:00:00");
        const months = Math.max(0,
          (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth() + 1
        );
        return sum + Number(item.amount || 0) * months;
      }, 0);

    return {
      monthIncome:   revenue("month"),
      monthExpenses: expenseTotal("month"),
      yearIncome:    revenue("year"),
      yearExpenses:  expenseTotal("year"),
    };
  }, [activeAppointments, expenses]);

  const shownIncome   = period === "month" ? dashboardStats.monthIncome   : dashboardStats.yearIncome;
  const shownExpenses = period === "month" ? dashboardStats.monthExpenses : dashboardStats.yearExpenses;
  const shownBalance  = shownIncome - shownExpenses;

  const todayAppointments = useMemo(
    () => activeAppointments.filter((item) => item.date === today).sort((a, b) => a.time.localeCompare(b.time)),
    [activeAppointments, today]
  );

  const dayAppointments = useMemo(
    () => activeAppointments.filter((item) => item.date === selectedDate).sort((a, b) => a.time.localeCompare(b.time)),
    [activeAppointments, selectedDate]
  );

  const clientRows = useMemo(() =>
    clients.map((client) => {
      const history = activeAppointments
        .filter((item) => item.clientId === client.id || item.clientName === client.name)
        .sort((a, b) => b.date.localeCompare(a.date));
      const total = history.filter((item) => item.paid).reduce((sum, item) => sum + Number(item.amount || 0), 0);
      return { ...client, history, total, visits: history.length, lastVisit: history[0]?.date || "" };
    }).sort((a, b) => (b.lastVisit || "").localeCompare(a.lastVisit || "")),
  [clients, activeAppointments]);

  const filteredClients = clientRows.filter((client) =>
    client.name.toLocaleLowerCase("el").includes(searchText.toLocaleLowerCase("el"))
  );

  // ── Handlers ───────────────────────────────────────────────────────────────
  function addAppointment(event) {
    event.preventDefault();
    const data   = new FormData(event.currentTarget);
    const name   = String(data.get("clientName") || "").trim();
    let   client = clients.find((item) => item.name.toLocaleLowerCase("el") === name.toLocaleLowerCase("el"));
    if (!client) {
      client = { id: makeId(), name, phone: String(data.get("phone") || "").trim() };
      setClients((current) => [...current, client]);
    }
    const newAppointment = {
      id:         makeId(),
      clientId:   client.id,
      clientName: client.name,
      date:       String(data.get("date")),
      time:       String(data.get("time")),
      service:    String(data.get("service") || s.serviceDefault),
      amount:     Number(data.get("amount") || 0),
      paid:       data.get("paid") === "on",
      status:     "booked",
    };
    setAppointments((current) => [...current, newAppointment]);
    setSelectedDate(newAppointment.date);
    setShowAppointmentForm(false);
  }

  function addExpense(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setExpenses((current) => [...current, {
      id:        makeId(),
      title:     String(data.get("title") || "").trim(),
      amount:    Number(data.get("amount") || 0),
      date:      String(data.get("date")),
      recurring: data.get("recurring") === "on",
    }]);
    setShowExpenseForm(false);
  }

  function togglePaid(id) {
    setAppointments((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, paid: !item.paid, status: item.paid ? "booked" : "completed" }
          : item
      )
    );
  }

  function cancelAppointment(id) {
    setAppointments((current) =>
      current.map((item) => item.id === id ? { ...item, status: "cancelled" } : item)
    );
  }

  function setTab(tab) {
    setActiveTab(tab);
    setSelectedClient(null);
  }

  const tabs = [
    { id: "home",     label: s.tabHome,     icon: LayoutDashboard },
    { id: "calendar", label: s.tabCalendar, icon: CalendarDays    },
    { id: "clients",  label: s.tabClients,  icon: UsersRound      },
    { id: "expenses", label: s.tabExpenses, icon: Wallet          },
    { id: "stats",    label: s.tabStats,    icon: CircleDollarSign },
  ];

  // ── Render ─────────────────────────────────────────────────────────────────
  if (!userName) {
    return <WelcomeScreen lang={lang} s={s} onName={(name) => setUserName(name)} toggleLang={toggleLang} />;
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <img src={`${import.meta.env.BASE_URL}donna.png`} alt="Donna" className="brand-donna" />
          <span>Donna</span>
        </div>
        <div className="topbar-actions">
          <button className="lang-button" onClick={toggleLang} aria-label="Switch language">
            {lang === "en" ? "ΕΛ" : "EN"}
          </button>
          <button className="avatar-button" aria-label={s.settings}><Settings2 size={19} /></button>
        </div>
      </header>

      <main className="main-content">

        {/* ── Home ── */}
        {activeTab === "home" && (
          <section className="view">
            <div className="greeting-row">
              <div>
                <p className="eyebrow">{longDate(today, lang)}</p>
                <h1>{s.greeting(userName)}</h1>
                <p className="subheading">{s.tagline}</p>
              </div>
              <button className="primary-round" onClick={() => setShowAppointmentForm(true)} aria-label={s.newAppointment}>
                <Plus size={22} />
              </button>
            </div>

            <StatsPanel period={period} setPeriod={setPeriod} income={shownIncome} expenses={shownExpenses} balance={shownBalance} lang={lang} s={s} />

            <div className="section-heading">
              <div>
                <h2>{s.today}</h2>
                <p>{todayAppointments.length ? s.appointmentsCount(todayAppointments.length) : s.todaySchedule}</p>
              </div>
              <button className="text-button" onClick={() => setTab("calendar")}>{s.calendar} <ArrowRight size={15} /></button>
            </div>

            {todayAppointments.length ? (
              <div className="appointment-list">
                {todayAppointments.map((item) => (
                  <AppointmentCard key={item.id} item={item} onTogglePaid={togglePaid} onCancel={cancelAppointment} lang={lang} s={s} />
                ))}
              </div>
            ) : (
              <div className="empty-card">
                <Ghost size={24} />
                <strong>{s.noAppointmentsToday}</strong>
                <span>{s.noAppointmentsTodaySub}</span>
              </div>
            )}

            <div className="section-heading clients-heading">
              <div><h2>{s.recentClients}</h2><p>{s.recentClientsSub}</p></div>
              <button className="text-button" onClick={() => setTab("clients")}>{s.allClients} <ArrowRight size={15} /></button>
            </div>
            <div className="client-mini-list">
              {clientRows.slice(0, 3).map((client) => (
                <button className="client-mini" key={client.id} onClick={() => { setSelectedClient(client); setActiveTab("clients"); }}>
                  <span className="client-avatar">{initials(client.name)}</span>
                  <span className="client-mini-copy">
                    <strong>{client.name}</strong>
                    <small>{s.appointmentsCount(client.visits)} · {shortDate(client.lastVisit, lang)}</small>
                  </span>
                  <ChevronRight size={18} />
                </button>
              ))}
              {!clientRows.length && <div className="empty-inline">{s.noClientsInline}</div>}
            </div>
          </section>
        )}

        {/* ── Calendar ── */}
        {activeTab === "calendar" && (
          <section className="view">
            <div className="page-title-row">
              <div><p className="eyebrow">{s.scheduleEyebrow}</p><h1>{s.tabCalendar}</h1></div>
              <button className="primary-round" onClick={() => setShowAppointmentForm(true)} aria-label={s.newAppointment}><Plus size={22} /></button>
            </div>
            <div className="month-switcher">
              <button className="icon-button" onClick={() => setMonthCursor(new Date(monthCursor.getFullYear(), monthCursor.getMonth() - 1, 1))} aria-label={s.prevMonth}><ChevronLeft size={19} /></button>
              <strong>{monthLabel(monthCursor, lang)}</strong>
              <button className="icon-button" onClick={() => setMonthCursor(new Date(monthCursor.getFullYear(), monthCursor.getMonth() + 1, 1))} aria-label={s.nextMonth}><ChevronRight size={19} /></button>
            </div>
            <CalendarGrid appointments={activeAppointments} selectedDate={selectedDate} setSelectedDate={setSelectedDate} monthCursor={monthCursor} lang={lang} />
            <div className="section-heading calendar-day-heading">
              <div>
                <h2>{selectedDate === today ? s.today : longDate(selectedDate, lang)}</h2>
                <p>{s.dayAppointmentsCount(dayAppointments.length)}</p>
              </div>
              <button className="text-button" onClick={() => setSelectedDate(today)}>{s.goToday}</button>
            </div>
            {dayAppointments.length
              ? dayAppointments.map((item) => (
                  <AppointmentCard key={item.id} item={item} onTogglePaid={togglePaid} onCancel={cancelAppointment} lang={lang} s={s} />
                ))
              : (
                <div className="empty-card compact-empty">
                  <Ghost size={22} />
                  <strong>{s.emptyDay}</strong>
                  <span>{s.emptyDaySub}</span>
                </div>
              )
            }
          </section>
        )}

        {/* ── Clients ── */}
        {activeTab === "clients" && (
          <section className="view">
            <div className="page-title-row">
              <div><p className="eyebrow">{s.clientsEyebrow}</p><h1>{selectedClient ? selectedClient.name : s.clientsTitle}</h1></div>
              {selectedClient
                ? <button className="icon-button" onClick={() => setSelectedClient(null)} aria-label={s.back}><ArrowLeft size={20} /></button>
                : null
              }
            </div>
            {selectedClient ? (
              <ClientDetail client={clientRows.find((row) => row.id === selectedClient.id) || selectedClient} lang={lang} s={s} />
            ) : (
              <>
                <label className="search-box">
                  <Search size={18} />
                  <input value={searchText} onChange={(event) => setSearchText(event.target.value)} placeholder={s.searchPlaceholder} />
                </label>
                <div className="client-list">
                  {filteredClients.map((client) => (
                    <button className="client-row" key={client.id} onClick={() => setSelectedClient(client)}>
                      <span className="client-avatar">{initials(client.name)}</span>
                      <span className="client-row-copy">
                        <strong>{client.name}</strong>
                        <small>{s.appointmentsCount(client.visits)} · {shortDate(client.lastVisit, lang)}</small>
                      </span>
                      <span className="client-total">{money(client.total, lang)}</span>
                      <ChevronRight size={17} />
                    </button>
                  ))}
                  {!filteredClients.length && (
                    <div className="empty-card">
                      <Ghost size={24} />
                      <strong>{s.noClientsFound}</strong>
                      <span>{s.noClientsFoundSub}</span>
                    </div>
                  )}
                </div>
              </>
            )}
          </section>
        )}

        {/* ── Expenses ── */}
        {activeTab === "expenses" && (
          <section className="view">
            <div className="page-title-row">
              <div><p className="eyebrow">{s.expensesEyebrow}</p><h1>{s.expensesTitle}</h1></div>
              <button className="primary-round" onClick={() => setShowExpenseForm(true)} aria-label={s.newExpense}><Plus size={22} /></button>
            </div>
            <StatsPanel period={period} setPeriod={setPeriod} income={shownIncome} expenses={shownExpenses} balance={shownBalance} lang={lang} s={s} />
            <div className="section-heading">
              <div><h2>{s.expensesListTitle}</h2><p>{s.expensesListSub}</p></div>
            </div>
            <div className="expense-list">
              {expenses.slice().sort((a, b) => b.date.localeCompare(a.date)).map((item) => (
                <div className="expense-row" key={item.id}>
                  <span className="expense-icon"><CreditCard size={18} /></span>
                  <span className="expense-copy">
                    <strong>{item.title}</strong>
                    <small>{shortDate(item.date, lang)}{item.recurring ? ` · ${s.monthly}` : ""}</small>
                  </span>
                  <strong className="expense-amount">−{money(item.amount, lang)}</strong>
                  <button
                    className="tiny-icon-button"
                    onClick={() => setExpenses((current) => current.filter((e) => e.id !== item.id))}
                    aria-label={s.deleteExpense(item.title)}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
              {!expenses.length && (
                <div className="empty-card">
                  <Skull size={24} />
                  <strong>{s.noExpenses}</strong>
                  <span>{s.noExpensesSub}</span>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ── Stats ── */}
        {activeTab === "stats" && (
          <section className="view">
            <div className="page-title-row">
              <div><p className="eyebrow">{s.statsEyebrow}</p><h1>{s.statsTitle}</h1></div>
              <button className="icon-button" onClick={() => setPeriod(period === "month" ? "year" : "month")}>
                <ChevronDown size={18} /><span>{period === "month" ? s.month : s.year}</span>
              </button>
            </div>
            <div className="period-switch" role="group" aria-label={s.statsEyebrow}>
              <button className={period === "month" ? "selected" : ""} onClick={() => setPeriod("month")}>{s.month}</button>
              <button className={period === "year"  ? "selected" : ""} onClick={() => setPeriod("year")}>{s.year}</button>
            </div>
            <StatsPanel period={period} setPeriod={setPeriod} income={shownIncome} expenses={shownExpenses} balance={shownBalance} lang={lang} s={s} hideToggle />
            <div className="stat-detail-grid">
              <div className="detail-stat"><span>{s.paidAppointments}</span><strong>{activeAppointments.filter((item) => item.paid).length}</strong></div>
              <div className="detail-stat"><span>{s.totalClients}</span><strong>{clients.length}</strong></div>
              <div className="detail-stat">
                <span>{s.avgPayment}</span>
                <strong>{money(
                  activeAppointments.filter((item) => item.paid).length
                    ? activeAppointments.filter((item) => item.paid).reduce((sum, item) => sum + Number(item.amount || 0), 0) /
                      activeAppointments.filter((item) => item.paid).length
                    : 0,
                  lang
                )}</strong>
              </div>
            </div>
            <div className="notice-card"><CheckCircle2 size={19} /><span>{s.balanceNote}</span></div>
          </section>
        )}
      </main>

      {/* ── Bottom nav ── */}
      <nav className="bottom-nav" aria-label="Navigation">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} className={activeTab === id ? "nav-item active" : "nav-item"} onClick={() => setTab(id)}>
            <span className="nav-icon-wrap">
              <Icon size={20} strokeWidth={activeTab === id ? 2.5 : 2} className="nav-icon-normal" />
              <img src={`${import.meta.env.BASE_URL}ghost.png`} alt="" aria-hidden="true" className="nav-icon-ghost" />
            </span>
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {/* ── Appointment form modal ── */}
      {showAppointmentForm && (
        <Modal title={s.newAppointment} onClose={() => setShowAppointmentForm(false)} closeLabel={s.close}>
          <form className="form-stack" onSubmit={addAppointment}>
            <label>{s.clientName}<input name="clientName" required list="client-options" placeholder={s.clientNamePlaceholder} autoComplete="off" /></label>
            <datalist id="client-options">{clients.map((client) => <option key={client.id} value={client.name} />)}</datalist>
            <label>{s.phoneOptional}<input name="phone" type="tel" placeholder={s.phonePlaceholder} /></label>
            <div className="form-row">
              <label>{s.date}<input name="date" type="date" defaultValue={selectedDate || today} required /></label>
              <label>{s.time}<input name="time" type="time" defaultValue="10:00" required /></label>
            </div>
            <label>{s.service}<input name="service" defaultValue="Reflexology" /></label>
            <label>{s.amount}<input name="amount" type="number" min="0" step="0.01" defaultValue="35" required /></label>
            <div className="check-row">
              <label><input name="paid" type="checkbox" /> {s.paidCheckbox}</label>
            </div>
            <button className="submit-button" type="submit">{s.saveAppointment}</button>
          </form>
        </Modal>
      )}

      {/* ── Expense form modal ── */}
      {showExpenseForm && (
        <Modal title={s.newExpense} onClose={() => setShowExpenseForm(false)} closeLabel={s.close}>
          <form className="form-stack" onSubmit={addExpense}>
            <label>{s.description}<input name="title" required placeholder={s.descriptionPlaceholder} /></label>
            <div className="form-row">
              <label>{s.amountLabel}<input name="amount" type="number" min="0" step="0.01" required placeholder="0" /></label>
              <label>{s.dateLabel}<input name="date" type="date" defaultValue={today} required /></label>
            </div>
            <label className="checkbox-line"><input name="recurring" type="checkbox" /> {s.recurring}</label>
            <button className="submit-button" type="submit">{s.saveExpense}</button>
          </form>
        </Modal>
      )}
    </div>
  );
}

// ── Helpers ──────────────────────────────────────────────────────────────────
function initials(name) {
  return String(name || "?").split(" ").map((part) => part.charAt(0)).slice(0, 2).join("").replace(/[.,]/g, "");
}

// ── StatsPanel ───────────────────────────────────────────────────────────────
function StatsPanel({ period, setPeriod, income, expenses, balance, lang, s, hideToggle = false }) {
  const fmt = (v) => money(v, lang);
  return (
    <section className="stats-card">
      <div className="stats-topline">
        <div><span className="eyebrow">{s.summary}</span><h2>{period === "month" ? s.thisMonth : s.thisYear}</h2></div>
        {!hideToggle && (
          <div className="period-switch compact" role="group" aria-label={s.summary}>
            <button className={period === "month" ? "selected" : ""} onClick={() => setPeriod("month")}>{s.month}</button>
            <button className={period === "year"  ? "selected" : ""} onClick={() => setPeriod("year")}>{s.year}</button>
          </div>
        )}
      </div>
      <div className="stats-values">
        <div className="stat-tile income">
          <span>{s.income}</span><strong>{fmt(income)}</strong>
          <small><ArrowUpRight size={14} /> {s.incomeSub}</small>
        </div>
        <div className="stat-tile costs">
          <span>{s.expensesTile}</span><strong>{fmt(expenses)}</strong>
          <small><ArrowDownRight size={14} /> {s.expensesSub}</small>
        </div>
        <div className="stat-tile balance">
          <span>{s.balance}</span><strong>{fmt(balance)}</strong>
          <small><CheckCircle2 size={14} /> {s.balanceSub}</small>
        </div>
      </div>
    </section>
  );
}

// ── AppointmentCard ───────────────────────────────────────────────────────────
function AppointmentCard({ item, onTogglePaid, onCancel, lang, s }) {
  return (
    <article className="appointment-card">
      <div className="appointment-time">
        <strong>{item.time}</strong>
        <span className={item.paid ? "status-badge paid" : "status-badge unpaid"}>
          {item.paid ? <Check size={9} /> : <Clock3 size={9} />}
          {item.paid ? s.paidLabel : s.unpaidLabel}
        </span>
      </div>
      <div className="appointment-info">
        <strong>{item.clientName}</strong>
        <span>{item.service}</span>
        <small>{money(item.amount, lang)}</small>
      </div>
      <div className="appointment-actions">
        <button
          className={item.paid ? "paid-button is-paid" : "paid-button"}
          onClick={() => onTogglePaid(item.id)}
          title={item.paid ? s.markUnpaid : s.markPaid}
          aria-label={item.paid ? s.markUnpaid : s.markPaid}
        >
          {item.paid ? <Check size={17} /> : <CircleDollarSign size={17} />}
        </button>
        <button className="tiny-icon-button" onClick={() => onCancel(item.id)} title={s.cancelAppt} aria-label={s.cancelAppt}>
          <X size={16} />
        </button>
      </div>
    </article>
  );
}

// ── CalendarGrid ──────────────────────────────────────────────────────────────
function CalendarGrid({ appointments, selectedDate, setSelectedDate, monthCursor, lang }) {
  const year  = monthCursor.getFullYear();
  const month = monthCursor.getMonth();
  const firstDay    = new Date(year, month, 1);
  const offset      = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  while (cells.length % 7 !== 0) cells.push(null);
  const labels = WEEKDAYS[lang] || WEEKDAYS.en;
  const appointmentDates = new Set(appointments.map((item) => item.date));
  return (
    <div className="calendar-card">
      <div className="calendar-weekdays">{labels.map((label) => <span key={label}>{label}</span>)}</div>
      <div className="calendar-days">
        {cells.map((day, index) => {
          if (!day) return <span className="calendar-cell blank" key={"blank-" + index} />;
          const date  = isoDate(new Date(year, month, day));
          const count = appointments.filter((item) => item.date === date).length;
          return (
            <button
              key={date}
              onClick={() => setSelectedDate(date)}
              className={"calendar-cell" + (selectedDate === date ? " selected" : "") + (date === isoDate(new Date()) ? " today" : "")}
            >
              <span>{day}</span>
              {appointmentDates.has(date) && <i className={count > 1 ? "multiple" : ""} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── ClientDetail ──────────────────────────────────────────────────────────────
function ClientDetail({ client, lang, s }) {
  return (
    <div className="client-detail">
      <div className="client-profile-card">
        <span className="client-avatar large">{initials(client.name)}</span>
        <div>
          <h2>{client.name}</h2>
          <p>{client.phone || s.noPhone}</p>
        </div>
      </div>
      <div className="client-summary">
        <div><span>{s.appointments}</span><strong>{client.visits}</strong></div>
        <div><span>{s.totalPayments}</span><strong>{money(client.total, lang)}</strong></div>
        <div><span>{s.lastAppointment}</span><strong>{shortDate(client.lastVisit, lang)}</strong></div>
      </div>
      <div className="section-heading">
        <div><h2>{s.appointmentHistory}</h2><p>{s.historyNote}</p></div>
      </div>
      <div className="history-list">
        {client.history.map((item) => (
          <div className="history-row" key={item.id}>
            <span className="history-date"><strong>{shortDate(item.date, lang)}</strong><small>{item.time}</small></span>
            <span className="history-service"><strong>{item.service}</strong><small>{item.paid ? s.paid : s.pending}</small></span>
            <strong>{money(item.amount, lang)}</strong>
          </div>
        ))}
        {!client.history.length && <div className="empty-inline">{s.noHistory}</div>}
      </div>
    </div>
  );
}

// ── Modal ─────────────────────────────────────────────────────────────────────
function Modal({ title, onClose, closeLabel, children }) {
  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="modal-sheet" role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-heading">
          <h2>{title}</h2>
          <button className="icon-button" onClick={onClose} aria-label={closeLabel}><X size={20} /></button>
        </div>
        {children}
      </section>
    </div>
  );
}

// ── WelcomeScreen ─────────────────────────────────────────────────────────────
function WelcomeScreen({ lang, s, onName, toggleLang }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) { setError(true); return; }
    onName(trimmed);
  }

  return (
    <div className="welcome-shell">
      <div className="welcome-lang">
        <button className="lang-button" onClick={toggleLang} aria-label="Switch language">
          {lang === "en" ? "ΕΛ" : "EN"}
        </button>
      </div>
      <div className="welcome-card">
        <img src={`${import.meta.env.BASE_URL}donna.png`} alt="Donna" className="welcome-donna" />
        <h1 className="welcome-title">{s.welcomeTitle}</h1>
        <p className="welcome-sub">{s.welcomeSub}</p>
        <form className="welcome-form" onSubmit={handleSubmit}>
          <input
            className="welcome-input"
            type="text"
            placeholder={s.welcomePlaceholder}
            value={value}
            onChange={(e) => { setValue(e.target.value); setError(false); }}
            autoFocus
            autoComplete="off"
          />
          {error && <p className="welcome-error">{s.welcomeNameRequired}</p>}
          <button className="welcome-button" type="submit">{s.welcomeButton}</button>
        </form>
      </div>
    </div>
  );
}

export default App;
