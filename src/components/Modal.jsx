import React from 'react'
import { brand } from '../brand'
import SmartLearning from './smart/SmartLearning'
import AIChatModes from './smart/AIChatModes'
import ProgressView from './smart/ProgressView'
import SpacedRepetition from './smart/SpacedRepetition'
import Favorites from './smart/Favorites'
import Notices from './smart/Notices'

export default function Modal({ open, title, onClose }){
  if(!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="w-full md:max-w-2xl rounded-2xl border bg-white p-4 shadow-xl">
        <div className="flex items-center justify-between mb-2">
          <div className="font-semibold" style={{ color: brand.dark }}>{title}</div>
          <button className="text-sm text-gray-500" onClick={onClose}>关闭</button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto text-sm text-gray-600">
          {title === '智能学习' && <SmartLearning />}
          {title === 'AI对话' && <AIChatModes />}
          {title === '学习进度' && <ProgressView />}
          {title === '抗遗忘' && <SpacedRepetition />}
          {title === '收藏夹' && <Favorites />}
          {title === '通知公告' && <Notices />}
          {!(title==='智能学习'||title==='AI对话'||title==='学习进度'||title==='抗遗忘'||title==='收藏夹'||title==='通知公告') && <div>这里是 {title} 的占位模块。</div>}
        </div>
      </div>
    </div>
  )
}
