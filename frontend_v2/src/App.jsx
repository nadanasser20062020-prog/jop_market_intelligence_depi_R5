import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Award, BarChart3, BookOpen,
  BriefcaseBusiness, CheckCircle2, ChevronDown, ChevronRight, CircleHelp, Code2,
  Compass, Database, Download, ExternalLink, Filter, Globe2, GraduationCap,
  LayoutDashboard, Lightbulb, LoaderCircle, Menu, Network, RefreshCw, Search,
  ShieldCheck, Sparkles, Target, Wallet, X, Laptop, Map, BrainCircuit
} from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { get, post, errorMessage, endpoints } from './api';

const NAV = [
  { id: 'dashboard', label: 'Dashboard', group: 'Workspace', icon: LayoutDashboard },
  { id: 'roles', label: 'Job Roles', group: 'Workspace', icon: BriefcaseBusiness },
  { id: 'markets', label: 'Market Analysis', group: 'Market Intelligence', icon: Globe2 },
  { id: 'compare', label: 'Compare Markets', group: 'Market Intelligence', icon: Network },
  { id: 'skills', label: 'Skills & Technologies', group: 'Market Intelligence', icon: Code2 },
  { id: 'salary', label: 'Salary Analysis', group: 'Market Intelligence', icon: Wallet },
  { id: 'workmode', label: 'Work Mode', group: 'Market Intelligence', icon: Laptop },
  { id: 'matching', label: 'Skills Matching', group: 'AI Tools', icon: Target },
  { id: 'classification', label: 'Job Classification', group: 'AI Tools', icon: BrainCircuit },
  { id: 'roadmaps', label: 'Career Roadmaps', group: 'Career Development', icon: Map },
  { id: 'insights', label: 'Insights & Recommendations', group: 'Career Development', icon: Lightbulb }
];
const ROADMAPS = [
  { title: 'Data Engineer', level: 'Role roadmap', description: 'Build foundations in SQL, Python, data modeling, pipelines, orchestration and cloud data platforms.', href: 'https://roadmap.sh/data-engineer', tags: ['SQL', 'Python', 'ETL', 'Cloud'] },
  { title: 'AI & Data Scientist', level: 'Role roadmap', description: 'Explore statistics, data preparation, machine learning, model evaluation and applied projects.', href: 'https://roadmap.sh/ai-data-scientist', tags: ['Python', 'Statistics', 'ML'] },
  { title: 'Machine Learning', level: 'Specialization', description: 'Follow a structured path through ML foundations, algorithms, evaluation and deployment.', href: 'https://roadmap.sh/machine-learning', tags: ['ML', 'Model evaluation', 'MLOps'] },
  { title: 'Python', level: 'Core skill', description: 'Strengthen programming fundamentals before moving into data and AI workflows.', href: 'https://roadmap.sh/python', tags: ['Syntax', 'OOP', 'Libraries'] },
  { title: 'SQL', level: 'Core skill', description: 'Learn querying, joins, aggregation, database design and advanced SQL concepts.', href: 'https://roadmap.sh/sql', tags: ['Queries', 'Joins', 'Database'] },
  { title: 'DevOps', level: 'Supporting skill', description: 'Understand delivery pipelines, containers, deployment and operational practices.', href: 'https://roadmap.sh/devops', tags: ['Git', 'Docker', 'CI/CD'] }
];
const COLORS = ['#7668ee', '#31b7a4', '#f0a34b', '#4b91df', '#d979a9', '#8b9aad'];
const fmt = (n) => Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 1 });
const pct = (n) => `${Number(n || 0).toFixed(1)}%`;
const arr = (...values) => values.find(Array.isArray) || [];
const num = (...values) => values.find(v => Number.isFinite(Number(v)) && v !== null && v !== '') ?? 0;
const titleCase = (s = '') => String(s).replaceAll('_', ' ').replace(/\b\w/g, c => c.toUpperCase());
const dataOf = (x) => x?.data ?? x ?? {};

