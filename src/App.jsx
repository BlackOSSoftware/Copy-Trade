"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Banknote,
  Bell,
  Building2,
  CheckCircle2,
  CreditCard,
  Download,
  Gauge,
  History,
  LayoutDashboard,
  LineChart as LineChartIcon,
  ListFilter,
  Loader2,
  LogOut,
  Menu,
  MoreHorizontal,
  Pause,
  Play,
  RadioTower,
  ReceiptText,
  RefreshCw,
  Save,
  Search,
  Server,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Square,
  TrendingUp,
  UserCheck,
  Users,
  WalletCards,
  X
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const navGroups = [
  {
    label: "Overview",
    items: [{ key: "dashboard", label: "Dashboard", icon: LayoutDashboard }]
  },
  {
    label: "Clients",
    items: [{ key: "clients", label: "Clients", icon: Users }]
  },
  {
    label: "Copy Trading",
    items: [
      { key: "current-trades", label: "Current Trades", icon: RadioTower },
      { key: "history", label: "Trade History", icon: History }
    ]
  },
  {
    label: "Operations",
    items: [
      { key: "bank-accounts", label: "Admin Bank", icon: Banknote },
      { key: "reports", label: "Reports", icon: LineChartIcon },
      { key: "settings", label: "Settings", icon: Settings }
    ]
  }
];

const clients = [
  {
    name: "Aarav Sharma",
    city: "Mumbai",
    broker: "Zerodha",
    risk: "Fixed Quantity",
    multiplier: "1.00x",
    trades: 0,
    capital: 450000,
    status: "Paused"
  },
  {
    name: "Priya Mehta",
    city: "Ahmedabad",
    broker: "Angel One",
    risk: "Capital Ratio",
    multiplier: "0.75x",
    trades: 0,
    capital: 275000,
    status: "Ready"
  },
  {
    name: "Rohan Iyer",
    city: "Bengaluru",
    broker: "Upstox",
    risk: "Fixed Quantity",
    multiplier: "0.50x",
    trades: 0,
    capital: 180000,
    status: "Broker Pending"
  },
  {
    name: "Neha Kapoor",
    city: "Delhi",
    broker: "Dhan",
    risk: "Risk Percent",
    multiplier: "1.25x",
    trades: 0,
    capital: 620000,
    status: "Ready"
  },
  {
    name: "Vikram Nair",
    city: "Kochi",
    broker: "ICICI Direct",
    risk: "Capital Ratio",
    multiplier: "0.90x",
    trades: 0,
    capital: 350000,
    status: "Paused"
  },
  {
    name: "Karan Malhotra",
    city: "Pune",
    broker: "Zerodha",
    risk: "Fixed Quantity",
    multiplier: "1.00x",
    trades: 0,
    capital: 240000,
    status: "Ready"
  },
  {
    name: "Ananya Rao",
    city: "Hyderabad",
    broker: "Angel One",
    risk: "Capital Ratio",
    multiplier: "0.80x",
    trades: 0,
    capital: 310000,
    status: "Ready"
  },
  {
    name: "Siddharth Jain",
    city: "Jaipur",
    broker: "Upstox",
    risk: "Fixed Quantity",
    multiplier: "0.60x",
    trades: 0,
    capital: 150000,
    status: "Broker Pending"
  },
  {
    name: "Meera Menon",
    city: "Chennai",
    broker: "Dhan",
    risk: "Risk Percent",
    multiplier: "1.10x",
    trades: 0,
    capital: 410000,
    status: "Ready"
  },
  {
    name: "Harsh Patel",
    city: "Surat",
    broker: "Zerodha",
    risk: "Capital Ratio",
    multiplier: "0.70x",
    trades: 0,
    capital: 220000,
    status: "Paused"
  },
  {
    name: "Ishita Verma",
    city: "Lucknow",
    broker: "ICICI Direct",
    risk: "Fixed Quantity",
    multiplier: "0.50x",
    trades: 0,
    capital: 125000,
    status: "Ready"
  },
  {
    name: "Nikhil Bansal",
    city: "Indore",
    broker: "Angel One",
    risk: "Capital Ratio",
    multiplier: "0.85x",
    trades: 0,
    capital: 195000,
    status: "Ready"
  }
];

