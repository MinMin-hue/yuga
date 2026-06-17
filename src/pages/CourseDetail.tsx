import { Link, useParams } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Check, Clock, Play, Star, Users, BookOpen, Headphones, Mic, BookMarked, Lock } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import Reveal from '@/components/ui/Reveal'
import { courses } from '@/data/courses'
import type { Chapter, ModuleType } from '@/types'
import { cn, formatNumber, languageName } from '@/utils'

const moduleIcons: Record<ModuleType, any> = {
  vocab: BookMarked,
  grammar: BookOpen,
  speaking: Mic,
  listening: Headphones,
}

const moduleLabels: Record<ModuleType, string> = {
  vocab: '单词记忆',
  grammar: '语法练习',
  speaking: '口语跟读',
  listening: '听力训练',
}

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>()
  const course = courses.find((c) => c.id === id)
  const [openChapter, setOpenChapter] = useState<string | null>(null)

  if (!course) {
    return (
      <div className="py-32 text-center">
        <p className="font-display text-[36px]">Course not found</p>
        <Link to="/catalog" className="text-terracotta mt-4 inline-block">← Back to catalog</Link>
      </div>
    )
  }

  const isLocked = (idx: number) => course.chapters[idx]?.status === 'locked'
  const isCurrent = (idx: number) => course.chapters[idx]?.status === 'current'
  const isCompleted = (idx: number) => course.chapters[idx]?.status === 'completed'

  return (
    <div>
      {/* Hero */}
      <section
        className="relative overflow-hidden text-paper"
        style={{ backgroundColor: course.coverColor }}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `radial-gradient(circle at 80% 0%, ${course.accent} 0%, transparent 50%), radial-gradient(circle at 0% 100%, rgba(245,241,232,0.1) 0%, transparent 60%)`,
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
          style={{
            backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='200' height='200' filter='url(%23n)'/></svg>\")",
          }}
        />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 py-16 md:py-24">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-8">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 text-[12px] text-paper/70 hover:text-paper transition-colors mb-8"
              >
                ← Back to catalog
              </Link>
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 rounded-[3px] bg-paper/15 backdrop-blur text-[10px] tracking-[0.25em] uppercase font-semibold">
                  {languageName(course.language)} · {course.level}
                </span>
                <span className="px-3 py-1 rounded-[3px] bg-paper/15 backdrop-blur text-[10px] tracking-[0.25em] uppercase">
                  {course.chapters.length} Chapters
                </span>
              </div>
              <h1 className="font-display font-light text-[56px] md:text-[96px] leading-[0.95] tracking-editorial">
                {course.title}
              </h1>
              <p className="mt-6 max-w-2xl font-display text-[19px] text-paper/80 leading-relaxed">
                {course.subtitle}
              </p>
              <p className="mt-4 max-w-2xl text-[14px] text-paper/65 leading-relaxed">
                {course.description}
              </p>

              <div className="mt-10 flex items-center gap-5 text-[13px] text-paper/80">
                <span className="flex items-center gap-2">
                  <Users size={14} /> {formatNumber(course.learners)} 在学
                </span>
                <span className="flex items-center gap-2">
                  <Star size={14} className="fill-paper" /> {course.rating} ({formatNumber(course.reviews)})
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={14} /> {Math.round(course.duration / 60)}h 总时长
                </span>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link
                  to={`/lesson/${course.id}/${course.chapters.find((c) => c.status === 'current')?.id || course.chapters[0].id}/vocab`}
                  className="btn-ink inline-flex items-center gap-3 px-7 py-4 rounded-[4px] bg-paper text-ink hover:bg-terracotta hover:text-paper transition-colors"
                >
                  <Play size={18} fill="currentColor" />
                  <span className="font-display text-[16px]">继续学习</span>
                </Link>
                <button className="px-7 py-4 rounded-[4px] border border-paper/30 hover:border-paper transition-colors font-display text-[14px]">
                  加入收藏
                </button>
              </div>
            </div>
            <div className="hidden md:flex col-span-4 items-end justify-end">
              <span
                className="font-display font-light text-[400px] leading-[0.8] text-paper/10 select-none"
              >
                {course.language === 'en' ? 'A' : course.language === 'jp' ? 'あ' : '한'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Meta grid */}
      <section className="py-12 border-b border-ink-line/60">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border border-ink">
            <div className="p-6 border-r border-ink last:border-r-0 paper-card">
              <span className="text-[10px] tracking-[0.2em] uppercase text-ink-mute">DURATION</span>
              <p className="mt-2 font-display text-[28px] font-medium">{Math.round(course.duration / 60)}h</p>
              <p className="text-[12px] text-ink-soft mt-1">总学习时长</p>
            </div>
            <div className="p-6 border-r border-ink paper-card">
              <span className="text-[10px] tracking-[0.2em] uppercase text-ink-mute">CHAPTERS</span>
              <p className="mt-2 font-display text-[28px] font-medium">{course.chapters.length}</p>
              <p className="text-[12px] text-ink-soft mt-1">主章节</p>
            </div>
            <div className="p-6 border-r border-ink paper-card">
              <span className="text-[10px] tracking-[0.2em] uppercase text-ink-mute">MODULES</span>
              <p className="mt-2 font-display text-[28px] font-medium">4</p>
              <p className="text-[12px] text-ink-soft mt-1">训练模块</p>
            </div>
            <div className="p-6 paper-card">
              <span className="text-[10px] tracking-[0.2em] uppercase text-ink-mute">WORDS</span>
              <p className="mt-2 font-display text-[28px] font-medium">
                {course.chapters.reduce((acc, c) => acc + c.wordCount, 0)}
              </p>
              <p className="text-[12px] text-ink-soft mt-1">核心词汇</p>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives + Instructor */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-10">
            <Reveal className="col-span-12 md:col-span-7">
              <SectionLabel index="01" label="OBJECTIVES" />
              <h2 className="mt-6 font-display font-light text-[40px] md:text-[56px] leading-[1.0] tracking-editorial">
                学完之后<br />
                <span className="italic text-terracotta">你能做</span> 什么。
              </h2>
              <ul className="mt-10 space-y-4">
                {course.objectives.map((o, i) => (
                  <li key={i} className="flex items-start gap-4 pb-4 border-b border-ink-line/40 last:border-0">
                    <span className="font-display text-[14px] font-semibold text-terracotta mt-1">
                      0{i + 1}
                    </span>
                    <p className="text-[15px] text-ink leading-relaxed flex-1">{o}</p>
                    <Check size={18} className="text-sage mt-1" strokeWidth={1.5} />
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="col-span-12 md:col-span-4 md:col-start-9" delay={0.15}>
              <SectionLabel index="02" label="INSTRUCTOR" />
              <div className="mt-6 paper-card p-7 border border-ink-line/50 rounded-[4px]">
                <div className="flex items-center gap-4">
                  <span
                    className="w-16 h-16 rounded-full flex items-center justify-center text-paper font-display text-[20px] font-semibold"
                    style={{ backgroundColor: course.coverColor }}
                  >
                    {course.instructor.avatar}
                  </span>
                  <div>
                    <h3 className="font-display text-[20px] font-medium text-ink">
                      {course.instructor.name}
                    </h3>
                    <p className="text-[12px] text-ink-mute mt-0.5">
                      {course.instructor.title}
                    </p>
                  </div>
                </div>
                <p className="mt-6 text-[13px] text-ink-soft leading-relaxed">
                  {course.instructor.bio}
                </p>
                <div className="mt-6 pt-5 border-t border-ink-line/50 flex items-center justify-between text-[11px] text-ink-mute">
                  <span>★ 4.9 / 5.0</span>
                  <span>48 门课 · 12k 学生</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-12 md:py-16 border-t border-ink-line/60">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <SectionLabel index="03" label="MODULES" />
            <h2 className="mt-6 font-display font-light text-[36px] md:text-[48px] leading-[1.0] tracking-editorial">
              课程包含 <span className="italic">{course.modules.length}</span> 大训练模块。
            </h2>
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-0 border border-ink">
              {course.modules.map((m) => {
                const Icon = moduleIcons[m]
                return (
                  <div key={m} className="p-7 border-r border-ink last:border-r-0 paper-card">
                    <Icon size={22} className="text-ink" strokeWidth={1.5} />
                    <h3 className="mt-10 font-display text-[22px] font-medium tracking-editorial">
                      {moduleLabels[m]}
                    </h3>
                    <p className="mt-2 text-[12px] text-ink-soft">
                      完整训练流程
                    </p>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Chapters */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-10">
            <div className="col-span-12 md:col-span-4 md:sticky md:top-28 self-start">
              <SectionLabel index="04" label="CHAPTERS" />
              <h2 className="mt-6 font-display font-light text-[40px] leading-[1.0] tracking-editorial">
                章节大纲。
              </h2>
              <p className="mt-6 text-[13px] text-ink-soft leading-relaxed">
                共 {course.chapters.length} 章。每章包含 4 大训练模块的标准课时。
                点击展开后选择具体训练。
              </p>
            </div>

            <div className="col-span-12 md:col-span-7 md:col-start-6">
              <div className="relative">
                <div className="absolute left-[19px] top-4 bottom-4 w-px bg-ink-line" />
                {course.chapters.map((ch, idx) => (
                  <ChapterRow
                    key={ch.id}
                    chapter={ch}
                    index={idx}
                    courseId={course.id}
                    modules={course.modules}
                    open={openChapter === ch.id}
                    onToggle={() => setOpenChapter(openChapter === ch.id ? null : ch.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function ChapterRow({
  chapter,
  index,
  courseId,
  modules,
  open,
  onToggle,
}: {
  chapter: Chapter
  index: number
  courseId: string
  modules: ModuleType[]
  open: boolean
  onToggle: () => void
}) {
  const locked = chapter.status === 'locked'
  const current = chapter.status === 'current'
  const completed = chapter.status === 'completed'

  return (
    <div className="relative pl-12 mb-4">
      <div
        className={cn(
          'absolute left-2 top-4 w-5 h-5 rounded-full border-2 flex items-center justify-center z-10',
          completed && 'bg-ink border-ink',
          current && 'bg-paper border-terracotta',
          locked && 'bg-paper border-ink-line'
        )}
      >
        {completed && <Check size={10} className="text-paper" strokeWidth={3} />}
        {current && <span className="w-2 h-2 rounded-full bg-terracotta" />}
      </div>

      <button
        onClick={onToggle}
        disabled={locked}
        className={cn(
          'w-full text-left paper-card border rounded-[4px] overflow-hidden transition-colors',
          locked ? 'border-ink-line/40 opacity-60' : 'border-ink-line/60 hover:border-ink',
          current && 'border-ink',
          open && 'border-ink'
        )}
      >
        <div className="flex items-center justify-between p-5 gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1">
              <span className="font-display text-[11px] tracking-[0.2em] uppercase text-ink-mute">
                Chapter 0{index + 1}
              </span>
              {current && (
                <span className="px-2 py-0.5 rounded-[2px] bg-terracotta text-paper text-[9px] tracking-[0.2em] font-semibold">
                  CURRENT
                </span>
              )}
              {completed && (
                <span className="px-2 py-0.5 rounded-[2px] bg-sage/20 text-sage text-[9px] tracking-[0.2em] font-semibold">
                  COMPLETED
                </span>
              )}
            </div>
            <h3 className="font-display text-[22px] font-medium tracking-editorial text-ink truncate">
              {chapter.title}
            </h3>
            <p className="text-[12px] text-ink-soft mt-1 line-clamp-1">{chapter.preview}</p>
          </div>
          <div className="flex flex-col items-end gap-2 text-[12px] text-ink-mute shrink-0">
            <span className="flex items-center gap-1.5">
              <Clock size={12} /> {chapter.duration}m
            </span>
            <span>{chapter.wordCount} 词</span>
            {locked && <Lock size={12} />}
            {!locked && (
              <motion.span
                animate={{ rotate: open ? 180 : 0 }}
                className="text-ink-soft text-[10px]"
              >
                ▾
              </motion.span>
            )}
          </div>
        </div>

        <AnimatePresence>
          {open && !locked && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="border-t border-ink-line/40 overflow-hidden"
            >
              <div className="p-5 grid grid-cols-2 md:grid-cols-4 gap-2">
                {modules.map((m) => {
                  const Icon = moduleIcons[m]
                  return (
                    <Link
                      key={m}
                      to={`/lesson/${courseId}/${chapter.id}/${m}`}
                      className="group flex items-center gap-2.5 p-3 rounded-[3px] border border-ink-line/40 hover:border-ink hover:bg-paper-soft transition-colors"
                    >
                      <Icon size={16} strokeWidth={1.5} className="text-ink-soft group-hover:text-terracotta transition-colors" />
                      <div className="flex-1 min-w-0">
                        <p className="text-[12px] text-ink font-medium leading-tight">
                          {moduleLabels[m]}
                        </p>
                        <p className="text-[10px] text-ink-mute">~8 min</p>
                      </div>
                      <ArrowUpRight size={12} className="text-ink-mute group-hover:text-terracotta transition-colors" />
                    </Link>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  )
}