function Metric({ icon: Icon, label, value, detail, tone = 'purple' }) {
  return <div className="metric-card"><div className={`metric-icon ${tone}`}><Icon size={19}/></div><div className="metric-label">{label}</div><div className="metric-value">{value}</div>{detail && <div className="metric-detail">{detail}</div>}</div>;
}
function Panel({ title, subtitle, action, children, className = '' }) {
  return <section className={`panel ${className}`}><div className="panel-head"><div><h3>{title}</h3>{subtitle && <p>{subtitle}</p>}</div>{action}</div>{children}</section>;
}
function Empty({ text = 'No data available for this view.' }) { return <div className="empty"><CircleHelp size={22}/><span>{text}</span></div>; }
function Notice({ children, kind = 'info' }) { return <div className={`notice ${kind}`}>{children}</div>; }
function BarRows({ data, labelKey, valueKey, suffix = '', maxRows = 10, secondaryKey }) {
  const rows = arr(data).slice(0, maxRows); const max = Math.max(1, ...rows.map(x => Number(x?.[valueKey]) || 0));
  if (!rows.length) return <Empty/>;
  return <div className="bar-rows">{rows.map((r, i) => <div className="bar-row" key={`${r?.[labelKey]}-${i}`}><div className="bar-row-top"><span>{r?.[labelKey] ?? 'Unknown'}</span><strong>{fmt(r?.[valueKey])}{suffix}</strong></div><div className="bar-track"><div className="bar-fill" style={{ width: `${Math.max(1, (Number(r?.[valueKey]) || 0) / max * 100)}%`, background: COLORS[i % COLORS.length] }}/></div>{secondaryKey && <small>{pct(r?.[secondaryKey])}</small>}</div>)}</div>;
}
function Select({ value, onChange, options, label }) { return <label className="select-wrap"><span>{label}</span><select value={value} onChange={e => onChange(e.target.value)}>{options.map(o => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}</select><ChevronDown size={15}/></label>; }

export default function App() {
  const [active, setActive] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [roleQuery, setRoleQuery] = useState('');
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState('DATA ENGINEER');
  const [roleData, setRoleData] = useState(null);
  const [overview, setOverview] = useState(null);
  const [dashboard, setDashboard] = useState(null);
  const [marketData, setMarketData] = useState(null);
  const [globalSkills, setGlobalSkills] = useState(null);
  const [globalWorkMode, setGlobalWorkMode] = useState(null);
  const [classifier, setClassifier] = useState(null);
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [roleLoading, setRoleLoading] = useState(false);
  const [error, setError] = useState('');
  const [countryFilter, setCountryFilter] = useState('All top 10');
  const [salaryCurrency, setSalaryCurrency] = useState('USD');
  const [skillInput, setSkillInput] = useState('Python, SQL');
  const [matchCountry, setMatchCountry] = useState('Egypt');
  const [matchRemote, setMatchRemote] = useState('any');
  const [matchResult, setMatchResult] = useState(null);
  const [matchLoading, setMatchLoading] = useState(false);
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [classificationResult, setClassificationResult] = useState(null);
  const [classifyLoading, setClassifyLoading] = useState(false);

  const loadShell = useCallback(async () => {
    setLoading(true); setError('');
    const jobs = await Promise.allSettled([
      get(endpoints.health), get(endpoints.overview), get(endpoints.dashboard),
      get(endpoints.roles, { limit: 100 }), get(endpoints.markets, { limit: 30 }),
      get(endpoints.skills, { limit: 100 }), get(endpoints.workMode), get(endpoints.classifierStatus)
    ]);
    const val = (i) => jobs[i].status === 'fulfilled' ? dataOf(jobs[i].value) : null;
    setHealth(val(0)); setOverview(val(1)); setDashboard(val(2));
    setRoles(arr(val(3)?.roles, val(3)?.items, val(3)?.results));
    setMarketData(val(4)); setGlobalSkills(val(5)); setGlobalWorkMode(val(6)); setClassifier(val(7));
    const failed = jobs.filter(x => x.status === 'rejected');
    if (failed.length === jobs.length) setError(errorMessage(failed[0].reason));
    setLoading(false);
  }, []);

  const loadRole = useCallback(async (title) => {
    if (!title) return;
    setRoleLoading(true); setError('');
    const q = { title };
    const results = await Promise.allSettled([
      get(endpoints.role, q), get(endpoints.countries, q), get(endpoints.roleSkills, q),
      get(endpoints.technology, q), get(endpoints.salaries, q), get(endpoints.roleWorkMode, q)
    ]);
    const role = results[0].status === 'fulfilled' ? dataOf(results[0].value) : null;
    const extra = (i) => results[i].status === 'fulfilled' ? dataOf(results[i].value) : null;
    if (role) {
      const merged = { ...role };
      if (!merged.countryDemand) merged.countryDemand = arr(extra(1)?.countryDemand, extra(1)?.countries, extra(1)?.items);
      const skillEndpointRows = arr(extra(2)?.skills, extra(2)?.items, extra(2)?.results);
      const technologyEndpointRows = arr(extra(3)?.technologyCombinations, extra(3)?.combinations, extra(3)?.items);
      if (skillEndpointRows.some(x => x.country || x.countryName) || !merged.skills) merged.skills = skillEndpointRows.length ? skillEndpointRows : arr(merged.skills);
      if (technologyEndpointRows.some(x => x.country || x.countryName) || !merged.technologyCombinations) merged.technologyCombinations = technologyEndpointRows.length ? technologyEndpointRows : arr(merged.technologyCombinations);
      if (!merged.annualSalaryByCountry) merged.annualSalaryByCountry = arr(extra(4)?.annualSalaryByCountry, extra(4)?.countries, extra(4)?.items);
      if (!merged.workMode) merged.workMode = extra(5)?.workMode ?? extra(5);
      setRoleData(merged);
    } else {
      setRoleData(null); setError(results[0].status === 'rejected' ? errorMessage(results[0].reason) : 'Role details are not available.');
    }
    setRoleLoading(false);
  }, []);

  useEffect(() => { loadShell(); }, [loadShell]);
  useEffect(() => { if (selectedRole) { setCountryFilter('All top 10'); loadRole(selectedRole); } }, [selectedRole, loadRole]);

  const topCountries = useMemo(() => {
    const raw = arr(roleData?.mostDemandCountries, roleData?.countryDemand);
    return [...raw].sort((a,b) => num(b.roleAdvertisements, b.advertisementCount, b.count) - num(a.roleAdvertisements, a.advertisementCount, a.count)).slice(0,10);
  }, [roleData]);
  const countryNames = useMemo(() => ['All top 10', ...topCountries.map(x => x.country).filter(Boolean)], [topCountries]);
  const filteredSkills = useMemo(() => {
    const list = arr(roleData?.skills);
    if (countryFilter === 'All top 10') return list;
    const scoped = list.filter(x => (x.country || x.countryName) === countryFilter);
    return scoped.length ? scoped : list;
  }, [roleData, countryFilter]);
  const filteredTech = useMemo(() => {
    const list = arr(roleData?.technologyCombinations);
    if (countryFilter === 'All top 10') return list;
    const scoped = list.filter(x => (x.country || x.countryName) === countryFilter);
    return scoped.length ? scoped : list;
  }, [roleData, countryFilter]);
  const salaryRows = useMemo(() => {
    const countries = arr(roleData?.annualSalaryByCountry).filter(x => topCountries.some(c => c.country === x.country));
    return countries.map(c => {
      const currency = arr(c.currencies).find(x => x.currency === salaryCurrency && x.period === 'annual');
      return currency ? { country: c.country, mean: currency.mean, records: currency.records, estimated: currency.estimateStatusCounts?.estimated || 0, actual: currency.estimateStatusCounts?.actual || 0, minimum: currency.range?.minimum, maximum: currency.range?.maximum } : null;
    }).filter(Boolean).sort((a,b) => (b.mean || 0) - (a.mean || 0));
  }, [roleData, topCountries, salaryCurrency]);
  const totalAds = num(roleData?.advertisementCount, roleData?.totalAdvertisements, overview?.advertisementCount, overview?.totalAdvertisements, overview?.totalJobs);
  const top10Total = topCountries.reduce((s, c) => s + num(c.roleAdvertisements, c.advertisementCount, c.count), 0);
  const skillRows = filteredSkills.map(x => ({ name: x.skill || x.name || x.label, count: num(x.advertisementCount, x.count, x.jobs), share: num(x.appearancePctOfRoleAds, x.percentage) })).filter(x => x.name).slice(0, 12);
  const techRows = filteredTech.map(x => ({ name: x.firstSkill && x.secondSkill ? `${x.firstSkill} + ${x.secondSkill}` : x.name || x.label || x.combination, count: num(x.cooccurrenceAdvertisements, x.advertisementCount, x.count) })).filter(x => x.name).slice(0, 10);
  const workMode = roleData?.workMode || globalWorkMode?.workMode || globalWorkMode || {};
  const workCategories = arr(workMode.categories, globalWorkMode?.categories, globalWorkMode?.workMode?.categories);
  const roleHasCountryScopedSkills = filteredSkills.some(x => x.country || x.countryName);
  const roleHasCountryScopedTech = filteredTech.some(x => x.country || x.countryName);

  const changePage = (id) => { setActive(id); setMobileOpen(false); };
  const submitMatch = async (e) => {
    e.preventDefault(); setMatchLoading(true); setMatchResult(null);
    try {
      const payload = { skills: skillInput.split(',').map(s => s.trim()).filter(Boolean), country: matchCountry, workMode: matchRemote, limit: 10 };
      setMatchResult(await post(endpoints.skillMatch, payload));
    } catch (err) { setMatchResult({ _error: errorMessage(err) }); }
    finally { setMatchLoading(false); }
  };
  const submitClassification = async (e) => {
  e.preventDefault();
  setClassifyLoading(true);
  setClassificationResult(null);

  try {
    setClassificationResult(
      await post(endpoints.classifierPredict, {
        title: jobTitle.trim(),
        description: jobDescription.trim()
      })
    );
  } catch (err) {
    setClassificationResult({ _error: errorMessage(err) });
  } finally {
    setClassifyLoading(false);
  }
};

  const pageTitle = NAV.find(x => x.id === active)?.label || 'Dashboard';
  const roleSelector = <Select label="Selected role" value={selectedRole} onChange={setSelectedRole} options={(roles.length ? roles : [{title:'DATA ENGINEER'}]).map(r => ({ value: r.title || r.roleTitle || r.roleKey, label: r.title || r.roleTitle || titleCase(r.roleKey) }))}/>;
  const topCountryChart = topCountries.map(c => ({ country: c.country, count: num(c.roleAdvertisements, c.advertisementCount, c.count), share: num(c.roleShareOfItsAdvertisementsPct) }));

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="brand"><div className="brand-mark"><BarChart3 size={22}/></div><div><b>JOP</b><span>INTELLIGENCE</span></div><button className="mobile-close" onClick={() => setMobileOpen(false)}><X size={18}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      {['Workspace','Market Intelligence','AI Tools','Career Development'].map(group => <div className="nav-group" key={group}><div className="nav-group-title">{group}</div>{NAV.filter(n => n.group === group).map(item => { const Icon = item.icon; return <button key={item.id} className={`nav-item ${active === item.id ? 'active' : ''}`} onClick={() => changePage(item.id)}><Icon size={18}/><span>{item.label}</span>{item.id === 'roadmaps' && <span className="nav-new">NEW</span>}</button>; })}</div>)}
      <div className="sidebar-bottom"><div className="sidebar-promo"><div className="promo-icon"><GraduationCap size={18}/></div><b>Build your next career step</b><p>Turn market insights into a learning plan.</p><button onClick={() => changePage('roadmaps')}>Explore roadmaps <ArrowRight size={14}/></button></div><div className="api-status"><span className={`status-dot ${health ? 'online' : ''}`}/><span>{health ? 'API connected' : loading ? 'Connecting to API' : 'API status unavailable'}</span></div></div>
    </aside>
    {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu"/>}
    <main className="main-area">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMobileOpen(true)}><Menu size={20}/></button><div className="breadcrumb">JOP Intelligence <ChevronRight size={14}/> <b>{pageTitle}</b></div><div className="top-actions"><label className="global-search"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search roles, skills, countries..." onKeyDown={e => { if (e.key === 'Enter') { setRoleQuery(search); changePage('roles'); } }}/><kbd>↵</kbd></label><button className="icon-button" onClick={loadShell} title="Refresh data"><RefreshCw size={17}/></button><div className="avatar">N</div></div></header>
      <div className="page-wrap">
        <div className="page-heading"><div><div className="eyebrow">JOB MARKET INTELLIGENCE & SKILLS ANALYTICS</div><h1>{active === 'dashboard' ? 'Explore the job market.' : pageTitle}</h1><p>{active === 'dashboard' ? 'Understand demand, compare markets, and plan your next career move.' : `Explore ${pageTitle.toLowerCase()} using insights from your project's historical dataset.`}</p></div>{active !== 'roadmaps' && <div className="heading-controls">{roleSelector}<button className="btn btn-ghost" onClick={() => loadRole(selectedRole)}><RefreshCw size={15}/> Refresh</button></div>}</div>
        {error && <Notice kind="warning">{error} <button className="inline-link" onClick={() => { setError(''); loadShell(); }}>Retry</button></Notice>}
        {loading && <div className="loading-line"><LoaderCircle className="spin" size={17}/> Loading analytics from the project API…</div>}

        {active === 'dashboard' && <>
          <div className="hero-card"><div className="hero-copy"><div className="hero-pill"><Sparkles size={13}/> DATA-DRIVEN CAREER INTELLIGENCE</div><h2>Explore. Analyze.<br/><em>Grow with insight.</em></h2><p>Discover in-demand skills and compare technology markets using one unified view of your dataset.</p><button className="btn btn-light" onClick={() => changePage('roles')}>Explore job roles <ArrowRight size={16}/></button></div><div className="hero-art"><div className="orb orb-one"/><div className="orb orb-two"/><div className="hero-grid"><div className="hero-grid-line"/><div className="hero-grid-line"/><div className="hero-grid-line"/><div className="hero-grid-line"/></div><div className="floating-stat"><Globe2 size={16}/><div><b>{topCountries.length || '—'} markets</b><span>Top countries for this role</span></div></div><div className="hero-bars">{[38,58,45,75,61,91,70,100,83].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div></div></div>
          <div className="metrics-grid"><Metric icon={BriefcaseBusiness} label="Role advertisements" value={totalAds ? fmt(totalAds) : '—'} detail={roleData?.role?.title || selectedRole}/><Metric icon={Globe2} label="Top markets analyzed" value={topCountries.length || '—'} detail="Top 10 by role demand" tone="teal"/><Metric icon={Code2} label="Skills in role profile" value={roleData?.skills?.length ? fmt(roleData.skills.length) : '—'} detail="Role-level skill signals" tone="blue"/><Metric icon={Database} label="Data sources" value={roleData?.sourceCount ?? '—'} detail="Sources represented" tone="orange"/></div>
          <div className="content-grid two"><Panel title="Top 10 countries" subtitle="Ranked by advertisement count for the selected role" action={<button className="text-action" onClick={() => changePage('markets')}>View analysis <ArrowRight size={14}/></button>}><BarRows data={topCountryChart} labelKey="country" valueKey="count" maxRows={7}/></Panel><Panel title="Most demanded skills" subtitle="Role-level skill appearance in the dataset" action={<button className="text-action" onClick={() => changePage('skills')}>Explore skills <ArrowRight size={14}/></button>}><BarRows data={skillRows} labelKey="name" valueKey="count" maxRows={7}/></Panel></div>
          <div className="content-grid two"><Panel title="Market snapshot" subtitle="Share of this role's advertisements in each top country"><div className="market-mini-grid">{topCountryChart.slice(0,4).map((c,i)=><div className="market-mini" key={c.country}><span className="rank">0{i+1}</span><b>{c.country}</b><strong>{fmt(c.count)}</strong><small>{pct(c.share)} of role ads</small></div>)}</div></Panel><Panel title="Explore the platform" subtitle="Move from market evidence to a career plan"><div className="shortcut-grid"><button onClick={() => changePage('compare')}><Globe2/><b>Compare markets</b><span>Explore regional differences</span></button><button onClick={() => changePage('matching')}><Target/><b>Match your skills</b><span>Find related role matches</span></button><button onClick={() => changePage('roadmaps')}><Map/><b>Build a roadmap</b><span>Choose a structured learning path</span></button><button onClick={() => changePage('insights')}><Lightbulb/><b>View insights</b><span>Turn findings into next steps</span></button></div></Panel></div>
        </>}

        {active === 'roles' && <>
          <Panel title="Explore job roles" subtitle="Search roles available in the historical project dataset."><div className="role-search"><Search size={18}/><input value={roleQuery} onChange={e => setRoleQuery(e.target.value)} placeholder="Search e.g. Data Engineer, Data Scientist…"/><button className="btn btn-primary" onClick={async()=>{const r=await get(endpoints.roles,{q:roleQuery,limit:100});setRoles(arr(r?.roles,r?.items,r?.results));}}>Search roles</button></div><div className="role-list">{roles.filter(r => `${r.title||''} ${r.roleKey||''}`.toLowerCase().includes(roleQuery.toLowerCase())).slice(0,30).map((r,i)=><button className={`role-row ${selectedRole === (r.title || r.roleKey) ? 'chosen' : ''}`} key={r.roleKey || r.title || i} onClick={()=>{setSelectedRole(r.title || titleCase(r.roleKey));changePage('markets');}}><div className="role-symbol"><BriefcaseBusiness size={18}/></div><div className="role-info"><b>{r.title || titleCase(r.roleKey)}</b><span>{r.roleKey || 'Job role'}</span></div><strong>{fmt(num(r.advertisementCount,r.count))}</strong><small>records</small><ChevronRight size={17}/></button>)}</div></Panel>
          {roleData && <Panel title={`${roleData.role?.title || selectedRole} overview`} subtitle="Summary from the role analytics endpoint"><div className="metrics-grid compact"><Metric icon={BriefcaseBusiness} label="Advertisements" value={fmt(totalAds)}/><Metric icon={Globe2} label="Countries represented" value={fmt(arr(roleData.countryDemand).length)}/><Metric icon={Database} label="Sources" value={roleData.sourceCount ?? '—'}/></div><button className="btn btn-primary" onClick={()=>changePage('markets')}>Open role analytics <ArrowRight size={16}/></button></Panel>}
        </>}

        {active === 'markets' && <>
          <div className="metrics-grid"><Metric icon={BriefcaseBusiness} label="Role advertisements" value={fmt(totalAds)}/><Metric icon={Globe2} label="Top 10 markets" value={topCountries.length}/><Metric icon={Activity} label="Top-10 share of role ads" value={totalAds ? pct(top10Total/totalAds*100) : '—'}/><Metric icon={Award} label="Highest-demand country" value={topCountries[0]?.country || '—'} detail={topCountries[0] ? `${fmt(topCountries[0].roleAdvertisements)} role ads` : ''}/></div>
          <Panel title="Top 10 countries by demand" subtitle="The same top-10 country set is used throughout the role-level country comparisons."><div className="chart-box tall"><ResponsiveContainer width="100%" height="100%"><BarChart data={topCountryChart} layout="vertical" margin={{left:18,right:22,top:8,bottom:8}}><CartesianGrid strokeDasharray="3 3" horizontal={false}/><XAxis type="number" tickFormatter={fmt}/><YAxis type="category" dataKey="country" width={118} tick={{fontSize:11}}/><Tooltip formatter={v=>fmt(v)}/><Bar dataKey="count" fill="#7668ee" radius={[0,7,7,0]} barSize={17}/></BarChart></ResponsiveContainer></div><div className="table-wrap"><table><thead><tr><th>Rank</th><th>Country</th><th>Role advertisements</th><th>Share of role ads</th><th>Role demand within country</th></tr></thead><tbody>{topCountries.map((c,i)=><tr key={c.country}><td><span className="rank-chip">{i+1}</span></td><td><b>{c.country}</b></td><td>{fmt(c.roleAdvertisements)}</td><td>{pct(c.roleShareOfItsAdvertisementsPct)}</td><td>{pct(c.roleDemandWithinCountryPct)}</td></tr>)}</tbody></table></div></Panel>
          <Notice>Country ranking is based on the selected role's advertisement count. These are historical dataset records, not confirmation of currently open vacancies.</Notice>
        </>}

        {active === 'compare' && <>
          <Panel title="Arab vs international markets" subtitle="Compare market aggregates returned by the project's market analytics API.">{marketData ? <><div className="comparison-grid">{Object.entries(marketData).filter(([,v]) => v === null || ['string','number','boolean'].includes(typeof v)).map(([k,v],i)=><div className="comparison-metric" key={k}><span>{titleCase(k)}</span><b>{typeof v === 'number' ? fmt(v) : String(v ?? '—')}</b></div>)}{Object.entries(marketData).filter(([,v]) => Array.isArray(v)).map(([k,v])=><div className="comparison-list" key={k}><h4>{titleCase(k)}</h4>{v.slice(0,8).map((item,i)=><div className="comparison-list-row" key={i}><span>{item.country || item.market || item.name || item.label || item.region || `Group ${i+1}`}</span><b>{fmt(num(item.advertisementCount,item.totalAdvertisements,item.count,item.jobs))}</b></div>)}</div>)}</div><details className="api-details"><summary>View original API response</summary><pre className="data-summary">{JSON.stringify(marketData,null,2)}</pre></details></> : <Empty text="Market comparison endpoint did not return data."/>}<div className="comparison-notes"><div className="insight-card"><Globe2/><div><b>Market scope</b><p>Use the API's defined Arab and international groupings. Do not mix this aggregate comparison with the selected role's top-10 country ranking.</p></div></div><div className="insight-card"><ShieldCheck/><div><b>Interpretation</b><p>Counts describe the records included in the dataset, not live job availability or hiring probability.</p></div></div></div></Panel>
        </>}

        {active === 'skills' && <>
          <div className="section-toolbar"><div><h2>Skills and technology profile</h2><p>Skill frequency and technology co-occurrence for the selected role.</p></div><Select label="Country scope" value={countryFilter} onChange={setCountryFilter} options={countryNames}/></div>
          {!roleHasCountryScopedSkills && countryFilter !== 'All top 10' && <Notice>Skill rows returned by the current role response do not include a country field. Showing the role-wide skill profile rather than presenting it as country-specific.</Notice>}
          <div className="content-grid two"><Panel title="Most demanded skills" subtitle="Advertisement count by skill"><BarRows data={skillRows} labelKey="name" valueKey="count" maxRows={12}/></Panel><Panel title="Skill categories" subtitle="Grouped using the API's skill category labels"><div className="category-list">{Object.entries(skillRows.reduce((a,s)=>{const original=filteredSkills.find(x=>(x.skill||x.name)===s.name);const k=titleCase(original?.category || 'Uncategorized');a[k]=(a[k]||0)+s.count;return a;},{})).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([name,count],i)=><div className="category-row" key={name}><span className="category-dot" style={{background:COLORS[i%COLORS.length]}}/><span>{name}</span><b>{fmt(count)}</b></div>)}</div></Panel></div>
          {!roleHasCountryScopedTech && countryFilter !== 'All top 10' && <Notice>Technology combinations are returned at role level in the available response. The country selector cannot narrow them without country-level records.</Notice>}
          <Panel title="Technology combinations" subtitle="Skills most frequently appearing together in the same role advertisements"><BarRows data={techRows} labelKey="name" valueKey="count" maxRows={10}/></Panel>
        </>}

        {active === 'salary' && <>
          <div className="section-toolbar"><div><h2>Annual salary comparison</h2><p>Salary records for the selected role across the top 10 countries.</p></div><Select label="Currency" value={salaryCurrency} onChange={setSalaryCurrency} options={['USD','EGP','SAR','EUR','GBP','AED']}/></div>
          <Notice kind="warning">Salary currencies are kept separate. Estimates and unverified values are not equivalent to confirmed actual salaries; check the estimate status and record count before interpreting comparisons.</Notice>
          {salaryRows.length ? <Panel title={`Annual salary by country (${salaryCurrency})`} subtitle="Mean annual value from the salary endpoint; country scope restricted to the top 10 role markets."><div className="chart-box"><ResponsiveContainer width="100%" height="100%"><BarChart data={salaryRows} margin={{left:8,right:18,top:8,bottom:40}}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="country" angle={-25} textAnchor="end" interval={0} height={65} tick={{fontSize:10}}/><YAxis tickFormatter={fmt}/><Tooltip formatter={v=>`${fmt(v)} ${salaryCurrency}`}/><Bar dataKey="mean" fill="#31b7a4" radius={[7,7,0,0]} barSize={28}/></BarChart></ResponsiveContainer></div><div className="table-wrap"><table><thead><tr><th>Country</th><th>Mean annual</th><th>Records</th><th>Estimated</th><th>Actual</th><th>Range</th></tr></thead><tbody>{salaryRows.map(x=><tr key={x.country}><td><b>{x.country}</b></td><td>{fmt(x.mean)} {salaryCurrency}</td><td>{fmt(x.records)}</td><td>{fmt(x.estimated)}</td><td>{fmt(x.actual)}</td><td>{x.minimum != null ? `${fmt(x.minimum)} – ${fmt(x.maximum)} ${salaryCurrency}` : '—'}</td></tr>)}</tbody></table></div></Panel> : <Empty text={`No annual ${salaryCurrency} salary records were returned for the selected top 10 countries.`}/>}
        </>}

        {active === 'workmode' && <>
          <Panel title="Work mode distribution" subtitle="Role-level classification of remote and non-remote records."><div className="content-grid two"><div className="chart-box donut"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={workCategories.map(x=>({name:x.label || titleCase(x.mode),value:num(x.advertisementCount,x.count)}))} dataKey="value" nameKey="name" innerRadius={68} outerRadius={104} paddingAngle={3}>{workCategories.map((x,i)=><Cell key={x.mode||i} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip formatter={v=>fmt(v)}/></PieChart></ResponsiveContainer></div><div className="category-list large">{workCategories.map((x,i)=><div className="category-row" key={x.mode || i}><span className="category-dot" style={{background:COLORS[i%COLORS.length]}}/><span>{x.label || titleCase(x.mode)}</span><b>{fmt(x.advertisementCount)} <small>{pct(x.percentageOfRoleAds)}</small></b></div>)}</div></div><Notice>Non-remote means the record was not explicitly classified as remote. It does not prove the job is onsite. The current role response reports this distribution at role level, not per country.</Notice></Panel>
        </>}

        
{active === 'matching' && <>
  <Panel
    title="Find roles that match your skills"
    subtitle="Use the project's exact canonical skill matching endpoint."
  >
    <form className="tool-form" onSubmit={submitMatch}>
      <label>
        Enter your skills, separated by commas
        <textarea
          value={skillInput}
          onChange={e => setSkillInput(e.target.value)}
          rows={3}
          placeholder="Python, SQL, Power BI"
        />
      </label>

      <div className="form-row">
        <label>
          Target country
          <input
            value={matchCountry}
            onChange={e => setMatchCountry(e.target.value)}
            placeholder="Egypt"
          />
        </label>

        <label>
          Work mode
          <select
            value={matchRemote}
            onChange={e => setMatchRemote(e.target.value)}
          >
            <option value="any">Any</option>
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="non_remote">Non-remote</option>
          </select>
        </label>
      </div>

      <button
        className="btn btn-primary"
        disabled={matchLoading || !skillInput.trim()}
      >
        {matchLoading
          ? <LoaderCircle className="spin" size={16}/>
          : <Target size={16}/>}
        Match my skills
      </button>
    </form>
  </Panel>

  {matchResult && (
    <Panel
      title="Matching results"
      subtitle="Skill coverage is descriptive and is not a probability of being hired."
    >
      {matchResult._error ? (
        <Notice kind="warning">{matchResult._error}</Notice>
      ) : (
        <>
          <div className="match-summary">
            <strong>
              {matchResult.advertisements?.length || 0} matching results
            </strong>
            <span>
              {matchResult.inputSkillCount || 0} skills submitted
            </span>
          </div>

          {Array.isArray(matchResult.advertisements) &&
           matchResult.advertisements.length > 0 ? (
            <div className="match-results-list">
              {[...matchResult.advertisements]
                .sort((a, b) =>
                  (b.advertisementSkillCoveragePct || 0) -
                  (a.advertisementSkillCoveragePct || 0)
                )
                .map((job, index) => {
                  const matched = Array.isArray(job.matchedSkills)
                    ? job.matchedSkills : [];
                  const missing = Array.isArray(job.missingSkills)
                    ? job.missingSkills : [];
                  const score = Number(
                    job.advertisementSkillCoveragePct || 0
                  );

                  return (
                    <article
                      className="match-card"
                      key={job.advertisementId || index}
                    >
                      <div className="match-card-head">
                        <div>
                          <span className="match-rank">
                            Match #{index + 1}
                          </span>
                          <h3>{job.title || 'Untitled role'}</h3>
                          <p>
                            {job.country || 'Country not specified'}
                            {' · '}
                            {job.workMode || 'Work mode not specified'}
                          </p>
                        </div>

                        <div className="match-score">
                          <strong>{score.toFixed(1)}%</strong>
                          <span>Required skills matched</span>
                        </div>
                      </div>

                      <div className="match-progress">
                        <div style={{
                          width: `${Math.max(0, Math.min(100, score))}%`
                        }}/>
                      </div>

                      <div className="match-secondary-score">
                        Your submitted skills coverage:
                        <strong>
                          {' '}
                          {Number(
                            job.userSkillCoveragePct || 0
                          ).toFixed(1)}%
                        </strong>
                      </div>

                      <div className="match-skill-section">
                        <h4>Matched skills ({matched.length})</h4>
                        <div className="match-tags">
                          {matched.length ? matched.map((item, i) => (
                            <span className="match-tag matched" key={i}>
                              {item.skill || item.skillId}
                            </span>
                          )) : <span>None</span>}
                        </div>
                      </div>

                      <div className="match-skill-section">
                        <h4>Missing skills ({missing.length})</h4>
                        <div className="match-tags">
                          {missing.length ? missing.map((item, i) => (
                            <span className="match-tag missing" key={i}>
                              {item.skill || item.skillId}
                            </span>
                          )) : <span>No missing skills</span>}
                        </div>
                      </div>

                      <small className="match-source">
                        Source: {job.sourceDataset || 'Not specified'}
                      </small>
                    </article>
                  );
                })}
            </div>
          ) : (
            <p>No matching results were returned.</p>
          )}
        </>
      )}
    </Panel>
  )}
</>}

  

        
{active === 'classification' && <>
  <Panel
    title="AI Job Classification"
    subtitle="Enter a job title or provide a job description to identify its job family."
  >
    <form className="tool-form" onSubmit={submitClassification}>
      <label>
        Job Title
        <input
          type="text"
          value={jobTitle}
          onChange={e => setJobTitle(e.target.value)}
          placeholder="e.g. Data Scientist"
        />
      </label>

      <label>
        Job Description (Optional)
        <textarea
          rows={7}
          value={jobDescription}
          onChange={e => setJobDescription(e.target.value)}
          placeholder="Paste the job description here..."
        />
      </label>

      <button
        className="btn btn-primary"
        disabled={
          classifyLoading ||
          (!jobTitle.trim() && jobDescription.trim().length < 20)
        }
      >
        {classifyLoading
          ? <LoaderCircle className="spin" size={16}/>
          : <BrainCircuit size={16}/>}
        Classify Job
      </button>
    </form>
  </Panel>

  {classificationResult && (
    <Panel title="Classification Result">
      {classificationResult._error
        ? <Notice kind="warning">{classificationResult._error}</Notice>
        : <pre className="data-summary">
            {JSON.stringify(classificationResult, null, 2)}
          </pre>
      }
    </Panel>
  )}

  {classifier && (
    <Panel
      title="Model Status"
      subtitle="Status information from the ML API"
    >
      <pre className="data-summary">
        {JSON.stringify(classifier, null, 2)}
      </pre>
    </Panel>
  )}
</>}


        {active === 'roadmaps' && <>
          <div className="roadmap-intro"><div className="roadmap-icon"><GraduationCap size={28}/></div><div><div className="eyebrow">CAREER DEVELOPMENT</div><h2>Build skills with a clear direction.</h2><p>Choose a role-focused learning path, then connect its skills to the demand signals in the job-market analysis.</p></div></div>
          <div className="roadmap-grid">{ROADMAPS.map((r,i)=><article className="roadmap-card" key={r.title}><div className="roadmap-card-top"><div className={`roadmap-symbol symbol-${i%5}`}>{i===0?<Database/>:i===1?<BrainCircuit/>:i===2?<Activity/>:i===3?<Code2/>:i===4?<Database/>:<Network/>}</div><span>{r.level}</span></div><h3>{r.title}</h3><p>{r.description}</p><div className="tag-row">{r.tags.map(t=><span key={t}>{t}</span>)}</div><a className="btn btn-outline" href={r.href} target="_blank" rel="noreferrer">Open roadmap <ExternalLink size={15}/></a></article>)}</div>
          <Notice>Roadmaps are external learning references from roadmap.sh. They are not generated by the job dataset and do not imply that every listed skill is required by every employer.</Notice>
        </>}

        {active === 'insights' && <>
          <div className="content-grid two"><Panel title="Market signals" subtitle="Observations calculated from the selected role data">{topCountries.length ? <div className="insight-stack"><div className="insight-card"><ArrowUpRight/><div><b>{topCountries[0]?.country} leads role demand</b><p>{fmt(topCountries[0]?.roleAdvertisements)} records place it first among the selected role's countries.</p></div></div><div className="insight-card"><Globe2/><div><b>Top 10 markets account for {totalAds ? pct(top10Total/totalAds*100) : '—'} of role records</b><p>Calculated from the top-10 country counts divided by the role's total advertisement count.</p></div></div>{skillRows[0] && <div className="insight-card"><Sparkles/><div><b>{skillRows[0].name} is the leading skill signal</b><p>It appears in {fmt(skillRows[0].count)} role advertisements in the role-level skill profile.</p></div></div>}</div> : <Empty/>}</Panel><Panel title="Suggested next steps" subtitle="Use the platform findings to plan learning and exploration"><div className="next-step-list"><button onClick={()=>changePage('skills')}><span>01</span><div><b>Review the skill profile</b><small>Prioritize foundational and frequently co-occurring skills.</small></div><ChevronRight/></button><button onClick={()=>changePage('compare')}><span>02</span><div><b>Compare market groups</b><small>Understand how Arab and international markets differ.</small></div><ChevronRight/></button><button onClick={()=>changePage('roadmaps')}><span>03</span><div><b>Choose a learning roadmap</b><small>Turn a skill gap into a structured learning sequence.</small></div><ChevronRight/></button></div></Panel></div>
          <Notice>These are descriptive insights from historical records, not forecasts, live vacancy checks, or guarantees of hiring outcomes.</Notice>
        </>}
        <footer className="footer"><span>JOP Intelligence · Job Market Intelligence & Skills Analytics</span><span>Historical dataset analytics · Not live job listings</span></footer>
      </div>
    </main>
  </div>;
}
