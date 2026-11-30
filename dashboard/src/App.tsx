import { useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, Bell, Bot, ChevronDown, CircleHelp, Command, Headphones, LayoutDashboard, Menu, MessageSquare, Plus, Search, Settings, Sparkles, Target, Users, X } from "lucide-react";

type Lead = { name: string; company: string; source: string; status: string; value: string; initials: string; color: string };
const initialLeads: Lead[] = [
  { name:"Aarav Mehta", company:"Northstar Retail", source:"Website", status:"Qualified", value:"₹84,000", initials:"AM", color:"violet" },
  { name:"Priya Sharma", company:"Studio Form", source:"Instagram", status:"New", value:"₹42,500", initials:"PS", color:"rose" },
  { name:"Rohan Das", company:"Vertex Systems", source:"Referral", status:"Proposal", value:"₹1,25,000", initials:"RD", color:"blue" },
  { name:"Ananya Roy", company:"Bloom & Co.", source:"Website", status:"Contacted", value:"₹36,000", initials:"AR", color:"amber" },
];
const nav = [
  { label:"Workspace", items:[["Overview",LayoutDashboard],["Leads & CRM",Target],["Contacts",Users]] },
  { label:"Engage", items:[["AI Inbox",MessageSquare],["Support",Headphones],["AI Agents",Bot]] },
  { label:"Manage", items:[["Automations",Activity],["Settings",Settings]] },
] as const;

