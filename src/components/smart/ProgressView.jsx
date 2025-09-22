import React from 'react'
import { brand } from '../../brand'

export default function ProgressView(){
  const progress = [
    { label: '词汇', value: 0.75 },
    { label: '阅读', value: 0.55 },
    { label: '听力', value: 0.62 },
  ]
  return (
    <div className="space-y-3">
      {progress.map(p => (
        <div key={p.label}>
          <div className="flex justify-between text-xs mb-1 text-gray-600">
            <span>{p.label}</span>
            <span>{Math.round(p.value * 100)}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-100">
            <div className="h-2 rounded-full" style={{ width: `${p.value * 100}%`, backgroundColor: brand.primary }} />
          </div>
        </div>
      ))}
    </div>
  )
}
