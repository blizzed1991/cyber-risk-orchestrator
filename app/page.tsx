import Link from "next/link";
import {
  Bell, Briefcase, CaretDown, CheckCircle, Clock, Gauge, GridFour,
  MagnifyingGlass, Plus, ShieldCheck, Warning, WarningCircle,
  ArrowUpRight, ArrowDownRight, DotsThree, ArrowRight, ListChecks
} from "@phosphor-icons/react/dist/ssr";

const risks = [
  { id: "RISK-2841", title: "Exposed customer API endpoint", category: "Application", owner: "Platform Eng", score: 92, trend: "up", status: "Critical", due: "Today" },
  { id: "RISK-2837", title: "Unpatched authentication library", category: "Identity", owner: "Security Eng", score: 81, trend: "up", status: "High", due: "Dec 18" },
  { id: "RISK-2829", title: "Excessive service account privileges", category: "Cloud", owner: "Cloud Ops", score: 68, trend: "down", status: "Medium", due: "Dec 22" },
  { id: "RISK-2818", title: "Backup restoration controls gap", category: "Resilience", owner: "IT Operations", score: 54, trend: "down", status: "Low", due: "Jan 05" },
];

const nav = [
  [Gauge, "Overview", true], [Warning, "Risk Register", false], [ShieldCheck, "Controls", false],
  [ListChecks, "Assessments", false], [Briefcase, "Assets", false]
];

export default function Home() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><div className="brandMark"><ShieldCheck weight="fill" /></div><span>Sentinel</span></div>
        <nav>
          {nav.map(([Icon, label, active]: any) => (
            <button className={`navItem ${active ? "active" : ""}`} key={label}><Icon size={19} weight={active ? "fill" : "regular"}/><span>{label}</span></button>
          ))}
        </nav>
        <div className="sidebarFoot">
          <div className="statusDot" />
          <div><strong>Systems operational</strong><span>Last sync 2m ago</span></div>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div className="search"><MagnifyingGlass size={17}/><span>Search risks, assets, controls...</span><kbd>⌘ K</kbd></div>
          <div className="topActions"><button className="iconButton"><Bell size={20}/><i /></button><button className="profile">AM</button></div>
        </header>

        <div className="content">
          <div className="headingRow">
            <div><p className="eyebrow">Risk overview</p><h1>Good morning, Alex</h1></div>
            <button className="primary"><Plus size={17} weight="bold"/> Create risk</button>
          </div>

          <div className="metrics">
            <article><div className="metricTop"><span>Overall risk score</span><div className="metricIcon amber"><Gauge size={18}/></div></div><div className="metricValue">72 <small>/ 100</small></div><div className="change up"><ArrowUpRight size={14}/> 4 pts <span>from last month</span></div></article>
            <article><div className="metricTop"><span>Open risks</span><div className="metricIcon red"><Warning size={18}/></div></div><div className="metricValue">38</div><div className="change"><strong>7 critical</strong><span> require attention</span></div></article>
            <article><div className="metricTop"><span>Mitigated this month</span><div className="metricIcon green"><CheckCircle size={18}/></div></div><div className="metricValue">12</div><div className="change down"><ArrowDownRight size={14}/> 18% <span>vs. last month</span></div></article>
            <article><div className="metricTop"><span>Control coverage</span><div className="metricIcon blue"><ShieldCheck size={18}/></div></div><div className="metricValue">84<small>%</small></div><div className="progress"><i /></div></article>
          </div>

          <div className="mainGrid">
            <section className="panel riskPanel">
              <div className="panelHead"><div><h2>Active risks</h2><p>Highest priority items requiring action</p></div><button className="textButton">View all <ArrowRight size={15}/></button></div>
              <div className="table">
                <div className="tableHead"><span>Risk</span><span>Owner</span><span>Score</span><span>Due</span><span /></div>
                {risks.map((risk) => (
                  <div className="tableRow" key={risk.id}>
                    <div className="riskName"><div className={`riskBadge ${risk.status.toLowerCase()}`}><WarningCircle size={17}/></div><div><strong>{risk.title}</strong><small>{risk.id} · {risk.category}</small></div></div>
                    <div className="owner"><span>{risk.owner.split(" ").map(w=>w[0]).join("")}</span>{risk.owner}</div>
                    <div className="score"><strong className={risk.status.toLowerCase()}>{risk.score}</strong><em className={risk.trend}>{risk.trend === "up" ? <ArrowUpRight/> : <ArrowDownRight/>}</em></div>
                    <div className={risk.due === "Today" ? "due today" : "due"}>{risk.due === "Today" && <Clock size={14}/>} {risk.due}</div>
                    <button className="dots"><DotsThree size={19}/></button>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel attentionPanel">
              <div className="panelHead"><div><h2>Needs attention</h2><p>Items past due or escalating</p></div></div>
              <div className="alert urgent"><div className="alertIcon"><WarningCircle size={20} weight="fill"/></div><div><strong>3 risks exceeded SLA</strong><p>Most urgent: exposed API endpoint</p></div><span>NOW</span></div>
              <div className="alert"><div className="alertIcon blueIcon"><Clock size={20} weight="fill"/></div><div><strong>5 assessments due soon</strong><p>Within the next 7 days</p></div></div>
              <div className="alert"><div className="alertIcon greenIcon"><CheckCircle size={20} weight="fill"/></div><div><strong>Evidence review complete</strong><p>Cloud infrastructure control set</p></div></div>
              <button className="reviewButton">Review all items <ArrowRight size={15}/></button>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
