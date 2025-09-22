import React from 'react'
import { Zap, MessageSquare, BookOpen, Settings, Ear, ChartBar, Star, Clock } from 'lucide-react'
import { brand } from '../brand'
import FeatureButton from './parts/FeatureButton'

export default function HomePage({ onOpen }){
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold" style={{ color: brand.primary }}>首页</h1>
      <p className="text-sm text-gray-500">个性化学习起点</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <FeatureButton icon={Zap} title="智能学习" desc="六大板块：单词/语法/听力/阅读/学练/检测" onClick={()=>onOpen('智能学习')} />
        <FeatureButton icon={MessageSquare} title="AI对话" desc="模式：AI对话 / AI跟读" onClick={()=>onOpen('AI对话')} />
        <FeatureButton icon={BookOpen} title="学练一体" desc="学与练结合立即巩固" onClick={()=>onOpen('学练一体')} />
        <FeatureButton icon={Settings} title="趣味学习" desc="闯关游戏化，提升动力" onClick={()=>onOpen('趣味学习')} />
        <FeatureButton icon={Ear} title="听力训练" desc="场景听力与跟读打分" onClick={()=>onOpen('听力训练')} />
        <FeatureButton icon={ChartBar} title="学习进度" desc="阶段目标与完成度可视化" onClick={()=>onOpen('学习进度')} />
        <FeatureButton icon={Star} title="收藏夹" desc="收藏单词/句子/练习题" onClick={()=>onOpen('收藏夹')} />
        <FeatureButton icon={Clock} title="抗遗忘" desc="基于间隔重复的复习" onClick={()=>onOpen('抗遗忘')} />
      </div>
    </div>
  )
}
