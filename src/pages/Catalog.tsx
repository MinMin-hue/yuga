import { Link, useSearchParams } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Search, Star, Users, Clock, Filter } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import Reveal from '@/components/ui/Reveal'
import { courses } from '@/data/courses'
import type { LanguageCode, ModuleType } from '@/types'
import { cn, formatNumber, languageName } from '@/utils'

const langMeta: Record<LanguageCode, { name: string; native: string; color: string; levels: string[] }> = {
  en: { name: 'English', native: 'English', color: '#2E4A6B', levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] },
  jp: { name: '日本語', native: '日本語', color: '#B83A4B', levels: ['N5', 'N4', 'N3', 'N2', 'N1'] },
  kr: { name: '한국어', native: '한국어', color: '#B88A4B', levels: ['1', '2', '3', '4', '5', '6'] },
}

const moduleLabel: Record<ModuleType, string> = {
  vocab: '单词',
  grammar: '语法',
  speaking: '口语',
  listening: '听力',
}

export default function Catalog() {
  const [params, setParams] = useSearchParams()
  const initialLang = (params.get('lang') as LanguageCode) || 'all'
  const [lang, setLang] = useState<'all' | LanguageCode>(initialLang)
  const [level, setLevel] = useState<string>('all')
  const [type, setType] = useState<'all' | ModuleType>('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      if (lang !== 'all' && c.language !== lang) return false
      if (level !== 'all' && c.level !== level) return false
      if (type !== 'all' && !c.modules.includes(type)) return false
      if (query) {
        const q = query.toLowerCase()
        if (!c.title.toLowerCase().includes(q) && !c.subtitle.toLowerCase().includes(q) && !c.tags.some((t) => t.toLowerCase().includes(q)))
          return false
      }
      return true
    })
  }, [lang, level, type, query])

  const setLangAndUrl = (l: 'all' | LanguageCode) => {
    setLang(l)
    if (l === 'all') params.delete('lang')
    else params.set('lang', l)
    setParams(params, { replace: true })
  }

  return (
    <div>
      {/* Header */}
      <section className="border-b border-ink-line/60 py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 md:col-span-8">
                <SectionLabel index="01" label="CATALOG" />
                <h1 className="mt-6 font-display font-light text-[56px] md:text-[96px] leading-[0.95] tracking-editorial">
                  课程<span className="italic text-terracotta">目录</span>。
                </h1>
                <p className="mt-6 max-w-xl font-display text-[17px] text-ink-soft leading-relaxed">
                  {courses.length} 门课 · 3 种语言 · 6 个分级。每门课都包含 4 大训练模块。
                </p>
              </div>
              <div className="col-span-12 md:col-span-4 flex justify-end">
                <div className="relative w-full max-w-sm">
                  <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-mute" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="搜索课程…"
                    className="w-full pl-10 pr-12 py-3 rounded-[4px] border border-ink-line bg-paper-soft focus:border-ink transition-colors text-[13px]"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-ink-mute border border-ink-line px-1.5 py-0.5 rounded">
                    ⌘K
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Filter bar */}
      <section className="sticky top-16 md:top-20 z-30 bg-paper/95 backdrop-blur-md border-b border-ink-line/60">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 py-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Filter size={14} className="text-ink-mute mr-1" />
            <button
              onClick={() => { setLangAndUrl('all'); setLevel('all') }}
              className={cn(
                'px-4 py-1.5 rounded-full text-[12px] font-medium border transition-colors',
                lang === 'all' ? 'bg-ink text-paper border-ink' : 'border-ink-line text-ink-soft hover:border-ink'
              )}
            >
              全部
            </button>
            {(Object.keys(langMeta) as LanguageCode[]).map((code) => (
              <button
                key={code}
                onClick={() => { setLangAndUrl(code); setLevel('all') }}
                className={cn(
                  'px-4 py-1.5 rounded-full text-[12px] font-medium border transition-colors flex items-center gap-2',
                  lang === code
                    ? 'text-paper border-transparent'
                    : 'border-ink-line text-ink-soft hover:border-ink'
                )}
                style={lang === code ? { backgroundColor: langMeta[code].color, borderColor: langMeta[code].color } : {}}
              >
                <span>{langMeta[code].native}</span>
                <span className="opacity-60 text-[10px]">·</span>
                <span className="opacity-80">{langMeta[code].name}</span>
              </button>
            ))}

            <div className="w-px h-5 bg-ink-line mx-2" />

            {(lang === 'all' ? ['all', 'A1', 'A2', 'B1', 'B2', 'N5', 'N4', 'N3', '1', '2', '3'] : ['all', ...langMeta[lang].levels]).map((lv) => (
              <button
                key={lv}
                onClick={() => setLevel(lv)}
                className={cn(
                  'px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors',
                  level === lv ? 'bg-ink text-paper border-ink' : 'border-ink-line text-ink-soft hover:border-ink'
                )}
              >
                {lv === 'all' ? 'All Levels' : lv}
              </button>
            ))}

            <div className="w-px h-5 bg-ink-line mx-2" />

            {(['all', 'vocab', 'grammar', 'speaking', 'listening'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={cn(
                  'px-3 py-1 rounded-full text-[11px] border transition-colors',
                  type === t ? 'bg-terracotta text-paper border-terracotta' : 'border-ink-line text-ink-soft hover:border-ink'
                )}
              >
                {t === 'all' ? 'All Types' : moduleLabel[t]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="flex items-baseline justify-between mb-8">
            <p className="font-display text-[14px] text-ink-soft">
              Showing <span className="text-ink font-semibold">{filtered.length}</span> {filtered.length === 1 ? 'course' : 'courses'}
              {lang !== 'all' && <> in <span className="italic" style={{ color: langMeta[lang].color }}>{langMeta[lang].native}</span></>}
            </p>
            <p className="text-[11px] text-ink-mute tracking-wider uppercase">Sort · Editors' choice</p>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-32 paper-card rounded-[6px] border border-ink-line/50">
              <p className="font-display text-[28px] text-ink">没有匹配的课程</p>
              <p className="mt-2 text-[13px] text-ink-soft">试试切换语种或清除筛选</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((c, i) => (
                <motion.div
                  key={c.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                >
                  <Link
                    to={`/course/${c.id}`}
                    className="group block rounded-[6px] overflow-hidden paper-card border border-ink-line/50 hover:border-ink transition-all hover:-translate-y-1 duration-300 h-full"
                  >
                    <div
                      className="h-40 relative overflow-hidden"
                      style={{ backgroundColor: c.coverColor }}
                    >
                      <div
                        className="absolute inset-0 opacity-30"
                        style={{
                          backgroundImage: `radial-gradient(circle at 80% 20%, ${c.accent} 0%, transparent 50%)`,
                        }}
                      />
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-[3px] bg-paper/90 text-ink text-[10px] tracking-[0.2em] uppercase font-semibold">
                          {c.level}
                        </span>
                        {c.featured && (
                          <span className="px-2.5 py-1 rounded-[3px] bg-terracotta text-paper text-[10px] tracking-[0.2em] uppercase font-semibold">
                            Featured
                          </span>
                        )}
                      </div>
                      <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-paper text-ink flex items-center justify-center group-hover:bg-terracotta group-hover:text-paper transition-colors">
                        <ArrowUpRight size={18} />
                      </div>
                      <div className="absolute bottom-3 left-4 font-display text-[80px] leading-none font-light text-paper/15 select-none">
                        {c.language === 'en' ? 'A' : c.language === 'jp' ? 'あ' : '한'}
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-[10px] text-ink-mute tracking-[0.2em] uppercase">
                        <span>{languageName(c.language)}</span>
                        <span>·</span>
                        <span>{c.modules.length} modules</span>
                      </div>
                      <h3 className="mt-3 font-display text-[22px] font-medium leading-[1.2] tracking-editorial text-ink">
                        {c.title}
                      </h3>
                      <p className="mt-2 text-[13px] text-ink-soft leading-relaxed line-clamp-2">
                        {c.subtitle}
                      </p>
                      <div className="mt-4 flex items-center gap-2 flex-wrap">
                        {c.modules.map((m) => (
                          <span
                            key={m}
                            className="px-2 py-0.5 text-[10px] rounded-full border border-ink-line text-ink-soft"
                          >
                            {moduleLabel[m]}
                          </span>
                        ))}
                      </div>
                      <div className="mt-5 pt-4 border-t border-ink-line/50 flex items-center justify-between text-[12px] text-ink-soft">
                        <span className="flex items-center gap-1.5">
                          <Users size={12} />
                          {formatNumber(c.learners)}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Star size={12} className="text-terracotta fill-terracotta" />
                          {c.rating}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock size={12} />
                          {Math.round(c.duration / 60)}h
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
