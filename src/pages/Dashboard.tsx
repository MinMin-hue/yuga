import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, BookOpen, Flame, Mic, Headphones, PenLine, BookMarked, BookCheck, Trophy, Sparkles, ArrowRight } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import Reveal from '@/components/ui/Reveal'
import SealStamp from '@/components/ui/SealStamp'
import { useAuthStore } from '@/store/useAuthStore'
import { useProgressStore } from '@/store/useProgressStore'
import { defaultUser, calendarData } from '@/data/users'
import { courses } from '@/data/courses'
import { achievements } from '@/data/achievements'
import { formatMinutes, formatNumber, languageName } from '@/utils'

export default function Dashboard() {
  const { user, isAuthed } = useAuthStore()
  const { completedChapters, studyMinutes } = useProgressStore()
  const data = user || defaultUser

  if (!isAuthed) {
    return (
      <div className="py-32">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <SealStamp text="編集" size="lg" />
          <h1 className="mt-8 font-display font-light text-[48px] leading-[1.0] tracking-editorial">
            登录后<br /><span className="italic text-terracotta">查看你的工坊</span>。
          </h1>
          <p className="mt-6 font-display text-[16px] text-ink-soft leading-relaxed">
            你的学习台记录每日进度、能力雷达、连续打卡天数。<br />
            登录即可解锁个人仪表盘。
          </p>
          <Link
            to="/auth"
            className="mt-10 inline-flex items-center gap-2 px-7 py-4 rounded-[4px] bg-ink text-paper hover:bg-terracotta transition-colors font-display"
          >
            <span>登录 / 注册</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <section className="border-b border-ink-line/60 py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 md:col-span-7">
                <SectionLabel index="01" label="STUDIO" />
                <p className="mt-4 text-[12px] tracking-[0.2em] uppercase text-ink-mute">
                  {new Date().toLocaleDateString('zh-CN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
                <h1 className="mt-3 font-display font-light text-[48px] md:text-[80px] leading-[0.98] tracking-editorial">
                  欢迎回来，<br />
                  <span className="italic text-terracotta">{data.name}</span>。
                </h1>
              </div>
              <div className="col-span-12 md:col-span-5 flex justify-end">
                <div className="text-right">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-ink-mute">CURRENT STREAK</span>
                  <p className="mt-2 font-display text-[88px] font-light leading-none text-ink">
                    {data.streak}
                  </p>
                  <p className="mt-2 text-[14px] text-ink-soft">连续打卡 · 天</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quick stats */}
      <section className="py-12">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border border-ink">
            <StatCard label="TOTAL MINUTES" value={formatMinutes(data.totalMinutes + studyMinutes)} delta="+24" deltaColor="sage" />
            <StatCard label="WORDS MASTERED" value={formatNumber(data.vocabMastered)} delta="+18" deltaColor="terracotta" />
            <StatCard label="CHAPTERS DONE" value={String(completedChapters.length)} delta="+1" deltaColor="sage" />
            <StatCard label="TARGET" value={`${languageName(data.targetLanguage)} · ${data.level}`} delta="N3 path" deltaColor="ink" />
          </div>
        </div>
      </section>

      {/* Calendar + Radar */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-8">
            <Reveal className="col-span-12 md:col-span-7">
              <SectionLabel index="02" label="CONSISTENCY" />
              <h2 className="mt-6 font-display font-light text-[32px] md:text-[44px] leading-[1.0] tracking-editorial">
                120 天里，你有 <span className="text-terracotta">102</span> 天<br />
                来到编辑室。
              </h2>
              <div className="mt-8 paper-card p-6 border border-ink-line/50 rounded-[4px]">
                <CalendarHeatmap />
                <div className="mt-5 flex items-center justify-between text-[11px] text-ink-mute">
                  <span>120 天前</span>
                  <div className="flex items-center gap-2">
                    <span>少</span>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <span
                        key={i}
                        className={cn(
                          'w-3 h-3 rounded-sm',
                          i === 0 && 'bg-ink-line/30',
                          i === 1 && 'bg-terracotta/20',
                          i === 2 && 'bg-terracotta/40',
                          i === 3 && 'bg-terracotta/70',
                          i === 4 && 'bg-terracotta'
                        )}
                      />
                    ))}
                    <span>多</span>
                  </div>
                  <span>今天</span>
                </div>
              </div>
            </Reveal>

            <Reveal className="col-span-12 md:col-span-5" delay={0.15}>
              <SectionLabel index="03" label="ABILITY RADAR" />
              <h2 className="mt-6 font-display font-light text-[32px] md:text-[44px] leading-[1.0] tracking-editorial">
                六维 <span className="italic">能力</span>图谱。
              </h2>
              <div className="mt-8 paper-card p-6 border border-ink-line/50 rounded-[4px]">
                <RadarChart abilities={data.abilities} />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {Object.entries(data.abilities).map(([k, v]) => (
                  <div key={k} className="text-center text-[11px]">
                    <div className="font-display text-[20px] font-medium text-ink">{v}</div>
                    <div className="text-ink-mute uppercase tracking-wider mt-0.5">{k}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Continue learning */}
      <section className="py-12 md:py-16 bg-paper-deep border-y border-ink-line/60">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="flex items-end justify-between gap-6 mb-8 flex-wrap">
              <div>
                <SectionLabel index="04" label="RESUME" />
                <h2 className="mt-6 font-display font-light text-[32px] md:text-[48px] leading-[1.0] tracking-editorial">
                  继续你的 <span className="italic">下一页</span>。
                </h2>
              </div>
              <Link
                to="/catalog"
                className="font-display text-[14px] text-ink hover:text-terracotta transition-colors flex items-center gap-2 border-b border-ink hover:border-terracotta pb-1"
              >
                浏览全部课程 <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses.slice(0, 3).map((c, i) => (
              <Reveal key={c.id} delay={i * 0.08}>
                <Link
                  to={`/course/${c.id}`}
                  className="group block paper-card border border-ink-line/50 hover:border-ink rounded-[4px] overflow-hidden transition-all hover:-translate-y-1"
                >
                  <div className="h-32 relative" style={{ backgroundColor: c.coverColor }}>
                    <div className="absolute inset-0 opacity-30" style={{ backgroundImage: `radial-gradient(circle at 80% 20%, ${c.accent} 0%, transparent 50%)` }} />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-[2px] bg-paper/90 text-ink text-[10px] tracking-[0.2em] font-semibold">
                      {c.level}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-[18px] font-medium text-ink tracking-editorial line-clamp-1">
                      {c.title}
                    </h3>
                    <p className="mt-1 text-[12px] text-ink-soft line-clamp-1">{c.subtitle}</p>
                    <div className="mt-4 h-1 bg-ink-line rounded-full overflow-hidden">
                      <div className="h-full bg-terracotta" style={{ width: `${[42, 78, 15][i]}%` }} />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-ink-mute">
                      <span>{[42, 78, 15][i]}% 已完成</span>
                      <span className="text-terracotta">继续 →</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Today's plan + Achievements preview */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-8">
            <Reveal className="col-span-12 md:col-span-7">
              <SectionLabel index="05" label="TODAY" />
              <h2 className="mt-6 font-display font-light text-[32px] md:text-[44px] leading-[1.0] tracking-editorial">
                今天的 4 个<br />
                <span className="italic">训练格子</span>。
              </h2>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <PlanCard icon={BookMarked} title="单词 × 20" sub="N4 核心词" status="done" />
                <PlanCard icon={BookOpen} title="语法 × 10" sub="助词 + 敬语" status="current" />
                <PlanCard icon={Mic} title="跟读 × 3" sub="商务日语" status="pending" />
                <PlanCard icon={Headphones} title="听写 × 5" sub="NHK 新闻" status="pending" />
              </div>
            </Reveal>

            <Reveal className="col-span-12 md:col-span-5" delay={0.15}>
              <SectionLabel index="06" label="LATEST MEDALS" />
              <h2 className="mt-6 font-display font-light text-[32px] md:text-[44px] leading-[1.0] tracking-editorial">
                最近获得<br />
                <span className="italic text-terracotta">3 枚印章</span>。
              </h2>
              <div className="mt-8 space-y-3">
                {achievements.filter(a => a.unlocked).slice(0, 3).map((a) => (
                  <div key={a.id} className="paper-card p-4 border border-ink-line/50 rounded-[4px] flex items-center gap-4">
                    <SealStamp text={a.glyph} size="sm" rotate={(a.id.length % 3 - 1) * 4} />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-[16px] font-medium text-ink">{a.title}</h3>
                      <p className="text-[12px] text-ink-soft line-clamp-1">{a.description}</p>
                    </div>
                    <span className="text-[9px] tracking-[0.2em] uppercase text-ink-mute">{a.rarity}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/achievements"
                className="mt-4 inline-flex items-center gap-2 text-[12px] text-ink-soft hover:text-terracotta transition-colors"
              >
                查看全部 12 枚印章 → <Trophy size={12} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}

function StatCard({ label, value, delta, deltaColor = 'sage' }: { label: string; value: string; delta?: string; deltaColor?: 'sage' | 'terracotta' | 'ink' }) {
  return (
    <div className="p-6 border-r border-ink last:border-r-0 paper-card">
      <span className="text-[10px] tracking-[0.2em] uppercase text-ink-mute">{label}</span>
      <div className="mt-3 flex items-end justify-between">
        <p className="font-display text-[32px] font-medium text-ink leading-none">{value}</p>
        {delta && (
          <span className={cn(
            'text-[12px] font-display',
            deltaColor === 'sage' && 'text-sage',
            deltaColor === 'terracotta' && 'text-terracotta',
            deltaColor === 'ink' && 'text-ink-mute'
          )}>
            {delta}
          </span>
        )}
      </div>
    </div>
  )
}

function PlanCard({ icon: Icon, title, sub, status }: { icon: any; title: string; sub: string; status: 'done' | 'current' | 'pending' }) {
  return (
    <div className={cn(
      'p-4 rounded-[4px] border flex items-center gap-4 transition-colors',
      status === 'done' && 'border-sage/40 bg-sage/5',
      status === 'current' && 'border-ink bg-paper-soft',
      status === 'pending' && 'border-ink-line/50 opacity-70'
    )}>
      <div className={cn(
        'w-10 h-10 rounded-full flex items-center justify-center shrink-0',
        status === 'done' ? 'bg-sage text-paper' : status === 'current' ? 'bg-ink text-paper' : 'border border-ink-line text-ink-mute'
      )}>
        {status === 'done' ? <BookCheck size={16} /> : <Icon size={16} strokeWidth={1.5} />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-display text-[15px] font-medium text-ink">{title}</p>
        <p className="text-[11px] text-ink-soft">{sub}</p>
      </div>
      {status === 'current' && (
        <span className="text-[10px] tracking-wider text-terracotta font-semibold animate-pulse">NOW</span>
      )}
    </div>
  )
}

function CalendarHeatmap() {
  const data = calendarData
  // Group by week
  const weeks: typeof data[] = []
  let current: typeof data = []
  data.forEach((d, i) => {
    if (i % 7 === 0 && current.length > 0) {
      weeks.push(current)
      current = []
    }
    current.push(d)
  })
  if (current.length > 0) weeks.push(current)

  return (
    <div className="overflow-x-auto no-scrollbar">
      <div className="flex gap-1.5 min-w-fit">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1.5">
            {week.map((d, di) => (
              <motion.span
                key={di}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: (wi * 7 + di) * 0.003, duration: 0.3 }}
                className={cn(
                  'w-3.5 h-3.5 rounded-[2px]',
                  d.intensity === 0 && 'bg-ink-line/30',
                  d.intensity === 1 && 'bg-terracotta/20',
                  d.intensity === 2 && 'bg-terracotta/40',
                  d.intensity === 3 && 'bg-terracotta/70',
                  d.intensity === 4 && 'bg-terracotta'
                )}
                title={`${d.date} · ${d.minutes}m`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function RadarChart({ abilities }: { abilities: typeof defaultUser.abilities }) {
  const labels = Object.keys(abilities) as Array<keyof typeof abilities>
  const values = labels.map((l) => abilities[l] / 100)
  const size = 320
  const cx = size / 2
  const cy = size / 2
  const radius = size / 2 - 30
  const angleStep = (Math.PI * 2) / labels.length

  const points = values
    .map((v, i) => {
      const angle = -Math.PI / 2 + i * angleStep
      return [cx + Math.cos(angle) * radius * v, cy + Math.sin(angle) * radius * v]
    })
    .map((p) => p.join(','))

  const polygon = points.join(' ')

  return (
    <div className="flex items-center justify-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
        {/* Grid */}
        {[0.25, 0.5, 0.75, 1].map((r) => (
          <polygon
            key={r}
            points={labels
              .map((_, i) => {
                const angle = -Math.PI / 2 + i * angleStep
                return `${cx + Math.cos(angle) * radius * r},${cy + Math.sin(angle) * radius * r}`
              })
              .join(' ')}
            fill="none"
            stroke="rgba(26,23,20,0.08)"
            strokeWidth="1"
          />
        ))}
        {/* Axis */}
        {labels.map((_, i) => {
          const angle = -Math.PI / 2 + i * angleStep
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={cx + Math.cos(angle) * radius}
              y2={cy + Math.sin(angle) * radius}
              stroke="rgba(26,23,20,0.08)"
              strokeWidth="1"
            />
          )
        })}
        {/* Polygon */}
        <motion.polygon
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          points={polygon}
          fill="rgba(200,85,61,0.18)"
          stroke="#C8553D"
          strokeWidth="2"
          strokeLinejoin="round"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
        {/* Points */}
        {points.map((p, i) => {
          const [x, y] = p.split(',').map(Number)
          const angle = -Math.PI / 2 + i * angleStep
          const lx = cx + Math.cos(angle) * (radius + 18)
          const ly = cy + Math.sin(angle) * (radius + 18)
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="4" fill="#C8553D" />
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline="middle"
                className="font-display fill-ink"
                style={{ fontSize: '12px', letterSpacing: '0.05em' }}
              >
                {labels[i]}
              </text>
              <text
                x={lx}
                y={ly + 16}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-ink-mute"
                style={{ fontSize: '10px' }}
              >
                {abilities[labels[i]]}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

// Helpers
function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ')
}