const initialBankAccounts = [
  {
    id: "BA-1001",
    holder: "TradeSetu Admin",
    bank: "HDFC Bank",
    account: "XXXX 4312",
    ifsc: "HDFC0000240",
    type: "Savings",
    usage: "Primary Settlement",
    status: "Verified"
  },
  {
    id: "BA-1002",
    holder: "TradeSetu Technologies",
    bank: "ICICI Bank",
    account: "XXXX 9021",
    ifsc: "ICIC0000342",
    type: "Current",
    usage: "Backup Payout",
    status: "Verified"
  },
  {
    id: "BA-1003",
    bank: "Axis Bank",
    holder: "Operations Account",
    account: "XXXX 1188",
    ifsc: "UTIB0001156",
    type: "Savings",
    usage: "Manual Review",
    status: "Pending"
  }
];

const notificationsSeed = [
  { id: 1, label: "Copy trading engine is stopped", tone: "danger", time: "now" },
  { id: 2, label: "Manual start approval required", tone: "warning", time: "4 min" },
  { id: 3, label: "Admin backup bank account pending", tone: "warning", time: "16 min" },
  { id: 4, label: "Zerodha broker session ready", tone: "success", time: "31 min" }
];

const onboardingData = [
  { day: "Mon", clients: 7 },
  { day: "Tue", clients: 8 },
  { day: "Wed", clients: 9 },
  { day: "Thu", clients: 10 },
  { day: "Fri", clients: 11 },
  { day: "Sat", clients: 12 }
];

const capitalData = [
  { city: "Mumbai", capital: 4.5 },
  { city: "Delhi", capital: 6.2 },
  { city: "Bengaluru", capital: 1.8 },
  { city: "Ahmedabad", capital: 2.75 },
  { city: "Pune", capital: 2.4 }
];

const brokerData = [
  { name: "Zerodha", value: 3 },
  { name: "Angel One", value: 3 },
  { name: "Upstox", value: 2 },
  { name: "Dhan", value: 2 },
  { name: "Others", value: 2 }
];

const serverLoadData = [
  { time: "10:00", load: 21 },
  { time: "11:00", load: 25 },
  { time: "12:00", load: 19 },
  { time: "13:00", load: 23 },
  { time: "14:00", load: 20 },
  { time: "15:00", load: 18 }
];

const statusTone = {
  Ready: "success",
  Verified: "success",
  Completed: "success",
  Running: "success",
  Healthy: "success",
  Stopped: "danger",
  Rejected: "danger",
  Failed: "danger",
  Paused: "warning",
  Pending: "warning",
  "Broker Pending": "warning",
  Standby: "warning",
  Processing: "blue",
  "Manual Entry": "blue"
};

const emptyBankForm = {
  holder: "",
  bank: "",
  account: "",
  ifsc: "",
  type: "Savings",
  usage: "Primary Settlement"
};

const AUTH_EMAIL = "tradesetu@gmail";
const AUTH_PASSWORD = "setumeena";

