import React, { useState } from 'react'
import { seedNotices } from '../../data'
import { store, keys } from '../../store'

function init(){
  return store.get(keys.notices, seedNotices)
}

export default function Notices(){
  const [list, setList] = useState(init())
  const add = ()=> {
    const title = prompt('公告标题')
    const body = prompt('公告内容')
    if(!title||!body) return
    const item = { id: Date.now(), title, body, ts: new Date().toISOString().slice(0,10) }
    const n = [item, ...list]; setList(n); store.set(keys.notices, n)
  }
  return (
    <div className="space-y-2">
      <div className="flex justify-end"><button className="rounded-xl border px-3 py-1" onClick={add}>发布公告</button></div>
      <div className="rounded-2xl border bg-white divide-y">
        {list.map(n => (
          <div key={n.id} className="px-4 py-3">
            <div className="text-sm font-semibold">{n.title}</div>
            <div className="text-xs text-gray-500">{n.ts}</div>
            <div className="text-sm mt-1">{n.body}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