function App() {
  const [active,setActive] = useState("Overview");
  const [leads,setLeads] = useState(initialLeads);
  const [showAdd,setShowAdd] = useState(false);
  const [mobileNav,setMobileNav] = useState(false);
  const [name,setName] = useState("");
  const [company,setCompany] = useState("");
  const [search,setSearch] = useState("");
  const filtered = leads.filter(l => (l.name+" "+l.company).toLowerCase().includes(search.toLowerCase()));
  const addLead = () => {
    if (!name.trim() || !company.trim()) return;
    setLeads([{name,company,source:"Manual",status:"New",value:"—",initials:name.split(" ").map(x=>x[0]).join("").slice(0,2).toUpperCase(),color:"green"},...leads]);
    setName(""); setCompany(""); setShowAdd(false);
  };
  return <div className="shell">
    <aside className={mobileNav?"sidebar open":"sidebar"}>
      <div className="brand"><div className="brand-mark"><Command size={20}/></div><div><strong>NEXORA<span>AI</span></strong><small>BUSINESS OS</small></div><button className="icon-btn close-nav" onClick={()=>setMobileNav(false)}><X size={18}/></button></div>
      <div className="workspace-switch"><div className="workspace-avatar">N</div><div><b>NEXORA Workspace</b><small>Free workspace</small></div><ChevronDown size={15}/></div>
      <nav>{nav.map(group=><div className="nav-group" key={group.label}><p>{group.label}</p>{group.items.map(([label,Icon])=><button key={label} className={active===label?"nav-item active":"nav-item"} onClick={()=>{setActive(label);setMobileNav(false)}}><Icon size={17}/><span>{label}</span>{label==="AI Inbox"&&<i className="nav-count">3</i>}</button>)}</div>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><Sparkles size={16}/></div><b>Make work flow.</b><p>Your AI workspace is ready to grow with your team.</p><button onClick={()=>setActive("AI Agents")}>Explore AI agents <ArrowUpRight size={13}/></button></div><div className="profile"><div className="profile-avatar">D</div><div><b>Workspace owner</b><small>Admin account</small></div><Settings size={16}/></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><button className="icon-btn menu-btn" onClick={()=>setMobileNav(true)}><Menu/></button><div className="crumb">Workspace <span>/</span> <b>{active}</b></div><div className="top-actions"><div className="search-top"><Search size={15}/><input placeholder="Search anything..." value={search} onChange={e=>setSearch(e.target.value)}/><kbd>⌘ K</kbd></div><button className="icon-btn notification"><Bell size={18}/><i/></button><div className="top-avatar">D</div></div></header>
      <div className="content">
        <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> YOUR BUSINESS AT A GLANCE</div><h1>{active==="Overview"?"Good afternoon.":active}<span className="heading-dot">.</span></h1><p className="subheading">Here's what's happening across your workspace today.</p></div><button className="primary-btn" onClick={()=>setShowAdd(true)}><Plus size={16}/> Add a lead</button></div>
        <section className="metric-grid">
          <Metric title="Total leads" value={String(leads.length+124)} change="+12.8%" note="vs. last month" icon={<Target/>} color="purple"/>
          <Metric title="Open pipeline" value="₹8.42L" change="+8.2%" note="vs. last month" icon={<Activity/>} color="blue"/>
          <Metric title="Conversations" value="286" change="+18.4%" note="vs. last month" icon={<MessageSquare/>} color="green"/>
          <Metric title="AI resolution rate" value="78.6%" change="+5.6%" note="vs. last month" icon={<Sparkles/>} color="orange"/>
        </section>
        <section className="middle-grid">
          <div className="panel pipeline-panel"><div className="panel-head"><div><h2>Pipeline overview</h2><p>Lead activity across your sales stages</p></div><button className="select-btn">Last 30 days <ChevronDown size={14}/></button></div><div className="pipeline-total"><strong>₹8,42,500</strong><span><ArrowUpRight size={14}/> 8.2%</span><small>Total pipeline value</small></div><div className="chart"><div className="chart-y"><span>10L</span><span>7.5L</span><span>5L</span><span>2.5L</span><span>0</span></div><div className="chart-main"><div className="grid-lines"><i/><i/><i/><i/><i/></div><svg viewBox="0 0 620 170" preserveAspectRatio="none" aria-label="Pipeline trend chart"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#8b75ed" stopOpacity=".25"/><stop offset="100%" stopColor="#8b75ed" stopOpacity="0"/></linearGradient></defs><path d="M0 132 C35 124 45 95 82 108 S140 119 166 84 S218 95 248 75 S298 93 330 58 S384 76 412 49 S465 66 495 32 S555 48 620 12 L620 170 L0 170Z" fill="url(#fill)"/><path d="M0 132 C35 124 45 95 82 108 S140 119 166 84 S218 95 248 75 S298 93 330 58 S384 76 412 49 S465 66 495 32 S555 48 620 12" fill="none" stroke="#947df4" strokeWidth="3" strokeLinecap="round"/></svg><div className="chart-x"><span>Nov 01</span><span>Nov 07</span><span>Nov 14</span><span>Nov 21</span><span>Nov 30</span></div></div></div></div>
          <div className="panel activity-panel"><div className="panel-head"><div><h2>AI activity</h2><p>Your assistants at work</p></div><span className="status-pill"><i/> Live</span></div><div className="agent-row"><div className="agent-icon violet-bg"><Bot size={18}/></div><div><b>Sales assistant</b><small>Qualified 12 new leads</small></div><strong>12</strong></div><div className="agent-row"><div className="agent-icon green-bg"><Headphones size={18}/></div><div><b>Support agent</b><small>Resolved 34 conversations</small></div><strong>34</strong></div><div className="agent-row"><div className="agent-icon blue-bg"><Sparkles size={18}/></div><div><b>Research agent</b><small>Enriched 8 company profiles</small></div><strong>8</strong></div><div className="agent-footer"><span>Agent performance</span><b>View activity <ArrowUpRight size={13}/></b></div></div>
        </section>
        <section className="panel leads-panel"><div className="panel-head"><div><h2>Recent leads</h2><p>Keep track of your latest opportunities</p></div><button className="text-btn" onClick={()=>setActive("Leads & CRM")}>View all leads <ArrowUpRight size={14}/></button></div><div className="table-wrap"><table><thead><tr><th>CONTACT</th><th>COMPANY</th><th>SOURCE</th><th>STATUS</th><th>DEAL VALUE</th><th></th></tr></thead><tbody>{filtered.slice(0,5).map((l,i)=><tr key={l.name}><td><div className="lead-person"><div className={"lead-avatar "+l.color}>{l.initials}</div><b>{l.name}</b></div></td><td>{l.company}</td><td><span className="source-dot">{l.source}</span></td><td><span className={"tag "+l.status.toLowerCase()}>{l.status}</span></td><td className="deal">{l.value}</td><td><button className="more-btn">···</button></td></tr>)}</tbody></table>{filtered.length===0&&<div className="empty">No matching leads found.</div>}</div></section>
        <footer><span>© 2026 NEXORA AI</span><span><i className="live-dot"/> All systems operational</span><a href="https://github.com/debarchanguchhait-dotcom/NEXORA-AI" target="_blank" rel="noreferrer">Developer preview</a></footer>
      </div>
    </main>
    {showAdd&&<div className="modal-backdrop" onClick={()=>setShowAdd(false)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><h2>Add a lead</h2><p>Create a new sales opportunity.</p></div><button className="icon-btn" onClick={()=>setShowAdd(false)}><X/></button></div><label>Contact name<input autoFocus value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Aditi Sharma"/></label><label>Company<input value={company} onChange={e=>setCompany(e.target.value)} placeholder="e.g. Acme Studio"/></label><div className="modal-actions"><button className="secondary-btn" onClick={()=>setShowAdd(false)}>Cancel</button><button className="primary-btn" onClick={addLead}>Create lead <Plus size={15}/></button></div></div></div>}
  </div>;
}
function Metric({title,value,change,note,icon,color}:{title:string;value:string;change:string;note:string;icon:React.ReactNode;color:string}){return <div className="metric-card"><div className="metric-top"><span>{title}</span><div className={"metric-icon "+color}>{icon}</div></div><div className="metric-value">{value}</div><div className="metric-bottom"><span className="trend"><ArrowUpRight size={13}/>{change}</span><small>{note}</small></div></div>}
export default App;