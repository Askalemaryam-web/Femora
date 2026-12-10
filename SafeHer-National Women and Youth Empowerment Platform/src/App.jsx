import { useState } from 'react'
import { Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import {
  Award, Bell, BriefcaseBusiness, Building2, ChevronRight, CircleHelp, Download,
  GraduationCap, HeartHandshake, Languages, LayoutDashboard, Lightbulb, LogOut,
  Menu, Moon, Search, Settings, ShieldCheck, Sun, Users, X, ArrowUpRight,
  BookOpen, CalendarDays, CheckCircle2, MapPin, MessageCircle, Plus, Star,
  Target, TrendingUp, UserRound, UsersRound
} from 'lucide-react'
import { motion } from 'framer-motion'
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts'
import { AppProvider, useApp } from './contexts/AppContext'
import AppNavigation from './components/AppNavigation'
import Brand from './components/Brand'
import Button from './components/ui/Button'
import Card from './components/ui/Card'
import Modal from './components/ui/Modal'
import { CommunityPage, ScholarshipsPage, LearningPage, SuperAdminPage } from './features/SafeHerFeatures'
import heroIllustration from './assets/hero-illustration.svg'
import './App.css'
import './styles/experience.css'

const mockStats = [
  { name: 'Addis Ababa', students: 9200, employment: 68 },
  { name: 'Oromia', students: 7800, employment: 61 },
  { name: 'Amhara', students: 6400, employment: 58 },
  { name: 'Tigray', students: 4100, employment: 55 },
  { name: 'SNNPR', students: 3600, employment: 52 },
  { name: 'Somali', students: 2100, employment: 48 },
]
const universities = [
  { name: 'Addis Ababa University', region: 'Addis Ababa', students: '6,420', status: 'Active' },
  { name: 'Jimma University', region: 'Oromia', students: '4,180', status: 'Active' },
  { name: 'Bahir Dar University', region: 'Amhara', students: '3,760', status: 'Active' },
  { name: 'Mekelle University', region: 'Tigray', students: '3,210', status: 'Active' },
  { name: 'Hawassa University', region: 'SNNPR', students: '2,940', status: 'Active' },
]
const courses = [
  { title: 'Digital Skills for Women', category: 'Digital', progress: 68, lessons: 12, color: '#D51A8C' },
  { title: 'Leadership in STEM', category: 'Leadership', progress: 45, lessons: 8, color: '#4B148C' },
  { title: 'Research Methodology', category: 'Academic', progress: 82, lessons: 10, color: '#F5C542' },
]

function Header({ publicView = true }) {
  const { language, setLanguage, theme, setTheme, t, user } = useApp()
  const [menu, setMenu] = useState(false)
  const navigate = useNavigate()
  return <header className="topbar">
    <div className="topbar-inner">
      <Brand />
      {publicView ? <nav className="public-nav" aria-label="Public navigation">
        <NavLink to="/">{t('nav')}</NavLink><a href="#modules">{t('modules')}</a><a href="#about">{t('about')}</a><a href="#network">{t('network')}</a><a href="#impact">{t('impact')}</a>
      </nav> : <div className="global-search"><Search size={17}/><input aria-label={t('search')} placeholder={t('search')}/></div>}
      <div className="header-actions">
        <label className="language-select"><Languages size={16}/><select value={language} onChange={e => setLanguage(e.target.value)} aria-label="Language">
          <option value="en">English</option><option value="am">አማርኛ</option><option value="om">Afaan Oromo</option><option value="ti">ትግርኛ</option><option value="so">Soomaali</option><option value="aa">Qafar af</option><option value="sid">Sidaamu Afoo</option><option value="wal">Wolayttatto</option><option value="gam">Gamotho</option><option value="gur">Guragina</option>
        </select></label>
        <button className="icon-button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label="Toggle theme">{theme === 'light' ? <Moon size={18}/> : <Sun size={18}/>}</button>
        {publicView ? <><Button variant="ghost" className="mobile-hide" onClick={() => navigate('/auth/login')}>{t('login')}</Button><Button className="mobile-hide" onClick={() => navigate('/auth/register')}>{t('start')} <ArrowUpRight size={16}/></Button></> : <button className="avatar" aria-label="Profile">{user?.name?.charAt(0) || 'U'}</button>}
        <button className="icon-button menu-button" onClick={() => setMenu(!menu)} aria-label="Open menu">{menu ? <X/> : <Menu/>}</button>
      </div>
    </div>
    {menu && <div className="mobile-menu">{publicView ? <><NavLink to="/" onClick={()=>setMenu(false)}>{t('nav')}</NavLink><a href="#modules" onClick={()=>setMenu(false)}>{t('modules')}</a><a href="#about" onClick={()=>setMenu(false)}>{t('about')}</a><a href="#network" onClick={()=>setMenu(false)}>{t('network')}</a><button onClick={() => navigate('/auth/login')}>{t('login')}</button></> : <><NavLink to="/dashboard" onClick={()=>setMenu(false)}>Dashboard</NavLink><NavLink to="/academic" onClick={()=>setMenu(false)}>Academic</NavLink><NavLink to="/community" onClick={()=>setMenu(false)}>Community</NavLink></>}</div>}
  </header>
}

function Footer() {
  return <footer className="footer"><div className="footer-grid"><div><Brand/><p>Empowering Ethiopian women and youth through opportunity, safety and connection.</p></div><div><h4>Platform</h4><NavLink to="/academic">Learning</NavLink><NavLink to="/scholarships">Opportunities</NavLink><NavLink to="/institutions">Institutions</NavLink></div><div><h4>Support</h4><NavLink to="/protection">Protection center</NavLink><NavLink to="/auth/login">Demo account</NavLink><a href="#contact">Contact</a></div><div><h4>National network</h4><p>Addis Ababa, Ethiopia</p><p>Demo experience · no backend</p></div></div><div className="footer-bottom"><span>© 2026 SafeHer. Frontend demonstration.</span><span>Privacy · Terms · Accessibility</span></div></footer>
}

function PublicHome() {
  const { t, notify } = useApp()
  const navigate = useNavigate()
  const modules = [
    [GraduationCap,'Academic Excellence','Learn, prepare and progress'],
    [UsersRound,'Women’s Community','Connect and collaborate'],
    [Award,'Scholarships','Discover global opportunities'],
    [Lightbulb,'Innovation','Turn ideas into ventures'],
    [ShieldCheck,'Protection','Report safely and seek support'],
    [BookOpen,'Empowerment Academy','Build essential life skills'],
    [BriefcaseBusiness,'Career Gateway','Find work and grow'],
    [Building2,'Institutions','Strengthen national networks'],
  ]
  return <>
    <Header/>
    <main>
      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow"><span/> National women & youth ecosystem</div>
          <h1>Together we rise.<br/><span>Together we lead.</span><br/>Together we are safe.</h1>
          <p>A single digital platform connecting Ethiopian women and youth to education, opportunity, protection and leadership.</p>
          <div className="hero-actions"><Button onClick={()=>navigate('/auth/register')}>{t('start')} <ArrowUpRight size={17}/></Button><a className="btn secondary" href="#modules">{t('explore')}</a></div>
          <div className="trust-row"><div className="avatars"><i>L</i><i>M</i><i>S</i></div><span><b>Built for connection</b> across learning, opportunity and safety</span></div>
        </div>
        <div className="hero-visual">
          <img className="hero-illustration" src={heroIllustration} alt="Illustration of Ethiopian women learning and sharing ideas" />
          <div className="hero-image-note"><span className="hero-note-icon"><ShieldCheck size={18}/></span><span><b>Learn together</b><small>Grow with confidence</small></span></div>
          <div className="map-card"><span><MapPin size={15}/> National network</span><b>46</b><small>Ministry directory listings</small></div>
        </div>
      </section>
      <section className="partner-strip"><span>Designed to connect</span><b>Universities</b><b>Community partners</b><b>Women-led ventures</b><b>Youth networks</b></section>
      <section className="section" id="modules"><div className="section-heading"><div><div className="eyebrow"><span/> Eight connected modules</div><h2>Everything needed to <em>grow with confidence</em></h2></div><p>Discover a coordinated ecosystem built around learning, economic opportunity and personal safety.</p></div>
        <div className="module-grid">{modules.map(([Icon,title,desc],i)=><motion.button whileHover={{y:-5}} className="module-card" key={title} onClick={()=>navigate(['','/academic','/community','/scholarships','/innovation','/protection','/academy','/careers','/institutions'][i+1])}><span className={`module-icon c${i}`}><Icon size={22}/></span><h3>{title}</h3><p>{desc}</p><ChevronRight size={18}/></motion.button>)}</div>
      </section>
      <section className="section about-section" id="about"><div className="about-art"><div className="portrait-card"><div className="portrait-shape"><UserRound size={140}/></div><div className="achievement"><Award size={19}/><span><b>Leadership</b><small>Top 10% of cohort</small></span></div></div></div><div className="about-copy"><div className="eyebrow"><span/> About SafeHer</div><h2>Designed for Ethiopian women and youth <em>to thrive</em></h2><p>SafeHer brings national institutions, universities and community partners into one accessible experience. It helps learners discover opportunities, build skills and find trusted support.</p><div className="feature-list"><div><CheckCircle2/><span><b>National reach</b><small>One platform across regions</small></span></div><div><CheckCircle2/><span><b>Privacy by design</b><small>Clear, responsible reporting</small></span></div><div><CheckCircle2/><span><b>Opportunity focused</b><small>Education to employment</small></span></div></div></div></section>
      <section className="section principles-grid" aria-label="SafeHer vision and mission">
        <article className="principle-card vision-card">
          <span className="principle-icon"><Target size={23}/></span>
          <div className="eyebrow"><span/> Our vision</div>
          <h2>A future where every woman and young person can thrive.</h2>
          <p>We envision an inclusive Ethiopia where opportunity, safety and leadership are within reach for all.</p>
        </article>
        <article className="principle-card mission-card">
          <span className="principle-icon"><HeartHandshake size={23}/></span>
          <div className="eyebrow"><span/> Our mission</div>
          <h2>Make support and opportunity easier to find.</h2>
          <p>SafeHer brings learning, trusted connections and practical pathways together in one accessible experience.</p>
        </article>
      </section>
      <section className="section network-section" id="network">
        <div className="network-copy">
          <div className="eyebrow"><span/> National university integration</div>
          <h2>Local communities.<br/><em>One connected network.</em></h2>
          <p>A shared digital front door can help learners, universities and community partners discover relevant resources across regions.</p>
          <Button variant="secondary" onClick={()=>navigate('/institutions')}>Explore the network <ArrowUpRight size={16}/></Button>
          <small className="demo-caption">Illustrative network diagram · sample regions and figures</small>
        </div>
        <div className="network-visual" role="img" aria-label="Illustrative network linking regional communities to a central SafeHer hub">
          <span className="network-line line-one"/>
          <span className="network-line line-two"/>
          <span className="network-line line-three"/>
          <span className="network-line line-four"/>
          <span className="network-node node-addis"><i/><b>Addis Ababa</b></span>
          <span className="network-node node-oromia"><i/><b>Oromia</b></span>
          <span className="network-node node-amhara"><i/><b>Amhara</b></span>
          <span className="network-node node-tigray"><i/><b>Tigray</b></span>
          <span className="network-node node-somali"><i/><b>Somali</b></span>
          <div className="network-hub"><img src="/images/safeher-logo.webp" alt="SafeHer logo"/><b>SafeHer</b><small>National hub</small></div>
        </div>
      </section>
      <section className="section impact-section" id="impact"><div className="section-heading"><div><div className="eyebrow light"><span/> Measured impact</div><h2>Progress you can <em>see</em></h2></div><p>Illustrative impact indicators based on simulated platform data.</p></div><div className="impact-grid"><div><b>24K+</b><span>Active learners · sample</span></div><div><b>46</b><span>University directory entries · not integrations</span></div><div><b>1.8K</b><span>Opportunities · sample</span></div><div><b>68%</b><span>Employment success · sample</span></div></div></section>
      <section className="section"><div className="section-heading"><div><div className="eyebrow"><span/> Voices from the community</div><h2>Stories of <em>growth</em></h2></div></div><div className="testimonial-grid">{[
        ['M','A scholarship opened the door to my master’s degree and gave me the confidence to lead.','Meron T., Graduate','Jimma University'],
        ['H','I found mentors and transformed my engineering idea into a funded student startup.','Hana A., Innovator','AAiT'],
        ['S','The academy made public speaking practical, supportive and achievable.','Sara M., Student','Bahir Dar University'],
      ].map(([a,q,n,u])=><article className="testimonial" key={n}><div className="stars">★★★★★</div><p>“{q}”</p><div><span className="avatar">{a}</span><span><b>{n}</b><small>{u}</small></span></div></article>)}</div></section>
      <section className="section faq-section"><div><div className="eyebrow"><span/> Frequently asked questions</div><h2>How SafeHer works</h2></div><div className="faq-list">{[
        ['Who can use SafeHer?','Students, graduates, lecturers, entrepreneurs and institutional partners can explore role-based demos.'],
        ['Is this a real reporting service?','No. This is a frontend demonstration. Do not enter sensitive personal information.'],
        ['Which languages are available?','English, Amharic, Afaan Oromo, Tigrinya, Somali, Afar, Sidama, Wolaytta, Gamo and Gurage are selectable. Some regional-language translations need native-speaker review.'],
      ].map(([q,a])=><details key={q}><summary>{q}<Plus size={18}/></summary><p>{a}</p></details>)}</div></section>
      <section className="cta-section" id="contact"><div><div className="eyebrow light"><span/> Your journey starts here</div><h2>Ready to rise, lead and grow?</h2></div><button className="btn gold" onClick={()=>navigate('/auth/register')}>Create demo profile <ArrowUpRight size={18}/></button></section>
    </main><Footer/>
  </>
}

function AuthPage({ mode }) {
  const { login, notify } = useApp()
  const navigate = useNavigate()
  const [role, setRole] = useState('Female Student')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const register = mode === 'register'
  const forgot = mode === 'forgot'
  const submit = (event) => {
    event.preventDefault()
    if (forgot) {
      notify('Password recovery is not available in this frontend demo.')
      return
    }
    login(role === 'Super Admin (demo)' ? 'Super Admin' : role, form.name)
    navigate('/dashboard')
  }

  return (
    <>
      <Header />
      <main className="auth-page">
        <div className="auth-copy">
          <Brand />
          <h1>{forgot ? 'Reset your password' : register ? 'Create your demo profile' : 'Welcome back'}</h1>
          <p>
            {forgot
              ? 'Password recovery is not connected in this frontend demonstration.'
              : register
                ? 'Choose a role and explore a simulated SafeHer experience.'
                : 'Use any details to enter the demonstration dashboard.'}
          </p>
          <div className="demo-note"><ShieldCheck size={20}/><span><b>Demo mode</b><small>No real account or secure authentication is created.</small></span></div>
        </div>
        <form className="auth-card" onSubmit={submit}>
          <h2>{forgot ? 'Password help' : register ? 'Join SafeHer' : 'Sign in to SafeHer'}</h2>
          {register && <label>Full name<input required autoComplete="name" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} placeholder="Your name"/></label>}
          <label>Email address<input required type="email" autoComplete="email" value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} placeholder="name@example.com"/></label>
          {!forgot && <label>Password<input required type="password" autoComplete={register ? 'new-password' : 'current-password'} value={form.password} onChange={event => setForm({ ...form, password: event.target.value })} placeholder="Demo password"/></label>}
          <label>{register ? 'I am joining as' : 'Demo role'}<select value={role} onChange={event => setRole(event.target.value)}><option>Female Student</option><option>Graduate</option><option>Lecturer or Mentor</option><option>Entrepreneur</option><option>Gender Affairs Officer</option><option>University Admin</option><option>Government Representative</option><option>Administrator</option><option>Super Admin (demo)</option></select></label>
          <Button type="submit" className="full">
            {forgot ? 'Continue' : register ? 'Create demo profile' : 'Enter demo platform'} <ArrowUpRight size={17}/>
          </Button>
          {forgot
            ? <button type="button" className="text-button" onClick={() => navigate('/auth/login')}>Back to sign in</button>
            : mode === 'login' && <button type="button" className="text-button" onClick={() => navigate('/auth/forgot')}>Forgot password?</button>}
        </form>
      </main>
    </>
  )
}

