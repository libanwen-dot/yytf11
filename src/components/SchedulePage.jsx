import React, { useState } from 'react'
import { brand } from '../brand'
import { mockSchedule } from '../data'
import { store, keys } from '../store'

function loadInit(){
  return store.get(keys.schedule, mockSchedule)
}

export default function SchedulePage(){
  const [rows, setRows] = useState(loadInit())
  const [form, setForm] = useState({ teacher: 'Lucy', date: '', time: '', topic: '' })
  const [editing, setEditing] = useState(null)

  const save = (list)=>{ setRows(list); store.set(keys.schedule, list) }

  const conflict = (date, time) => rows.some(r => r.date===date && r.time===time && (!editing || editing.id!==r.id))

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold" style={{ color: brand.primary }}>排课</h1>
      <p className="text-sm text-gray-500">老师安排课程与时间（含冲突检测）</p>
      <div className="rounded-2xl border p-4 bg-white space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input className="rounded-xl border px-3 py-2" value={form.teacher} onChange={e=>setForm({...form, teacher:e.target.value})} placeholder="老师" />
          <input type="date" className="rounded-xl border px-3 py-2" value={form.date} onChange={e=>setForm({...form, date:e.target.value})} />
          <input className="rounded-xl border px-3 py-2" value={form.time} onChange={e=>setForm({...form, time:e.target.value})} placeholder="18:30-19:30" />
          <input className="rounded-xl border px-3 py-2" value={form.topic} onChange={e=>setForm({...form, topic:e.target.value})} placeholder="主题" />
        </div>
        <div className="flex justify-end gap-2">
          {editing ? (
            <>
              <button className="rounded-xl border px-4 py-2" onClick={()=>{
                if(!form.date||!form.time) return alert('请填写日期与时间');
                if(conflict(form.date, form.time)) return alert('与已存在的课程时间冲突');
                const list = rows.map(r=> r.id===editing.id ? {...editing, ...form} : r)
                save(list); setEditing(null); setForm({ teacher: 'Lucy', date:'', time:'', topic:'' })
              }}>保存修改</button>
              <button className="rounded-xl border px-4 py-2" onClick={()=>{ setEditing(null); setForm({ teacher: 'Lucy', date:'', time:'', topic:'' })}}>取消</button>
            </>
          ):(
            <button className="rounded-xl border px-4 py-2" onClick={()=>{
              if(!form.date||!form.time) return alert('请填写日期与时间');
              if(conflict(form.date, form.time)) return alert('与已存在的课程时间冲突');
              const item = { id: Date.now(), ...form }
              const list = [...rows, item]; save(list); setForm({ teacher: form.teacher, date:'', time:'', topic:'' })
            }}>添加排课</button>
          )}
        </div>

        <div className="rounded-2xl border bg-white overflow-hidden">
          <table className="min-w-full text-sm">
            <thead className="bg-green-50">
              <tr>
                <th className="px-4 py-2 text-left">老师</th>
                <th className="px-4 py-2 text-left">日期</th>
                <th className="px-4 py-2 text-left">时间</th>
                <th className="px-4 py-2 text-left">主题</th>
                <th className="px-4 py-2 text-left">操作</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.id} className="border-t">
                  <td className="px-4 py-2">{r.teacher}</td>
                  <td className="px-4 py-2">{r.date}</td>
                  <td className="px-4 py-2">{r.time}</td>
                  <td className="px-4 py-2">{r.topic}</td>
                  <td className="px-4 py-2 flex gap-2">
                    <button className="text-xs rounded-lg border px-2 py-1" onClick={()=>{ setEditing(r); setForm({ teacher:r.teacher, date:r.date, time:r.time, topic:r.topic })}}>编辑</button>
                    <button className="text-xs rounded-lg border px-2 py-1" onClick={()=>{ const list = rows.filter(x=>x.id!==r.id); save(list) }}>删除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
