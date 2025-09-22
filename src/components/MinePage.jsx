import React, { useState } from 'react'
import { brand } from '../brand'
import { mockStudent } from '../data'
import { store, keys } from '../store'
import { User, LogOut } from 'lucide-react'

const Stat = ({ label, value }) => (
  <div className="rounded-2xl border p-4 shadow-sm bg-white">
    <div className="text-xs text-gray-500">{label}</div>
    <div className="text-lg font-bold" style={{ color: brand.primary }}>{value}</div>
  </div>
)

export default function MinePage(){
  const init = store.get(keys.profile, mockStudent)
  const [p, setP] = useState(init)
  const [pwd, setPwd] = useState('')
  const subInit = store.get(keys.subscription, { plan: '入门版', expire: '2026-12-31' })
  const [sub] = useState(subInit)

  const save = () => { store.set(keys.profile, p); alert('已保存个人资料') }
  const changePwd = () => { store.set(keys.password, { hash: '***' }); alert('密码已更新（示例）') }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold" style={{ color: brand.primary }}>我的</h1>
      <div className="rounded-2xl border p-4 bg-white space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
            <User className="h-6 w-6" style={{ color: brand.primary }} />
          </div>
          <div>
            <div className="font-semibold">{p.name}</div>
            <div className="text-xs text-gray-500">{p.grade}</div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <label className="text-sm">姓名<input className="mt-1 w-full rounded-xl border px-3 py-2" value={p.name} onChange={e=>setP({...p,name:e.target.value})} /></label>
          <label className="text-sm">年级<input className="mt-1 w-full rounded-xl border px-3 py-2" value={p.grade} onChange={e=>setP({...p,grade:e.target.value})} /></label>
          <label className="text-sm">剩余课时<input className="mt-1 w-full rounded-xl border px-3 py-2" value={p.remainLessons} onChange={e=>setP({...p,remainLessons:e.target.value})} /></label>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Stat label="剩余课时" value={`${p.remainLessons} 课时`} />
          <Stat label="累计识词" value={`${p.totalWords} 个`} />
          <Stat label="累计学时" value={`${p.totalHours} 小时`} />
        </div>
        <div className="flex gap-2 justify-end">
          <button className="rounded-xl border px-4 py-2" onClick={save}>保存资料</button>
        </div>
      </div>

      <div className="rounded-2xl border p-4 bg-white space-y-3">
        <div className="font-semibold">我的订阅</div>
        <div className="text-sm text-gray-600">当前：{sub.plan} · 到期：{sub.expire}</div>
      </div>

      <div className="rounded-2xl border p-4 bg-white space-y-3">
        <div className="font-semibold">修改密码</div>
        <input className="w-full rounded-xl border px-3 py-2" type="password" placeholder="请输入新密码" value={pwd} onChange={e=>setPwd(e.target.value)} />
        <button className="rounded-xl border px-4 py-2" onClick={changePwd}>更新密码</button>
      </div>

      <div className="rounded-2xl border bg-white divide-y">
        {["通知公告","收藏夹","词汇量测试","测试记录","阅读记录"].map((f)=>(
          <div key={f} className="px-4 py-3 flex justify-between items-center">
            <span>{f}</span>
            <span className="text-gray-400 text-xs">›</span>
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <button className="flex items-center gap-2 rounded-full border px-6 py-2 shadow-sm hover:shadow-md">
          <span>退出登录</span>
        </button>
      </div>
    </div>
  )
}