const navItems = [
  ['/dashboard','dashboard',LayoutDashboard], ['/my-learning','myLearning',BookOpen], ['/academic','academic',GraduationCap], ['/community','community',UsersRound],
  ['/scholarships','scholarships',Award], ['/innovation','innovation',Lightbulb], ['/protection','protection',ShieldCheck],
  ['/academy','academy',BookOpen], ['/careers','careers',BriefcaseBusiness], ['/institutions','institutions',Building2], ['/admin','admin',Settings], ['/super-admin','superAdmin',ShieldCheck]
]
function AppShell({ children }) {
  const { t, user, logout } = useApp()
  const location = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [profile, setProfile] = useState(false)
  return <div className="app-shell"><aside className={`sidebar ${open?'open':''}`}><Brand/><button className="close-sidebar" onClick={()=>setOpen(false)} aria-label="Close navigation"><X/></button><AppNavigation items={navItems.filter(([path]) => path !== '/admin' || ['Administrator','Super Admin','University Admin'].includes(user?.role)).filter(([path]) => path !== '/super-admin' || user?.role === 'Super Admin')} getLabel={key => key === 'myLearning' ? 'My Learning' : key === 'superAdmin' ? 'Super Admin' : t(key)} onNavigate={()=>setOpen(false)}/><div className="sidebar-help"><CircleHelp size={20}/><div><b>Need support?</b><button onClick={()=>navigate('/protection')}>Open support center</button></div></div><button className="sidebar-logout" onClick={()=>{if(window.confirm('Are you sure you want to sign out?')){logout();navigate('/')}}}><LogOut size={17}/> Sign out</button></aside>{open && <button className="sidebar-backdrop" onClick={()=>setOpen(false)} aria-label="Close navigation"/>}<div className="app-main"><header className="app-topbar"><button className="icon-button menu-button" onClick={()=>setOpen(true)} aria-label="Open navigation"><Menu/></button><div className="breadcrumb">SafeHer <ChevronRight size={14}/> <b>{location.pathname.split('/')[1] || 'Dashboard'}</b></div><HeaderActions profile={profile} setProfile={setProfile}/></header><main className="app-content">{children}</main></div></div>
}
function HeaderActions({profile,setProfile}) {
  const { theme,setTheme,language,setLanguage,notify,user,logout } = useApp()
  const navigate=useNavigate()
  return <div className="app-actions"><label className="language-select"><Languages size={16}/><select value={language} onChange={event=>setLanguage(event.target.value)} aria-label="Language"><option value="en">English</option><option value="am">አማርኛ</option><option value="om">Afaan Oromo</option><option value="ti">ትግርኛ</option><option value="so">Soomaali</option><option value="aa">Qafar af</option><option value="sid">Sidaamu Afoo</option><option value="wal">Wolayttatto</option><option value="gam">Gamotho</option><option value="gur">Guragina</option></select></label><button className="icon-button" onClick={()=>setTheme(theme==='light'?'dark':'light')} aria-label="Toggle theme">{theme==='light'?<Moon size={18}/>:<Sun size={18}/>}</button><button className="icon-button notification" onClick={()=>notify('You have 3 new sample notifications')} aria-label="Notifications"><Bell size={18}/><i/></button><div className="profile-wrap"><button className="profile-button" onClick={()=>setProfile(!profile)} aria-expanded={profile}><span className="avatar">{user?.name?.charAt(0)||'L'}</span><span><b>{user?.name||'Liya Bekele'}</b><small>{user?.role||'Female Student'}</small></span></button>{profile&&<div className="profile-menu"><button onClick={()=>{setProfile(false);navigate('/profile')}}><UserRound size={16}/> Profile</button><button onClick={()=>{setProfile(false);navigate('/settings')}}><Settings size={16}/> Settings</button><button onClick={()=>{setProfile(false);if(window.confirm('Are you sure you want to sign out of this demo session?')){logout();navigate('/')}}}><LogOut size={16}/> Sign out</button></div>}</div></div>
}

