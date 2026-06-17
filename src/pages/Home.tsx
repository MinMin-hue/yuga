import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, BookOpen, Headphones, Mic, PenLine, Sparkles, Flame, Quote, BookMarked } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import SealStamp from '@/components/ui/SealStamp'
import SplitText from '@/components/ui/SplitText'
import Reveal from '@/components/ui/Reveal'
import { courses, featuredCourses } from '@/data/courses'
import { communityPosts } from '@/data/posts'
import { achievements } from '@/data/achievements'
import { formatNumber, languageName, levelSystem } from '@/utils'
import type { LanguageCode } from '@/types'

const languages: Array<{
  code: LanguageCode
  name: string
  native: string
  glyph: string
  secondary: string
  level: string
  total: string
  blurb: string
  href: string
}> = [
  {
    code: 'en',
    name: 'English',
    native: 'English',
    glyph: 'Aa',
    secondary: 'Hello · 12,000+ learners',
    level: 'CEFR · A1 → C2',
    total: '48 门课',
    blurb: '从旅行英语到商务谈判 — 把语言装进场景。',
    href: '/catalog?lang=en',
  },
  {
    code: 'jp',
    name: '日本語',
    native: '日本語',
    glyph: 'あ',
    secondary: 'こんにちは · 24,000+ learners',
    level: 'JLPT · N5 → N1',
    total: '36 门课',
    blurb: '敬体、半语、读解 — 在地编辑室出品。',
    href: '/catalog?lang=jp',
  },
  {
    code: 'kr',
    name: '한국어',
    native: '한국어',
    glyph: '한',
    secondary: '안녕하세요 · 19,000+ learners',
    level: 'TOPIK · 1 → 6',
    total: '30 门课',
    blurb: '从 K-pop 歌词到新闻播报 — 一课一场景。',
    href: '/catalog?lang=kr',
  },
]

