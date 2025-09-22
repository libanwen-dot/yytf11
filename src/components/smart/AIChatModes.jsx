import React, { useState } from 'react'
import { brand } from '../../brand'
import AIFollowRead from './AIFollowRead'

function SimpleAIChat(){
  const [msgs, setMsgs] = useState([{ role:'ai', text:'Hi! Let\'s practice speaking about your day.' }])
  const [val, setVal] = useState('')
  const send = () => {
    if(!val.trim()) return
    const tip = `Try a longer sentence using past tense: "I went to..."`
    setMsgs(m => [...m, {role:'user', text:val}, {role:'ai', text:`👍 ${val}\n${tip}`}])
    setVal('')
  }
  return (
    <div className="space-y-2">
      <div className="h-48 overflow-y-auto rounded-xl border p-2 bg-gray-50">
        {msgs.map((m,i)=>(

          <div key={i} className={m.role==='ai'?'text-left':'text-right'}>

            <span className={`inline-block my-1 rounded-2xl px-3 py-2 text-sm ${m.role==='ai'?'bg-white border':'bg-green-50 border'}`}>{m.text}</span>

          </div>

        ))}

      </div>
      <div className="flex gap-2">
        <input className="flex-1 rounded-xl border px-3 py-2" value={val} onChange={e=>setVal(e.target.value)} placeholder="用英文描述你的一天…" />
        <button className="rounded-xl border px-4 py-2" onClick={send}>发送</button>
      </div>
    </div>
  )
}

export default function AIChatModes(){
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border p-4 shadow-sm bg-white">
        <div className="font-semibold mb-2" style={{ color: brand.dark }}>AI对话</div>
        <SimpleAIChat />
      </div>
      <AIFollowRead />
    </div>
  )
}
