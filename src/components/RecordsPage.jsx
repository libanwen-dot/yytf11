import React, { useMemo } from 'react'
import { brand } from '../brand'
import { store, keys } from '../store'
import { mockRecords } from '../data'

const Stat = ({ label, value }) => (
  <div className="rounded-2xl border p-4 shadow-sm bg-white">
    <div className="text-xs text-gray-500">{label}</div>
    <div className="text-lg font-bold" style={{ color: brand.primary }}>{value}</div>
  </div>
)

export default function RecordsPage(){
  const data = store.get(keys.records, mockRecords)
  const avgPerClass = useMemo(()=> (data.classCount ? (data.coachHours / data.classCount).toFixed(1) : 0), [data])
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold" style={{ color: brand.primary }}>记录</h1>
      <p className="text-sm text-gray-500">学习数据总览</p>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <Stat label="上课次数" value={`${data.classCount} 次`} />
        <Stat label="教练时长" value={`${data.coachHours} 小时`} />
        <Stat label="平均每课时长" value={`${avgPerClass} 小时`} />
        <Stat label="连续学习天数" value={`${data.selfStudy.daysStreak} 天`} />
        <Stat label="本周自主学习" value={`${data.selfStudy.minutesThisWeek} 分钟`} />
      </div>
      <div className="rounded-2xl border p-4 bg-white">
        <div className="font-semibold mb-2">近期活动</div>
        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
          <li>完成跟读打分 5 次，平均分 86/100</li>
          <li>词汇闯关 3 关，错题已加入抗遗忘复习</li>
          <li>完成测验 2 次（听力、阅读各一次）</li>
        </ul>
      </div>
    </div>
  )
}
