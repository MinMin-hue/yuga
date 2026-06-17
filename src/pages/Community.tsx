import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, MessageCircle, Pin, Search, Filter, PenLine, Flame, Sparkles } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import Reveal from '@/components/ui/Reveal'
import { communityPosts } from '@/data/posts'
import { languageName, relativeTime } from '@/utils'
import type { LanguageCode } from '@/types'

const filters = [
  { id: 'all', label: '全部', lang: 'all' as 'all' },
  { id: 'jp', label: '日本語', lang: 'jp' as LanguageCode },
  { id: 'kr', label: '한국어', lang: 'kr' as LanguageCode },
  { id: 'en', label: 'English', lang: 'en' as LanguageCode },
  { id: 'method', label: '方法论' },
  { id: 'story', label: '复盘故事' },
  { id: 'question', label: '提问' },
]

export default function Community() {
  const [active, setActive] = useState('all')
  const [query, setQuery] = useState('')

  const filtered = communityPosts.filter((p) => {
    if (active === 'all' || active === 'method' || active === 'story' || active === 'question') {
      if (active !== 'all') {
        if (active === 'method' && !p.tags.some((t) => t.includes('方法论'))) return false
        if (active === 'story' && !p.tags.some((t) => t.includes('复盘'))) return false
        if (active === 'question') return false
      }
    } else {
      if (p.language !== active) return false
    }
    if (query && !p.title.toLowerCase().includes(query.toLowerCase()) && !p.excerpt.toLowerCase().includes(query.toLowerCase()))
      return false
    return true
  })

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-ink-line/60 py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 md:col-span-8">
                <SectionLabel index="01" label="COMMUNITY" />
                <h1 className="mt-6 font-display font-light text-[56px] md:text-[96px] leading-[0.95] tracking-editorial">
                  工坊 <span className="italic text-terracotta">客厅</span>。
                </h1>
                <p className="mt-6 max-w-xl font-display text-[18px] text-ink-soft leading-relaxed">
                  来自 {communityPosts.length * 1248}+ 名学员的复盘、方法论与问题。
                  这里没有人打分，只有同行者。
                </p>
              </div>
              <div className="col-span-12 md:col-span-4 flex justify-end">
                <button className="btn-ink group inline-flex items-center gap-3 px-6 py-4 rounded-[4px] bg-ink text-paper hover:bg-terracotta transition-colors">
                  <PenLine size={18} />
                  <span className="font-display text-[15px]">发起一个话题</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Filter bar */}
      <section className="border-b border-ink-line/60 sticky top-16 md:top-20 z-30 bg-paper/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 py-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-md">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-mute" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索话题、标签或作者…"
              className="w-full pl-10 pr-4 py-2.5 rounded-[4px] border border-ink-line bg-paper-soft focus:border-ink text-[13px] transition-colors"
            />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <Filter size={13} className="text-ink-mute" />
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className={
                  active === f.id
                    ? 'px-3 py-1.5 rounded-full text-[12px] font-medium bg-ink text-paper border border-ink'
                    : 'px-3 py-1.5 rounded-full text-[12px] font-medium border border-ink-line text-ink-soft hover:border-ink hover:text-ink transition-colors'
                }
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-10">
            <div className="col-span-12 md:col-span-8 space-y-6">
              {filtered.map((p, i) => (
                <motion.article
                  key={p.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="paper-card border border-ink-line/50 hover:border-ink rounded-[4px] p-7 md:p-8 transition-colors group"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-full bg-ink text-paper text-[11px] font-semibold flex items-center justify-center">
                        {p.author.avatar}
                      </span>
                      <div>
                        <p className="text-[13px] text-ink font-medium">{p.author.name}</p>
                        <p className="text-[11px] text-ink-mute tracking-wider">
                          {p.author.level} · {p.language === 'all' ? '多语' : languageName(p.language)} · {relativeTime(p.createdAt)}
                        </p>
                      </div>
                    </div>
                    {p.pinned && (
                      <span className="flex items-center gap-1 px-2 py-1 rounded-[2px] bg-terracotta/10 text-terracotta text-[10px] tracking-[0.2em] font-semibold">
                        <Pin size={10} /> 置顶
                      </span>
                    )}
                  </div>

                  <h2 className="font-display text-[26px] md:text-[30px] leading-[1.2] tracking-editorial text-ink group-hover:text-terracotta transition-colors">
                    {p.title}
                  </h2>
                  <p className="mt-3 text-[14px] text-ink-soft leading-relaxed">
                    {p.excerpt}
                  </p>

                  <div className="mt-5 flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-full text-[11px] border border-ink-line text-ink-soft hover:border-ink transition-colors cursor-pointer"
                        >
                          # {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 text-[12px] text-ink-mute">
                      <span className="flex items-center gap-1.5 hover:text-terracotta transition-colors cursor-pointer">
                        <Heart size={13} /> {p.likes}
                      </span>
                      <span className="flex items-center gap-1.5 hover:text-ink transition-colors cursor-pointer">
                        <MessageCircle size={13} /> {p.replies}
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}

              {filtered.length === 0 && (
                <div className="text-center py-32 paper-card rounded-[6px] border border-ink-line/50">
                  <p className="font-display text-[28px]">没有匹配的话题</p>
                  <p className="mt-2 text-[13px] text-ink-soft">试试切换筛选</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="col-span-12 md:col-span-4 space-y-6 md:sticky md:top-32 self-start">
              <div className="paper-card p-6 border border-ink-line/50 rounded-[4px]">
                <span className="text-[10px] tracking-[0.3em] uppercase text-ink-mute font-semibold">
                  § HOT TAGS
                </span>
                <div className="mt-4 flex items-center gap-2 flex-wrap">
                  {['阅读', '方法论', '口语', 'N3', 'TOPIK2', 'B2', '听力', '复盘'].map((t, i) => (
                    <span
                      key={t}
                      className={
                        i === 0
                          ? 'px-3 py-1.5 rounded-full text-[12px] font-medium bg-ink text-paper'
                          : 'px-3 py-1.5 rounded-full text-[12px] border border-ink-line text-ink-soft hover:border-ink transition-colors cursor-pointer'
                      }
                    >
                      # {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="paper-card p-6 border border-ink-line/50 rounded-[4px] bg-ink text-paper relative overflow-hidden">
                <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-terracotta/20" />
                <Flame size={20} className="text-terracotta" />
                <h3 className="mt-4 font-display text-[22px] font-medium tracking-editorial">
                  本周热议
                </h3>
                <ol className="mt-4 space-y-3 text-[13px]">
                  {communityPosts.slice(0, 4).map((p, i) => (
                    <li key={p.id} className="flex gap-3 group cursor-pointer">
                      <span className="font-display text-[20px] font-light text-terracotta leading-none shrink-0 mt-0.5">
                        0{i + 1}
                      </span>
                      <span className="text-paper/85 group-hover:text-paper line-clamp-2 leading-snug transition-colors">
                        {p.title}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="paper-card p-6 border border-ink-line/50 rounded-[4px]">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-terracotta" />
                  <span className="text-[10px] tracking-[0.3em] uppercase text-ink-mute font-semibold">
                    § GUIDELINES
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5 text-[12px] text-ink-soft leading-relaxed">
                  <li className="flex gap-2"><span className="text-terracotta">·</span> 写你真正做完的事，不要写计划</li>
                  <li className="flex gap-2"><span className="text-terracotta">·</span> 引用原文时附上出处</li>
                  <li className="flex gap-2"><span className="text-terracotta">·</span> 提问前先搜索，避免重复</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
