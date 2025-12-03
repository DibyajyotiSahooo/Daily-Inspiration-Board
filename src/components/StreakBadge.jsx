import React, { useEffect, useState } from 'react'
import { load, save } from '../utils/storage'
import { motion } from 'framer-motion'

export default function StreakBadge(){
  const KEY = 'diby_streak'
  const [info, setInfo] = useState(()=> load(KEY, { count: 0, lastDate: null }))
  useEffect(()=> save(KEY, info), [info])

  const credit = ()=>{
    const today = new Date(); const todayS = today.toDateString()
    const last = info.lastDate ? new Date(info.lastDate).toDateString() : null
    if(last === todayS) return
    const yesterday = new Date(); yesterday.setDate(today.getDate()-1)
    const newCount = last === yesterday.toDateString() ? info.count + 1 : 1
    setInfo({ count: newCount, lastDate: today.toISOString() })
  }

  return (
    <motion.div initial={{opacity:0, y:6}} animate={{opacity:1, y:0}} className="card p-6 rounded-2xl shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Streak</h3>
          <div className="text-sm mt-2">Current streak: <strong>{info.count}</strong> day(s)</div>
          <div className="text-xs text-gray-500 mt-1">Last: {info.lastDate ? new Date(info.lastDate).toLocaleDateString() : '—'}</div>
        </div>
        <div>
          <button onClick={credit} className="btn bg-green-500 text-white">Credit Today</button>
        </div>
      </div>
    </motion.div>
  )
}
