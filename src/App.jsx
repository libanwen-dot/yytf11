import React, { useMemo, useState } from 'react'
import { Home, CalendarDays, ChartBar, User, BookOpen } from 'lucide-react'
import HomePage from './components/HomePage.jsx'
import SchedulePage from './components/SchedulePage.jsx'
import RecordsPage from './components/RecordsPage.jsx'
import MinePage from './components/MinePage.jsx'
import Modal from './components/Modal.jsx'
import { brand } from './brand.js'

export default function App() {
  const [tab, setTab] = useState('home')
  const [modal, setModal] = useState({ open: false, title: '' })

  const Content = useMemo(() => {
    switch (tab) {
      case 'home': return <HomePage onOpen={(t) => setModal({ open: true, title: t })} />
      case 'schedule': return <SchedulePage />
      case 'records': return <RecordsPage />
      case 'mine': return <MinePage />
      default: return null
    }
  }, [tab])

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl border flex items-center justify-center" style={{ color: brand.primary }}>
              <BookOpen className="h-4 w-4" />
            </div>
            <div className="font-semibold" style={{ color: brand.dark }}>{brand.name}</div>
          </div>
          <span className="text-xs text-gray-500 italic">{brand.slogan}</span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        {Content}
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid grid-cols-4 gap-2 py-2">
            <TabItem active={tab==='home'} onClick={()=>setTab('home')} icon={Home} label="首页" />
            <TabItem active={tab==='schedule'} onClick={()=>setTab('schedule')} icon={CalendarDays} label="排课" />
            <TabItem active={tab==='records'} onClick={()=>setTab('records')} icon={ChartBar} label="记录" />
            <TabItem active={tab==='mine'} onClick={()=>setTab('mine')} icon={User} label="我的" />
          </div>
        </div>
      </nav>

      <Modal open={modal.open} title={modal.title} onClose={()=>setModal({open:false,title:''})} />
    </div>
  )
}

function TabItem({ active, onClick, icon: Icon, label }) {
  return (
    <button onClick={onClick}
      className={`flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 ${active?'bg-green-100':'hover:bg-gray-50'}`}
      style={{ color: active ? brand.primary : brand.dark }}>
      <Icon className="h-5 w-5" />
      <span className="text-xs">{label}</span>
    </button>
  )
}
