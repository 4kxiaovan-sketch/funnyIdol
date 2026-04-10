import React, { useMemo, useState } from 'react'
import { QUESTIONS, RESULT_POOLS, THEMES } from './data.js'

const OPTION_LABELS = ['A', 'B', 'C', 'D']
const QUIZ_TOTAL = 15
const POOL_ORDER = ['positiveHistory', 'curiousHistory', 'game']

function shuffle(arr) {
  const next = arr.slice()
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

function pickQuestions(count = QUIZ_TOTAL) {
  return shuffle(QUESTIONS).slice(0, Math.min(count, QUESTIONS.length))
}

function buildPlayerDimensions(answers) {
  return answers.reduce((acc, answer) => {
    answer.dims.forEach(([key, value]) => {
      acc[key] = (acc[key] || 0) + value
    })
    return acc
  }, {})
}

function calcResults(answers) {
  const playerDimensions = buildPlayerDimensions(answers)

  return POOL_ORDER.map(poolKey => {
    const pool = RESULT_POOLS[poolKey]
    const scored = pool.figures
      .map(figure => {
        const score = Object.entries(figure.dimensions).reduce(
          (sum, [dimension, weight]) => sum + (playerDimensions[dimension] || 0) * weight,
          0
        )
        return { figure, score }
      })
      .sort((a, b) => b.score - a.score)

    const values = scored.map(item => item.score)
    const min = Math.min(...values)
    const max = Math.max(...values)
    const top = scored[0]
    const runnerUp = scored[1]
    const pct = Math.round(68 + ((top.score - min) / Math.max(max - min, 1)) * 29)

    return {
      poolKey,
      meta: pool,
      figure: top.figure,
      pct,
      runnerUp: runnerUp?.figure ?? null
    }
  })
}

export default function App() {
  const [stage, setStage] = useState('intro')
  const [questions, setQuestions] = useState(() => pickQuestions())
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState([])
  const [fading, setFading] = useState(false)

  const results = useMemo(
    () => (stage === 'result' ? calcResults(answers) : []),
    [stage, answers]
  )

  function transitionTo(fn) {
    setFading(true)
    setTimeout(() => {
      fn()
      setFading(false)
    }, 180)
  }

  function start() {
    transitionTo(() => {
      setQuestions(pickQuestions())
      setIdx(0)
      setAnswers([])
      setStage('quiz')
    })
  }

  function answer(option) {
    const next = [...answers, { dims: option.dims }]
    if (idx + 1 >= QUIZ_TOTAL) {
      setAnswers(next)
      transitionTo(() => setStage('result'))
      return
    }

    transitionTo(() => {
      setAnswers(next)
      setIdx(idx + 1)
    })
  }

  function retake() {
    transitionTo(() => {
      setQuestions(pickQuestions())
      setIdx(0)
      setAnswers([])
      setStage('quiz')
    })
  }

  function shareCopy() {
    if (!results.length) return
    const positive = results.find(item => item.poolKey === 'positiveHistory')?.figure
    const curious = results.find(item => item.poolKey === 'curiousHistory')?.figure
    const game = results.find(item => item.poolKey === 'game')?.figure
    const url = typeof window !== 'undefined' ? window.location.href : ''
    const text = `我一次测出了 3 份画像：历史正面人物是「${positive?.name}」，历史有梗人物是「${curious?.name}」，游戏人物是「${game?.name}」。你也来测测？${url}`

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => alert('已复制，去发给队友吧'))
    } else {
      prompt('复制下面的文字：', text)
    }
  }

  const theme = THEMES.base

  return (
    <div
      className={'app ' + (fading ? 'fade' : '')}
      style={{ ['--main']: theme.main, ['--light']: theme.light, ['--accent']: theme.accent }}
    >
      {stage === 'intro' && <Intro onStart={start} />}
      {stage === 'quiz' && (
        <Quiz
          q={questions[idx]}
          idx={idx}
          total={questions.length}
          onAnswer={answer}
        />
      )}
      {stage === 'result' && (
        <Result results={results} onRetake={retake} onShare={shareCopy} />
      )}
      <footer className="foot">v4.0 · 一次答题 · 三份结论</footer>
    </div>
  )
}