const modules = [
  { icon: BookMarked, code: 'VOC', title: '单词记忆', desc: '间隔重复 + 词根词缀，告别死记硬背。' },
  { icon: BookOpen, code: 'GRA', title: '语法练习', desc: '从选择题到连句重构，错题自动归档。' },
  { icon: Mic, code: 'SPK', title: '口语跟读', desc: '影子跟读 + AI 评分，口音不再偷偷溜走。' },
  { icon: Headphones, code: 'LIS', title: '听力训练', desc: '真实语料 + 多档变速，听懂日常与专业场景。' },
]

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 pt-12 md:pt-20 pb-24 md:pb-32">
          <div className="grid grid-cols-12 gap-6">
            {/* Left meta */}
            <div className="hidden md:flex col-span-2 flex-col justify-between py-2">
              <div>
                <span className="font-display text-[11px] tracking-[0.25em] uppercase text-ink-mute">
                  ISSUE 014
                </span>
                <span className="block w-8 h-px bg-ink-mute mt-3" />
                <span className="block font-display text-[11px] tracking-[0.25em] uppercase text-ink-mute mt-3">
                  JUNE 2026
                </span>
              </div>
              <div className="flex flex-col gap-1 text-ink-soft text-[11px]">
                <span>· 京都 / 倫敦 / 서울</span>
                <span>· EST. 2022</span>
              </div>
            </div>

            {/* Hero title */}
            <div className="col-span-12 md:col-span-8 relative">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex items-center gap-3 mb-6"
              >
                <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-semibold">
                  A language journal — for the curious
                </span>
                <span className="block flex-1 max-w-[120px] h-px bg-ink/30" />
              </motion.div>

              <h1 className="font-display font-light text-[64px] md:text-[112px] leading-[0.95] tracking-editorial text-ink">
                <SplitText text="Master a" delay={0.1} />
                <br />
                <SplitText text="language," className="italic" delay={0.35} />
                <br />
                <span className="relative inline-block">
                  <span className="relative z-10 underline-mark pr-2">one page</span>
                </span>
                <SplitText text=" at a time." delay={0.85} />
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="mt-10 max-w-xl font-display text-[18px] md:text-[20px] leading-[1.55] text-ink-soft"
              >
                一份给语言学习者的「编辑室工坊」。分级课程、互动训练、进度跟踪、
                社区与成就 — 全都收拢在每周一次的、你可以真正读完的页面里。
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.45 }}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <Link
                  to="/catalog"
                  className="btn-ink group inline-flex items-center gap-3 px-7 py-4 rounded-[4px] bg-ink text-paper hover:bg-terracotta transition-colors"
                >
                  <span className="font-display text-[18px]">开始你的第一页</span>
                  <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  to="/auth"
                  className="group inline-flex items-center gap-2 px-2 py-4 text-ink hover:text-terracotta transition-colors"
                >
                  <span className="text-[14px] tracking-wide border-b border-ink/30 group-hover:border-terracotta">
                    注册一个工坊席位
                  </span>
                </Link>
              </motion.div>

              {/* Decorative seals */}
              <div className="absolute -top-6 -right-4 md:right-8 hidden md:block">
                <SealStamp text="編集" size="md" rotate={-6} />
              </div>
              <div className="absolute top-1/2 -right-2 md:right-0 hidden md:block">
                <SealStamp text="공부" size="sm" rotate={8} className="opacity-80" />
              </div>
            </div>

            {/* Right meta */}
            <div className="hidden md:flex col-span-2 flex-col justify-end items-end py-2">
              <div className="text-right">
                <span className="font-display text-[10px] tracking-[0.25em] uppercase text-ink-mute block">
                  TODAY'S
                </span>
                <span className="font-display text-[10px] tracking-[0.25em] uppercase text-ink-mute block">
                  WEATHER
                </span>
                <span className="block font-display text-[36px] font-light text-ink mt-2">
                  23°
                </span>
                <span className="text-[11px] text-ink-soft">京都 · 多云</span>
              </div>
              <div className="mt-8 flex flex-col items-end gap-1">
                <span className="font-display text-[11px] tracking-[0.2em] uppercase text-ink-mute">FOLIO 01</span>
                <span className="font-display text-[11px] tracking-[0.2em] uppercase text-ink-mute">VOL. III</span>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="border-y border-ink-line/60 bg-paper-deep overflow-hidden">
          <div className="flex animate-[marquee_40s_linear_infinite] whitespace-nowrap py-3" style={{ animation: 'marquee 40s linear infinite' }}>
            {Array.from({ length: 2 }).map((_, group) => (
              <div key={group} className="flex items-center gap-12 px-6">
                {[
                  'ENGLISH · CEFR ALIGNED',
                  '日本語 · JLPT N5→N1',
                  '한국어 · TOPIK 1→6',
                  'EVERY PAGE A SMALL LESSON',
                  '編 集 室 工 坊',
                  'ONE WORD A DAY',
                ].map((t, i) => (
                  <span key={i} className="font-display text-[12px] tracking-[0.3em] text-ink-soft flex items-center gap-12">
                    {t}
                    <span className="text-terracotta">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="grid grid-cols-12 gap-6 mb-14">
              <div className="col-span-12 md:col-span-6">
                <SectionLabel index="01" label="LANGUAGES" />
                <h2 className="mt-6 font-display font-light text-[48px] md:text-[72px] leading-[0.98] tracking-editorial text-ink">
                  选一门语言，<br />
                  <span className="italic text-terracotta">进入它的世界。</span>
                </h2>
              </div>
              <div className="col-span-12 md:col-span-5 md:col-start-8 flex items-end">
                <p className="font-display text-[18px] leading-[1.6] text-ink-soft">
                  三种语种，七个分级。每条路径都对应一份从输入到产出的训练清单 ——
                  不是"打卡"，是真正学完一节、写出一段、说出来一句。
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {languages.map((lang, i) => (
              <Reveal key={lang.code} delay={i * 0.1}>
                <Link
                  to={lang.href}
                  className="group block relative overflow-hidden rounded-[6px] paper-card border border-ink-line/50 hover:border-ink transition-colors h-[460px] flex flex-col"
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${lang.code === 'en' ? '#2E4A6B' : lang.code === 'jp' ? '#B83A4B' : '#B88A4B'}10, transparent 60%)`,
                    }}
                  />
                  {/* Top */}
                  <div className="relative px-7 pt-7 flex items-start justify-between">
                    <span className="font-display text-[10px] tracking-[0.3em] uppercase text-ink-mute">
                      № 0{i + 1}
                    </span>
                    <span
                      className="w-12 h-12 rounded-full flex items-center justify-center font-display text-[24px] text-paper"
                      style={{
                        backgroundColor:
                          lang.code === 'en' ? '#2E4A6B' : lang.code === 'jp' ? '#B83A4B' : '#B88A4B',
                      }}
                    >
                      {lang.glyph}
                    </span>
                  </div>
                  {/* Glyph big */}
                  <div className="relative flex-1 flex items-center justify-center px-7">
                    <div
                      className="font-display font-light text-[180px] leading-none text-ink/8 select-none"
                      style={{
                        color:
                          lang.code === 'en'
                            ? 'rgba(46,74,107,0.08)'
                            : lang.code === 'jp'
                            ? 'rgba(184,58,75,0.10)'
                            : 'rgba(184,138,75,0.10)',
                      }}
                    >
                      {lang.glyph}
                    </div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <h3 className="font-display text-[40px] font-medium tracking-editorial text-ink">
                        {lang.native}
                      </h3>
                      <span className="mt-2 font-display text-[14px] italic text-ink-soft">
                        {lang.name === lang.native ? lang.secondary : lang.name}
                      </span>
                    </div>
                  </div>
                  {/* Bottom */}
                  <div className="relative px-7 pb-7 pt-4 border-t border-ink-line/50 mt-auto">
                    <p className="font-display text-[15px] leading-[1.5] text-ink">
                      {lang.blurb}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-[11px] text-ink-mute">
                      <span className="tracking-[0.15em] uppercase">{lang.level}</span>
                      <span className="tracking-[0.15em] uppercase">{lang.total}</span>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-[12px] text-ink group-hover:text-terracotta transition-colors">
                      <span>Browse all courses</span>
                      <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MODULES */}
      <section className="py-24 md:py-28 bg-paper-deep border-y border-ink-line/60">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="flex items-end justify-between gap-6 mb-14 flex-wrap">
              <div>
                <SectionLabel index="02" label="METHOD" />
                <h2 className="mt-6 font-display font-light text-[44px] md:text-[68px] leading-[0.98] tracking-editorial">
                  四个训练模块，<br />
                  <span className="italic text-terracotta">围着一节课转。</span>
                </h2>
              </div>
              <p className="font-display text-[16px] max-w-sm text-ink-soft leading-relaxed">
                每节标准课时长 18-32 分钟，覆盖输入、记忆、产出、反馈四象限 ——
                输入即训练，输出即评估。
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border border-ink">
            {modules.map((m, i) => (
              <Reveal key={m.code} delay={i * 0.08}>
                <div className="relative h-full p-7 paper-card border-r border-ink last:border-r-0 group hover:bg-paper-soft transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[11px] tracking-[0.3em] text-terracotta font-semibold">
                      {m.code}
                    </span>
                    <m.icon size={20} className="text-ink-soft group-hover:text-ink transition-colors" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-12 font-display text-[28px] font-medium tracking-editorial text-ink">
                    {m.title}
                  </h3>
                  <p className="mt-3 text-[13px] text-ink-soft leading-relaxed">
                    {m.desc}
                  </p>
                  <div className="absolute bottom-4 right-5 font-display text-[60px] font-light text-ink/5 leading-none">
                    0{i + 1}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LEVEL TIMELINE */}
      <section className="py-24 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="grid grid-cols-12 gap-6 mb-14">
              <div className="col-span-12 md:col-span-7">
                <SectionLabel index="03" label="PATHWAY" />
                <h2 className="mt-6 font-display font-light text-[44px] md:text-[68px] leading-[0.98] tracking-editorial">
                  分级，<span className="italic">不是数字游戏</span>。<br />
                  是路径图。
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="space-y-10">
            {[
              { lang: 'en', track: 'CEFR', levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'], color: '#2E4A6B' },
              { lang: 'jp', track: 'JLPT', levels: ['N5', 'N4', 'N3', 'N2', 'N1'], color: '#B83A4B' },
              { lang: 'kr', track: 'TOPIK', levels: ['1', '2', '3', '4', '5', '6'], color: '#B88A4B' },
            ].map((row, ri) => (
              <Reveal key={row.lang} delay={ri * 0.1}>
                <div className="grid grid-cols-12 gap-6 items-center">
                  <div className="col-span-12 md:col-span-2 flex items-center gap-3">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: row.color }}
                    />
                    <div>
                      <div className="font-display text-[12px] tracking-[0.2em] uppercase text-ink-mute">
                        {row.track}
                      </div>
                      <div className="font-display text-[16px] text-ink mt-0.5">
                        {languageName(row.lang)}
                      </div>
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-10 relative">
                    <div className="absolute left-0 right-0 top-1/2 h-px bg-ink-line" />
                    <div className="relative flex items-center justify-between">
                      {row.levels.map((lv, i) => (
                        <div key={lv} className="relative flex flex-col items-center">
                          <span
                            className="w-3.5 h-3.5 rounded-full border-2 border-paper"
                            style={{
                              backgroundColor: row.color,
                              boxShadow: `0 0 0 1px ${row.color}`,
                            }}
                          />
                          <span className="mt-3 font-display text-[13px] font-medium text-ink">
                            {lv}
                          </span>
                          {i === 0 && (
                            <span className="absolute -top-6 text-[10px] text-ink-mute tracking-wider">
                              START
                            </span>
                          )}
                          {i === row.levels.length - 1 && (
                            <span className="absolute -top-6 text-[10px] text-terracotta font-semibold tracking-wider">
                              FLUENT
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section className="py-24 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="flex items-end justify-between gap-6 mb-12 flex-wrap">
              <div>
                <SectionLabel index="04" label="EDITORS' PICKS" />
                <h2 className="mt-6 font-display font-light text-[44px] md:text-[64px] leading-[0.98] tracking-editorial">
                  本期<span className="italic text-terracotta">精选课程</span>。
                </h2>
              </div>
              <Link
                to="/catalog"
                className="font-display text-[14px] text-ink hover:text-terracotta transition-colors flex items-center gap-2 border-b border-ink hover:border-terracotta pb-1"
              >
                浏览全部 {courses.length} 门课 <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredCourses.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.08}>
                <Link
                  to={`/course/${c.id}`}
                  className="group block rounded-[6px] overflow-hidden border border-ink-line/50 hover:border-ink transition-all hover:-translate-y-1 duration-300 paper-card h-full"
                >
                  <div
                    className="h-44 relative overflow-hidden"
                    style={{ backgroundColor: c.coverColor }}
                  >
                    <div
                      className="absolute inset-0 opacity-30"
                      style={{
                        backgroundImage: `radial-gradient(circle at 80% 20%, ${c.accent} 0%, transparent 50%)`,
                      }}
                    />
                    <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                      <span className="px-2.5 py-1 rounded-[3px] bg-paper/90 text-ink text-[10px] tracking-[0.2em] uppercase font-semibold">
                        {c.level}
                      </span>
                      <span className="px-2.5 py-1 rounded-[3px] bg-paper text-ink text-[10px] tracking-[0.2em] uppercase">
                        {c.modules.length} modules
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 font-display text-[100px] leading-none font-light text-paper/15 select-none">
                      {c.language === 'en' ? 'A' : c.language === 'jp' ? 'あ' : '한'}
                    </div>
                    <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-paper text-ink flex items-center justify-center group-hover:bg-terracotta group-hover:text-paper transition-colors">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-[10px] text-ink-mute tracking-[0.2em] uppercase">
                      <span>{c.tags.join(' · ')}</span>
                    </div>
                    <h3 className="mt-3 font-display text-[24px] font-medium leading-[1.2] tracking-editorial text-ink">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-[13px] text-ink-soft leading-relaxed line-clamp-2">
                      {c.subtitle}
                    </p>
                    <div className="mt-5 pt-4 border-t border-ink-line/50 flex items-center justify-between text-[12px] text-ink-soft">
                      <span className="flex items-center gap-1.5">
                        <Sparkles size={12} className="text-terracotta" />
                        {formatNumber(c.learners)} 在学
                      </span>
                      <span>{Math.round(c.duration / 60)}h · {c.chapters.length} 节</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="py-24 md:py-28 bg-paper-deep border-y border-ink-line/60">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="flex items-end justify-between gap-6 mb-12 flex-wrap">
              <div>
                <SectionLabel index="05" label="COMMUNITY" />
                <h2 className="mt-6 font-display font-light text-[44px] md:text-[64px] leading-[0.98] tracking-editorial">
                  <span className="italic">来自工坊</span>的声音。
                </h2>
              </div>
              <Link
                to="/community"
                className="font-display text-[14px] text-ink hover:text-terracotta transition-colors flex items-center gap-2 border-b border-ink hover:border-terracotta pb-1"
              >
                进入社区 <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {communityPosts.slice(0, 3).map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <article className="paper-card p-7 h-full flex flex-col border border-ink-line/50 hover:border-ink transition-colors group">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-ink text-paper text-[12px] font-semibold flex items-center justify-center">
                      {p.author.avatar}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[13px] text-ink font-medium">{p.author.name}</span>
                      <span className="text-[11px] text-ink-mute tracking-wider">
                        {p.author.level} · {p.language === 'all' ? '多语' : languageName(p.language)}
                      </span>
                    </div>
                    {p.pinned && (
                      <span className="ml-auto text-[9px] text-terracotta tracking-[0.2em] font-semibold">
                        PINNED
                      </span>
                    )}
                  </div>
                  <Quote size={20} className="mt-6 text-ink-mute opacity-40" />
                  <h3 className="mt-2 font-display text-[20px] leading-[1.3] tracking-editorial text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[13px] text-ink-soft leading-relaxed flex-1">
                    {p.excerpt}
                  </p>
                  <div className="mt-6 flex items-center justify-between text-[11px] text-ink-mute">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Flame size={11} className="text-terracotta" /> {p.likes}
                      </span>
                      <span>{p.replies} 回复</span>
                    </div>
                    <span className="group-hover:text-terracotta transition-colors">阅读 →</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="py-24 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="grid grid-cols-12 gap-6 mb-14">
              <div className="col-span-12 md:col-span-7">
                <SectionLabel index="06" label="GAME" />
                <h2 className="mt-6 font-display font-light text-[44px] md:text-[64px] leading-[0.98] tracking-editorial">
                  学习本身 <span className="italic">不该</span> 是奖赏。<br />
                  但 <span className="text-terracotta italic">可以</span> 有仪式。
                </h2>
              </div>
              <div className="col-span-12 md:col-span-4 md:col-start-9 flex items-end">
                <p className="font-display text-[16px] text-ink-soft leading-relaxed">
                  12 枚勋章、4 级稀有度。把"持续"变成可见的印章。
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
            {achievements.slice(0, 6).map((a, i) => (
              <Reveal key={a.id} delay={i * 0.05}>
                <div className={`relative aspect-square rounded-[4px] paper-card border ${a.unlocked ? 'border-ink' : 'border-ink-line/50'} flex flex-col items-center justify-center text-center p-3 group hover:-translate-y-0.5 transition-transform`}>
                  <SealStamp text={a.glyph} size="md" rotate={(i % 3 - 1) * 4} className={a.unlocked ? '' : 'opacity-30 grayscale'} />
                  <span className="mt-2 text-[10px] text-ink font-medium leading-tight">
                    {a.title}
                  </span>
                  <span className="mt-0.5 text-[9px] text-ink-mute uppercase tracking-wider">
                    {a.rarity}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-ink text-paper">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-6 items-center">
            <div className="col-span-12 md:col-span-8">
              <span className="text-[10px] tracking-[0.3em] uppercase text-paper/50 font-semibold">
                § NEXT — ISSUE 015
              </span>
              <h2 className="mt-6 font-display font-light text-[48px] md:text-[88px] leading-[0.95] tracking-editorial">
                Your first page<br />
                <span className="italic text-terracotta">is waiting.</span>
              </h2>
              <p className="mt-8 font-display text-[18px] text-paper/70 max-w-xl leading-relaxed">
                不用付费，不用绑卡。注册一个工坊席位 ——
                你将得到：第一节全功能课、第一个 7 日打卡挑战、1 张新人印章。
              </p>
            </div>
            <div className="col-span-12 md:col-span-4 flex flex-col gap-3">
              <Link
                to="/auth"
                className="btn-ink inline-flex items-center justify-between gap-3 px-7 py-5 rounded-[4px] bg-paper text-ink hover:bg-terracotta hover:text-paper transition-colors"
              >
                <span className="font-display text-[18px]">注册工坊席位</span>
                <ArrowUpRight size={20} />
              </Link>
              <Link
                to="/course/en-a2-travel"
                className="inline-flex items-center justify-between gap-3 px-7 py-5 rounded-[4px] border border-paper/30 hover:border-paper transition-colors"
              >
                <span className="font-display text-[15px]">先试学第一节</span>
                <PenLine size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