function PageHeader({ title, subtitle, action, onAction }) { return <div className="page-header"><div><div className="page-kicker">SAFEHER DEMO</div><h1>{title}</h1><p>{subtitle}</p></div>{action&&<button className="btn primary" onClick={onAction}>{action}</button>}</div>}

function Dashboard() {
  const { user } = useApp()
  const navigate = useNavigate()
  const growth = [{m:'Jan',v:20},{m:'Feb',v:28},{m:'Mar',v:34},{m:'Apr',v:42},{m:'May',v:51},{m:'Jun',v:62}]
  const recentActivities = [
    { icon: CheckCircle2, title: 'Completed Digital Skills lesson', detail: 'Digital Skills for Women · 2 hours ago', color: 'purple' },
    { icon: Award, title: 'New scholarship match', detail: 'Women in STEM Fellowship · Yesterday', color: 'pink' },
    { icon: UsersRound, title: 'Joined Leadership Circle', detail: 'Community · 2 days ago', color: 'gold' },
  ]

  return <>
    <PageHeader title={`Good morning, ${user?.name?.split(' ')[0] || 'Liya'}`} subtitle="Here is what is happening across your SafeHer journey."/>
    <div className="stats-grid">
      <div className="stat-card"><span className="stat-icon purple"><GraduationCap/></span><div><small>Profile progress</small><b>78%</b></div><div className="progress"><i style={{width:'78%'}}/></div></div>
      <div className="stat-card"><span className="stat-icon pink"><Award/></span><div><small>Scholarships</small><b>12 matches</b></div><TrendingUp className="trend"/></div>
      <div className="stat-card"><span className="stat-icon gold"><BriefcaseBusiness/></span><div><small>Career matches</small><b>8 jobs</b></div><TrendingUp className="trend"/></div>
      <div className="stat-card"><span className="stat-icon blue"><UsersRound/></span><div><small>Learning hours</small><b>34h</b></div><TrendingUp className="trend"/></div>
    </div>
    <div className="dashboard-grid">
      <section className="panel chart-panel">
        <div className="panel-title"><div><h2>Learning activity</h2><p>Weekly progress · sample data</p></div><span className="filter-button">Last 6 months</span></div>
        <div className="chart-wrap"><ResponsiveContainer width="100%" height={230}><AreaChart data={growth}><defs><linearGradient id="purple" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#7B35A8" stopOpacity={0.35}/><stop offset="95%" stopColor="#7B35A8" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="m"/><YAxis/><Tooltip/><Area type="monotone" dataKey="v" stroke="#6E238C" fill="url(#purple)" strokeWidth={3}/></AreaChart></ResponsiveContainer></div>
      </section>
      <section className="panel">
        <div className="panel-title"><div><h2>Upcoming</h2><p>Next 7 days · sample</p></div><CalendarDays size={19}/></div>
        <div className="timeline"><div><span className="date"><b>18</b>DEC</span><span><b>Data Science workshop</b><small>10:00 · Online</small></span></div><div><span className="date pink-date"><b>21</b>DEC</span><span><b>Scholarship deadline</b><small>Women in STEM</small></span></div><div><span className="date gold-date"><b>23</b>DEC</span><span><b>Mentorship session</b><small>15:30 · Addis Ababa</small></span></div></div>
      </section>
    </div>
    <div className="dashboard-insights-grid">
      <section className="panel">
        <div className="panel-title"><div><h2>Recommended for you</h2><p>Curated learning paths · demo</p></div><button className="text-button" onClick={()=>navigate('/academy')}>View all</button></div>
        <div className="course-list">{courses.map(course=><button className="course-row" key={course.title} onClick={()=>navigate('/academic')}><span className="course-icon" style={{background:course.color}}><BookOpen/></span><span><b>{course.title}</b><small>{course.category} · {course.lessons} lessons</small></span><div className="mini-progress"><i style={{width:`${Math.min(100, course.progress)}%`}}/></div><b>{course.progress}%</b></button>)}</div>
      </section>
      <section className="panel quick-panel">
        <div className="panel-title"><h2>Quick actions</h2></div>
        <div className="quick-grid"><button onClick={()=>navigate('/my-learning')}><BookOpen/>My Learning</button><button onClick={()=>navigate('/scholarships')}><Award/>Find scholarship</button><button onClick={()=>navigate('/careers')}><BriefcaseBusiness/>Build my CV</button><button onClick={()=>navigate('/community')}><UsersRound/>Join community</button><button onClick={()=>navigate('/protection')}><ShieldCheck/>Seek support</button></div>
      </section>
      <section className="panel recent-panel">
        <div className="panel-title"><div><h2>Recent activity</h2><p>Your demo journey</p></div><TrendingUp size={19}/></div>
        <div className="recent-list">{recentActivities.map(({ icon: Icon, title, detail, color })=><div className="recent-item" key={title}><span className={`stat-icon ${color}`}><Icon size={18}/></span><span><b>{title}</b><small>{detail}</small></span></div>)}</div>
      </section>
    </div>
  </>
}

