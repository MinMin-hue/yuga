import { useState } from 'react'
import { motion } from 'framer-motion'
import { Lock, Trophy, Sparkles, Filter, ArrowUpRight } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import Reveal from '@/components/ui/Reveal'
import SealStamp from '@/components/ui/SealStamp'
import { achievements } from '@/data/achievements'
import { cn } from '@/utils'
import type { Rarity } from '@/types'

const rarityMeta: Record<Rarity, { label: string; color: string; glow: string }> = {
  common: { label: 'COMMON', color: '#5C544A', glow: 'rgba(26,23,20,0.08)' },
  rare: { label: 'RARE', color: '#2E4A6B', glow: 'rgba(46,74,107,0.18)' },
  epic: { label: 'EPIC', color: '#B83A4B', glow: 'rgba(184,58,75,0.18)' },
  legendary: { label: 'LEGENDARY', color: '#B88A4B', glow: 'rgba(184,138,75,0.22)' },
}

const categories = [
  { id: 'all', label: '全部' },
  { id: 'streak', label: '连续' },
  { id: 'vocab', label: '词汇' },
  { id: 'speaking', label: '口语' },
  { id: 'community', label: '社区' },
  { id: 'milestone', label: '里程碑' },
]

export default function Achievements() {
  const [filter, setFilter] = useState('all')

  const filtered = achievements.filter((a) => filter === 'all' || a.category === filter)
  const unlocked = achievements.filter((a) => a.unlocked).length

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-ink-line/60 py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 md:col-span-8">
                <SectionLabel index="01" label="ACHIEVEMENTS" />
                <h1 className="mt-6 font-display font-light text-[56px] md:text-[96px] leading-[0.95] tracking-editorial">
                  勋章 <span className="italic text-terracotta">墙</span>。
                </h1>
                <p className="mt-6 max-w-xl font-display text-[18px] text-ink-soft leading-relaxed">
                  把"持续"变成可见的印章。12 枚勋章、4 级稀有度，从 <span className="text-ink">初心</span> 到 <span className="italic">百日修行</span>。
                </p>
              </div>
              <div className="col-span-12 md:col-span-4">
                <div className="text-right">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-ink-mute">UNLOCKED</span>
                  <p className="mt-2 font-display text-[64px] font-light text-ink leading-none">
                    {unlocked}<span className="text-[28px] text-ink-mute"> / {achievements.length}</span>
                  </p>
                  <div className="mt-3 h-1.5 bg-ink-line rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(unlocked / achievements.length) * 100}%` }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-terracotta"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Rarity legend */}
      <section className="py-8 border-b border-ink-line/60">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 flex items-center justify-between gap-6 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] tracking-[0.3em] uppercase text-ink-mute font-semibold mr-2">RARITY</span>
            {(Object.keys(rarityMeta) as Rarity[]).map((r) => (
              <span
                key={r}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] tracking-[0.2em] font-semibold border"
                style={{ color: rarityMeta[r].color, borderColor: `${rarityMeta[r].color}30`, background: `${rarityMeta[r].color}08` }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: rarityMeta[r].color }} />
                {rarityMeta[r].label}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <Filter size={13} className="text-ink-mute" />
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setFilter(c.id)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-[12px] font-medium border transition-colors',
                  filter === c.id ? 'bg-ink text-paper border-ink' : 'border-ink-line text-ink-soft hover:border-ink'
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((a, i) => {
              const meta = rarityMeta[a.rarity]
              return (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className={cn(
                    'relative paper-card border rounded-[4px] p-6 flex flex-col items-center text-center group transition-all',
                    a.unlocked ? 'border-ink-line/60 hover:border-ink hover:-translate-y-0.5' : 'border-ink-line/30 opacity-65'
                  )}
                  style={
                    a.unlocked
                      ? { boxShadow: `0 8px 24px -16px ${meta.glow}` }
                      : undefined
                  }
                >
                  {a.unlocked && (
                    <div
                      className="absolute -top-2 -right-2 w-3 h-3 rounded-full"
                      style={{ backgroundColor: meta.color }}
                    />
                  )}

                  <div className="relative mt-2">
                    <SealStamp
                      text={a.glyph}
                      size="lg"
                      rotate={(i % 3 - 1) * 5}
                      className={!a.unlocked ? 'opacity-30 grayscale' : ''}
                    />
                    {!a.unlocked && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Lock size={20} className="text-ink-mute" />
                      </div>
                    )}
                  </div>

                  <h3 className="mt-6 font-display text-[18px] font-medium tracking-editorial text-ink">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-[12px] text-ink-soft leading-relaxed min-h-[36px]">
                    {a.description}
                  </p>

                  <div className="mt-4 w-full">
                    <div className="flex items-center justify-between text-[10px] text-ink-mute tracking-wider mb-1.5">
                      <span>进度</span>
                      <span className="tabular-nums">{a.progress}%</span>
                    </div>
                    <div className="h-1 bg-ink-line rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${a.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + i * 0.04 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: a.unlocked ? meta.color : 'rgba(26,23,20,0.3)' }}
                      />
                    </div>
                  </div>

                  <span
                    className="mt-4 text-[9px] tracking-[0.25em] font-semibold uppercase"
                    style={{ color: meta.color }}
                  >
                    {meta.label}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured achievement */}
      <section className="py-16 md:py-24 bg-ink text-paper relative overflow-hidden">
        <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-terracotta/10 blur-3xl" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-10 items-center">
            <div className="col-span-12 md:col-span-7">
              <Trophy size={28} className="text-terracotta" />
              <h2 className="mt-6 font-display font-light text-[40px] md:text-[64px] leading-[0.98] tracking-editorial">
                你离 <span className="italic text-terracotta">百日修行</span><br />
                还有 91 天。
              </h2>
              <p className="mt-6 font-display text-[17px] text-paper/70 max-w-xl leading-relaxed">
                最稀有的勋章不是给"完美的人"，而是给"还在继续的人"。
                每天打开一节、写下两句，91 天后这枚印章就是你的。
              </p>
              <div className="mt-10 flex items-center gap-4">
                <a className="btn-ink inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-paper text-ink hover:bg-terracotta hover:text-paper transition-colors font-display text-[14px]">
                  <Sparkles size={14} /> 继续今日训练
                </a>
                <a className="inline-flex items-center gap-2 text-[13px] text-paper/60 hover:text-paper transition-colors font-display">
                  查看稀有度规则 <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
            <div className="col-span-12 md:col-span-5 flex items-center justify-center">
              <div className="relative">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <SealStamp text="百" size="lg" rotate={-8} className="!w-40 !h-40 !text-[48px]" />
                </motion.div>
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="absolute -bottom-6 -right-6"
                >
                  <SealStamp text="修" size="md" rotate={6} className="!w-24 !h-24 !text-[28px]" />
                </motion.div>
                <div className="absolute -top-6 -left-8 text-[10px] tracking-[0.3em] uppercase text-terracotta font-semibold">
                  LEGENDARY
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
