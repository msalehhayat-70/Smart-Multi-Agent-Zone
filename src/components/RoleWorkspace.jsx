
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Bell,
  Building2,
  ClipboardList,
  FileBarChart,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  Users,
  X,
  UserRound,
  Bot,
  CheckCircle2,
  Clock3
} from 'lucide-react'

import Brand from './Brand'
import { useAuth } from '../context/AuthContext'
import { logout } from '../services/authService'

const departments = [
  ['police', 'Police'],
  ['fire_rescue', 'Fire & Rescue'],
  ['healthcare', 'Healthcare & Ambulance'],
  ['municipal', 'Municipal Services'],
  ['traffic', 'Traffic & Transport'],
  ['education', 'Education'],
  ['nadra', 'NADRA / Citizen Services'],
  ['passport', 'Passport & Immigration'],
]

const roleLabels = {
  super_admin: 'Super Admin',
  department_admin: 'Department Admin',
  department_staff: 'Department Staff',
  citizen: 'Citizen',
}

export default function RoleWorkspace() {
  const { user, profile } = useAuth()
  const navigate = useNavigate()

  const [mobileOpen, setMobileOpen] = useState(false)

  const role = profile?.role || 'citizen'

  const dept = departments.find(
    ([id]) => id === profile?.departmentId
  )

  const departmentName = dept?.[1] || 'Unassigned department'

  const isSuper = role === 'super_admin'
  const isDeptAdmin = role === 'department_admin'
  const isStaff = role === 'department_staff'
  const isCitizen = role === 'citizen'

  const title = isSuper
    ? 'System overview'
    : isCitizen
    ? 'Citizen services'
    : `${departmentName} ${
        isDeptAdmin ? 'administration' : 'operations'
      }`

  const navItems = useMemo(
    () =>
      isSuper
        ? [
            ['Overview', LayoutDashboard],
            ['Departments', Building2],
            ['Manage staff', Users],
            ['Citizens', UserRound],
            ['All complaints', ClipboardList],
            ['AI agents', Bot],
            ['Reports & analytics', FileBarChart],
            ['Settings', Settings],
          ]
        : isDeptAdmin
        ? [
            ['Overview', LayoutDashboard],
            ['Department complaints', ClipboardList],
            ['Manage staff', Users],
            ['Reports & performance', FileBarChart],
            ['Notifications', Bell],
            ['Settings', Settings],
          ]
        : isStaff
        ? [
            ['My assigned tasks', ClipboardList],
            ['Update case status', CheckCircle2],
            ['Work history', Clock3],
            ['Notifications', Bell],
          ]
        : [
            ['Overview', LayoutDashboard],
            ['Submit a request', ClipboardList],
            ['Track my requests', Activity],
            ['Departments', Building2],
            ['Notifications', Bell],
            ['Profile & settings', Settings],
          ],
    [isSuper, isDeptAdmin, isStaff]
  )

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  const stats = isSuper
    ? [
        ['Registered citizens', '—', 'All platform accounts', Users],
        ['Departments', '08', 'Specialist service areas', Building2],
        ['Open complaints', '—', 'Across all departments', ClipboardList],
        ['AI agent status', 'Planned', 'Integration-ready layer', Bot],
      ]
    : isDeptAdmin
    ? [
        ['Department complaints', '—', 'All incoming cases', ClipboardList],
        ['Pending assignment', '—', 'Awaiting staff assignment', Clock3],
        ['Active staff', '—', 'Department team', Users],
        ['Resolved cases', '—', 'Department outcomes', CheckCircle2],
      ]
    : isStaff
    ? [
        ['Assigned tasks', '—', 'Cases assigned to you', ClipboardList],
        ['In progress', '—', 'Currently being handled', Activity],
        ['Awaiting update', '—', 'Needs your attention', AlertTriangle],
        ['Completed', '—', 'Your resolved tasks', CheckCircle2],
      ]
    : [
        ['My requests', '—', 'Your submitted cases', ClipboardList],
        ['In progress', '—', 'Requests being handled', Activity],
        ['Resolved', '—', 'Completed requests', CheckCircle2],
        ['Departments', '08', 'Available service areas', Building2],
      ]

  const visibleDepartments =
    isSuper
      ? departments
      : isDeptAdmin || isStaff
      ? departments.filter(
          ([id]) => id === profile?.departmentId
        )
      : departments

  return (
    <div className="app-shell role-shell">

      {mobileOpen && (
        <button
          className="mobile-scrim"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        />
      )}

      <aside
        className={`sidebar ${
          mobileOpen ? 'sidebar-open' : ''
        }`}
      >

        <div className="sidebar-brand">
          <Brand />

          <button
            className="close-sidebar"
            onClick={() => setMobileOpen(false)}
          >
            <X size={19} />
          </button>
        </div>

        <div className="workspace-label">
          {roleLabels[role]?.toUpperCase() || 'ACCOUNT'}
        </div>

        <nav className="side-nav">
          {navItems.map(([label, Icon], i) => (
            <a
              key={label}
              href={`#section-${i}`}
              className={`nav-link ${
                i === 0 ? 'active' : ''
              }`}
              onClick={() => setMobileOpen(false)}
            >
              <Icon size={17} />
              {label}
            </a>
          ))}
        </nav>

        {(isSuper || isDeptAdmin) && (
          <>
            <div className="workspace-label dept-label">
              {isSuper ? 'ALL DEPARTMENTS' : 'YOUR DEPARTMENT'}
              <span>{isSuper ? '08' : '01'}</span>
            </div>

            <nav className="side-nav dept-nav">
              {(
                isSuper
                  ? departments
                  : departments.filter(
                      ([id]) => id === profile?.departmentId
                    )
              ).map(([id, name]) => (
                <a
                  className="nav-link"
                  href="#department"
                  key={id}
                >
                  <span className="mini-dept-icon blue">
                    <Building2 size={14} />
                  </span>
                  {name}
                </a>
              ))}
            </nav>
          </>
        )}

        <div className="sidebar-bottom">

          <button
            className="nav-link role-logout"
            onClick={handleLogout}
          >
            <LogOut size={17} />
            Sign out
          </button>

          <div className="sidebar-help">
            <div className="help-icon">
              <ShieldCheck size={17} />
            </div>

            <strong>Access controlled</strong>

            <span>
              {roleLabels[role] || 'Account'} permissions
            </span>

            <div className="status-line">
              <i />
              Secure session
            </div>
          </div>

        </div>
      </aside>

      <main className="main-area">

        <header className="topbar">

          <div className="topbar-left">

            <button
              className="mobile-menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={21} />
            </button>

            <div className="breadcrumb">
              SmartZone <span>/</span> <strong>{title}</strong>
            </div>

          </div>

          <div className="topbar-actions">

            <div className="role-user">

              <div className="avatar">
                {(
                  user?.displayName ||
                  user?.email ||
                  'U'
                )
                  .slice(0, 1)
                  .toUpperCase()}
              </div>

              <div className="user-meta">
                <strong>
                  {user?.displayName || 'Workspace user'}
                </strong>

                <span>
                  {roleLabels[role]}
                  {dept ? ` · ${departmentName}` : ''}
                </span>
              </div>

            </div>

          </div>
        </header>

        <div className="page-content" id="section-0">

          <div className="welcome-row">

            <div>

              <div className="eyebrow muted-eyebrow">
                {roleLabels[role]?.toUpperCase()} WORKSPACE
              </div>

              <h1>
                {isCitizen
                  ? 'Welcome'
                  : isStaff
                  ? 'Your work queue'
                  : 'Welcome back'}
                , {user?.displayName?.split(' ')[0] || 'there'}
                <span className="wave">✦</span>
              </h1>

              <p>
                {isSuper
                  ? 'Monitor the complete Smart Multi-Agent Zone platform.'
                  : isDeptAdmin
                  ? `Manage ${departmentName} staff, incoming complaints and department performance.`
                  : isStaff
                  ? `Review and update tasks assigned by ${departmentName} administration.`
                  : 'Submit civic requests, choose a department and track progress in one place.'}
              </p>

            </div>

            <button
              className="outline-button"
              onClick={handleLogout}
            >
              <LogOut size={16} />
              Sign out
            </button>

          </div>

          <section className="hero-banner role-hero">

            <div className="hero-copy">

              <div className="hero-tag">
                <span />
                {roleLabels[role]?.toUpperCase()} ACCESS
              </div>

              <h2>
                {isSuper
                  ? 'One platform. Complete oversight.'
                  : isDeptAdmin
                  ? 'Your department. Your operations.'
                  : isStaff
                  ? 'Assigned to you. Ready for action.'
                  : 'Your civic services. All in one place.'}
              </h2>

              <p>
                {isSuper
                  ? 'Oversee departments, users, complaints, reports and AI-agent readiness.'
                  : isDeptAdmin
                  ? 'Coordinate your team and keep every departmental request moving.'
                  : isStaff
                  ? 'Handle assigned cases, record progress and submit resolution updates.'
                  : 'Connect with the right public department and follow every request.'}
              </p>

            </div>

            <div className="role-hero-icon">
              <ShieldCheck size={54} />
              <span>{roleLabels[role]}</span>
            </div>

          </section>

          <div className="section-heading">

            <div>
              <h2>Workspace overview</h2>

              <p>
                Live counts will appear after the application database
                and APIs are connected.
              </p>
            </div>

            <span className="demo-label">
              <i /> UI PREVIEW
            </span>

          </div>

          <section className="metric-grid">

            {stats.map(([label, value, note, Icon]) => (
              <article className="metric-card" key={label}>

                <div className="metric-icon blue">
                  <Icon size={19} />
                </div>

                <span>{label}</span>

                <strong>{value}</strong>

                <small>{note}</small>

              </article>
            ))}

          </section>

          <section className="lower-grid role-lower">

            <div className="content-card">

              <div className="card-heading">

                <div>

                  <h3>
                    {isSuper
                      ? 'Department management'
                      : isDeptAdmin
                      ? 'Department operations'
                      : isStaff
                      ? 'My assigned work'
                      : 'Available departments'}
                  </h3>

                  <p>
                    {isSuper
                      ? 'Eight departments under one system'
                      : isDeptAdmin
                      ? 'Manage only your own department'
                      : isStaff
                      ? 'Only tasks assigned to your account'
                      : 'Choose the service area for your request'}
                  </p>

                </div>

                <span className="count-pill">
                  {isSuper
                    ? '08 departments'
                    : isDeptAdmin
                    ? '1 department'
                    : isStaff
                    ? 'My queue'
                    : '08 departments'}
                </span>

              </div>

              <div className="department-grid">

                {visibleDepartments.map(([id, name]) => (
                  <div
                    className="department-tile"
                    key={id}
                  >

                    <div className="dept-tile-icon blue">
                      <Building2 size={19} />
                    </div>

                    <div>
                      <strong>{name}</strong>

                      <span>
                        {isSuper
                          ? 'System-wide oversight'
                          : isDeptAdmin
                          ? 'Admin access'
                          : isStaff
                          ? 'Staff workspace'
                          : 'Request service'}
                      </span>
                    </div>

                    <ArrowUpRight
                      size={15}
                      className="tile-arrow"
                    />

                  </div>
                ))}

              </div>

            </div>

            <div className="content-card">

              <div className="card-heading">

                <div>

                  <h3>
                    {isSuper
                      ? 'System activity'
                      : isDeptAdmin
                      ? 'Team activity'
                      : isStaff
                      ? 'Task updates'
                      : 'My recent requests'}
                  </h3>

                  <p>Recent platform events</p>

                </div>

                <span className="live-pill">READY</span>

              </div>

              <div className="activity-empty">

                <div className="empty-icon">
                  <Activity size={23} />
                </div>

                <strong>No records yet</strong>

                <p>
                  {isSuper
                    ? 'System-wide reports will appear after database integration.'
                    : isDeptAdmin
                    ? 'Incoming complaints and staff updates will appear here.'
                    : isStaff
                    ? 'Assigned cases and status changes will appear here.'
                    : 'Your submitted requests and their progress will appear here.'}
                </p>

              </div>

              <div className="integration-note">

                <div className="integration-check">
                  <ShieldCheck size={17} />
                </div>

                <div>
                  <strong>Role-based access enabled</strong>

                  <span>
                    Dashboard layout is selected from the signed-in account profile.
                  </span>
                </div>

              </div>

            </div>

          </section>

          <footer className="page-footer">
            <span>SMART MULTI-AGENT ZONE</span>
            <span>DAY 02 · AUTH & ROLE WORKSPACES</span>
          </footer>

        </div>
      </main>
    </div>
  )
}