function GenericCatalog({ kind }) {
  const { notify }=useApp()
  const [query,setQuery]=useState('')
  const [filter,setFilter]=useState('All')
  const [selectedItem,setSelectedItem]=useState(null)
  const catalogs={
    academic:{title:'Academic Excellence',subtitle:'Courses, resources and peer support for every stage of learning.',items:courses.map((c,i)=>({...c,category:['Digital','Leadership','Academic'][i],meta:'University verified'})),add:'Browse courses'},
    community:{title:'Talent Community',subtitle:'Meet peers, exchange ideas and showcase your achievements.',items:[{title:'Women in STEM Research',category:'Research',progress:120,lessons:18,color:'#4B148C',meta:'Community room'},{title:'Leadership Circle',category:'Leadership',progress:86,lessons:14,color:'#D51A8C',meta:'Mentor-led'},{title:'Innovation Cohort',category:'Innovation',progress:64,lessons:9,color:'#F5C542',meta:'Project community'}],add:'Create a post'},
    scholarships:{title:'Scholarship & Opportunities',subtitle:'Find simulated scholarships, fellowships and career opportunities.',items:[{title:'Women in STEM Postgraduate Fellowship',category:'International',progress:65,lessons:28,color:'#4B148C',meta:'Deadline in 28 days'},{title:'Addis Ababa Research Scholarship',category:'Local',progress:82,lessons:12,color:'#D51A8C',meta:'Deadline in 12 days'},{title:'East Africa Exchange Program',category:'Exchange',progress:55,lessons:21,color:'#F5C542',meta:'Deadline in 21 days'}],add:'Add opportunity'},
    innovation:{title:'Women Innovation Hub',subtitle:'Build, showcase and fund your next ambitious idea.',items:[{title:'AgriTech Precision Farm',category:'Agriculture',progress:72,lessons:6,color:'#4B148C',meta:'Seeking mentors'},{title:'AI Access for Rural Schools',category:'AI & ICT',progress:58,lessons:8,color:'#D51A8C',meta:'Prototype stage'},{title:'Safe Solar Mobility',category:'Engineering',progress:84,lessons:5,color:'#F5C542',meta:'Pitch ready'}],add:'Register startup'},
    academy:{title:'Women Empowerment Academy',subtitle:'Practical learning paths for leadership and career growth.',items:[{title:'Public Speaking with Confidence',category:'Communication',progress:76,lessons:10,color:'#4B148C',meta:'Certificate path'},{title:'Financial Literacy Essentials',category:'Finance',progress:52,lessons:8,color:'#D51A8C',meta:'Certificate path'},{title:'AI for Career Growth',category:'Digital',progress:68,lessons:12,color:'#F5C542',meta:'Certificate path'}],add:'Explore learning paths'},
    careers:{title:'Employment & Career Gateway',subtitle:'Explore mock roles, strengthen your CV and track applications.',items:[{title:'Graduate Data Analyst',category:'Data',progress:1,lessons:0,color:'#4B148C',meta:'Hybrid · Addis Ababa'},{title:'ICT Project Intern',category:'Internship',progress:1,lessons:0,color:'#D51A8C',meta:'Remote · Ethiopia'},{title:'Community Program Officer',category:'NGO',progress:1,lessons:0,color:'#F5C542',meta:'Full-time · Addis Ababa'}],add:'Build my CV'},
  }
  const data=catalogs[kind]
  const filtered=data.items.filter(i=>i.title.toLowerCase().includes(query.toLowerCase())&&(filter==='All'||i.category===filter))
  const cats=['All',...new Set(data.items.map(i=>i.category))]
  return <>
    <PageHeader title={data.title} subtitle={data.subtitle} action={data.add} onAction={()=>notify(`${data.add} opened in demo mode`)}/>
    <div className="catalog-toolbar">
      <div className="catalog-search"><Search size={18}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search..." aria-label={`Search ${data.title}`}/></div>
      <div className="filter-pills">{cats.map(category=><button type="button" className={filter===category?'active':''} onClick={()=>setFilter(category)} key={category}>{category}</button>)}</div>
    </div>
    <div className="catalog-grid">
      {filtered.map(item=>{
        const progress=Math.max(0,Math.min(100,item.progress))
        return <Card as="article" className="catalog-card" key={item.title}>
          <div className="catalog-cover" style={{background:`linear-gradient(135deg,${item.color},#24103a)`}}>
            <span>{item.category}</span>
            <button type="button" onClick={()=>notify('Saved to your demo list')} aria-label={`Bookmark ${item.title}`}><Star size={18}/></button>
          </div>
          <div className="catalog-body">
            <h3>{item.title}</h3>
            <p><MapPin size={14}/>{item.meta}</p>
            {(kind==='academic'||kind==='academy')&&<><div className="progress"><i style={{width:`${progress}%`}}/></div><div className="catalog-footer"><span>{progress}% complete</span></div></>}
            <div className="catalog-footer">
              <span>{kind==='academic'||kind==='academy'?'Learning path':'Simulated listing'}</span>
              <button type="button" onClick={()=>setSelectedItem(item)}>{kind==='academic'||kind==='academy'?'Continue':'View details'} <ChevronRight size={15}/></button>
            </div>
          </div>
        </Card>
      })}
    </div>
    {filtered.length===0&&<div className="empty-state"><Search/><h3>No matches found</h3><p>Try another search or filter.</p></div>}
    <Modal open={Boolean(selectedItem)} onClose={()=>setSelectedItem(null)} title={selectedItem?.title || ''}>
      {selectedItem&&<div className="modal-content">
        <span className="modal-category">{selectedItem.category}</span>
        <p>{selectedItem.meta}. This is a sample listing in the SafeHer frontend demonstration.</p>
        {(kind==='academic'||kind==='academy')&&<p>{selectedItem.lessons} lessons · {Math.max(0,Math.min(100,selectedItem.progress))}% complete</p>}
        <Button onClick={()=>{notify('This demo action is not connected to a service.');setSelectedItem(null)}}>Continue in demo</Button>
      </div>}
    </Modal>
  </>
}

