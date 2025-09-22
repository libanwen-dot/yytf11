import React, { useState } from 'react'
import { store, keys } from '../../store'

function init(){
  return store.get(keys.srQueue, [
    { id: 1, word: 'apple', hint: '苹果', interval: 1 },
    { id: 2, word: 'because', hint: '因为', interval: 1 },
    { id: 3, word: 'library', hint: '图书馆', interval: 1 },
  ])
}

export default function SpacedRepetition(){
  const [queue, setQueue] = useState(init())
  const review = (id, grade)=>{
    const list = queue.map(it=>{
      if(it.id!==id) return it
      // 简化 SM-2：Again=reset，Hard=+1天，Good=间隔*2
      const nextInt = grade==='again'?1: (grade==='hard'?(it.interval+1):(it.interval*2))
      return { ...it, interval: nextInt }
    })
    setQueue(list); store.set(keys.srQueue, list)
  }
  return (
    <div className="space-y-2">
      {queue.map(it => (
        <div key={it.id} className="flex items-center justify-between rounded-2xl border p-3 bg-white">
          <div>
            <div className="font-semibold">{it.word}</div>
            <div className="text-xs text-gray-500">{it.hint} · 下次：{it.interval} 天后</div>
          </div>
          <div className="flex gap-2">
            <button className="text-xs rounded-lg border px-2 py-1" onClick={()=>review(it.id,'again')}>Again</button>
            <button className="text-xs rounded-lg border px-2 py-1" onClick={()=>review(it.id,'hard')}>Hard</button>
            <button className="text-xs rounded-lg border px-2 py-1" onClick={()=>review(it.id,'good')}>Good</button>
          </div>
        </div>
      ))}
    </div>
  )
}
