import { Link, NavLink, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'
import { cn } from '@/utils'
import { useEffect, useState } from 'react'

const navItems = [
  { to: '/', label: '首页' },
  { to: '/catalog', label: '课程' },
  { to: '/dashboard', label: '学习台' },
  { to: '/community', label: '社区' },
  { to: '/achievements', label: '成就' },
]

export default function Navbar() {
  const { isAuthed, user, logout } = useAuthStore()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 transition-all duration-300',
        scrolled
          ? 'backdrop-blur-md bg-paper/85 border-b border-ink-line/60'
          : 'bg-transparent'
      )}
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" className="group flex items-center gap-3">
          <span className="relative">
            <span className="block w-9 h-9 rounded-[4px] bg-ink text-paper font-display font-bold text-xl flex items-center justify-center leading-none">
              L
            </span>
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-terracotta" />
          </span>
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-[19px] font-semibold tracking-editorial text-ink">
              Lingua Atelier
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-ink-mute mt-0.5">
              多语种 · 编辑室工坊
            </span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'relative px-4 py-2 text-[14px] font-medium tracking-wide transition-colors',
                  isActive ? 'text-ink' : 'text-ink-soft hover:text-ink'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-terracotta" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthed && user ? (
            <div className="hidden sm:flex items-center gap-3">
              <Link
                to="/dashboard"
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-ink-line hover:border-ink transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-ink text-paper text-[11px] font-semibold flex items-center justify-center">
                  {user.avatar}
                </span>
                <span className="text-[13px] text-ink">{user.name}</span>
                <span className="text-[10px] text-terracotta font-semibold flex items-center gap-0.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-terracotta" />
                  {user.streak}d
                </span>
              </Link>
              <button
                onClick={logout}
                className="text-[12px] text-ink-mute hover:text-ink transition-colors"
              >
                登出
              </button>
            </div>
          ) : (
            <Link
              to="/auth"
              className="btn-ink hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-[4px] bg-ink text-paper text-[13px] font-medium hover:bg-terracotta transition-colors"
            >
              <span>登录 / 注册</span>
              <span className="text-paper/60">→</span>
            </Link>
          )}

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
            aria-label="menu"
          >
            <span className={cn('block w-5 h-px bg-ink transition-all', menuOpen && 'translate-y-[3px] rotate-45')} />
            <span className={cn('block w-5 h-px bg-ink transition-all', menuOpen && 'opacity-0')} />
            <span className={cn('block w-5 h-px bg-ink transition-all', menuOpen && '-translate-y-[3px] -rotate-45')} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-ink-line bg-paper-soft px-6 py-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'py-3 px-2 text-[15px] border-b border-ink-line/50',
                  isActive ? 'text-terracotta font-semibold' : 'text-ink'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          {!isAuthed && (
            <Link
              to="/auth"
              className="mt-2 py-3 text-center bg-ink text-paper rounded-[4px] text-[14px]"
            >
              登录 / 注册
            </Link>
          )}
        </div>
      )}
    </header>
  )
}