function Protection() {
  const {notify}=useApp()
  const [anonymous,setAnonymous]=useState(true)
  const [submitted,setSubmitted]=useState(false)
  const [category,setCategory]=useState('Sexual harassment')
  const submit=(e)=>{e.preventDefault();setSubmitted(true);notify('Demo report reference generated')}
  return <><PageHeader title="Protection & Case Support" subtitle="Demonstration support center for safety resources and mock case reporting."/><div className="safety-banner"><ShieldCheck/><div><b>Your safety matters</b><p>This demo does not send reports to authorities or securely store sensitive information. In immediate danger, contact local emergency services.</p></div></div>{submitted?<section className="panel report-success"><CheckCircle2/><h2>Demo report received</h2><p>Reference: <b>SH-2026-1842</b></p><div className="status-track"><div className="active"><i/>Received</div><div><i/>Under Review</div><div><i/>Referred</div><div><i/>Resolved</div></div><button className="btn primary" onClick={()=>setSubmitted(false)}>Create another demo report</button></section>:<div className="protection-grid"><form className="panel report-form" onSubmit={submit}><div className="panel-title"><div><h2>Confidential demo report</h2><p>Do not enter real identifying or sensitive details.</p></div><label className="switch"><input type="checkbox" checked={anonymous} onChange={e=>setAnonymous(e.target.checked)} /><span/></label></div><label>Report category<select value={category} onChange={e=>setCategory(e.target.value)}>{['Sexual harassment','Gender-based violence','Discrimination','Bullying and intimidation','Online harassment','Cyberbullying','Academic exploitation','Workplace harassment','Student welfare concern'].map(c=><option key={c}>{c}</option>)}</select></label><label>What happened?<textarea required placeholder="Use non-identifying, illustrative details..."/></label><div className="form-row"><label>Incident location<input placeholder="e.g. campus public area"/></label><label>Approximate date<input type="date"/></label></div><button className="btn primary full" type="submit">Generate demo reference</button></form><aside className="support-aside"><div className="panel"><h2>Immediate support</h2><button onClick={()=>notify('Calling emergency services is not available in demo mode')}><span className="stat-icon pink"><HeartHandshake/></span><span><b>Emergency assistance</b><small>Use local emergency services</small></span><ChevronRight/></button><button onClick={()=>notify('Support information opened')}><span className="stat-icon purple"><MessageCircle/></span><span><b>Professional counselling</b><small>Find qualified local support</small></span><ChevronRight/></button><button onClick={()=>notify('Legal referral information opened')}><span className="stat-icon gold"><ShieldCheck/></span><span><b>Legal assistance</b><small>Contact an accredited provider</small></span><ChevronRight/></button></div></aside></div>}</>
}

