import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Mail, Lock, User as UserIcon, Sparkles, Check } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import Reveal from '@/components/ui/Reveal'
import { useAuthStore } from '@/store/useAuthStore'

export default function Auth() {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [agreed, setAgreed] = useState(true)
  const navigate = useNavigate()
  const { login, register } = useAuthStore()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (mode === 'login') {
      login(email, name || email.split('@')[0])
    } else {
      register(name, email)
    }
    navigate('/dashboard')
  }

  return (
    <div className="min-h-[calc(100vh-10rem)] flex items-center">
      <div className="mx-auto max-w-[1440px] w-full px-6 md:px-10 py-12 md:py-20">
        <div className="grid grid-cols-12 gap-10 items-center">
          {/* Left: Editorial intro */}
          <div className="col-span-12 md:col-span-6">
            <Reveal>
              <SectionLabel index="01" label="MEMBERSHIP" />
              <h1 className="mt-6 font-display font-light text-[56px] md:text-[96px] leading-[0.95] tracking-editorial">
                工坊<br />
                <span className="italic text-terracotta">席位</span>。
              </h1>
              <p className="mt-8 max-w-md font-display text-[18px] text-ink-soft leading-relaxed">
                取得一个工坊席位 ——
                你将得到第一节全功能课、第一个 7 日打卡挑战、和一张新人印章。
              </p>
              <div className="mt-12 space-y-4">
                {[
                  '保存你的学习进度与连续打卡',
                  '解锁个人能力雷达图',
                  '在社区发布话题、收藏印章',
                  '每周三收到《编辑室周记》',
                ].map((p, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="mt-1 w-5 h-5 rounded-full bg-terracotta/10 flex items-center justify-center shrink-0">
                      <Check size={12} className="text-terracotta" strokeWidth={2.5} />
                    </span>
                    <span className="text-[14px] text-ink leading-relaxed">{p}</span>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-ink-line/60">
                <p className="text-[10px] tracking-[0.3em] uppercase text-ink-mute font-semibold">
                  § QUOTES FROM MEMBERS
                </p>
                <blockquote className="mt-4 font-display text-[20px] leading-[1.5] text-ink italic max-w-md">
                  "与其说这是一个学习平台，不如说是一份每周都能读完的杂志。"
                </blockquote>
                <p className="mt-3 text-[12px] text-ink-mute">— Mira, N3 学员</p>
              </div>
            </Reveal>
          </div>

          {/* Right: Form card */}
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="paper-card border border-ink rounded-[6px] p-8 md:p-10 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-ink" />
              <div className="flex items-center gap-1 border border-ink-line rounded-[4px] p-1 bg-paper-soft">
                {(['login', 'register'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={
                      mode === m
                        ? 'flex-1 py-2.5 text-[13px] font-medium rounded-[3px] bg-ink text-paper transition-colors'
                        : 'flex-1 py-2.5 text-[13px] font-medium rounded-[3px] text-ink-soft hover:text-ink transition-colors'
                    }
                  >
                    {m === 'login' ? '登录' : '注册'}
                  </button>
                ))}
              </div>

              <h2 className="mt-8 font-display text-[28px] font-medium tracking-editorial">
                {mode === 'login' ? '欢迎回来' : '加入工坊'}
              </h2>
              <p className="mt-2 text-[13px] text-ink-soft">
                {mode === 'login' ? '用你之前注册的邮箱继续。' : '30 秒注册，立即开始你的第一页。'}
              </p>

              <form onSubmit={submit} className="mt-8 space-y-4">
                <AnimatePresence mode="wait">
                  {mode === 'register' && (
                    <motion.div
                      key="name-field"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Field
                        icon={UserIcon}
                        label="姓名"
                        type="text"
                        value={name}
                        onChange={setName}
                        placeholder="怎么称呼你？"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <Field
                  icon={Mail}
                  label="邮箱"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  placeholder="[email protected]"
                />

                <Field
                  icon={Lock}
                  label="密码"
                  type="password"
                  value={password}
                  onChange={setPassword}
                  placeholder={mode === 'register' ? '至少 8 位' : '你的密码'}
                />

                <label className="flex items-start gap-2.5 cursor-pointer pt-2">
                  <span
                    onClick={(e) => { e.preventDefault(); setAgreed(!agreed) }}
                    className={
                      agreed
                        ? 'mt-0.5 w-4 h-4 rounded-[3px] bg-ink flex items-center justify-center shrink-0'
                        : 'mt-0.5 w-4 h-4 rounded-[3px] border border-ink-line shrink-0'
                    }
                  >
                    {agreed && <Check size={11} className="text-paper" strokeWidth={3} />}
                  </span>
                  <span className="text-[12px] text-ink-soft leading-relaxed">
                    我已阅读并同意 <a className="text-ink underline">服务条款</a> 与 <a className="text-ink underline">隐私政策</a>。
                  </span>
                </label>

                <button
                  type="submit"
                  className="btn-ink w-full mt-2 inline-flex items-center justify-between gap-3 px-6 py-4 rounded-[4px] bg-ink text-paper hover:bg-terracotta transition-colors"
                >
                  <span className="font-display text-[15px]">
                    {mode === 'login' ? '登录工坊' : '创建我的席位'}
                  </span>
                  <ArrowRight size={18} />
                </button>

                {mode === 'login' && (
                  <a className="block text-center text-[12px] text-ink-mute hover:text-ink cursor-pointer transition-colors pt-1">
                    忘记密码？
                  </a>
                )}
              </form>

              <div className="mt-8 pt-6 border-t border-ink-line/50 flex items-center gap-3 justify-center text-[12px] text-ink-mute">
                <Sparkles size={12} className="text-terracotta" />
                <span>无需信用卡 · 注册即得 7 日免费席位</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({
  icon: Icon,
  label,
  type,
  value,
  onChange,
  placeholder,
}: {
  icon: any
  label: string
  type: string
  value: string
  onChange: (v: string) => void
  placeholder: string
}) {
  return (
    <div>
      <label className="text-[10px] tracking-[0.3em] uppercase text-ink-mute font-semibold">
        {label}
      </label>
      <div className="mt-2 flex items-center gap-3 px-4 py-3 rounded-[4px] border border-ink-line bg-paper-soft focus-within:border-ink transition-colors">
        <Icon size={16} className="text-ink-mute shrink-0" strokeWidth={1.5} />
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-[14px] placeholder:text-ink-mute"
        />
      </div>
    </div>
  )
}
