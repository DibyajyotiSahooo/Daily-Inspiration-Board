import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'

export default function QuoteCard(){
  const [quote, setQuote] = useState({ content: 'Stay curious — no quote found', author: '' })
  const [loading, setLoading] = useState(true)

  const fetchQuote = async () => {
    setLoading(true)

    // Try 1: dummyjson (CORS-friendly)
    try {
      const res = await axios.get("https://dummyjson.com/quotes/random")
      if (res?.data && res.data.quote) {
        setQuote({ content: res.data.quote, author: res.data.author || '' })
        setLoading(false)
        return
      }
    } catch (e) {
      console.warn('dummyjson failed:', e?.message || e)
      // fallthrough to next attempt
    }

    // Try 2: quotable (CORS-friendly often)
    try {
      const res2 = await axios.get("https://api.quotable.io/random")
      if (res2?.data && res2.data.content) {
        setQuote({ content: res2.data.content, author: res2.data.author || '' })
        setLoading(false)
        return
      }
    } catch (e) {
      console.warn('quotable failed:', e?.message || e)
    }

    // Try 3: zenquotes (may fail with CORS / cert) — optional
    try {
      const res3 = await axios.get("https://zenquotes.io/api/random")
      if (Array.isArray(res3?.data) && res3.data.length > 0) {
        setQuote({ content: res3.data[0].q, author: res3.data[0].a || '' })
        setLoading(false)
        return
      }
    } catch (e) {
      console.warn('zenquotes failed:', e?.message || e)
    }

    // Final fallback: local message
    setQuote({ content: 'Stay curious — no quote found', author: '' })
    setLoading(false)
  }

  useEffect(()=>{ fetchQuote() },[])

  return (
    <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="mb-6 card p-6 rounded-2xl shadow-lg">
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold">Daily Quote</h3>
        <button onClick={fetchQuote} className="text-sm underline">New</button>
      </div>
      <div className="mt-4">
        {loading ? <div className="text-gray-700">Loading...</div> : (
          <blockquote className="text-xl italic">“{quote.content}”<footer className="mt-2 text-sm">— {quote.author}</footer></blockquote>
        )}
      </div>
    </motion.div>
  )
}