function Institutions() {
  const [region,setRegion]=useState('All regions')
  const regions=['All regions','Addis Ababa','Oromia','Amhara','Tigray','SNNPR','Somali']
  const filtered=universities.filter(u=>region==='All regions'||u.region===region)
  return <><PageHeader title="National Integration" subtitle="A simulated view of SafeHer connections across Ethiopian institutions."/><div className="national-grid"><section className="panel network-panel"><div className="panel-title"><div><h2>University network</h2><p>Sample data — not verified institutional statistics</p></div><select className="filter-select" value={region} onChange={e=>setRegion(e.target.value)}>{regions.map(r=><option key={r}>{r}</option>)}</select></div><div className="ethiopia-map"><div className="map-dot d1"><span/></div><div className="map-dot d2"><span/></div><div className="map-dot d3"><span/></div><div className="map-dot d4"><span/></div><div className="map-dot d5"><span/></div><div className="national-hub"><img src="/images/safeher-logo.webp" alt="SafeHer logo"/><b>National Hub</b></div></div></section><section className="panel"><div className="panel-title"><h2>Regional activity</h2></div><div className="chart-wrap"><ResponsiveContainer width="100%" height={270}><BarChart data={mockStats}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="students" fill="#7B35A8" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></section></div><section className="panel"><div className="panel-title"><div><h2>Connected universities</h2><p>Sample institution profiles</p></div><button className="filter-button"><Download size={15}/> Export demo report</button></div><div className="institution-list">{filtered.map(u=><button key={u.name}><span className="institution-logo"><Building2/></span><span><b>{u.name}</b><small><MapPin size={12}/>{u.region}</small></span><span><b>{u.students}</b><small>female learners</small></span><span className="status-badge">{u.status}</span><ChevronRight/></button>)}</div></section></>
}

