import { Link } from 'react-router-dom'
import { ArrowLeft, Sparkles } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import SealStamp from '@/components/ui/SealStamp'

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center">
      <div className="mx-auto max-w-3xl px-6 md:px-10 w-full text-center py-20">
        <SectionLabel index="404" label="LOST IN TRANSLATION" className="justify-center" />
        <h1 className="mt-8 font-display font-light text-[120px] md:text-[220px] leading-[0.85] tracking-editorial text-ink/10">
          404
        </h1>
        <h2 className="font-display font-light text-[36px] md:text-[56px] leading-[1.0] tracking-editorial">
          迷路了吗？<br />
          <span className="italic text-terracotta">这页还没排版。</span>
        </h2>
        <p className="mt-6 max-w-md mx-auto text-[14px] text-ink-soft leading-relaxed">
          也许你正在找的那门课还在编辑室的草稿箱里 ——
          回到首页，我们给你换条路。
        </p>
        <div className="mt-12 flex items-center justify-center gap-3">
          <Link
            to="/"
            className="btn-ink inline-flex items-center gap-3 px-7 py-4 rounded-[4px] bg-ink text-paper hover:bg-terracotta transition-colors"
          >
            <ArrowLeft size={16} />
            <span className="font-display text-[15px]">回到首页</span>
          </Link>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-[4px] border border-ink hover:bg-ink hover:text-paper transition-colors font-display text-[15px]"
          >
            <Sparkles size={14} /> 浏览课程
          </Link>
        </div>

        <div className="mt-16 flex items-center justify-center gap-4">
          <SealStamp text="迷" size="md" rotate={-8} />
          <SealStamp text="路" size="md" rotate={5} />
          <SealStamp text="?" size="md" rotate={-2} />
        </div>
      </div>
    </div>
  )
}
