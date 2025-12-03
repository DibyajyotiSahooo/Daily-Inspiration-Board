import React from 'react'
import { FaSun, FaMoon } from 'react-icons/fa'

export default function TopBar({ dark, setDark }){
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="text-white">
        <h2 className="text-2xl font-bold">Daily Inspiration</h2>
        <div className="text-sm opacity-90">Made to elevate your daily mindset.</div>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={()=> setDark(!dark)} className="p-2 rounded-full bg-white/80 dark:bg-black/60">
          {dark ? <FaSun/> : <FaMoon/>}
        </button>
      </div>
    </div>
  )
}