function Admin() {
  const {notify}=useApp()
  const users=[['Liya Bekele','Female Student','Active'],['Mekdes Haile','Lecturer','Active'],['Selam Tesfaye','Entrepreneur','Review'],['Abel Bekele','Administrator','Active']]
  return <><PageHeader title="Administrator Dashboard" subtitle="Frontend-only demonstration of institutional platform management."/><div className="stats-grid"><div className="stat-card"><span className="stat-icon purple"><UsersRound/></span><div><small>Total users</small><b>24,842</b></div></div><div className="stat-card"><span className="stat-icon pink"><GraduationCap/></span><div><small>Active courses</small><b>186</b></div></div><div className="stat-card"><span className="stat-icon gold"><Building2/></span><div><small>Directory entries</small><b>46</b></div></div><div className="stat-card"><span className="stat-icon blue"><ShieldCheck/></span><div><small>Demo reports</small><b>73</b></div></div></div><section className="panel"><div className="panel-title"><div><h2>User management</h2><p>Mock accounts · no real permissions</p></div><button className="btn primary" onClick={()=>notify('Add user demo opened')}><Plus size={16}/>Add user</button></div><div className="admin-table"><div className="table-row table-head"><span>User</span><span>Role</span><span>Status</span><span>Action</span></div>{users.map(u=><div className="table-row" key={u[0]}><span><span className="avatar">{u[0][0]}</span><b>{u[0]}</b></span><span>{u[1]}</span><span className="status-badge">{u[2]}</span><button onClick={()=>notify(`Demo action opened for ${u[0]}`)}>Manage</button></div>)}</div></section><div className="dashboard-grid"><section className="panel"><div className="panel-title"><h2>User growth</h2></div><div className="chart-wrap"><ResponsiveContainer width="100%" height={250}><AreaChart data={growthData()}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="month"/><YAxis/><Tooltip/><Area type="monotone" dataKey="users" stroke="#D51A8C" fill="#FCE8F4" strokeWidth={3}/></AreaChart></ResponsiveContainer></div></section><section className="panel"><div className="panel-title"><h2>User roles</h2></div><div className="chart-wrap"><ResponsiveContainer width="100%" height={250}><PieChart><Pie data={[{name:'Students',value:48},{name:'Graduates',value:22},{name:'Institutions',value:18},{name:'Partners',value:12}]} dataKey="value" innerRadius={55} outerRadius={85} paddingAngle={4}>{['#4B148C','#D51A8C','#F5C542','#9E7AB7'].map(c=><Cell key={c} fill={c}/>)}</Pie><Tooltip/><Legend/></PieChart></ResponsiveContainer></div></section></div></>
}
function growthData(){return [{month:'Jan',users:12},{month:'Feb',users:17},{month:'Mar',users:22},{month:'Apr',users:31},{month:'May',users:38},{month:'Jun',users:46}]}

