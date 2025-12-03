import React, { useEffect, useState } from 'react'
import GradientShell from './components/GradientShell'
import TopBar from './components/TopBar'
import QuoteCard from './components/QuoteCard'
import TipCard from './components/TipCard'
import MoodSelector from './components/MoodSelector'
import TodoList from './components/TodoList'
import StreakBadge from './components/StreakBadge'

export default function App(){
  const [dark,setDark] = useState(localStorage.getItem('theme')==='dark')
  useEffect(()=>{ if(dark){ document.documentElement.classList.add('dark'); localStorage.setItem('theme','dark') } else { document.documentElement.classList.remove('dark'); localStorage.setItem('theme','light') } },[dark])

  return (
    <GradientShell>
      <div className="max-w-6xl mx-auto px-6">
        <TopBar dark={dark} setDark={setDark} />
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <QuoteCard />
            <TipCard />
          </div>
          <div className="space-y-4">
            <StreakBadge />
            <MoodSelector />
            <TodoList />
          </div>
        </div>
      </div>
    </GradientShell>
  )
}
