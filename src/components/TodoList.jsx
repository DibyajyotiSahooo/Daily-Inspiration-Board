import React, { useEffect, useState } from 'react'
import { load, save } from '../utils/storage'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlus, FiTrash2 } from 'react-icons/fi'

export default function TodoList(){
  const [items, setItems] = useState(()=> load('diby_todos', []))
  const [text, setText] = useState('')

  useEffect(()=> save('diby_todos', items), [items])

  const add = ()=>{
    if(!text.trim()) return
    const n = { id: Date.now(), text: text.trim(), done: false, createdAt: new Date().toISOString() }
    setItems(prev => [n, ...prev])
    setText('')
  }

  const toggle = (id)=> setItems(prev => prev.map(i=> i.id===id?{...i, done: !i.done}:i))
  const del = (id)=> setItems(prev => prev.filter(i=> i.id!==id))

  return (
    <div className="card p-6 rounded-2xl shadow-lg">
      <h3 className="text-lg font-semibold mb-3">To-Do</h3>
      <div className="flex gap-2">
        <input value={text} onChange={e=>setText(e.target.value)} placeholder="Add a task..." className="flex-1 p-3 rounded-lg text-black" />
        <button onClick={add} className="btn bg-primary text-white flex items-center gap-2"><FiPlus/> Add</button>
      </div>

      <div className="mt-4 space-y-3">
        <AnimatePresence initial={false}>
        {items.length===0 && <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-sm text-gray-700 dark:text-gray-300">No tasks yet — add one!</motion.div>}
        {items.map(it=>(
          <motion.div key={it.id} initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} exit={{opacity:0, scale:0.95}} className="flex items-center justify-between bg-white dark:bg-gray-800 p-3 rounded-lg shadow-sm">
            <div className="flex items-center gap-3">
              <input type="checkbox" checked={it.done} onChange={()=>toggle(it.id)} />
              <div className={`${it.done ? 'line-through text-gray-400' : ''}`}>{it.text}</div>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <div className="text-xs">{new Date(it.createdAt).toLocaleDateString()}</div>
              <button onClick={()=>del(it.id)} className="p-2 rounded hover:bg-red-50"><FiTrash2/></button>
            </div>
          </motion.div>
        ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