function Intro({ onStart }) {
  return (
    <div className="card intro">
      <div className="badge">三池并行画像测试</div>
      <h1>从 45 题里随机抽 15 题<br />给你 3 份人格结论</h1>
      <p className="sub">历史正面人物 / 历史有梗人物 / 王者荣耀 + DOTA 游戏人物</p>
      <div className="poolList">
        <span className="pill">历史正面 50 人</span>
        <span className="pill">历史有梗 50 人</span>
        <span className="pill">游戏宇宙 30 人</span>
      </div>
      <p className="tip">每次只答随机 15 题，答完后同时解锁三张结果卡。</p>
      <button className="btn primary" onClick={onStart}>开始测试</button>
    </div>
  )
}

function Quiz({ q, idx, total, onAnswer }) {
  const pct = Math.round((idx / total) * 100)

  return (
    <div className="card quiz">
      <div className="progress">
        <div className="bar"><div className="fill" style={{ width: pct + '%' }} /></div>
        <span>{idx + 1} / {total}</span>
      </div>
      <h2 className="qtext">{q.text}</h2>
      <div className="options">
        {q.options.map((option, index) => (
          <button key={index} className="btn option" onClick={() => onAnswer(option)}>
            <span className="optionBadge">{OPTION_LABELS[index]}</span>
            <span className="optionText">{option.text}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function Result({ results, onRetake, onShare }) {
  return (
    <div className="resultWrap">
      <div className="card summary">
        <div className="badge">结果已生成</div>
        <h2 className="resultTitle">你这次更像这 3 个人</h2>
        <p className="sub">同一套答案，同时投影到三个不同人物池。</p>
      </div>

      <div className="resultGrid">
        {results.map(result => {
          const theme = THEMES[result.meta.theme]
          const figure = result.figure
          return (
            <section
              key={result.poolKey}
              className="card resultCard"
              style={{
                ['--card-main']: theme.main,
                ['--card-light']: theme.light,
                ['--card-accent']: theme.accent
              }}
            >
              <div className="resultTop">
                <div>
                  <p className="poolLabel">{result.meta.title}</p>
                  <h3 className="name">{figure.name}</h3>
                  <p className="sub">{result.meta.subtitle}</p>
                </div>
                <div className="emoji">{figure.emoji}</div>
              </div>

              <div className="tags">
                <span className="tag">{figure.franchise}</span>
                <span className="tag">{figure.role}</span>
                {result.runnerUp && <span className="tag ghostTag">相邻候选：{result.runnerUp.name}</span>}
              </div>

              <p className="punch">「{figure.punch}」</p>

              <div className="match">
                <div className="matchTop"><span>池内契合度</span><b>{result.pct}%</b></div>
                <div className="bar"><div className="fill" style={{ width: result.pct + '%' }} /></div>
              </div>

              <section>
                <h4>{result.poolKey === 'game' ? '观察摘要' : '像你的地方'}</h4>
                <ul>{figure.like.map((item, index) => <li key={index}>{item}</li>)}</ul>
              </section>
              <section>
                <h4>{result.poolKey === 'game' ? '系统备注' : '提醒你的一面'}</h4>
                <ul className="unlike">{figure.unlike.map((item, index) => <li key={index}>{item}</li>)}</ul>
              </section>
              {result.poolKey === 'game' && figure.dossierTitle && (
                <p className="paperTag">来源：{figure.dossierTitle}</p>
              )}
            </section>
          )
        })}
      </div>

      <div className="card actionCard">
        <button className="btn primary" onClick={onShare}>复制三份结论</button>
        <button className="btn ghost" onClick={onRetake}>重新作答</button>
      </div>
    </div>
  )
}
