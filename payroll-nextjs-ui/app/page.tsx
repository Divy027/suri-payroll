 "use client";

import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, Building2, CalendarDays,
  Check, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Clock3,
  Download, FileBarChart, FileCheck2, FileClock, FileSpreadsheet, Filter,
  Home, LayoutDashboard, LockKeyhole, Menu, MoreHorizontal, Plus, Search,
  Settings2, ShieldCheck, SlidersHorizontal, Wallet, Users, X, CheckCircle2,
  AlertCircle, CircleDollarSign, Landmark, BriefcaseBusiness, Upload,
  ArrowRight, Eye, UserRound, Sparkles
} from "lucide-react";

type Page = "Dashboard" | "Employees" | "Payroll runs" | "Inputs" | "Masters" | "Approvals" | "Payments" | "Compliance" | "Reports" | "Administration";

const navGroups = [
  { label: "WORKSPACE", items: [{ name: "Dashboard", icon: LayoutDashboard }, { name: "Employees", icon: Users }, { name: "Inputs", icon: FileSpreadsheet }] },
  { label: "PAYROLL", items: [{ name: "Payroll runs", icon: Activity }, { name: "Approvals", icon: FileCheck2 }, { name: "Payments", icon: Wallet }] },
  { label: "CONFIGURATION", items: [{ name: "Masters", icon: Building2 }, { name: "Compliance", icon: ShieldCheck }, { name: "Reports", icon: FileBarChart }] },
];
const employees = [
  { id: "EMP001", name: "Aarav Rao", initials: "AR", dept: "Operations", role: "Operations Lead", gross: "₹60,000", net: "₹54,500", status: "Processed", color: "violet" },
  { id: "EMP002", name: "Bhavna Shah", initials: "BS", dept: "Finance", role: "Finance Associate", gross: "₹45,000", net: "₹41,500", status: "Processed", color: "peach" },
  { id: "EMP003", name: "Kabir Mehta", initials: "KM", dept: "Engineering", role: "Frontend Developer", gross: "₹82,000", net: "₹74,250", status: "Needs review", color: "blue" },
  { id: "EMP004", name: "Isha Patel", initials: "IP", dept: "People", role: "HR Generalist", gross: "₹52,000", net: "₹47,800", status: "Processed", color: "green" },
  { id: "EMP005", name: "Rohan Nair", initials: "RN", dept: "Engineering", role: "Backend Developer", gross: "₹95,000", net: "₹86,400", status: "Exception", color: "yellow" },
];
const money = (v: string) => v;

function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: string }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}
function Avatar({ initials, color = "violet" }: { initials: string; color?: string }) {
  return <span className={`avatar ${color}`}>{initials}</span>;
}

