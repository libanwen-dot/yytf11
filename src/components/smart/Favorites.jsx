import React, { useState } from 'react'
import { store, keys } from '../../store'

export default function Favorites(){
  const [list, setList] = useState(store.get(keys.favorites, []))
  const remove = (id)=>{ const n = list.filter(x=>x.id!==id); setList(n); store.set(keys.favorites, n) }
  return (
    <div className="rounded-2xl border bg-white divide-y">
      {list.length===0 && <div className="p-4 text-sm text-gray-500">暂无收藏</div>}
      {list.map(it => (
        <div key={it.id} className="px-4 py-3 flex items-center justify-between">
          <div className="text-sm">
            <div className="font-semibold">{it.type}</div>
            <div className="text-xs text-gray-500">{JSON.stringify(it.payload)}</div>
          </div>
          <button className="text-xs rounded-lg border px-2 py-1" onClick={()=>remove(it.id)}>移除</button>
        </div>
      ))}
    </div>
  )
}
