import { Link } from 'react-router-dom'
import { Instagram, Twitter, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-ink-line/60 bg-paper-deep mt-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="block w-9 h-9 rounded-[4px] bg-ink text-paper font-display font-bold text-xl flex items-center justify-center">
                L
              </span>
              <span className="font-display text-[22px] font-semibold tracking-editorial">
                Lingua Atelier
              </span>
            </div>
            <p className="mt-6 font-display text-[20px] leading-[1.5] text-ink max-w-md">
              Master a language,
              <br />
              <span className="text-terracotta italic">one page</span> at a time.
            </p>
            <p className="mt-6 text-[13px] text-ink-soft max-w-md leading-relaxed">
              位于东京、伦敦、首尔的语言编辑室，把课程、训练、写作反馈和真实文化场景，
              收拢到一份你可以每天打开的杂志里。
            </p>
            <div className="mt-8 flex items-center gap-3">
              <a className="w-9 h-9 rounded-full border border-ink-line flex items-center justify-center hover:bg-ink hover:text-paper transition-colors cursor-pointer">
                <Instagram size={15} />
              </a>
              <a className="w-9 h-9 rounded-full border border-ink-line flex items-center justify-center hover:bg-ink hover:text-paper transition-colors cursor-pointer">
                <Twitter size={15} />
              </a>
              <a className="w-9 h-9 rounded-full border border-ink-line flex items-center justify-center hover:bg-ink hover:text-paper transition-colors cursor-pointer">
                <Youtube size={15} />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-ink-mute mb-4">课程</h4>
            <ul className="space-y-2.5 text-[13px] text-ink-soft">
              <li><Link to="/catalog?lang=en" className="hover:text-terracotta transition-colors">English</Link></li>
              <li><Link to="/catalog?lang=jp" className="hover:text-terracotta transition-colors">日本語</Link></li>
              <li><Link to="/catalog?lang=kr" className="hover:text-terracotta transition-colors">한국어</Link></li>
              <li><Link to="/catalog" className="hover:text-terracotta transition-colors">全部课程</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-ink-mute mb-4">学习</h4>
            <ul className="space-y-2.5 text-[13px] text-ink-soft">
              <li><Link to="/dashboard" className="hover:text-terracotta transition-colors">学习台</Link></li>
              <li><Link to="/achievements" className="hover:text-terracotta transition-colors">成就墙</Link></li>
              <li><Link to="/community" className="hover:text-terracotta transition-colors">社区</Link></li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-ink-mute mb-4">订阅</h4>
            <p className="text-[13px] text-ink-soft mb-3 leading-relaxed">
              每周三发一封《编辑室周记》：1 个学习技巧 + 1 段文化笔记。
            </p>
            <form className="flex items-center gap-0 border border-ink rounded-[4px] overflow-hidden bg-paper-soft">
              <input
                type="email"
                placeholder="[email protected]"
                className="flex-1 px-3 py-2.5 bg-transparent text-[13px] placeholder:text-ink-mute"
              />
              <button
                type="button"
                className="px-3 py-2.5 bg-ink text-paper text-[12px] font-medium hover:bg-terracotta transition-colors"
              >
                订阅
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-ink-line/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <span className="text-[11px] text-ink-mute tracking-wider">
            © 2026 LINGUA ATELIER · 京都 · 倫敦 · 서울
          </span>
          <div className="flex items-center gap-5 text-[11px] text-ink-mute">
            <span className="cursor-pointer hover:text-ink">隐私</span>
            <span className="cursor-pointer hover:text-ink">条款</span>
            <span className="cursor-pointer hover:text-ink">联系</span>
            <span className="font-jp">編集室について</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