export default function HomePage() {
  const [page, setPage] = useState<Page>("Dashboard");
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState("December 2026");
  const [company, setCompany] = useState("ACME Example Pvt Ltd");
  const [showPeriod, setShowPeriod] = useState(false);
  const [showCompany, setShowCompany] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [toast, setToast] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [filter, setFilter] = useState("All employees");

  const filteredEmployees = useMemo(() => employees.filter(e =>
    `${e.name} ${e.id} ${e.dept}`.toLowerCase().includes(query.toLowerCase()) &&
    (filter === "All employees" || e.status === filter)
  ), [query, filter]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "mobile-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><span></span><span></span><span></span></div>
          <div><strong>payroll<span>OS</span></strong><small>PEOPLE & PAYROLL</small></div>
          <button className="mobile-close icon-btn" onClick={() => setMobileNav(false)} aria-label="Close navigation"><X size={18}/></button>
        </div>
        <div className="workspace-switch">
          <div className="workspace-icon"><Building2 size={17}/></div>
          <div className="workspace-copy"><b>ACME Workspace</b><small>India · Production</small></div>
          <ChevronDown size={15} className="muted"/>
        </div>
        <nav>
          {navGroups.map(group => <div className="nav-group" key={group.label}>
            <div className="nav-label">{group.label}</div>
            {group.items.map(item => {
              const Icon = item.icon;
              return <button key={item.name} className={`nav-item ${page === item.name ? "active" : ""}`} onClick={() => { setPage(item.name as Page); setMobileNav(false); }}>
                <Icon size={18}/><span>{item.name}</span>{item.name === "Approvals" && <i className="nav-count">3</i>}
              </button>;
            })}
          </div>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><div><b>Need a hand?</b><small>Visit the help center</small></div><ArrowRight size={15}/></div>
          <button className={`nav-item ${page === "Administration" ? "active" : ""}`} onClick={() => setPage("Administration")}><Settings2 size={18}/><span>Administration</span></button>
          <div className="profile">
            <Avatar initials="DP" color="navy"/>
            <div className="profile-copy"><b>Divy Prajapati</b><small>Payroll administrator</small></div>
            <MoreHorizontal size={18} className="muted"/>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="icon-btn mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Menu size={20}/></button>
          <div className="breadcrumbs"><span>Workspace</span><ChevronRight size={14}/><b>{page}</b></div>
          <div className="top-actions">
            <div className="select-wrap">
              <button className="top-select" onClick={() => setShowCompany(!showCompany)}><Building2 size={15}/>{company}<ChevronDown size={14}/></button>
              {showCompany && <div className="dropdown"><button onClick={() => {setCompany("ACME Example Pvt Ltd");setShowCompany(false)}}>ACME Example Pvt Ltd</button><button onClick={() => {setCompany("ACME Technologies LLP");setShowCompany(false)}}>ACME Technologies LLP</button></div>}
            </div>
            <div className="select-wrap period-wrap">
              <button className="top-select" onClick={() => setShowPeriod(!showPeriod)}><CalendarDays size={15}/>{period}<ChevronDown size={14}/></button>
              {showPeriod && <div className="dropdown"><button onClick={() => {setPeriod("December 2026");setShowPeriod(false)}}>December 2026</button><button onClick={() => {setPeriod("November 2026");setShowPeriod(false)}}>November 2026</button><button onClick={() => {setPeriod("January 2027");setShowPeriod(false)}}>January 2027</button></div>}
            </div>
            <div className="top-divider"/>
            <button className="icon-btn notification-btn" aria-label="Notifications" onClick={() => setShowNotifications(!showNotifications)}><Bell size={18}/><i/></button>
            {showNotifications && <div className="notification-pop"><b>Notifications</b><p><span className="dot orange"/> 3 payroll items are waiting for approval.</p><p><span className="dot green"/> December input import completed.</p></div>}
            <Avatar initials="DP" color="navy"/>
          </div>
        </header>

        <div className="content">
          {page === "Dashboard" ? <Dashboard period={period} notify={notify} setPage={setPage}/> :
            page === "Employees" ? <EmployeesPage query={query} setQuery={setQuery} list={filteredEmployees} notify={notify} filter={filter} setFilter={setFilter}/> :
            page === "Payroll runs" ? <PayrollPage period={period} notify={notify}/> :
            page === "Reports" ? <ReportsPage notify={notify}/> :
            <GenericPage page={page} notify={notify}/>}
        </div>
      </main>
      {mobileNav && <button className="scrim" onClick={() => setMobileNav(false)} aria-label="Close menu"/>}
      {toast && <div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
    </div>
  );
}

function PageHeading({ eyebrow, title, desc, action, onAction }: { eyebrow: string; title: string; desc: string; action?: string; onAction?: () => void }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{desc}</p></div>{action && <button className="primary-btn" onClick={onAction}><Plus size={17}/>{action}</button>}</div>;
}
function Dashboard({ period, notify, setPage }: { period: string; notify: (s:string)=>void; setPage:(p:Page)=>void }) {
  return <>
    <PageHeading eyebrow="OVERVIEW" title="Good morning, Divy" desc={`Here’s what’s happening with your payroll for ${period}.`} action="Run payroll" onAction={() => setPage("Payroll runs")}/>
    <div className="notice"><div className="notice-icon"><Sparkles size={17}/></div><div><b>December payroll is in progress</b><span>Inputs are ready. Review 2 exceptions before submitting this run.</span></div><button onClick={() => setPage("Payroll runs")}>Continue payroll <ArrowRight size={15}/></button><button className="notice-close" onClick={(e) => (e.currentTarget.parentElement as HTMLElement).remove()} aria-label="Dismiss"><X size={16}/></button></div>
    <div className="section-head"><div><h2>Payroll snapshot</h2><span>Current period · {period}</span></div><button className="text-btn" onClick={() => setPage("Reports")}>View reports <ArrowRight size={15}/></button></div>
    <div className="metric-grid">
      <Metric icon={<Users size={18}/>} label="Total employees" value="248" change="+12 this month" trend="up" tint="lavender" foot="Active headcount"/>
      <Metric icon={<Wallet size={18}/>} label="Gross payroll" value="₹1.42 Cr" change="+4.8% vs last month" trend="up" tint="mint" foot="Before deductions"/>
      <Metric icon={<CircleDollarSign size={18}/>} label="Net payable" value="₹1.18 Cr" change="96% of gross" trend="neutral" tint="peach" foot="Employee take-home"/>
      <Metric icon={<Landmark size={18}/>} label="Employer cost" value="₹1.51 Cr" change="+3.2% vs last month" trend="up" tint="blue" foot="Including contributions"/>
    </div>
    <div className="dashboard-grid">
      <section className="panel progress-panel">
        <div className="panel-heading"><div><h3>Payroll progress</h3><p>December 2026 processing cycle</p></div><Badge tone="info">In progress</Badge></div>
        <div className="progress-layout">
          <div className="progress-ring"><div><strong>72<span>%</span></strong><small>Complete</small></div></div>
          <div className="progress-legend">
            <div><i className="legend-dot done"/><span>Processed</span><b>178</b></div>
            <div><i className="legend-dot active-dot"/><span>In progress</span><b>42</b></div>
            <div><i className="legend-dot pending-dot"/><span>Pending</span><b>26</b></div>
            <div><i className="legend-dot exception-dot"/><span>Exceptions</span><b>2</b></div>
          </div>
        </div>
        <div className="progress-footer"><span>178 of 248 employees processed</span><span>70 remaining</span></div>
        <div className="bar-track"><div className="bar-fill" style={{width:"72%"}}/></div>
      </section>
      <section className="panel stages-panel">
        <div className="panel-heading"><div><h3>Processing stages</h3><p>Your payroll checklist</p></div><button className="icon-btn" onClick={() => notify("Stage details opened")}><MoreHorizontal size={18}/></button></div>
        <div className="stage-list">
          {["Prepare payroll","Validate inputs","Calculate payroll","Review & approve","Payments","Statutory filing","Close payroll"].map((s,i)=><div className="stage" key={s}><span className={`stage-icon ${i<3?"complete":i===3?"current":""}`}>{i<3?<Check size={14}/>:i+1}</span><span className={i<3?"stage-done":i===3?"stage-current":""}>{s}</span>{i===3&&<Badge tone="info">Current</Badge>}{i>3&&<span className="stage-lock"><LockKeyhole size={13}/></span>}</div>)}
        </div>
      </section>
    </div>
    <div className="dashboard-grid lower-grid">
      <section className="panel compliance-panel">
        <div className="panel-heading"><div><h3>Statutory compliance</h3><p>Readiness for this payroll cycle</p></div><button className="text-btn" onClick={() => setPage("Compliance")}>View all <ArrowRight size={14}/></button></div>
        <div className="compliance-items">
          {[["EPF","Provident fund","Ready"],["ESI","Employee insurance","Ready"],["PT","Professional tax","Review"],["TDS","Tax deduction","Ready"]].map(([code,label,status])=><div className="compliance-item" key={code}><div className="scheme-icon">{code}</div><div><b>{label}</b><small>{code} compliance</small></div><Badge tone={status==="Ready"?"success":"warning"}>{status}</Badge></div>)}
        </div>
      </section>
      <section className="panel breakdown-panel">
        <div className="panel-heading"><div><h3>Payroll cost trend</h3><p>Gross payroll · last 6 months</p></div><button className="icon-btn" onClick={() => notify("Payroll trend options")}><MoreHorizontal size={18}/></button></div>
        <div className="chart-wrap">
          <div className="chart-y"><span>₹1.6Cr</span><span>₹1.2Cr</span><span>₹0.8Cr</span><span>₹0.4Cr</span></div>
          <div className="chart-area"><div className="chart-gridline one"/><div className="chart-gridline two"/><div className="chart-gridline three"/><svg viewBox="0 0 500 150" preserveAspectRatio="none" role="img" aria-label="Payroll cost trend increasing over six months"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#6c63d9" stopOpacity=".22"/><stop offset="100%" stopColor="#6c63d9" stopOpacity="0"/></linearGradient></defs><path d="M0 112 C35 105 48 92 85 98 S145 83 170 85 S230 65 255 72 S310 48 340 56 S400 26 425 36 S470 20 500 14 L500 150 L0 150Z" fill="url(#chartFill)"/><path d="M0 112 C35 105 48 92 85 98 S145 83 170 85 S230 65 255 72 S310 48 340 56 S400 26 425 36 S470 20 500 14" fill="none" stroke="#7068d9" strokeWidth="3" vectorEffect="non-scaling-stroke"/><circle cx="500" cy="14" r="4" fill="#7068d9"/></svg><div className="chart-x"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div></div>
        </div>
        <div className="chart-caption"><span><i className="legend-dot chart-dot"/> Gross payroll</span><b>₹1.42 Cr <small>this month</small></b></div>
      </section>
    </div>
    <section className="panel exceptions-panel">
      <div className="panel-heading"><div><h3>Employee exceptions</h3><p>Items that need your attention before payroll can be approved</p></div><div className="panel-tools"><Badge tone="warning">2 open</Badge><button className="text-btn" onClick={() => setPage("Inputs")}>View all exceptions <ArrowRight size={14}/></button></div></div>
      <div className="table-scroll"><table><thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>EXCEPTION TYPE</th><th>DETAIL</th><th>STATUS</th><th></th></tr></thead><tbody>
        <tr><td><div className="person-cell"><Avatar initials="KM" color="blue"/><div><b>Kabir Mehta</b><small>EMP003</small></div></div></td><td>Engineering</td><td><span className="exception-type orange-type">◷ &nbsp;Missing attendance</span></td><td>2 working days</td><td><Badge tone="warning">Open</Badge></td><td><button className="row-action" onClick={() => notify("Exception details opened")}>Review <ArrowRight size={13}/></button></td></tr>
        <tr><td><div className="person-cell"><Avatar initials="RN" color="yellow"/><div><b>Rohan Nair</b><small>EMP005</small></div></div></td><td>Engineering</td><td><span className="exception-type red-type">! &nbsp;Negative net pay</span></td><td>Loan recovery exceeds net</td><td><Badge tone="danger">Critical</Badge></td><td><button className="row-action" onClick={() => notify("Exception details opened")}>Review <ArrowRight size={13}/></button></td></tr>
      </tbody></table></div>
      <div className="panel-bottom"><span>Showing 2 of 2 exceptions</span><button className="text-btn" onClick={() => setPage("Inputs")}>Go to input validation <ArrowRight size={14}/></button></div>
    </section>
    <div className="quick-actions"><span>QUICK ACTIONS</span><button onClick={() => setPage("Employees")}><Plus size={16}/> Add employee</button><button onClick={() => setPage("Inputs")}><Upload size={16}/> Import inputs</button><button onClick={() => setPage("Reports")}><Download size={16}/> Download reports</button><button onClick={() => setPage("Approvals")}><FileCheck2 size={16}/> Review approvals</button></div>
  </>;
}
function Metric({icon,label,value,change,trend,tint,foot}:{icon:React.ReactNode;label:string;value:string;change:string;trend:string;tint:string;foot:string}) {
  return <div className="metric-card"><div className="metric-top"><span className={`metric-icon ${tint}`}>{icon}</span><span className="metric-foot">{foot}</span></div><div className="metric-label">{label}</div><div className="metric-value">{value}</div><div className={`metric-change ${trend==="up"?"positive":""}`}>{trend==="up"?<ArrowUpRight size={14}/>:<Activity size={13}/>} {change}</div></div>;
}
function EmployeesPage({query,setQuery,list,notify,filter,setFilter}:{query:string;setQuery:(s:string)=>void;list:typeof employees;notify:(s:string)=>void;filter:string;setFilter:(s:string)=>void}) {
  return <>
    <PageHeading eyebrow="PEOPLE" title="Employees" desc="Manage your people, employment details and compensation." action="Add employee" onAction={() => notify("New employee form is ready to configure.")}/>
    <div className="employee-stats"><div><span>Active employees</span><b>248</b><small>Across 3 legal entities</small></div><div><span>New this month</span><b>12</b><small className="positive">↑ 8.2% from last month</small></div><div><span>Pending verification</span><b>6</b><small>Identity or bank details</small></div><div><span>On leave today</span><b>9</b><small>Across all departments</small></div></div>
    <section className="panel employee-panel"><div className="list-toolbar"><div><h3>All employees <span className="count-pill">248</span></h3><p>Search and manage your employee directory</p></div><div className="toolbar-actions"><div className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name, ID or department..."/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All employees</option><option>Processed</option><option>Needs review</option><option>Exception</option></select><button className="outline-btn" onClick={() => notify("Filters opened")}><SlidersHorizontal size={15}/> Filters</button><button className="outline-btn" onClick={() => notify("Import employees flow opened")}><Upload size={15}/> Import</button></div></div>
      <div className="table-scroll"><table><thead><tr><th>EMPLOYEE</th><th>EMPLOYEE ID</th><th>DEPARTMENT</th><th>GROSS / MONTH</th><th>NET PAY</th><th>PAYROLL STATUS</th><th></th></tr></thead><tbody>{list.map(e=><tr key={e.id}><td><div className="person-cell"><Avatar initials={e.initials} color={e.color}/><div><b>{e.name}</b><small>{e.role}</small></div></div></td><td className="id-cell">{e.id}</td><td>{e.dept}</td><td className="amount-cell">{money(e.gross)}</td><td className="amount-cell">{money(e.net)}</td><td><Badge tone={e.status==="Processed"?"success":e.status==="Exception"?"danger":"warning"}>{e.status}</Badge></td><td><button className="icon-btn" onClick={() => notify(`${e.name} profile opened`)}><MoreHorizontal size={18}/></button></td></tr>)}</tbody></table>{list.length===0&&<div className="empty-state">No employees match your search.</div>}</div>
      <div className="panel-bottom"><span>Showing {list.length} of 248 employees</span><div className="pagination"><button disabled><ChevronLeft size={15}/></button><span>1</span><button>2</button><button>3</button><small>…</small><button>25</button><button><ChevronRight size={15}/></button></div></div>
    </section>
  </>;
}
function PayrollPage({period,notify}:{period:string;notify:(s:string)=>void}) {
  return <>
    <PageHeading eyebrow="PAYROLL" title="Payroll runs" desc="Prepare, calculate, review and close payroll periods." action="Create payroll run" onAction={() => notify("New payroll run wizard started.")}/>
    <div className="run-banner"><div className="run-banner-icon"><CalendarDays size={20}/></div><div><b>{period} payroll</b><p>Monthly pay group · Pay date 31 Dec 2026 · Input cutoff 25 Dec 2026</p></div><Badge tone="info">In progress</Badge><button className="primary-btn" onClick={() => notify("Payroll wizard opened.")}>Continue run <ArrowRight size={15}/></button></div>
    <div className="metric-grid run-metrics"><Metric icon={<Users size={18}/>} label="Employees" value="248" change="All active employees" trend="neutral" tint="lavender" foot="Pay group: Monthly"/><Metric icon={<CircleDollarSign size={18}/>} label="Gross payroll" value="₹1.42 Cr" change="Draft calculation" trend="neutral" tint="mint" foot="Employee earnings"/><Metric icon={<Wallet size={18}/>} label="Net payable" value="₹1.18 Cr" change="Pending approval" trend="neutral" tint="peach" foot="After deductions"/><Metric icon={<AlertCircle size={18}/>} label="Exceptions" value="2" change="Require resolution" trend="neutral" tint="blue" foot="1 critical · 1 warning"/></div>
    <section className="panel"><div className="panel-heading"><div><h3>Payroll workflow</h3><p>Complete each stage to publish payslips and close the period.</p></div><Badge tone="info">Step 4 of 8</Badge></div><div className="workflow">{["Select period","Load inputs","Validate","Calculate","Review variances","Approve","Lock","Pay & publish"].map((s,i)=><div className={`workflow-step ${i<3?"done":i===3?"current":""}`} key={s}><span>{i<3?<Check size={15}/>:i+1}</span><small>{s}</small></div>)}</div><div className="workflow-detail"><div><b>Review payroll calculation</b><p>Draft calculation completed. Review employee-level variances and resolve exceptions before submitting for approval.</p></div><button className="primary-btn" onClick={() => notify("Payroll review opened.")}>Review calculation <ArrowRight size={15}/></button></div></section>
    <section className="panel"><div className="panel-heading"><div><h3>Recent payroll runs</h3><p>Payroll history and run status</p></div><button className="outline-btn" onClick={() => notify("Run history filters opened")}><Filter size={15}/> Filter</button></div><div className="table-scroll"><table><thead><tr><th>PERIOD</th><th>PAY GROUP</th><th>EMPLOYEES</th><th>NET PAYABLE</th><th>INITIATED BY</th><th>STATUS</th><th></th></tr></thead><tbody><tr><td><b>December 2026</b><small className="table-sub">RUN-2026-12-01</small></td><td>Monthly</td><td>248</td><td className="amount-cell">₹1,18,40,250</td><td>Divy Prajapati</td><td><Badge tone="info">In progress</Badge></td><td><button className="row-action" onClick={() => notify("Run details opened")}>Open <ArrowRight size={13}/></button></td></tr><tr><td><b>November 2026</b><small className="table-sub">RUN-2026-11-01</small></td><td>Monthly</td><td>236</td><td className="amount-cell">₹1,12,82,400</td><td>Divy Prajapati</td><td><Badge tone="success">Locked</Badge></td><td><button className="row-action" onClick={() => notify("Run details opened")}>Open <ArrowRight size={13}/></button></td></tr></tbody></table></div></section>
  </>;
}
function ReportsPage({notify}:{notify:(s:string)=>void}) {
  const reports = [["Payroll register","Employee-wise gross, deductions, net pay and employer cost","FileSpreadsheet"],["Component-wise payroll","Earnings, deductions and employer cost by component","FileSpreadsheet"],["Bank advice","Payment references, masked accounts and net amounts","Landmark"],["Statutory liability","Employee and employer shares, paid and outstanding","ShieldCheck"],["Variance / exception","Period-on-period changes and exception ownership","Activity"],["Loan recovery","Opening balance, installment due, deducted and closing","Wallet"],["Leave / LOP","Paid days, loss of pay and leave balance movement","CalendarDays"],["Payroll journal","GL debit-credit reconciliation by cost center","FileBarChart"]];
  return <><PageHeading eyebrow="INSIGHTS" title="Reports" desc="Explore payroll, statutory and reconciliation reports."/><div className="report-filters panel"><div><b>Report parameters</b><small>Choose the scope for your report preview.</small></div><select><option>ACME Example Pvt Ltd</option><option>All companies</option></select><select><option>December 2026</option><option>November 2026</option></select><select><option>All branches</option><option>Mumbai</option><option>Pune</option></select><button className="primary-btn" onClick={() => notify("Report filters applied.")}>Apply filters</button></div><div className="report-grid">{reports.map((r,i)=><div className="report-card" key={r[0]}><div className="report-icon">{i===2?<Landmark size={19}/>:i===3?<ShieldCheck size={19}/>:i===4?<Activity size={19}/>:i===5?<Wallet size={19}/>:i===6?<CalendarDays size={19}/>:i===7?<FileBarChart size={19}/>:<FileSpreadsheet size={19}/>}</div><div className="report-card-copy"><b>{r[0]}</b><p>{r[1]}</p></div><button className="text-btn" onClick={() => notify(`${r[0]} preview opened.`)}>Preview <ArrowRight size={14}/></button><div className="report-export"><button onClick={() => notify(`${r[0]} PDF export queued.`)}>PDF</button><button onClick={() => notify(`${r[0]} XLSX export queued.`)}>XLSX</button><button onClick={() => notify(`${r[0]} CSV export queued.`)}>CSV</button></div></div>)}</div></>;
}
function GenericPage({page,notify}:{page:Page;notify:(s:string)=>void}) {
  const config:Record<string,{eyebrow:string;desc:string;items:string[]}> = {
    Inputs:{eyebrow:"PAYROLL INPUTS",desc:"Import, validate and approve attendance, leave and variable payroll inputs.",items:["Attendance & leave","Variable pay inputs","Overtime transactions","Loans & recoveries","Tax declarations"]},
    Masters:{eyebrow:"CONFIGURATION",desc:"Manage the reference data and effective-dated rules behind payroll.",items:["Company & establishment","Organization structure","Pay groups & calendars","Salary components & structures","Statutory & tax rules","Bank & GL mappings"]},
    Approvals:{eyebrow:"CONTROL CENTER",desc:"Review maker submissions and record approval decisions with a clear audit trail.",items:["Payroll run approvals","Input batch approvals","Salary revision approvals","Statutory rule approvals"]},
    Payments:{eyebrow:"DISBURSEMENT",desc:"Prepare bank advice, authorize payment batches and reconcile settlements.",items:["Bank advice batches","Payment instructions","Settlement reconciliation","Payroll journals"]},
    Compliance:{eyebrow:"STATUTORY",desc:"Track effective-dated statutory rules, liabilities and filing readiness.",items:["Provident fund (EPF)","Employee state insurance (ESI)","Professional tax (PT)","Tax deduction at source (TDS)","Labour welfare fund (LWF)"]},
    Administration:{eyebrow:"WORKSPACE SETTINGS",desc:"Manage access, roles, company scope and security controls.",items:["Users & role assignments","Permission matrix","Company access scope","Audit events","Security & integrations"]}
  };
  const data=config[page]||config.Masters;
  return <><PageHeading eyebrow={data.eyebrow} title={page} desc={data.desc} action="Add new" onAction={() => notify(`Create ${page.toLowerCase()} item started.`)}/><div className="generic-grid">{data.items.map((item,i)=><button className="generic-card" key={item} onClick={() => notify(`${item} workspace opened.`)}><div className="generic-icon">{i===0?<Building2 size={19}/>:i===1?<Users size={19}/>:i===2?<CalendarDays size={19}/>:i===3?<FileSpreadsheet size={19}/>:<ShieldCheck size={19}/>}</div><div><b>{item}</b><p>View, configure and manage {item.toLowerCase()}.</p></div><ArrowRight size={17}/></button>)}</div><section className="panel empty-workspace"><div className="empty-illustration"><BriefcaseBusiness size={26}/></div><h3>Your {page.toLowerCase()} workspace</h3><p>Select a section above to view records, apply filters and manage your {page.toLowerCase()} workflow.</p><button className="outline-btn" onClick={() => notify("Workspace guide opened.")}>Explore workspace <ArrowRight size={15}/></button></section></>;
}