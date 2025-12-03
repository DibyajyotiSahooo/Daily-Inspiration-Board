import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'

export default function TipCard(){
  const [tip, setTip] = useState('Be kind to yourself and keep moving forward.')
  const [loading, setLoading] = useState(true)

  const fetchTip = async () => {
    setLoading(true)

    // Try 1: Quotable (CORS-friendly) — using content as "tip"
    try {
      const res = await axios.get('https://api.quotable.io/random')
      if (res?.data?.content) {
        setTip(res.data.content)
        setLoading(false)
        return
      }
    } catch (e) {
      console.warn('quotable tip failed:', e?.message || e)
    }

    // Try 2: dummyjson quote (works as fallback tip)
    try {
      const res2 = await axios.get('https://dummyjson.com/quotes/random')
      if (res2?.data?.quote) {
        setTip(res2.data.quote)
        setLoading(false)
        return
      }
    } catch (e) {
      console.warn('dummyjson tip failed:', e?.message || e)
    }

    // Final fallback: keep local tip (already default)
    setLoading(false)
  }

  useEffect(()=>{ fetchTip() },[])

  return (
    <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{delay:0.1}} className="mb-6 card p-6 rounded-2xl shadow-lg">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Tip of the Day</h3>
        <button onClick={fetchTip} className="text-sm underline">New</button>
      </div>
      <div className="mt-3 text-gray-800 dark:text-gray-200">{loading ? 'Loading...' : tip}</div>
    </motion.div>
  )
}
