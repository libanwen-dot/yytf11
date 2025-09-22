import React, { useState } from 'react'
import { brand } from '../../brand'
import { wordDeck, grammarTips, readingPassage, listeningUrl } from '../../data'
import { store, keys } from '../../store'

function WordCard({ onFav }){
  const [i, setI] = useState(0)
  const w = wordDeck[i]
  return (
    <div className="rounded-xl border p-4 bg-white space-y-2">
      <div className="text-sm text-gray-500">单词识记</div>
      <div className="text-2xl font-bold" style={{ color: brand.primary }}>{w.word}</div>
      <div className="text-sm text-gray-600">{w.hint}</div>
      <div className="text-sm">例句：{w.sample}</div>
      <div className="flex gap-2">
        <button className="rounded-xl border px-3 py-1" onClick={()=>{ onFav({ type:'word', payload:w }); }}>收藏</button>
        <button className="rounded-xl border px-3 py-1" onClick={()=> setI((i+1) % wordDeck.length)}>下一个</button>
      </div>

    </div>
  )
}

function GrammarBlock(){
  const [i, setI] = useState(0)
  const g = grammarTips[i]
  return (
    <div className="rounded-xl border p-4 bg-white space-y-2">
      <div className="text-sm text-gray-500">语法学习</div>
      <div className="font-semibold">{g.title}</div>
      <div className="text-sm text-gray-700">{g.tip}</div>
      <button className="rounded-xl border px-3 py-1" onClick={()=> setI((i+1) % grammarTips.length)}>下一条</button>
    </div>
  )
}

function ListeningBlock(){
  const [ans, setAns] = useState('')
  const [score, setScore] = useState(null)
  const ref = 'horse'
  return (
    <div className="rounded-xl border p-4 bg-white space-y-2">
      <div className="text-sm text-gray-500">听力</div>
      <audio controls className="w-full"><source src={listeningUrl} type="audio/mpeg" /></audio>
      <input className="w-full rounded-xl border px-3 py-2" placeholder="听到的关键词…" value={ans} onChange={e=>setAns(e.target.value)} />
      <button className="rounded-xl border px-3 py-1" onClick={()=> setScore(ans.toLowerCase().includes(ref)?100:60)}>提交</button>
      {score!==null && <div>得分：<b>{score}</b></div>}

    </div>
  )
}

function ReadingBlock({ onFav }){
  const [i, setI] = useState(0)
  const [userAns, setUserAns] = useState({})
  const qa = readingPassage.qas[i]
  const check = () => userAns[i]?.toLowerCase().includes(qa.a) ? '✅ 正确' : '❌ 再想想'
  return (
    <div className="rounded-xl border p-4 bg-white space-y-2">
      <div className="text-sm text-gray-500">阅读探索</div>
      <div className="font-semibold">{readingPassage.title}</div>
      <p className="text-sm text-gray-700">{readingPassage.text}</p>
      <div className="text-sm">问题：{qa.q}</div>
      <input className="w-full rounded-xl border px-3 py-2" value={userAns[i]||''} onChange={e=>setUserAns({...userAns, [i]: e.target.value})} placeholder="你的回答" />

      <div className="flex gap-2">

        <button className="rounded-xl border px-3 py-1" onClick={()=>alert(check())}>提交</button>
        <button className="rounded-xl border px-3 py-1" onClick={()=> setI((i+1) % readingPassage.qas.length)}>下一题</button>
        <button className="rounded-xl border px-3 py-1" onClick={()=> onFav({ type:'reading', payload: readingPassage })}>收藏文章</button>
      </div>

    </div>
  )
}

function LearnPracticeBlock(){
  const [choice, setChoice] = useState('')
  const correct = 'B'
  return (
    <div className="rounded-xl border p-4 bg-white space-y-2">
      <div className="text-sm text-gray-500">学练一体</div>
      <div className="text-sm">选择最佳答案：Practice makes ____.</div>
      <div className="grid grid-cols-2 gap-2">

        {['A: fun','B: perfect','C: noise','D: coffee'].map((t)=> (

          <label key={t} className="rounded-xl border p-2 flex items-center gap-2">

            <input type="radio" name="q1" onChange={()=>setChoice(t[0])} />

            <span>{t}</span>

          </label>

        ))}

      </div>

      <button className="rounded-xl border px-3 py-1" onClick={()=> alert(choice===correct?'✅ 正确':'❌ 错误')}>提交</button>

    </div>
  )
}

function VocabSize(){
  const qs = [
    { w: 'abandon', know: false },
    { w: 'meticulous', know: false },
    { w: 'ubiquitous', know: false },
    { w: 'benevolent', know: false },
    { w: 'serendipity', know: false },
  ]
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const click = (know) => { const s = score + (know?1:0); setScore(s); setI(i+1) }
  const done = i>=qs.length
  const estimate = 1000 + score/qs.length*5000

  return (
    <div className="rounded-xl border p-4 bg-white space-y-2">
      <div className="text-sm text-gray-500">词汇量检测</div>
      {!done ? (

        <>

          <div className="text-lg font-semibold">你认识这个单词吗？</div>

          <div className="text-2xl" style={{ color: brand.primary }}>{qs[i].w}</div>

          <div className="flex gap-2">

            <button className="rounded-xl border px-3 py-1" onClick={()=>click(true)}>认识</button>

            <button className="rounded-xl border px-3 py-1" onClick={()=>click(false)}>不认识</button>

          </div>

        </>

      ) : (

        <div>估算你的英语词汇量约为 <b>{Math.round(estimate)}</b> 个（示例）</div>

      )}

    </div>
  )
}

export default function SmartLearning(){
  const addFav = (item)=>{
    const list = store.get(keys.favorites, []); list.unshift({ id: Date.now(), ...item })
    store.set(keys.favorites, list); alert('已加入收藏夹')
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <WordCard onFav={addFav} />
      <GrammarBlock />
      <ListeningBlock />
      <ReadingBlock onFav={addFav} />
      <LearnPracticeBlock />
      <VocabSize />
    </div>
  )
}
