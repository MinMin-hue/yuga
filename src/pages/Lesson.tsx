import { Link, useNavigate, useParams } from 'react-router-dom'
import { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, BookMarked, BookOpen, Headphones, Mic, RotateCcw, Sparkles, Check, X, Volume2, Star, ArrowRight, Trophy } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { courses } from '@/data/courses'
import { vocabByLanguage } from '@/data/vocab'
import { grammar } from '@/data/grammar'
import { useProgressStore } from '@/store/useProgressStore'
import { useAuthStore } from '@/store/useAuthStore'
import { cn, languageName } from '@/utils'
import type { ModuleType, VocabCard } from '@/types'

const moduleMeta: Record<ModuleType, { label: string; sub: string; icon: any }> = {
  vocab: { label: '单词记忆', sub: 'Vocabulary Atelier', icon: BookMarked },
  grammar: { label: '语法练习', sub: 'Grammar Workshop', icon: BookOpen },
  speaking: { label: '口语跟读', sub: 'Shadowing Studio', icon: Mic },
  listening: { label: '听力训练', sub: 'Listening Room', icon: Headphones },
}

export default function Lesson() {
  const { courseId, chapterId, moduleType } = useParams<{
    courseId: string
    chapterId: string
    moduleType: ModuleType
  }>()
  const navigate = useNavigate()
  const course = courses.find((c) => c.id === courseId)
  const chapter = course?.chapters.find((c) => c.id === chapterId)
  const meta = moduleType ? moduleMeta[moduleType] : null
  const Icon = meta?.icon

  const { setModuleComplete, addMinutes } = useProgressStore()
  const { isAuthed } = useAuthStore()

  const [step, setStep] = useState<'intro' | 'practice' | 'done'>('intro')
  const [seconds, setSeconds] = useState(0)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    if (step === 'practice' && timerRef.current === null) {
      timerRef.current = window.setInterval(() => setSeconds((s) => s + 1), 1000)
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
  }, [step])

  useEffect(() => {
    setStep('intro')
    setSeconds(0)
  }, [courseId, chapterId, moduleType])

  if (!course || !chapter || !moduleType || !meta) {
    return (
      <div className="py-32 text-center">
        <p className="font-display text-[36px]">Lesson not found</p>
        <Link to="/catalog" className="text-terracotta mt-4 inline-block">← Back to catalog</Link>
      </div>
    )
  }

  const startPractice = () => {
    setStep('practice')
  }

  const finishModule = () => {
    if (moduleType) {
      setModuleComplete(`${courseId}:${chapterId}:${moduleType}`)
    }
    addMinutes(8)
    setStep('done')
  }

  return (
    <div className="min-h-[calc(100vh-5rem)] flex flex-col">
      {/* Top bar */}
      <div className="border-b border-ink-line/60 bg-paper-soft/80 backdrop-blur-md sticky top-16 md:top-20 z-30">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0 flex-1">
            <button
              onClick={() => navigate(`/course/${courseId}`)}
              className="flex items-center gap-2 text-ink-soft hover:text-ink transition-colors text-[12px] shrink-0"
            >
              <ArrowLeft size={14} /> 退出
            </button>
            <div className="hidden md:block w-px h-5 bg-ink-line" />
            <div className="hidden md:flex flex-col min-w-0">
              <span className="text-[10px] tracking-[0.2em] uppercase text-ink-mute truncate">
                {course.title} · Chapter · {chapter.title}
              </span>
              <span className="font-display text-[15px] font-medium text-ink flex items-center gap-2 truncate">
                {Icon && <Icon size={14} className="text-terracotta shrink-0" />}
                {meta.label}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-[12px] text-ink-soft shrink-0">
            <span className="font-display tabular-nums">{Math.floor(seconds / 60).toString().padStart(2, '0')}:{(seconds % 60).toString().padStart(2, '0')}</span>
            <span className="w-px h-4 bg-ink-line" />
            <span className="hidden md:inline">{meta.sub}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-4 md:p-8">
        <AnimatePresence mode="wait">
          {step === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-3xl"
            >
              <div className="paper-card border border-ink-line/50 rounded-[6px] p-8 md:p-14 text-center relative overflow-hidden">
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ backgroundColor: course.coverColor }}
                />
                <SectionLabel index="BRIEF" label={meta.sub.toUpperCase()} className="justify-center" />
                <div className="mt-8 flex items-center justify-center">
                  <span
                    className="w-20 h-20 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: course.coverColor }}
                  >
                    {Icon && <Icon size={32} className="text-paper" strokeWidth={1.5} />}
                  </span>
                </div>
                <h1 className="mt-8 font-display font-light text-[40px] md:text-[56px] leading-[1.0] tracking-editorial">
                  {meta.label}
                </h1>
                <p className="mt-6 font-display text-[17px] text-ink-soft max-w-md mx-auto leading-relaxed">
                  {chapter.title} · {meta.sub}
                </p>
                <div className="mt-10 inline-flex items-center gap-6 text-[13px] text-ink-soft border-t border-b border-ink-line/50 py-4 px-8">
                  <span>~8 分钟</span>
                  <span className="w-1 h-1 rounded-full bg-ink-mute" />
                  <span>8 道题</span>
                  <span className="w-1 h-1 rounded-full bg-ink-mute" />
                  <span>即时反馈</span>
                </div>
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={startPractice}
                    className="btn-ink group inline-flex items-center gap-3 px-8 py-4 rounded-[4px] bg-ink text-paper hover:bg-terracotta transition-colors"
                  >
                    <span className="font-display text-[17px]">开始训练</span>
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </button>
                  {!isAuthed && (
                    <Link
                      to="/auth"
                      className="text-[12px] text-ink-soft hover:text-terracotta transition-colors"
                    >
                      登录后保存进度 →
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {step === 'practice' && moduleType === 'vocab' && (
            <VocabModule
              cards={vocabByLanguage[course.language]}
              onFinish={finishModule}
              language={course.language}
            />
          )}

          {step === 'practice' && moduleType === 'grammar' && (
            <GrammarModule
              questions={grammar.filter((q) => q.language === course.language || course.language === 'en')}
              onFinish={finishModule}
            />
          )}

          {step === 'practice' && moduleType === 'speaking' && (
            <SpeakingModule
              language={course.language}
              onFinish={finishModule}
            />
          )}

          {step === 'practice' && moduleType === 'listening' && (
            <ListeningModule
              language={course.language}
              onFinish={finishModule}
            />
          )}

          {step === 'done' && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-2xl text-center"
            >
              <div className="paper-card border border-ink rounded-[6px] p-12 md:p-16 relative overflow-hidden">
                <div
                  className="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-20"
                  style={{ backgroundColor: course.coverColor }}
                />
                <Trophy size={48} className="text-terracotta mx-auto" strokeWidth={1.2} />
                <h2 className="mt-8 font-display font-light text-[44px] leading-[1.0] tracking-editorial">
                  <span className="italic text-terracotta">Well done.</span>
                </h2>
                <p className="mt-4 font-display text-[18px] text-ink-soft">
                  {meta.label} · 完成
                </p>
                <div className="mt-10 grid grid-cols-3 gap-2 max-w-md mx-auto">
                  <div className="p-4 border border-ink-line rounded-[4px]">
                    <p className="font-display text-[28px] font-medium">{Math.floor(seconds / 60)}:{(seconds % 60).toString().padStart(2, '0')}</p>
                    <p className="text-[10px] text-ink-mute tracking-wider mt-1">DURATION</p>
                  </div>
                  <div className="p-4 border border-ink-line rounded-[4px]">
                    <p className="font-display text-[28px] font-medium text-terracotta">+8</p>
                    <p className="text-[10px] text-ink-mute tracking-wider mt-1">MINUTES</p>
                  </div>
                  <div className="p-4 border border-ink-line rounded-[4px]">
                    <p className="font-display text-[28px] font-medium text-sage">+1</p>
                    <p className="text-[10px] text-ink-mute tracking-wider mt-1">STREAK</p>
                  </div>
                </div>
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link
                    to={`/course/${courseId}`}
                    className="px-7 py-3.5 rounded-[4px] bg-ink text-paper hover:bg-terracotta transition-colors font-display text-[15px]"
                  >
                    返回课程
                  </Link>
                  <Link
                    to="/dashboard"
                    className="px-7 py-3.5 rounded-[4px] border border-ink hover:bg-ink hover:text-paper transition-colors font-display text-[15px]"
                  >
                    回到学习台
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ---------- VOCAB MODULE ---------- */
function VocabModule({ cards, onFinish, language }: { cards: VocabCard[]; onFinish: () => void; language: 'en' | 'jp' | 'kr' }) {
  const [idx, setIdx] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [score, setScore] = useState(0)
  const card = cards[idx]
  const isLast = idx === cards.length - 1

  const next = (knew: boolean) => {
    if (knew) setScore((s) => s + 1)
    if (isLast) {
      setTimeout(onFinish, 200)
    } else {
      setIdx(idx + 1)
      setFlipped(false)
    }
  }

  return (
    <motion.div
      key="vocab"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="w-full max-w-4xl"
    >
      <div className="flex items-center justify-between mb-6">
        <span className="text-[10px] tracking-[0.3em] uppercase text-ink-mute font-semibold">
          Card {idx + 1} / {cards.length}
        </span>
        <div className="flex items-center gap-1.5">
          {cards.map((_, i) => (
            <span
              key={i}
              className={cn(
                'w-6 h-1 rounded-full transition-colors',
                i < idx ? 'bg-ink' : i === idx ? 'bg-terracotta' : 'bg-ink-line'
              )}
            />
          ))}
        </div>
        <span className="text-[12px] text-ink-soft font-display">
          正确 <span className="text-terracotta font-semibold">{score}</span> / {idx}
        </span>
      </div>

      <div
        onClick={() => setFlipped((f) => !f)}
        className="relative aspect-[16/10] md:aspect-[16/8] cursor-pointer"
        style={{ perspective: '1200px' }}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
          className="absolute inset-0"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 paper-card border border-ink-line rounded-[6px] p-8 md:p-14 flex flex-col justify-between"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-ink-mute font-semibold">
                {languageName(language)} · WORD
              </span>
            </div>
            <div className="text-center">
              <h2 className={cn(
                'font-display font-light text-[80px] md:text-[140px] leading-none tracking-editorial',
                language === 'jp' && 'font-jp',
                language === 'kr' && 'font-kr'
              )}>
                {card.word}
              </h2>
              {card.reading && (
                <p className="mt-4 font-jp text-[22px] text-ink-soft">
                  {card.reading}
                </p>
              )}
              {card.romaji && (
                <p className="mt-2 text-[14px] text-ink-mute italic">
                  /{card.romaji}/
                </p>
              )}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-ink-mute">
                点击翻面 · {card.tags.join(' · ')}
              </span>
              <Volume2 size={18} className="text-ink-soft" />
            </div>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 bg-ink text-paper rounded-[6px] p-8 md:p-14 flex flex-col justify-between"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-paper/50 font-semibold">
                TRANSLATION
              </span>
            </div>
            <div>
              <h2 className="font-display font-light text-[40px] md:text-[56px] leading-[1.1] tracking-editorial">
                {card.translation}
              </h2>
              <p className={cn(
                'mt-6 text-[20px] text-paper/85 leading-relaxed font-display',
                (language === 'jp' || language === 'kr') && (language === 'jp' ? 'font-jp' : 'font-kr')
              )}>
                {card.example}
              </p>
              <p className="mt-2 text-[14px] text-paper/60 italic">
                {card.exampleTranslation}
              </p>
              <div className="mt-6 pt-5 border-t border-paper/15">
                <p className="text-[11px] tracking-wider uppercase text-paper/50">MNEMONIC</p>
                <p className="mt-1 text-[13px] text-paper/80 leading-relaxed">{card.mnemonic}</p>
              </div>
            </div>
            <div className="flex items-center justify-end text-[11px] text-paper/50">
              点击翻回 · {card.tags.join(' · ')}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          onClick={() => next(false)}
          className="px-6 py-3 rounded-[4px] border border-ink-line text-ink-soft hover:border-ink hover:text-ink transition-colors font-display text-[14px] flex items-center gap-2"
        >
          <X size={16} /> 没记住
        </button>
        <button
          onClick={() => setFlipped((f) => !f)}
          className="px-5 py-3 rounded-[4px] text-ink-soft hover:text-ink transition-colors font-display text-[13px] flex items-center gap-2"
        >
          <RotateCcw size={14} /> 翻面
        </button>
        <button
          onClick={() => next(true)}
          className="px-6 py-3 rounded-[4px] bg-ink text-paper hover:bg-terracotta transition-colors font-display text-[14px] flex items-center gap-2"
        >
          <Check size={16} /> 记住了
        </button>
      </div>
    </motion.div>
  )
}

/* ---------- GRAMMAR MODULE ---------- */
function GrammarModule({ questions, onFinish }: { questions: typeof grammar; onFinish: () => void }) {
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [streak, setStreak] = useState(0)
  const [score, setScore] = useState(0)
  const q = questions[idx % questions.length]
  const isLast = idx === questions.length - 1

  const pick = (i: number) => {
    if (picked !== null) return
    setPicked(i)
    const correct = i === q.answer
    if (correct) {
      setScore((s) => s + 1)
      setStreak((s) => s + 1)
    } else {
      setStreak(0)
    }
    setTimeout(() => {
      if (isLast) onFinish()
      else {
        setIdx(idx + 1)
        setPicked(null)
      }
    }, 1800)
  }

  return (
    <motion.div key="grammar" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <span className="text-[10px] tracking-[0.3em] uppercase text-ink-mute font-semibold">
          Question {idx + 1} / {questions.length}
        </span>
        <div className="flex items-center gap-3 text-[12px]">
          {streak >= 2 && (
            <span className="flex items-center gap-1 text-terracotta font-display">
              <Sparkles size={12} /> {streak} 连胜
            </span>
          )}
          <span className="text-ink-soft font-display">
            正确 <span className="text-terracotta font-semibold">{score}</span>
          </span>
        </div>
      </div>

      <div className="paper-card border border-ink-line rounded-[6px] p-8 md:p-12">
        <span className="text-[10px] tracking-[0.3em] uppercase text-ink-mute font-semibold">
          § {String(idx + 1).padStart(2, '0')} · GRAMMAR
        </span>
        <h2 className="mt-6 font-display text-[26px] md:text-[36px] leading-[1.3] text-ink tracking-editorial">
          {q.prompt.split('_____').map((part, i, arr) => (
            <span key={i}>
              {part}
              {i < arr.length - 1 && (
                <span className={cn(
                  'inline-block min-w-[120px] mx-1 px-3 py-0.5 border-b-2 text-terracotta italic text-center align-baseline',
                  picked === null ? 'border-dashed border-ink-mute text-transparent' : 'border-terracotta'
                )}>
                  {picked !== null ? q.options[q.answer] : '____'}
                </span>
              )}
            </span>
          ))}
        </h2>
        <p className="mt-4 text-[12px] text-ink-mute italic">提示：{q.hint}</p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-3">
          {q.options.map((opt, i) => {
            const isCorrect = i === q.answer
            const isPicked = picked === i
            return (
              <button
                key={i}
                onClick={() => pick(i)}
                disabled={picked !== null}
                className={cn(
                  'group p-4 rounded-[4px] border text-left text-[15px] font-display transition-all',
                  picked === null && 'border-ink-line hover:border-ink hover:bg-paper-soft',
                  picked !== null && isCorrect && 'border-sage bg-sage/10',
                  picked !== null && isPicked && !isCorrect && 'border-terracotta bg-terracotta/10',
                  picked !== null && !isCorrect && !isPicked && 'border-ink-line opacity-50'
                )}
              >
                <span className="inline-flex items-center gap-3 w-full">
                  <span className={cn(
                    'w-7 h-7 rounded-full border flex items-center justify-center text-[12px] font-semibold shrink-0',
                    picked === null ? 'border-ink-line text-ink-soft group-hover:border-ink group-hover:text-ink' : '',
                    isCorrect && 'border-sage bg-sage text-paper',
                    isPicked && !isCorrect && 'border-terracotta bg-terracotta text-paper'
                  )}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="flex-1">{opt}</span>
                  {picked !== null && isCorrect && <Check size={16} className="text-sage" />}
                  {picked !== null && isPicked && !isCorrect && <X size={16} className="text-terracotta" />}
                </span>
              </button>
            )
          })}
        </div>

        <AnimatePresence>
          {picked !== null && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-8 p-5 rounded-[4px] bg-paper-deep border-l-2 border-terracotta"
            >
              <p className="text-[10px] tracking-[0.2em] uppercase text-terracotta font-semibold">
                EXPLAIN
              </p>
              <p className="mt-2 text-[14px] text-ink leading-relaxed">
                {q.explanation}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

/* ---------- SPEAKING MODULE ---------- */
function SpeakingModule({ language, onFinish }: { language: 'en' | 'jp' | 'kr'; onFinish: () => void }) {
  const [recording, setRecording] = useState(false)
  const [score, setScore] = useState<number | null>(null)
  const [phase, setPhase] = useState<'idle' | 'recording' | 'analyzing' | 'done'>('idle')

  const phrases = useMemo(() => {
    const map: Record<'en' | 'jp' | 'kr', string[]> = {
      en: [
        'Excuse me, could you tell me how to get to the station?',
        'I would like to make a reservation for two people.',
        'Could you speak a little more slowly, please?',
      ],
      jp: [
        'すみません、駅までどうやって行けばいいですか。',
        'ふたり分で予約をお願いします。',
        'もう少ゆっくり話していただけますか。',
      ],
      kr: [
        '저기요, 역까지 어떻게 가요?',
        '두 명分の 자리 예약하고 싶어요.',
        '조금만 천천히 말씀해 주실 수 있나요?',
      ],
    }
    return map[language]
  }, [language])

  const [phraseIdx, setPhraseIdx] = useState(0)
  const phrase = phrases[phraseIdx]

  const startRecord = () => {
    setRecording(true)
    setPhase('recording')
    setScore(null)
    setTimeout(() => {
      setRecording(false)
      setPhase('analyzing')
      setTimeout(() => {
        const newScore = Math.floor(75 + Math.random() * 20)
        setScore(newScore)
        setPhase('done')
      }, 1400)
    }, 2400)
  }

  const next = () => {
    if (phraseIdx < phrases.length - 1) {
      setPhraseIdx(phraseIdx + 1)
      setPhase('idle')
      setScore(null)
    } else {
      onFinish()
    }
  }

  return (
    <motion.div key="speaking" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <span className="text-[10px] tracking-[0.3em] uppercase text-ink-mute font-semibold">
          句子 {phraseIdx + 1} / {phrases.length}
        </span>
        <span className="text-[12px] text-ink-soft font-display">
          Shadowing · 影子跟读
        </span>
      </div>

      <div className="paper-card border border-ink-line rounded-[6px] p-8 md:p-12 text-center">
        <span className="text-[10px] tracking-[0.3em] uppercase text-ink-mute font-semibold">
          LISTEN & REPEAT
        </span>
        <p className={cn(
          'mt-6 font-display text-[28px] md:text-[36px] leading-[1.4] text-ink',
          (language === 'jp' || language === 'kr') && (language === 'jp' ? 'font-jp' : 'font-kr')
        )}>
          {phrase}
        </p>

        {/* Visualization */}
        <div className="mt-12 relative w-48 h-48 mx-auto">
          <svg viewBox="0 0 200 200" className="absolute inset-0 -rotate-90">
            <circle cx="100" cy="100" r="88" stroke="rgba(26,23,20,0.08)" strokeWidth="6" fill="none" />
            <motion.circle
              cx="100" cy="100" r="88"
              stroke="#C8553D"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: score ? score / 100 : phase === 'recording' ? 0.6 : 0.05 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              style={{ strokeDasharray: '1 1', pathLength: 1 }}
            />
          </svg>
          <button
            onClick={startRecord}
            disabled={phase === 'recording' || phase === 'analyzing'}
            className={cn(
              'absolute inset-3 rounded-full flex flex-col items-center justify-center transition-colors',
              phase === 'recording' ? 'bg-terracotta text-paper animate-pulse' : 'bg-ink text-paper hover:bg-terracotta',
              (phase === 'recording' || phase === 'analyzing') && 'cursor-not-allowed'
            )}
          >
            <Mic size={28} strokeWidth={1.5} />
            <span className="mt-2 text-[11px] tracking-wider uppercase">
              {phase === 'recording' ? 'LISTENING' : phase === 'analyzing' ? 'ANALYZING' : 'TAP TO START'}
            </span>
          </button>
        </div>

        {/* Waveform */}
        <div className="mt-8 flex items-center justify-center gap-1.5 h-12">
          {Array.from({ length: 32 }).map((_, i) => (
            <span
              key={i}
              className={cn(
                'w-1 rounded-full transition-all',
                phase === 'recording' ? 'bg-terracotta wave-bar' : 'bg-ink-line'
              )}
              style={{
                height: phase === 'recording' ? `${20 + Math.sin(i * 0.5) * 30 + Math.random() * 30}%` : '20%',
                animationDelay: `${i * 0.05}s`,
              }}
            />
          ))}
        </div>

        <AnimatePresence>
          {score !== null && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4"
            >
              <p className="font-display text-[14px] text-ink-soft">
                发音得分
              </p>
              <p className="font-display text-[56px] font-light text-terracotta leading-none mt-1">
                {score}<span className="text-[24px] text-ink-mute">/100</span>
              </p>
              <div className="mt-2 flex items-center justify-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={14}
                    className={cn(
                      s <= Math.floor(score / 20) ? 'fill-terracotta text-terracotta' : 'text-ink-line'
                    )}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {score !== null && (
          <button
            onClick={next}
            className="mt-8 px-7 py-3 rounded-[4px] bg-ink text-paper hover:bg-terracotta transition-colors font-display text-[14px] flex items-center gap-2 mx-auto"
          >
            {phraseIdx < phrases.length - 1 ? '下一句' : '完成训练'}
            <ArrowRight size={14} />
          </button>
        )}
      </div>
    </motion.div>
  )
}

/* ---------- LISTENING MODULE ---------- */
function ListeningModule({ language, onFinish }: { language: 'en' | 'jp' | 'kr'; onFinish: () => void }) {
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [typed, setTyped] = useState('')
  const timerRef = useRef<number | null>(null)

  const transcript = useMemo(() => {
    const map: Record<'en' | 'jp' | 'kr', string> = {
      en: 'The next train to Kyoto departs from platform seven at 9:42 AM.',
      jp: '次の京都行きは、午前 9 時 42 分に 7 番ホームから発車します。',
      kr: '京都행 다음 열차는 오전 9시 42분에 7번 승강장에서 출발합니다.',
    }
    return map[language]
  }, [language])

  const startPlay = () => {
    setPlaying(true)
    setProgress(0)
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          if (timerRef.current) clearInterval(timerRef.current)
          setPlaying(false)
          return 100
        }
        return p + 2
      })
    }, 60)
  }

  const correct = typed.trim().toLowerCase() === transcript.toLowerCase()
  const similarity = useMemo(() => {
    if (!typed) return 0
    const t = typed.toLowerCase()
    const r = transcript.toLowerCase()
    let match = 0
    for (let i = 0; i < Math.min(t.length, r.length); i++) {
      if (t[i] === r[i]) match++
    }
    return Math.round((match / r.length) * 100)
  }, [typed, transcript])

  return (
    <motion.div key="listening" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <span className="text-[10px] tracking-[0.3em] uppercase text-ink-mute font-semibold">
          § 01 · LISTENING
        </span>
        <span className="text-[12px] text-ink-soft font-display">听写 · 1 / 3</span>
      </div>

      <div className="paper-card border border-ink-line rounded-[6px] p-8 md:p-12">
        <span className="text-[10px] tracking-[0.3em] uppercase text-ink-mute font-semibold">
          DICTATION
        </span>
        <p className="mt-4 font-display text-[18px] text-ink-soft leading-relaxed">
          听下面的句子，逐字敲出来。允许 5% 的字符偏差。
        </p>

        {/* Player */}
        <div className="mt-10 p-6 border border-ink rounded-[4px] bg-paper-deep">
          <div className="flex items-center gap-4">
            <button
              onClick={startPlay}
              disabled={playing}
              className={cn(
                'w-14 h-14 rounded-full flex items-center justify-center transition-colors',
                playing ? 'bg-terracotta text-paper animate-pulse' : 'bg-ink text-paper hover:bg-terracotta'
              )}
            >
              <Volume2 size={22} strokeWidth={1.5} />
            </button>
            <div className="flex-1">
              <div className="flex items-center justify-between text-[11px] text-ink-soft mb-2">
                <span>0:00 / 0:05</span>
                <span>1.0x</span>
              </div>
              <div className="h-1.5 bg-ink-line rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-terracotta"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            <button className="w-10 h-10 rounded-full border border-ink-line flex items-center justify-center hover:border-ink transition-colors">
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        {/* Input */}
        <div className="mt-8">
          <label className="text-[10px] tracking-[0.3em] uppercase text-ink-mute font-semibold">
            YOUR TRANSCRIPT
          </label>
          <textarea
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            placeholder="点击 ▶ 后开始输入…"
            className={cn(
              'mt-3 w-full min-h-[100px] p-4 border rounded-[4px] text-[15px] leading-relaxed bg-paper-soft resize-none font-display',
              language === 'jp' && 'font-jp',
              language === 'kr' && 'font-kr',
              revealed ? (correct ? 'border-sage' : 'border-terracotta') : 'border-ink-line focus:border-ink'
            )}
          />
        </div>

        <div className="mt-6 flex items-center justify-between">
          <span className="text-[12px] text-ink-soft font-display">
            匹配度 <span className={cn('font-semibold', similarity >= 95 ? 'text-sage' : similarity >= 70 ? 'text-terracotta' : 'text-ink-mute')}>{similarity}%</span>
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setRevealed(true)}
              className="px-4 py-2 rounded-[4px] border border-ink-line text-ink-soft hover:border-ink hover:text-ink transition-colors text-[12px] font-display"
            >
              揭晓答案
            </button>
            <button
              onClick={onFinish}
              className="px-5 py-2 rounded-[4px] bg-ink text-paper hover:bg-terracotta transition-colors text-[12px] font-display flex items-center gap-2"
            >
              完成训练 <ArrowRight size={12} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-5 rounded-[4px] bg-paper-deep border-l-2 border-terracotta"
            >
              <p className="text-[10px] tracking-[0.2em] uppercase text-terracotta font-semibold">
                ORIGINAL
              </p>
              <p className={cn(
                'mt-2 text-[15px] text-ink leading-relaxed font-display',
                (language === 'jp' || language === 'kr') && (language === 'jp' ? 'font-jp' : 'font-kr')
              )}>
                {transcript}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
