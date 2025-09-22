import React, { useState } from 'react'
import { brand } from '../../brand'

export default function AIFollowRead(){
  const sentence = 'Practice makes perfect.'
  const [answer, setAnswer] = useState('')
  const [score, setScore] = useState(null)

  return (
    <div className="rounded-2xl border p-4 shadow-sm bg-white space-y-3">
      <div className="font-semibold" style={{ color: brand.dark }}>AI跟读</div>
      <audio controls className="w-full">
        <source src="https://www.w3schools.com/html/horse.mp3" type="audio/mpeg" />
      </audio>
      <div className="text-sm text-gray-600">跟读后，输入你说的内容（演示版）。</div>
      <input className="w-full rounded-xl border px-3 py-2" value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="在此输入…" />
      <button className="rounded-xl border px-4 py-2" onClick={()=>setScore(Math.max(0, 100 - Math.abs(answer.length - sentence.length) * 5))}>提交打分</button>
      {score !== null && <div className="text-sm">本次得分：<span className="font-semibold">{score}</span></div>}
    </div>
  )
}
