import { Bell, CalendarDays, ChevronDown, Search, Users } from 'lucide-react'

export default function ProjectMockup({ projectId, large = false }) {
  if (projectId === 'nexahr') {
    return (
      <div className={`mockup mockup-nexahr ${large ? 'mockup-large' : ''}`} aria-label="NexaHR concept dashboard mockup">
        <div className="mock-sidebar">
          <div className="mock-mark">N</div>
          <span /><span /><span /><span />
        </div>
        <div className="mock-main">
          <div className="mock-topbar"><strong>People overview</strong><div><Search size={12}/><Bell size={12}/><i /></div></div>
          <div className="nexa-stats">
            <div><span>Employees</span><strong>48</strong><small>+4 this month</small></div>
            <div><span>On leave</span><strong>6</strong><small>2 pending</small></div>
            <div><span>Attendance</span><strong>94%</strong><small>Today</small></div>
          </div>
          <div className="nexa-grid">
            <div className="nexa-chart">
              <span>Department distribution</span>
              <div className="people-dots">{[44, 72, 56, 88, 64].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
            </div>
            <div className="nexa-list">
              <span>New requests</span>
              {['L. Santos', 'J. Cruz', 'M. Reyes'].map((name, i) => <div key={name}><i>{name[0]}</i><b>{name}</b><em>{i === 0 ? 'Leave' : 'Attendance'}</em></div>)}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (projectId === 'medisched') {
    return (
      <div className={`mockup mockup-medisched ${large ? 'mockup-large' : ''}`} aria-label="MediSched concept dashboard mockup">
        <div className="med-sidebar">
          <div className="mock-mark">M</div>
          <span /><span /><span /><span />
        </div>
        <div className="med-main">
          <div className="mock-topbar"><strong>Appointment center</strong><div><CalendarDays size={12}/><i /></div></div>
          <div className="med-layout">
            <div className="calendar-card">
              <div className="calendar-head"><b>October 2026</b><ChevronDown size={12}/></div>
              <div className="calendar-grid">
                {'MTWTFSS'.split('').map((d, i) => <span key={`${d}${i}`} className="day-name">{d}</span>)}
                {Array.from({ length: 28 }, (_, i) => <i key={i} className={i + 1 === 14 ? 'selected' : ''}>{i + 1}</i>)}
              </div>
            </div>
            <div className="appointment-list">
              <span>Today&apos;s schedule</span>
              {['09:00', '11:30', '14:00'].map((time, i) => (
                <div key={time}><b>{time}</b><p><strong>{['Ana M.', 'Carlo R.', 'Joy L.'][i]}</strong><small>{['General checkup', 'Consultation', 'Follow-up'][i]}</small></p></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`mockup mockup-stockflow ${large ? 'mockup-large' : ''}`} aria-label="StockFlow concept dashboard mockup">
      <div className="mock-sidebar">
        <div className="mock-mark">S</div>
        <span /><span /><span /><span />
      </div>
      <div className="mock-main">
        <div className="mock-topbar"><strong>Inventory overview</strong><div><Search size={12}/><Bell size={12}/><i /></div></div>
        <div className="stock-stats">
          <div><span>Total products</span><strong>1,284</strong><small>+12.5%</small></div>
          <div><span>Low stock</span><strong>24</strong><small>Needs attention</small></div>
          <div><span>Transactions</span><strong>836</strong><small>This month</small></div>
        </div>
        <div className="stock-grid">
          <div className="stock-chart"><span>Stock movement</span><div className="chart-bars">{[28, 42, 35, 58, 48, 72, 64, 82].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div></div>
          <div className="stock-alerts"><span>Low stock</span>{['Wireless Mouse', 'USB-C Cable', 'Desk Lamp'].map((item, i) => <div key={item}><i>{i + 1}</i><b>{item}</b><em>{[3, 5, 8][i]}</em></div>)}</div>
        </div>
      </div>
    </div>
  )
}
