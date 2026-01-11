import { Link } from '@tanstack/react-router'
import { Monitor, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { to: '/test', label: 'Start Test' },
    { to: '/blog', label: 'Guides' },
    { to: '/faq', label: 'FAQ' },
    { to: '/about', label: 'About' },
  ]

  return (
    <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-40">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group focus-visible:outline-none">
          <div className="size-8 bg-card border border-border rounded-md flex items-center justify-center group-hover:border-border-hover transition-colors">
            <Monitor className="size-4 text-foreground-muted" aria-hidden="true" />
          </div>
          <span className="font-medium text-sm text-foreground hidden sm:block">Dead Pixel Detector</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="px-3 py-1.5 rounded-md text-sm text-foreground-muted hover:text-foreground hover:bg-card transition-colors focus-visible:outline-none"
              activeProps={{
                className: 'px-3 py-1.5 rounded-md text-sm text-foreground bg-card',
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 min-w-[44px] min-h-[44px] flex items-center justify-center hover:bg-card rounded-md transition-colors focus-visible:outline-none"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X className="size-5 text-foreground" aria-hidden="true" />
          ) : (
            <Menu className="size-5 text-foreground" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden border-t border-border bg-background">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-3 text-sm text-foreground-muted hover:text-foreground hover:bg-card transition-colors border-b border-border focus-visible:outline-none"
              activeProps={{
                className: 'block px-4 py-3 text-sm text-foreground bg-card border-b border-border',
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
