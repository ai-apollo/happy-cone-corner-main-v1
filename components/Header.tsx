'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { label: '概要', href: '#concept' },
    { label: 'デモ動画', href: '#videos' },
    { label: 'プラン説明', href: '#pricing' },
    { label: '問い合わせ', href: '#contact' },
  ]

  return (
    <header className="fixed top-0 w-full bg-[#A08968] z-50 shadow-lg">
      <nav className="max-w-container mx-auto px-6 lg:px-8 h-16">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <Link
            href="/"
            className="text-base font-normal text-beige-50 hover:text-beige-100 transition-colors"
          >
            AIと仕組みづくり
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center">
            {navItems.map((item, index) => (
              <div key={item.label} className="flex items-center">
                {index > 0 && (
                  <span className="text-beige-500 mx-3 select-none">｜</span>
                )}
                <a
                  href={item.href}
                  className="relative text-beige-100 hover:text-beige-50 transition-colors py-2 group"
                >
                  <span className="relative z-10">{item.label}</span>
                  {/* 下線アニメーション */}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-beige-50 transition-all duration-300 group-hover:w-full"></span>
                </a>
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-beige-100 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="メニュー"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute left-0 right-0 top-16 bg-[#A08968] border-b border-[#8B7355] shadow-lg">
            <div className="px-6 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block py-2 text-beige-100 hover:text-beige-50 transition-colors border-b border-brown-700 last:border-0"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
