import React from 'react'
import { brand } from '../../brand'

export default function FeatureButton({ icon: Icon, title, desc, onClick }){
  return (
    <button onClick={onClick} className="group flex flex-col items-start gap-2 rounded-2xl border p-4 shadow-sm transition hover:shadow-md bg-white">
      <div className="flex items-center gap-2">
        <div className="rounded-xl p-2 shadow-sm border" style={{ color: brand.primary }}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="text-left">
          <div className="font-semibold" style={{ color: brand.dark }}>{title}</div>
          <div className="text-xs text-gray-500">{desc}</div>
        </div>
      </div>
    </button>
  )
}
