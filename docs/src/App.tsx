import { Link, NavLink, Outlet } from 'react-router-dom'
import { Menu, X, Sun, Moon, FileCode, Zap, Terminal, Shield } from 'lucide-react'
import { useState, useEffect } from 'react'

const navigation = [
  { name: 'Getting Started', href: '/docs/getting-started', icon: FileCode },
  { name: 'API Reference', href: '/docs/api', icon: Terminal },
  { name: 'Events', href: '/docs/events', icon: Zap },
  { name: 'Examples', href: '/docs/examples', icon: Shield },
  { name: 'Troubleshooting', href: '/docs/troubleshooting', icon: Shield },
]

function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <>
      <div
        className={isOpen ? 'fixed inset-0 z-40 bg-black/50 opacity-100' : 'fixed inset-0 z-40 bg-black/50 opacity-0 pointer-events-none lg:hidden'}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-72 bg-surface border-r border-border transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 lg:z-auto lg:h-auto lg:min-h-screen ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        role="navigation"
        aria-label="Documentation sidebar"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-border lg:hidden">
            <Link to="/" className="flex items-center gap-2">
              <span className="font-display font-semibold text-xl text-foreground">pipilot-bridge</span>
              <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full">docs</span>
            </Link>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-surface-alt" aria-label="Close sidebar">
              <X size={20} />
            </button>
          </div>

          {/* Nav */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-1" aria-label="Main navigation">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  onClick={onClose}
                  className={({ isActive }: { isActive: boolean }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary-light text-primary'
                        : 'text-muted hover:text-foreground hover:bg-surface-alt'
                    }`
                  }
                  aria-current="page"
                >
                  <Icon size={18} className="flex-shrink-0" />
                  {item.name}
                </NavLink>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-border space-y-4">
            <div className="flex items-center gap-4">
              <a href="https://github.com/Hansade2005/pipilot-bridge" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors">
                <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                View on GitHub
              </a>
            </div>
            <p className="text-xs text-muted">
              Part of the PiPilot AI app builder ecosystem.
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}

function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const initial = saved ? saved === 'dark' : prefersDark
    setDarkMode(initial)
    document.documentElement.classList.toggle('dark', initial)
  }, [])

  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    localStorage.setItem('theme', newMode ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', newMode)
  }

  return (
    <header className="sticky top-0 z-30 h-16 bg-background/80 backdrop-blur-sm border-b border-border lg:hidden">
      <div className="flex items-center justify-between h-full px-4">
        <button onClick={onMenuClick} className="p-2 rounded-lg hover:bg-surface-alt" aria-label="Open menu">
          <Menu size={24} />
        </button>
        <Link to="/" className="flex items-center gap-2 flex-1 justify-center">
          <span className="font-display font-semibold text-lg text-foreground">pipilot-bridge</span>
          <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full">docs</span>
        </Link>
        <div className="flex items-center gap-2">
          <button onClick={toggleDarkMode} className="p-2 rounded-lg hover:bg-surface-alt" aria-label={darkMode ? 'Light mode' : 'Dark mode'}>
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}

function DesktopSidebar() {
  return (
    <aside className="hidden lg:block w-72 flex-shrink-0 bg-surface border-r border-border min-h-screen sticky top-0 h-screen">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-border">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-display font-semibold text-xl text-foreground">pipilot-bridge</span>
            <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full">docs</span>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1" aria-label="Main navigation">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }: { isActive: boolean }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-light text-primary'
                      : 'text-muted hover:text-foreground hover:bg-surface-alt'
                  }`
                }
                aria-current="page"
              >
                <Icon size={18} className="flex-shrink-0" />
                {item.name}
              </NavLink>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border space-y-4">
          <div className="flex items-center gap-4">
            <a href="https://github.com/Hansade2005/pipilot-bridge" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors">
              <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              View on GitHub
            </a>
          </div>
          <p className="text-xs text-muted">
            Part of the PiPilot AI app builder ecosystem.
          </p>
        </div>
      </div>
    </aside>
  )
}

function Layout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-blueprint flex">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <DesktopSidebar />
      <div className="flex-1 flex flex-col min-w-0 lg:pl-0">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto lg:pl-72">
          <div className="container py-8 lg:py-12">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  )
}