function ProfileSettings({ kind }) {
  const {notify,user}=useApp()
  return <><PageHeader title={kind==='profile'?'My Profile':'Platform Settings'} subtitle={kind==='profile'?'Manage your demo profile and interests.':'Personalize your SafeHer demonstration.'}/><div className="settings-grid"><section className="panel"><h2>{kind==='profile'?'Personal information':'Preferences'}</h2>{kind==='profile'?<><div className="profile-header"><span className="avatar large-avatar">{user?.name?.charAt(0)||'L'}</span><div><b>{user?.name||'Liya Bekele'}</b><p>Female Student · Addis Ababa</p></div></div><label>Display name<input defaultValue={user?.name||'Liya Bekele'}/></label><label>University<input defaultValue="Sample University"/></label></>:<><label>Notification preference<select defaultValue="All activity"><option>All activity</option><option>Important updates</option><option>None</option></select></label><label>Interface density<select defaultValue="Comfortable"><option>Comfortable</option><option>Compact</option></select></label></>}<button className="btn primary" onClick={()=>notify('Demo changes saved')}>Save changes</button></section></div></>
}

function ProtectedRoute({ children, roles }) {
  const { user } = useApp()
  if (!user) return <Navigate to="/auth/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />
  return children
}

function AppRoutes() {
  const { toast } = useApp()
  const protectedPage = (element, roles) => <ProtectedRoute roles={roles}><AppShell>{element}</AppShell></ProtectedRoute>
  return <><Routes>
    <Route path="/" element={<PublicHome/>}/>
    <Route path="/auth/login" element={<AuthPage mode="login"/>}/>
    <Route path="/auth/register" element={<AuthPage mode="register"/>}/>
    <Route path="/auth/forgot" element={<AuthPage mode="forgot"/>}/>
    <Route path="/dashboard" element={protectedPage(<Dashboard/>)} />
    <Route path="/my-learning" element={protectedPage(<LearningPage/>)} />
    <Route path="/academic" element={protectedPage(<GenericCatalog kind="academic"/>)} />
    <Route path="/community" element={protectedPage(<CommunityPage/>)} />
    <Route path="/scholarships" element={protectedPage(<ScholarshipsPage/>)} />
    <Route path="/innovation" element={protectedPage(<GenericCatalog kind="innovation"/>)} />
    <Route path="/protection" element={protectedPage(<Protection/>)} />
    <Route path="/academy" element={protectedPage(<GenericCatalog kind="academy"/>)} />
    <Route path="/careers" element={protectedPage(<GenericCatalog kind="careers"/>)} />
    <Route path="/institutions" element={protectedPage(<Institutions/>)} />
    <Route path="/admin" element={protectedPage(<Admin/>, ['Administrator','Super Admin','University Admin'])} />
    <Route path="/super-admin" element={protectedPage(<SuperAdminPage/>, ['Super Admin'])} />
    <Route path="/profile" element={protectedPage(<ProfileSettings kind="profile"/>)} />
    <Route path="/settings" element={protectedPage(<ProfileSettings kind="settings"/>)} />
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>{toast&&<div className="toast"><CheckCircle2 size={18}/>{toast}</div>}</>
}

export default function App(){return <AppProvider><AppRoutes/></AppProvider>}