function formatRupees(value, options = {}) {
  const formatted = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: options.decimals ?? 0,
    minimumFractionDigits: options.decimals ?? 0
  }).format(Math.abs(value));

  return `${value < 0 ? "- " : ""}Rs. ${formatted}`;
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-IN").format(value);
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");
  const [copyEnabled, setCopyEnabled] = useState(false);
  const [engineBusy, setEngineBusy] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [query, setQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [bankAccounts, setBankAccounts] = useState(initialBankAccounts);
  const [bankForm, setBankForm] = useState(emptyBankForm);
  const [bankSaving, setBankSaving] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  const pageTitle = navGroups.flatMap((group) => group.items).find((item) => item.key === activePage)?.label || "Dashboard";

  const filteredClients = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return clients;
    return clients.filter((client) =>
      [client.name, client.city, client.broker, client.risk, client.status].join(" ").toLowerCase().includes(value)
    );
  }, [query]);

  const totalCapital = clients.reduce((sum, client) => sum + client.capital, 0);
  const totalClients = clients.length;
  const readyClients = clients.filter((client) => client.status === "Ready").length;
  const brokerAccounts = clients.filter((client) => client.status !== "Broker Pending").length;
  const riskRulesAssigned = clients.filter((client) => client.risk).length;
  const adminBankVerified = bankAccounts.filter((account) => account.status === "Verified").length;
  const adminBankPending = bankAccounts.filter((account) => account.status !== "Verified").length;
  const brokerVerifiedPercent = Math.round((brokerAccounts / totalClients) * 100);
  const riskRulesPercent = Math.round((riskRulesAssigned / totalClients) * 100);
  const adminBankPercent = adminBankVerified > 0 ? 100 : 0;

  const metrics = [
    { label: "Total Clients", value: totalClients, change: "Active client records", icon: Users, tone: "blue" },
    { label: "Ready Clients", value: readyClients, change: `${brokerAccounts} broker verified`, icon: UserCheck, tone: "success" },
    { label: "Client Capital", value: totalCapital, change: "Across linked clients", icon: WalletCards, tone: "success", money: true },
    { label: "Broker Accounts", value: brokerAccounts, change: "Verified broker logins", icon: Building2, tone: "blue" },
    { label: "Admin Bank", value: adminBankVerified, change: `${adminBankPending} pending review`, icon: Banknote, tone: "success" },
    {
      label: "Copy Engine",
      value: 0,
      text: copyEnabled ? "Running" : "Stopped",
      change: copyEnabled ? "Orders can be copied" : "No live copying",
      icon: RadioTower,
      tone: copyEnabled ? "success" : "danger"
    },
    { label: "API Status", value: 0, text: "Standby", change: "Indian broker sessions idle", icon: Server, tone: "warning" }
  ];

  function updateEngine(nextState) {
    setEngineBusy(true);
    window.setTimeout(() => {
      setCopyEnabled(nextState);
      setEngineBusy(false);
    }, 750);
  }

  function updateBankForm(field, value) {
    setBankForm((current) => ({ ...current, [field]: value }));
  }

  function saveBankAccount(event) {
    event.preventDefault();
    if (!bankForm.holder || !bankForm.bank || !bankForm.account || !bankForm.ifsc) return;

    setBankSaving(true);
    window.setTimeout(() => {
      const maskedAccount = `XXXX ${bankForm.account.slice(-4)}`;
      setBankAccounts((current) => [
        {
          id: `BA-${1000 + current.length + 1}`,
          holder: bankForm.holder,
          bank: bankForm.bank,
          account: maskedAccount,
          ifsc: bankForm.ifsc.toUpperCase(),
          type: bankForm.type,
          usage: bankForm.usage,
          status: "Pending"
        },
        ...current
      ]);
      setBankForm(emptyBankForm);
      setBankSaving(false);
    }, 750);
  }

  function handleLogin(event) {
    event.preventDefault();
    setLoginBusy(true);
    setLoginError("");

    window.setTimeout(() => {
      const email = loginForm.email.trim();
      if (email === AUTH_EMAIL && loginForm.password === AUTH_PASSWORD) {
        setIsAuthenticated(true);
        setLoginForm({ email: "", password: "" });
      } else {
        setLoginError("Invalid TradeSetu ID or password.");
      }
      setLoginBusy(false);
    }, 550);
  }

  function handleLogout() {
    setIsAuthenticated(false);
    setActivePage("dashboard");
    setShowNotifications(false);
    setSidebarOpen(false);
    setQuery("");
  }

  if (!isAuthenticated) {
    return (
      <LoginScreen
        form={loginForm}
        error={loginError}
        busy={loginBusy}
        onChange={(field, value) => setLoginForm((current) => ({ ...current, [field]: value }))}
        onSubmit={handleLogin}
      />
    );
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "is-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Activity size={19} />
          </div>
          <div>
            <strong>TradeSetu</strong>
            <span>India Client Console</span>
          </div>
        </div>

        <nav className="navigation" aria-label="Primary navigation">
          {navGroups.map((group) => (
            <div className="nav-group" key={group.label}>
              <p>{group.label}</p>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    className={`nav-item ${activePage === item.key ? "active" : ""}`}
                    key={item.key}
                    onClick={() => {
                      setActivePage(item.key);
                      setSidebarOpen(false);
                    }}
                    type="button"
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="connection-card">
            <span className={`pulse-dot ${copyEnabled ? "" : "stopped"}`} />
            <div>
              <strong>Copy Engine</strong>
              <span>{copyEnabled ? "Running" : "Stopped"} · Manual control</span>
            </div>
          </div>
          <button className="icon-text-button subtle" type="button" onClick={handleLogout}>
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setSidebarOpen(true)} type="button" aria-label="Open menu">
            <Menu size={19} />
          </button>
          <div>
            <span className="eyebrow">Indian Copy Trading Console</span>
            <h1>{pageTitle}</h1>
          </div>
          <div className="topbar-actions">
            <div className="global-search">
              <Search size={17} />
              <input
                aria-label="Search clients"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search client, city, broker"
              />
            </div>
            <button className={`status-button ${copyEnabled ? "" : "stopped"}`} type="button">
              <span className={`pulse-dot ${copyEnabled ? "" : "stopped"}`} />
              {copyEnabled ? "Running" : "Stopped"}
            </button>
            <div className="notification-wrap">
              <button
                className="icon-button"
                type="button"
                aria-label="Notifications"
                onClick={() => setShowNotifications((value) => !value)}
              >
                <Bell size={18} />
                <span className="notification-count">{notificationsSeed.length}</span>
              </button>
              {showNotifications ? <NotificationPanel notifications={notificationsSeed} /> : null}
            </div>
          </div>
        </header>

        <div className="content-grid single">
          <section className="workspace">
            {activePage === "dashboard" ? (
              <Dashboard
                copyEnabled={copyEnabled}
                engineBusy={engineBusy}
                isLoading={isLoading}
                metrics={metrics}
                readiness={{
                  adminBankPercent,
                  brokerAccounts,
                  brokerVerifiedPercent,
                  riskRulesPercent
                }}
                setActivePage={setActivePage}
                updateEngine={updateEngine}
              />
            ) : null}
            {activePage === "clients" ? <ClientsPanel clients={filteredClients} /> : null}
            {activePage === "bank-accounts" ? (
              <BankAccountsPanel
                bankAccounts={bankAccounts}
                bankForm={bankForm}
                bankSaving={bankSaving}
                saveBankAccount={saveBankAccount}
                updateBankForm={updateBankForm}
              />
            ) : null}
            {activePage === "current-trades" ? (
              <CurrentTradesPanel copyEnabled={copyEnabled} engineBusy={engineBusy} updateEngine={updateEngine} />
            ) : null}
            {activePage === "history" ? <TradeHistoryPanel /> : null}
            {activePage === "reports" ? (
              <ReportsPanel
                adminBankVerified={adminBankVerified}
                brokerAccounts={brokerAccounts}
                totalCapital={totalCapital}
              />
            ) : null}
            {activePage === "settings" ? (
              <SettingsPanel copyEnabled={copyEnabled} engineBusy={engineBusy} updateEngine={updateEngine} />
            ) : null}
          </section>
        </div>
      </main>

      {sidebarOpen ? <button className="backdrop" aria-label="Close menu" type="button" onClick={() => setSidebarOpen(false)} /> : null}
    </div>
  );
}

function LoginScreen({ form, error, busy, onChange, onSubmit }) {
  return (
    <main className="login-screen">
      <section className="login-panel">
        <div className="login-brand">
          <div className="brand-mark">
            <Activity size={21} />
          </div>
          <div>
            <strong>TradeSetu</strong>
            <span>Indian Copy Trading Admin</span>
          </div>
        </div>

        <div className="login-copy">
          <StatusBadge label="Stopped" />
          <h1>Admin Login</h1>
          <p>Access the client console, admin bank setup, and copy engine controls.</p>
        </div>

        <form className="login-form" onSubmit={onSubmit}>
          <label>
            <span>TradeSetu ID</span>
            <input
              value={form.email}
              onChange={(event) => onChange("email", event.target.value)}
              placeholder="tradesetu@gmail"
              autoComplete="username"
            />
          </label>
          <label>
            <span>Password</span>
            <input
              type="password"
              value={form.password}
              onChange={(event) => onChange("password", event.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
            />
          </label>
          {error ? <p className="login-error">{error}</p> : null}
          <button className="icon-text-button primary-action login-submit" type="submit" disabled={busy}>
            {busy ? <Loader2 size={16} /> : <ShieldCheck size={16} />}
            Login
          </button>
        </form>

      </section>
    </main>
  );
}

function Dashboard({ copyEnabled, engineBusy, isLoading, metrics, readiness, setActivePage, updateEngine }) {
  return (
    <div className="page-stack">
      <OperationBanner copyEnabled={copyEnabled} engineBusy={engineBusy} updateEngine={updateEngine} />

      <section className="metrics-grid">
        {metrics.map((metric) =>
          isLoading ? <SkeletonCard key={metric.label} /> : <MetricCard key={metric.label} metric={metric} />
        )}
      </section>

      <section className="dashboard-layout">
        <div className="panel panel-large">
          <PanelHeader
            title="Client Capital Allocation"
            meta="Indian market linked capital"
            action={
              <button className="icon-text-button" type="button" onClick={() => setActivePage("clients")}>
                <Users size={16} />
                Clients
              </button>
            }
          />
          <div className="chart-tall">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={capitalData}>
                <CartesianGrid stroke="rgba(148, 163, 184, 0.08)" vertical={false} />
                <XAxis dataKey="city" tickLine={false} axisLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} />
                <Tooltip content={<ChartTooltip suffix="L" />} cursor={{ fill: "rgba(59, 130, 246, 0.08)" }} />
                <Bar dataKey="capital" radius={[8, 8, 0, 0]} fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel">
          <PanelHeader title="Broker Distribution" meta="Linked Indian brokers" />
          <div className="success-wrap">
            <ResponsiveContainer width="100%" height={190}>
              <PieChart>
                <Pie data={brokerData} innerRadius={58} outerRadius={82} paddingAngle={4} dataKey="value">
                  {["#3B82F6", "#22C55E", "#F59E0B", "#64748B", "#EF4444"].map((color) => (
                    <Cell fill={color} key={color} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="success-center">
              <strong>{readiness.brokerAccounts}</strong>
              <span>Accounts</span>
            </div>
          </div>
          <div className="legend-row">
            <LegendItem label="Zerodha" tone="blue" />
            <LegendItem label="Angel One" tone="success" />
            <LegendItem label="Upstox" tone="warning" />
          </div>
        </div>
      </section>

      <section className="chart-grid">
        <ChartPanel title="Client Onboarding" meta="New Indian clients">
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={onboardingData}>
              <CartesianGrid stroke="rgba(148, 163, 184, 0.08)" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} />
              <Tooltip content={<ChartTooltip />} />
              <Area type="monotone" dataKey="clients" stroke="#3B82F6" fill="rgba(59, 130, 246, 0.16)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartPanel>

        <ChartPanel title="Copy Readiness" meta="Verification status">
          <div className="readiness-list">
            <ReadinessItem label="Broker login verified" value={readiness.brokerVerifiedPercent} tone="success" />
            <ReadinessItem label="Admin bank configured" value={readiness.adminBankPercent} tone="blue" />
            <ReadinessItem label="Risk rule assigned" value={readiness.riskRulesPercent} tone="warning" />
            <ReadinessItem label="Copy engine running" value={copyEnabled ? 100 : 0} tone={copyEnabled ? "success" : "danger"} />
          </div>
        </ChartPanel>

        <ChartPanel title="Server Load" meta="Idle while copy is stopped">
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={serverLoadData}>
              <CartesianGrid stroke="rgba(148, 163, 184, 0.08)" vertical={false} />
              <XAxis dataKey="time" tickLine={false} axisLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} />
              <Tooltip content={<ChartTooltip suffix="%" />} />
              <Line type="monotone" dataKey="load" stroke="#F59E0B" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartPanel>
      </section>
    </div>
  );
}

function OperationBanner({ copyEnabled, engineBusy, updateEngine }) {
  return (
    <section className={`operation-banner ${copyEnabled ? "running" : "stopped"}`}>
      <div className="operation-copy">
        <StatusBadge label={copyEnabled ? "Running" : "Stopped"} />
        <h2>{copyEnabled ? "Copy trading is running" : "Copy trading is stopped"}</h2>
        <p>
          {copyEnabled
            ? "Indian broker sessions are allowed to receive copied orders."
            : "No current trades will be copied until an operator starts the engine manually."}
        </p>
      </div>
      <div className="engine-actions">
        <button className="icon-text-button primary-action" type="button" onClick={() => updateEngine(true)} disabled={engineBusy || copyEnabled}>
          {engineBusy && !copyEnabled ? <Loader2 size={16} /> : <Play size={16} />}
          Start Copy
        </button>
        <button className="icon-text-button danger-action" type="button" onClick={() => updateEngine(false)} disabled={engineBusy || !copyEnabled}>
          {engineBusy && copyEnabled ? <Loader2 size={16} /> : <Square size={14} />}
          Stop Copy
        </button>
      </div>
    </section>
  );
}

function MetricCard({ metric }) {
  const Icon = metric.icon;
  const value = useAnimatedNumber(metric.value);
  const display = metric.text || (metric.money ? formatRupees(value) : formatNumber(Math.round(value)));

  return (
    <article className="metric-card">
      <div className={`metric-icon ${metric.tone}`}>
        <Icon size={18} />
      </div>
      <div>
        <span>{metric.label}</span>
        <strong>{display}</strong>
      </div>
      <small className={`metric-change ${metric.tone}`}>{metric.change}</small>
    </article>
  );
}

function useAnimatedNumber(target) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frame;
    const duration = 700;
    const start = performance.now();
    const from = value;
    const animate = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(from + (target - from) * eased);
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return value;
}

function ClientsPanel({ clients }) {
  const [busyClient, setBusyClient] = useState("");

  function runAction(name) {
    setBusyClient(name);
    window.setTimeout(() => setBusyClient(""), 850);
  }

  return (
    <div className="panel">
      <PanelHeader
        title="Clients"
        meta="Indian clients, brokers, risk settings"
        action={
          <button className="icon-text-button" type="button">
            <SlidersHorizontal size={16} />
            Risk Rules
          </button>
        }
      />
      <div className="table-toolbar">
        <label className="table-search">
          <Search size={16} />
          <input placeholder="Search clients" />
        </label>
        <button className="icon-text-button" type="button">
          <ListFilter size={16} />
          Filters
        </button>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Client</th>
              <th>City</th>
              <th>Broker</th>
              <th>Risk Mode</th>
              <th>Multiplier</th>
              <th>Open Trades</th>
              <th>Client Capital</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.name}>
                <td>
                  <div className="identity-cell">
                    <span className="avatar">{client.name.slice(0, 2)}</span>
                    <div>
                      <strong>{client.name}</strong>
                      <small>Client ID IN-{Math.floor(client.capital / 37)}</small>
                    </div>
                  </div>
                </td>
                <td>{client.city}</td>
                <td>{client.broker}</td>
                <td>{client.risk}</td>
                <td>{client.multiplier}</td>
                <td>{client.trades}</td>
                <td>{formatRupees(client.capital)}</td>
                <td>
                  <StatusBadge label={client.status} />
                </td>
                <td>
                  <div className="row-actions">
                    {busyClient === client.name ? (
                      <button className="icon-button small loading" type="button" aria-label="Processing">
                        <Loader2 size={15} />
                      </button>
                    ) : (
                      <>
                        <button className="icon-button small warning" type="button" aria-label="Pause" onClick={() => runAction(client.name)}>
                          <Pause size={15} />
                        </button>
                        <button className="icon-button small success" type="button" aria-label="Resume" onClick={() => runAction(client.name)}>
                          <Play size={15} />
                        </button>
                        <button className="icon-button small" type="button" aria-label="View client" onClick={() => runAction(client.name)}>
                          <MoreHorizontal size={15} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BankAccountsPanel({ bankAccounts, bankForm, bankSaving, saveBankAccount, updateBankForm }) {
  return (
    <div className="page-stack">
      <section className="panel">
        <PanelHeader title="Admin Bank Account Entry" meta="Admin payout and settlement bank details are entered manually" />
        <form className="bank-form" onSubmit={saveBankAccount}>
          <label>
            <span>Account Holder</span>
            <input value={bankForm.holder} onChange={(event) => updateBankForm("holder", event.target.value)} placeholder="TradeSetu Admin" />
          </label>
          <label>
            <span>Bank Name</span>
            <input value={bankForm.bank} onChange={(event) => updateBankForm("bank", event.target.value)} placeholder="HDFC Bank" />
          </label>
          <label>
            <span>Account Number</span>
            <input value={bankForm.account} onChange={(event) => updateBankForm("account", event.target.value)} placeholder="Enter account number" />
          </label>
          <label>
            <span>IFSC Code</span>
            <input value={bankForm.ifsc} onChange={(event) => updateBankForm("ifsc", event.target.value)} placeholder="HDFC0000240" />
          </label>
          <label>
            <span>Account Type</span>
            <select value={bankForm.type} onChange={(event) => updateBankForm("type", event.target.value)}>
              <option>Savings</option>
              <option>Current</option>
            </select>
          </label>
          <label>
            <span>Usage</span>
            <select value={bankForm.usage} onChange={(event) => updateBankForm("usage", event.target.value)}>
              <option>Primary Settlement</option>
              <option>Backup Payout</option>
              <option>Manual Review</option>
            </select>
          </label>
          <button className="icon-text-button primary-action" type="submit" disabled={bankSaving}>
            {bankSaving ? <Loader2 size={16} /> : <Save size={16} />}
            Save Admin Bank
          </button>
        </form>
      </section>

      <section className="panel">
        <PanelHeader title="Admin Bank Accounts" meta="Masked admin account numbers and settlement status" />
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Account Holder</th>
                <th>Bank</th>
                <th>Account</th>
                <th>IFSC</th>
                <th>Type</th>
                <th>Usage</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {bankAccounts.map((account) => (
                <tr key={account.id}>
                  <td>
                    <strong>{account.holder}</strong>
                  </td>
                  <td>{account.bank}</td>
                  <td>{account.account}</td>
                  <td>{account.ifsc}</td>
                  <td>{account.type}</td>
                  <td>{account.usage}</td>
                  <td>
                    <StatusBadge label={account.status} />
                  </td>
                  <td>
                    <button className="icon-button small" type="button" aria-label="Open admin bank account">
                      <MoreHorizontal size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function CurrentTradesPanel({ copyEnabled, engineBusy, updateEngine }) {
  return (
    <div className="panel trades-panel">
      <PanelHeader
        title="Current Trades"
        meta={copyEnabled ? "Copy engine is running" : "Copy engine is stopped; no live trades are shown"}
        action={
          <div className="engine-actions compact">
            <button className="icon-text-button primary-action" type="button" onClick={() => updateEngine(true)} disabled={engineBusy || copyEnabled}>
              {engineBusy && !copyEnabled ? <Loader2 size={16} /> : <Play size={16} />}
              Start
            </button>
            <button className="icon-text-button danger-action" type="button" onClick={() => updateEngine(false)} disabled={engineBusy || !copyEnabled}>
              {engineBusy && copyEnabled ? <Loader2 size={16} /> : <Square size={14} />}
              Stop
            </button>
          </div>
        }
      />
      <div className="table-toolbar">
        <label className="table-search">
          <Search size={16} />
          <input placeholder="Search current trades" disabled />
        </label>
        <button className="icon-text-button subtle" type="button" disabled>
          <ListFilter size={16} />
          Filters
        </button>
      </div>
      <EmptyTrades copyEnabled={copyEnabled} />
    </div>
  );
}

function TradeHistoryPanel() {
  return (
    <div className="panel">
      <PanelHeader
        title="Trade History"
        meta="Today"
        action={
          <button className="icon-text-button subtle" type="button" disabled>
            <Download size={16} />
            Export
          </button>
        }
      />
      <EmptyTradeHistory />
    </div>
  );
}

function ReportsPanel({ adminBankVerified, brokerAccounts, totalCapital }) {
  return (
    <div className="page-stack">
      <section className="report-grid">
        {[
          ["Client Capital", formatRupees(totalCapital), WalletCards, "blue"],
          ["Admin Bank", `${adminBankVerified} verified`, Banknote, "success"],
          ["Broker Readiness", `${brokerAccounts} accounts`, CheckCircle2, "success"],
          ["Copy Engine", "Stopped", AlertTriangle, "danger"]
        ].map(([title, text, Icon, tone]) => (
          <article className="report-card" key={title}>
            <div className={`metric-icon ${tone}`}>
              <Icon size={18} />
            </div>
            <div>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
            <button className="icon-button small" type="button" aria-label="Download report">
              <Download size={15} />
            </button>
          </article>
        ))}
      </section>
      <ChartPanel title="Indian Client Growth" meta="Weekly onboarding">
        <ResponsiveContainer width="100%" height={290}>
          <AreaChart data={onboardingData}>
            <CartesianGrid stroke="rgba(148, 163, 184, 0.08)" vertical={false} />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} />
            <Tooltip content={<ChartTooltip />} />
            <Area type="monotone" dataKey="clients" stroke="#3B82F6" fill="rgba(59, 130, 246, 0.16)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartPanel>
    </div>
  );
}

function SettingsPanel({ copyEnabled, engineBusy, updateEngine }) {
  return (
    <div className="page-stack">
      <OperationBanner copyEnabled={copyEnabled} engineBusy={engineBusy} updateEngine={updateEngine} />
      <section className="settings-grid">
        {[
          ["NSE Equity", "Allow clients to copy NSE equity orders", true],
          ["NFO F&O", "Allow index futures and options symbols", true],
          ["Bank Verification", "Require manual bank approval before payout", true],
          ["Auto Start", "Keep disabled until operator starts copy engine", false],
          ["Risk Guard", "Block orders above assigned client capital limit", true],
          ["SMS Alerts", "Send critical engine status to operator", false]
        ].map(([title, text, enabled]) => (
          <article className="setting-row" key={title}>
            <div>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
            <button className={`toggle ${enabled ? "on" : ""}`} type="button" aria-label={`${title} toggle`}>
              <span />
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}

function ReadinessItem({ label, value, tone }) {
  return (
    <div className="readiness-item">
      <div>
        <strong>{label}</strong>
        <span>{value}%</span>
      </div>
      <div className="progress-track">
        <span className={tone} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function NotificationPanel({ notifications }) {
  return (
    <div className="notification-panel">
      <div className="notification-head">
        <strong>Notifications</strong>
        <span>{notifications.length} unread</span>
      </div>
      {notifications.map((notification) => (
        <div className="notification-item" key={notification.id}>
          <span className={`activity-dot ${notification.tone}`} />
          <div>
            <strong>{notification.label}</strong>
            <span>{notification.time === "now" ? "just now" : `${notification.time} ago`}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function StatusBadge({ label }) {
  const tone = statusTone[label] || "blue";
  return <span className={`status-badge ${tone}`}>{label}</span>;
}

function PanelHeader({ title, meta, action }) {
  return (
    <div className="panel-header">
      <div>
        <h2>{title}</h2>
        {meta ? <span>{meta}</span> : null}
      </div>
      {action}
    </div>
  );
}

function ChartPanel({ title, meta, children }) {
  return (
    <div className="panel">
      <PanelHeader title={title} meta={meta} />
      {children}
    </div>
  );
}

function ChartTooltip({ active, payload, label, suffix = "" }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <strong>{label}</strong>
      {payload.map((entry) => (
        <span key={entry.dataKey}>
          {entry.name}: {entry.value}
          {suffix}
        </span>
      ))}
    </div>
  );
}

function LegendItem({ label, tone }) {
  return (
    <span className="legend-item">
      <span className={`activity-dot ${tone}`} />
      {label}
    </span>
  );
}

function SkeletonCard() {
  return (
    <article className="metric-card skeleton-card">
      <span />
      <div>
        <i />
        <b />
      </div>
    </article>
  );
}

function EmptyTrades({ copyEnabled }) {
  return (
    <div className="empty-state">
      <div className="empty-illustration" aria-hidden="true">
        <span />
        <i />
        <b />
      </div>
      <strong>No current trades at the moment.</strong>
      <p>
        {copyEnabled
          ? "Current Indian market copy trades will appear here after orders are received."
          : "Copy trading is stopped, so no live trades are displayed right now."}
      </p>
    </div>
  );
}

function EmptyTradeHistory() {
  return (
    <div className="empty-state history-empty">
      <div className="empty-illustration" aria-hidden="true">
        <span />
        <i />
        <b />
      </div>
      <strong>No trade record found today.</strong>
      <p>Copy trading is stopped, so there are no Indian market trade records for today.</p>
    </div>
  );
}

export default App;
