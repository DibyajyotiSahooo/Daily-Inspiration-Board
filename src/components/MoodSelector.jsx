import React, { useEffect, useState } from 'react'
import { load, save } from '../utils/storage'
import { motion } from 'framer-motion'

const moods = [
  { name: 'Energetic', color: '#ff7a7a', emoji: '⚡' },
  { name: 'Calm', color: '#7ae7c7', emoji: '🌊' },
  { name: 'Focused', color: '#7aa7ff', emoji: '🎯' },
  { name: 'Creative', color: '#e8a7ff', emoji: '🎨' },
]

export default function MoodSelector(){
  const [mood, setMood] = useState(()=> load('diby_mood', null))
  useEffect(()=> save('diby_mood', mood), [mood])

  return (
    <div className="card p-6 rounded-2xl shadow-lg mb-6">
      <h3 className="text-lg font-semibold mb-3">Mood</h3>
      <div className="flex gap-3">
        {moods.map(m => (
          <motion.button
            key={m.name}
            onClick={()=> setMood(m)}
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
            className={`w-14 h-14 rounded-xl flex items-center justify-center font-bold shadow`}
            style={{ background: m.color }}
            aria-label={m.name}
          >{m.emoji}</motion.button>
        ))}
      </div>
      <div className="mt-3 text-sm">{mood ? `You selected: ${mood.name}` : 'No mood selected'}</div>
    </div>
  )
}
